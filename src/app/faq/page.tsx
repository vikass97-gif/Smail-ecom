import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Questions fréquentes | COCOONELLE',
  description: 'Informations sur les coffrets, la commande, la livraison et le paiement à la réception.',
};

const QUESTIONS = [
  ['Comment régler ma commande ?', 'Le règlement se fait à la réception, directement auprès du livreur.'],
  ['Où livrez-vous ?', 'La livraison est proposée au Maroc. Nous confirmons la disponibilité et le délai avec vous avant l’expédition.'],
  ['Comment confirmer ma commande ?', 'Après votre demande sur WhatsApp, la boutique vous contacte pour confirmer les détails.'],
  ['Puis-je choisir la couleur ?', 'Oui. Choisissez la couleur de votre coffret dans le formulaire avant d’envoyer votre demande.'],
  ['Quels sont les frais de livraison ?', 'Les frais dépendent du coffret choisi. Le montant est affiché dans le récapitulatif avant la confirmation.'],
  ['Puis-je commander plusieurs coffrets ?', 'Oui. Modifiez la quantité dans le récapitulatif de commande.'],
];

export default function FaqPage() {
  return (
    <main className="inner-page">
      <div className="section-wrap">
        <div className="inner-page-heading">
          <p className="eyebrow">À votre écoute</p>
          <h1>Questions <em>fréquentes.</em></h1>
          <p className="page-lead">Les informations utiles pour choisir votre coffret et préparer votre commande.</p>
        </div>
        <div className="inner-faq-list">
          {QUESTIONS.map(([question, answer]) => (
            <section key={question} className="inner-faq-item">
              <h2>{question}</h2>
              <p>{answer}</p>
            </section>
          ))}
        </div>
        <Link className="button button-dark" href="/#coffrets" style={{ marginTop: 32 }}>Choisir un coffret <span aria-hidden="true">→</span></Link>
      </div>
    </main>
  );
}
