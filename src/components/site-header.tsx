import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="COCOONELLE، الصفحة الرئيسية">
          <span className="brand-mark">c</span>
          <span className="brand-name">COCOONELLE<span>بيت الهدايا الدافئة</span></span>
        </Link>
        <nav className="main-nav" aria-label="القائمة الرئيسية">
          <Link href="/#coffrets">أطقم الهدايا</Link>
          <Link href="/#histoire">قصتنا</Link>
          <Link href="/faq">الأسئلة الشائعة</Link>
        </nav>
        <Link className="header-cta" href="/#commander">اطلبوا الآن <ArrowRight size={15} /></Link>
      </div>
    </header>
  );
}
