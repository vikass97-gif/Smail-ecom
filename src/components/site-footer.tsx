import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand brand-footer" href="/" aria-label="Cocoonelle, accueil">
            <span className="brand-mark">c</span>
            <span className="brand-name">COCOONELLE<span>MAISON DE DOUCEUR</span></span>
          </Link>
          <p>Des attentions choisies, des moments qui restent.</p>
        </div>
        <div className="footer-column"><span className="footer-label">Découvrir</span><Link href="/#coffrets">Nos coffrets</Link><Link href="/#histoire">La maison</Link></div>
        <div className="footer-column"><span className="footer-label">À votre service</span><Link href="/faq">Questions fréquentes</Link><Link href="/contact">Nous contacter</Link></div>
      </div>
      <div className="footer-bottom"><span>© COCOONELLE. Tous droits réservés.</span><span>Imaginé avec soin au Maroc</span></div>
    </footer>
  );
}
