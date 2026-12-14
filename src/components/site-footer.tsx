import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand brand-footer" href="/" aria-label="COCOONELLE، الصفحة الرئيسية">
            <span className="brand-mark">c</span>
            <span className="brand-name">COCOONELLE<span>بيت الهدايا الدافئة</span></span>
          </Link>
          <p>هدايا مختارة بعناية، ولحظات تبقى في الذاكرة.</p>
        </div>
        <div className="footer-column"><span className="footer-label">اكتشفوا</span><Link href="/#coffrets">أطقم الهدايا</Link><Link href="/#histoire">قصتنا</Link></div>
        <div className="footer-column"><span className="footer-label">في خدمتكم</span><Link href="/faq">الأسئلة الشائعة</Link><Link href="/contact">تواصلوا معنا</Link></div>
      </div>
      <div className="footer-bottom"><span>© COCOONELLE. جميع الحقوق محفوظة.</span><span>صُمّم بعناية في المغرب</span></div>
    </footer>
  );
}
