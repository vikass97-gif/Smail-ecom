import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand brand-footer" href="/" aria-label="COCOONELLE، الصفحة الرئيسية">
            <span className="brand-mark">c</span>
            <span className="brand-name">COCOONELLE<span>هدايا كتدفّي القلب</span></span>
          </Link>
          <p>هدايا مختارة بكل عناية، ولحظات زوينة كتبقى فالبال.</p>
        </div>
        <div className="footer-column"><span className="footer-label">تصفحو</span><Link href="/#coffrets">باقات الهدايا</Link><Link href="/#histoire">الحكاية ديالنا</Link></div>
        <div className="footer-column"><span className="footer-label">حنا هنا باش نعاونوكم</span><Link href="/faq">أسئلة كتهمكم</Link><Link href="/contact">تاصلو بينا</Link></div>
      </div>
      <div className="footer-bottom"><span>© COCOONELLE. جميع الحقوق محفوظة.</span><span>تصمّم بكل عناية فالمغرب</span></div>
    </footer>
  );
}
