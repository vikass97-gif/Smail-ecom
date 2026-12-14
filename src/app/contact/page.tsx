import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Gift } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact | COCOONELLE',
  description: 'Contactez COCOONELLE au sujet de votre commande ou de nos coffrets cadeaux.',
};

export default function ContactPage() {
  return (
    <main className="inner-page">
      <div className="section-wrap">
        <div className="inner-page-heading">
          <p className="eyebrow">Nous sommes là pour vous</p>
          <h1>Parlons de votre <em>cadeau.</em></h1>
          <p className="page-lead">Une question sur un coffret ou votre commande ? Nous vous répondrons avec plaisir.</p>
        </div>
        <section className="contact-panel">
          <div>
            <h2>Une attention à préparer ?</h2>
            <p>Pour une commande, choisissez votre coffret et laissez vos coordonnées. La boutique vous contactera afin de confirmer les détails.</p>
          </div>
          <Link href="/#commander" className="button button-dark"><Gift size={17} /> Préparer ma commande <ArrowRight size={16} /></Link>
        </section>
      </div>
    </main>
  );
}
