import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { escapeHtml } from "@/lib/html";
import { isRateLimited } from "@/lib/rate-limit";

// The configurator's last step. SLY Atelier no longer sells online: the client
// configures a suit, then asks for a visit (we travel to their home or office
// around Montpellier / Nîmes). Nothing is charged here — the price is settled
// at the visit. This route emails the request to the team and, best-effort,
// records the lead in sly-crm (same intake as /api/lead-capture).
const bodySchema = z.object({
  type: z.string().max(50).optional(),
  customer: z.object({
    firstName: z.string().min(1).max(200),
    lastName: z.string().min(1).max(200),
    email: z.string().email(),
    phone: z.string().min(6).max(40),
    referredBy: z.string().max(200).optional(),
  }),
  visit: z.object({
    place: z.enum(["home", "office"]),
    address: z.string().min(1).max(300),
    zip: z.string().min(1).max(20),
    city: z.string().min(1).max(120),
    availability: z.string().max(2000).optional(),
  }),
  message: z.string().max(5000).optional(),
  promoCode: z.string().max(50).optional(),
  giftCode: z.string().max(50).optional(),
  configSummary: z.array(z.tuple([z.string().max(200), z.string().max(1000)])).max(80),
});

export async function POST(req: NextRequest) {
  if (isRateLimited(req, { limit: 5, windowMs: 5 * 60_000 })) {
    return NextResponse.json({ error: "Trop de requêtes, réessayez dans quelques minutes" }, { status: 429 });
  }

  const rawBody = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json({ error: "Corps de requête invalide" }, { status: 400 });
  }
  const { customer, visit, message, promoCode, giftCode, configSummary, type } = parsed.data;
  const fullName = `${customer.firstName} ${customer.lastName}`.trim();
  const placeLabel = visit.place === "home" ? "Domicile" : "Bureau";

  const details: [string, string][] = [
    ["Téléphone", customer.phone],
    ["Email", customer.email],
    ["Lieu de la visite", `${placeLabel} — ${visit.address}, ${visit.zip} ${visit.city}`],
    ["Disponibilités", visit.availability || "—"],
    ...(message ? [["Message", message]] as [string, string][] : []),
    ...(customer.referredBy ? [["Recommandé par", customer.referredBy]] as [string, string][] : []),
    ...(promoCode ? [["Code promo", promoCode]] as [string, string][] : []),
    ...(giftCode ? [["Carte cadeau", giftCode]] as [string, string][] : []),
  ];
  const row = ([label, value]: [string, string]) =>
    `<tr><td style="padding:6px 12px;color:#888;font-size:13px;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 12px;font-size:13px;font-weight:600;">${escapeHtml(value)}</td></tr>`;

  const html = `
    <div style="font-family:sans-serif;max-width:600px;">
      <h2>Nouvelle demande de visite — ${escapeHtml(fullName)}</h2>
      <p style="color:#555;">À rappeler pour fixer la date. Rien n'a été payé en ligne.</p>
      <table style="border-collapse:collapse;margin-top:12px;">${details.map(row).join("")}</table>
      <h3 style="margin-top:24px;">Configuration</h3>
      <table style="border-collapse:collapse;">${configSummary.map(row).join("")}</table>
    </div>
  `;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY!);
    const { error } = await resend.emails.send({
      from: `SLY Atelier <${process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev"}>`,
      to: process.env.ORDER_NOTIFICATION_EMAIL ?? "gerbetluc2218@gmail.com",
      replyTo: customer.email,
      subject: `Demande de visite — ${fullName} (${visit.city})`,
      html,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[visit-request] notification email failed", err);
    return NextResponse.json({ error: "Envoi impossible" }, { status: 502 });
  }

  // Best-effort CRM record — the email above is the source of truth, so a CRM
  // outage never turns an accepted request into an error for the client.
  const crmUrl = process.env.SLY_CRM_URL;
  const intakeSecret = process.env.SLY_INTAKE_SECRET;
  if (crmUrl && intakeSecret) {
    try {
      await fetch(`${crmUrl}/api/leads/capture`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${intakeSecret}` },
        body: JSON.stringify({
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
          phone: customer.phone,
          source: "sly-shop-visit",
          productType: type,
          configSummary: [...details, ...configSummary],
        }),
        signal: AbortSignal.timeout(3000),
      });
    } catch (err) {
      console.error("[visit-request] CRM forwarding failed", err);
    }
  }

  return NextResponse.json({ ok: true });
}
