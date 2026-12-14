import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Gift } from 'lucide-react';

export const metadata: Metadata = {
  title: 'تواصلوا معنا | COCOONELLE',
  description: 'تواصلوا مع COCOONELLE للاستفسار عن طلبكم أو أطقم الهدايا.',
};

export default function ContactPage() {
  return (
    <main className="inner-page">
      <div className="section-wrap">
        <div className="inner-page-heading">
          <p className="eyebrow">يسعدنا تواصلكم</p>
          <h1>لنتحدث عن <em>هديتكم.</em></h1>
          <p className="page-lead">هل لديكم استفسار حول أحد الأطقم أو طلبكم؟ يسعدنا مساعدتكم.</p>
        </div>
        <section className="contact-panel">
          <div>
            <h2>هل تودون تجهيز هدية؟</h2>
            <p>اختاروا طقم الهدايا وأدخلوا بياناتكم. سيتواصل معكم المتجر لتأكيد تفاصيل الطلب.</p>
          </div>
          <Link href="/#commander" className="button button-dark"><Gift size={17} /> ابدأوا طلبكم <ArrowRight size={16} /></Link>
        </section>
      </div>
    </main>
  );
}
