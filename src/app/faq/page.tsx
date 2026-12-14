import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'أجوبة على أسئلتكم | COCOONELLE',
  description: 'كلشي اللي خاصكم تعرفو على باقات الهدايا، الطلب، التوصيل والخلّاص ملي يوصلكم الطلب.',
};

const QUESTIONS = [
  ['كيفاش نقدر نخلّص؟', 'كتخلصو ملي يوصلكم الطلب، مباشرة مع مول التوصيل.'],
  ['فين كتوصّلو؟', 'كنوصلو لمدن ومناطق المغرب. غادي نتاصلو بيكم باش نأكدو واش التوصيل متوفر عندكم وشحال غادي ياخذ.'],
  ['كيفاش نأكد الطلب ديالي؟', 'من بعد ما تصيفطو الطلب فالواتساب، غادي يتاصل بيكم الفريق ديالنا باش يأكد معاكم التفاصيل.'],
  ['واش نقدر نختار اللون؟', 'إييه، اختارو اللون اللي عجبكم من فورمولير الطلب قبل ما تصيفطوه.'],
  ['شحال مصاريف التوصيل؟', 'مصاريف التوصيل كتختلف على حساب الباك، وغادي يبان ليكم الثمن فملخص الطلب قبل التأكيد.'],
  ['واش نقدر نطلب كثر من باك؟', 'إييه، بدلو العدد فملخص الطلب على حساب شحال من باك بغيتو.'],
];

export default function FaqPage() {
  return (
    <main className="inner-page">
      <div className="section-wrap">
        <div className="inner-page-heading">
          <p className="eyebrow">حنا هنا باش نعاونوكم</p>
          <h1>أسئلة <em>كتهمكم.</em></h1>
          <p className="page-lead">جمعنا ليكم الأجوبة على الأسئلة اللي كتطرحو بزاف، باش تختارو الباك وتوجدو الطلب ديالكم بكل سهولة.</p>
        </div>
        <div className="inner-faq-list">
          {QUESTIONS.map(([question, answer]) => (
            <section key={question} className="inner-faq-item">
              <h2>{question}</h2>
              <p>{answer}</p>
            </section>
          ))}
        </div>
        <Link className="button button-dark" href="/#coffrets" style={{ marginTop: 32 }}>اختارو باقة هدية <span aria-hidden="true">←</span></Link>
      </div>
    </main>
  );
}
