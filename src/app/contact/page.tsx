import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Gift } from 'lucide-react';

export const metadata: Metadata = {
  title: 'تاصلو بينا | COCOONELLE',
  description: 'عندكم شي سؤال على الطلب ولا باقات الهدايا؟ تاصلو بفريق COCOONELLE.',
};

export default function ContactPage() {
  return (
    <main className="inner-page">
      <div className="section-wrap">
        <div className="inner-page-heading">
          <p className="eyebrow">مرحبا، حنا هنا ليكم</p>
          <h1>عندكم شي سؤال على <em>الهدية ديالكم؟</em></h1>
          <p className="page-lead">باغيين تعرفو شي حاجة على الباقات ولا الطلب ديالكم؟ تاصلو بينا، وغادي نكونو فرحانين نعاونوكم.</p>
        </div>
        <section className="contact-panel">
          <div>
            <h2>واجدين تختارو هديتكم؟</h2>
            <p>اختارو الباقة اللي عجباتكم وعمّرو المعلومات ديالكم. غادي يتاصل بيكم الفريق ديالنا باش يأكد الطلب.</p>
          </div>
          <Link href="/#commander" className="button button-dark"><Gift size={17} /> بداو الطلب ديالكم <ArrowRight size={16} /></Link>
        </section>
      </div>
    </main>
  );
}
