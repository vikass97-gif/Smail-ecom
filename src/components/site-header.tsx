import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="COCOONELLE، الصفحة الرئيسية">
          <span className="brand-mark">c</span>
          <span className="brand-name">COCOONELLE<span>هدايا كتدفّي القلب</span></span>
        </Link>
        <nav className="main-nav" aria-label="القائمة الرئيسية">
          <Link href="/#coffrets">باقات الهدايا</Link>
          <Link href="/#histoire">الحكاية ديالنا</Link>
          <Link href="/faq">أسئلة كتهمكم</Link>
        </nav>
        <Link className="header-cta" href="/#commander">طلبو دابا <ArrowRight size={15} /></Link>
      </div>
    </header>
  );
}
