import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Cocoonelle, accueil">
          <span className="brand-mark">c</span>
          <span className="brand-name">COCOONELLE<span>MAISON DE DOUCEUR</span></span>
        </Link>
        <nav className="main-nav" aria-label="Navigation principale">
          <Link href="/#coffrets">Nos coffrets</Link>
          <Link href="/#histoire">La maison</Link>
          <Link href="/faq">Questions fréquentes</Link>
        </nav>
        <Link className="header-cta" href="/#commander">Commander <ArrowRight size={15} /></Link>
      </div>
    </header>
  );
}
