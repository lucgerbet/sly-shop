import { useTranslations } from "next-intl";
import FadeUp from "./FadeUp";

export default function AppointmentPrep() {
  const t = useTranslations("AppointmentPrep");

  const requirements = [
    { n: "01", title: t("req1Title"), desc: t("req1Desc") },
    { n: "02", title: t("req2Title"), desc: t("req2Desc") },
    { n: "03", title: t("req3Title"), desc: t("req3Desc") },
    { n: "04", title: t("req4Title"), desc: t("req4Desc") },
  ];

  return (
    <section className="border-t border-border py-24 md:py-32 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Appointment prerequisites */}
        <FadeUp>
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-cherry font-medium mb-10">
              {t("requirementsEyebrow")}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {requirements.map((req) => (
                <div key={req.title} className="flex flex-col gap-3">
                  <span className="font-brand text-3xl text-border leading-none">{req.n}</span>
                  <h3 className="font-medium text-ink text-base">{req.title}</h3>
                  <p className="text-sm text-muted font-light leading-relaxed">{req.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
