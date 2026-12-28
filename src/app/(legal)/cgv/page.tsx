import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Conditions générales de vente — SLY Atelier",
  description: "Conditions générales de vente de SLY Atelier : visite à domicile ou au bureau, paiement, délais de production, livraison et droit de rétractation pour les pièces sur mesure.",
};

export default function CGV() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-[70px]">
        <div className="mx-auto max-w-3xl px-6 md:px-10 py-20">
        <Link href="/" className="text-sm text-muted hover:text-ink transition-colors">← Retour à l&apos;accueil</Link>
        <h1 className="font-brand text-4xl text-ink mt-8 mb-10">Conditions générales de vente</h1>

        <div className="flex flex-col gap-8 text-sm text-muted font-light leading-relaxed">
          <section>
            <h2 className="text-ink font-medium mb-2">1. Objet</h2>
            <p>
              Les présentes conditions générales de vente régissent les commandes de pièces vestimentaires sur
              mesure (costumes, blazers, pantalons) passées auprès de SLY Atelier (Luc Gerbet, entreprise individuelle).
            </p>
          </section>

          <section>
            <h2 className="text-ink font-medium mb-2">2. Processus de commande</h2>
            <p>
              Le client configure les caractéristiques générales de sa pièce via le configurateur en ligne, puis
              demande une visite. SLY Atelier le rappelle pour fixer la date et se déplace à son domicile ou à son
              bureau, à Montpellier, Nîmes et dans un rayon d&apos;environ 45 minutes autour de Montpellier. Le tissu,
              les boutons et les mesures précises sont déterminés lors de la visite. La commande est ferme une fois
              le devis validé par le client lors de la visite.
            </p>
          </section>

          <section>
            <h2 className="text-ink font-medium mb-2">3. Prix et paiement</h2>
            <p>
              Les prix sont indiqués en euros, toutes taxes comprises. SLY Atelier ne propose qu&apos;un seul produit : le costume deux pièces
              sur mesure, avec une chemise sur mesure offerte, au prix de 699 € (575 € sur présentation d&apos;un
              code promotionnel valide). Le tissu et la coupe de la chemise offerte sont définis lors de la
              visite. Aucun paiement n&apos;est demandé en ligne : le prix est réglé lors de la visite, après
              validation des choix et des mesures.
            </p>
          </section>

          <section>
            <h2 className="text-ink font-medium mb-2">4. Droit de rétractation</h2>
            <p>
              Conformément à l&apos;article L221-28 du Code de la consommation, le droit de rétractation ne
              s&apos;applique pas aux biens confectionnés selon les spécifications du consommateur ou nettement
              personnalisés. Les pièces SLY Atelier étant fabriquées sur mesure selon les choix et mensurations du
              client, <strong className="text-ink font-medium">aucun droit de rétractation légal ne s&apos;applique</strong> une
              fois la production lancée.
            </p>
          </section>

          <section>
            <h2 className="text-ink font-medium mb-2">5. Annulation et remboursement</h2>
            <p>
              La visite et le devis sont gratuits et sans engagement : si, à l&apos;issue de la visite, le client décide
              de ne pas passer commande, rien n&apos;est dû. Si SLY Atelier se trouve dans l&apos;impossibilité d&apos;honorer une commande déjà finalisée (annulation
              par l&apos;atelier, impossibilité de produire une pièce conforme), le client est intégralement remboursé
              des sommes versées.
            </p>
          </section>

          <section>
            <h2 className="text-ink font-medium mb-2">6. Délai de livraison</h2>
            <p>
              Le délai de production et de livraison est de 4 semaines à compter de la validation des mesures
              lors de la visite.
            </p>
          </section>

          <section>
            <h2 className="text-ink font-medium mb-2">7. Contrôle qualité</h2>
            <p>
              Chaque pièce est inspectée avant expédition. Si un défaut de fabrication est constaté à la livraison,
              le client dispose de 7 jours pour le signaler par email à contact@sly-atelier.com en vue d&apos;une
              reprise ou d&apos;un remake.
            </p>
          </section>

          <section>
            <h2 className="text-ink font-medium mb-2">8. Droit applicable</h2>
            <p>Les présentes conditions sont soumises au droit français.</p>
          </section>
        </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
