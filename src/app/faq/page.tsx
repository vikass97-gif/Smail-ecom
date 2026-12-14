import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة | COCOONELLE',
  description: 'معلومات حول أطقم الهدايا والطلب والتوصيل والدفع عند الاستلام.',
};

const QUESTIONS = [
  ['كيف يمكنني دفع ثمن الطلب؟', 'يتم الدفع عند الاستلام مباشرةً إلى عامل التوصيل.'],
  ['إلى أين يتم التوصيل؟', 'نوفر التوصيل داخل المغرب. سنتواصل معكم لتأكيد إمكانية التوصيل والمدة قبل الإرسال.'],
  ['كيف أؤكد طلبي؟', 'بعد إرسال طلبكم عبر واتساب، سيتواصل معكم فريق المتجر لتأكيد التفاصيل.'],
  ['هل يمكنني اختيار اللون؟', 'نعم، اختاروا اللون المفضل من نموذج الطلب قبل إرساله.'],
  ['ما رسوم التوصيل؟', 'تختلف الرسوم حسب الطقم. يظهر المبلغ في ملخص الطلب قبل التأكيد.'],
  ['هل يمكنني طلب أكثر من طقم؟', 'نعم، يمكنكم تعديل الكمية في ملخص الطلب.'],
];

export default function FaqPage() {
  return (
    <main className="inner-page">
      <div className="section-wrap">
        <div className="inner-page-heading">
          <p className="eyebrow">نحن هنا لمساعدتكم</p>
          <h1>الأسئلة <em>الشائعة.</em></h1>
          <p className="page-lead">إجابات تساعدكم على اختيار الطقم وتجهيز طلبكم بكل سهولة.</p>
        </div>
        <div className="inner-faq-list">
          {QUESTIONS.map(([question, answer]) => (
            <section key={question} className="inner-faq-item">
              <h2>{question}</h2>
              <p>{answer}</p>
            </section>
          ))}
        </div>
        <Link className="button button-dark" href="/#coffrets" style={{ marginTop: 32 }}>اختاروا طقم هدايا <span aria-hidden="true">←</span></Link>
      </div>
    </main>
  );
}
