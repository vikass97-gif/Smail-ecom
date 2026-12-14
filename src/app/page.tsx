'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowRight, Check, ChevronDown, Gift, Heart, PackageCheck, Phone, ShieldCheck, Truck } from 'lucide-react';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '';

const COLORS = [
  { name: 'بيج ذهبي', hex: '#cbb59c' },
  { name: 'كحل أنيق', hex: '#292521' },
  { name: 'وردي هادئ', hex: '#d8a6a3' },
];

const PACKS = [
  { id: 'douceur', name: 'باك الدفا', price: 249, oldPrice: 349, description: 'قبعة ديال الشتا، كوانتات ديال التليفون، علبة هدية وكارط زوينة.' },
  { id: 'prestige', name: 'باك الأناقة', price: 349, oldPrice: 499, description: 'باك الدفا مع شال لايق عليه وشمعة صغيرة.' },
  { id: 'duo', name: 'باك جوج', price: 449, oldPrice: 698, description: 'جوج باكات ديال الدفا، والتوصيل علينا.', featured: true },
];

const QUESTIONS = [
  { question: 'كيفاش نقدر نخلّص؟', answer: 'الخلّاص كيكون ملي يوصلكم الطلب، مباشرة مع مول التوصيل.' },
  { question: 'فين كتوصّلو؟', answer: 'كنوصلو لمدن ومناطق المغرب. غادي نتاصلو بيكم باش نأكدو ليكم واش التوصيل متوفر وشحال غادي ياخذ.' },
  { question: 'كيفاش نأكد الطلب ديالي؟', answer: 'من بعد ما تصيفطو الطلب فالواتساب، غادي يتاصل بيكم الفريق ديالنا باش يأكد معاكم التفاصيل.' },
  { question: 'واش نقدر نختار اللون؟', answer: 'إييه، اختارو اللون اللي عجبكم من فورمولير الطلب قبل ما تصيفطوه.' },
];

type PackId = (typeof PACKS)[number]['id'];

export default function Home() {
  const [colorIdx, setColorIdx] = useState(0);
  const [packId, setPackId] = useState<PackId>('duo');
  const [qty, setQty] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ville, setVille] = useState('الدار البيضاء');
  const [adresse, setAdresse] = useState('');
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [formError, setFormError] = useState('');

  const pack = PACKS.find((item) => item.id === packId) ?? PACKS[2];
  const delivery = pack.id === 'duo' ? 0 : 29;
  const total = pack.price * qty + delivery;

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#commander') {
      document.getElementById('commander')?.scrollIntoView();
    }
  }, []);

  const orderWhatsApp = () => {
    const normalizedPhone = phone
      .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
      .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
      .replace(/\D/g, '');
    if (!name.trim() || !/^(?:0[5-7]\d{8}|212[5-7]\d{8}|[5-7]\d{8})$/.test(normalizedPhone)) {
      setFormError('عافاكم تأكدو من الاسم الكامل ورقم الهاتف المغربي.');
      return;
    }
    if (!WHATSAPP_NUMBER) {
      setFormError('الطلب فالواتساب مازال ما تفعلش. تاصلو بينا باش نكملو معاكم الطلب.');
      return;
    }

    setFormError('');
    const message = [
      'السلام عليكم COCOONELLE، بغيت نطلب:',
      '',
      `• ${pack.name} × ${qty}: ${pack.price * qty} درهم`,
      `• اللون: ${COLORS[colorIdx].name}`,
      `• التوصيل: ${delivery === 0 ? 'علينا' : `${delivery} درهم`}`,
      `• المجموع ملي يوصلني: ${total} درهم`,
      '',
      `الاسم: ${name.trim()}`,
      `الهاتف: ${phone.trim()}`,
      `المدينة: ${ville}`,
      `الحي: ${adresse.trim() || 'نحددو من بعد'}`,
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className="announcement-bar">
        <span>هدية زوينة حتى لباب الدار</span>
        <span className="announcement-divider" aria-hidden="true">·</span>
        <span>الخلّاص ملي يوصلكم الطلب</span>
      </div>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> الهدية اللي كتقول كلشي</p>
            <h1 id="hero-title">فرّحو الناس لعزاز<br /><em>بلحظات كتدفّي القلب.</em></h1>
            <p className="hero-description">باقات هدايا مختارة بعناية، باش تزيد أيامكم دفء وفرحة بلا تعقيد.</p>
            <div className="hero-actions">
              <a href="#coffrets" className="button button-dark">شوفو باقات الهدايا <ArrowRight size={17} /></a>
              <a href="#histoire" className="text-link">الحكاية ديالنا <ArrowDown size={15} /></a>
            </div>
            <div className="hero-note"><span className="note-mark">✳</span><span>كنوجدو كل هدية بعناية فالمغرب</span></div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <Image
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
                alt="أجواء دافئة، صورة للتوضيح"
                width={900}
                height={1100}
                unoptimized
                priority
                className="hero-image"
              />
              <div className="image-caption"><span>COCOONELLE</span><span>هدية من القلب</span></div>
            </div>
            <div className="floating-note"><Gift size={19} strokeWidth={1.5} /><span>فرحة<br />الهدية</span></div>
            <div className="hero-orbit" aria-hidden="true" />
            <p className="visual-note">صورة للتوضيح — تصاور المنتوجات غادي نزيدوهم قريب</p>
          </div>
        </section>

        <section className="benefit-strip" aria-label="معلومات الطلب">
          <div><Gift size={19} /><span>تغليف زوين للهدايا</span></div>
          <div><Truck size={19} /><span>التوصيل لجميع أنحاء المغرب</span></div>
          <div><ShieldCheck size={19} /><span>الخلّاص ملي يوصلكم الطلب</span></div>
        </section>

        <section id="coffrets" className="collection-section section-wrap" aria-labelledby="collection-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">باقاتنا</p>
              <h2 id="collection-title">ثلاث باقات، وفرحة وحدة كبيرة.</h2>
            </div>
            <p>اختارو الباقة اللي كتعبر على محبتكم. كل تفصيلة فيها وجدناها باش تهديوها بكل فرحة.</p>
          </div>

          <div className="product-grid">
            {PACKS.map((item, index) => {
              const selected = item.id === packId;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`product-card ${item.featured ? 'product-card-featured' : ''} ${selected ? 'product-card-selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setPackId(item.id)}
                >
                  {item.featured && <span className="product-ribbon">فرحة بجوج</span>}
                  <span className={`product-number product-number-${index + 1}`}>0{index + 1}</span>
                  <span className="product-card-top"><Gift size={23} strokeWidth={1.4} /><span>{item.featured ? 'باك بجوج' : 'باك هدية'}</span></span>
                  <span className="product-name">{item.name}</span>
                  <span className="product-description">{item.description}</span>
                  <span className="product-price-row"><span className="product-price" dir="rtl">{item.price} <small>درهم</small></span><s>{item.oldPrice} درهم</s></span>
                  <span className="product-select">{selected ? <><Check size={16} /> اخترتو هاد الباك</> : <>اختارو هاد الباك <ArrowRight size={16} /></>}</span>
                </button>
              );
            })}
          </div>
          <p className="collection-footnote">الثمن بالدرهم المغربي. مصاريف التوصيل كيبانو ليكم قبل تأكيد الطلب.</p>
        </section>

        <section id="histoire" className="story-section">
          <div className="story-inner section-wrap">
            <div className="story-mark"><Heart size={27} strokeWidth={1.2} /></div>
            <div className="story-copy">
              <p className="eyebrow">الوعد ديال COCOONELLE</p>
              <h2>الهدية الزوينة كتبان<br /><em>فالتفاصيل الصغيرة.</em></h2>
              <p>اختيارات زوينة، تغليف أنيق وطلب ساهل. حنا معاكم من نهار تختارو الباك حتى يوصل لعزازكم.</p>
            </div>
            <div className="story-details">
              <div><span>٠١</span><p>باقات واجدة<br />باش تهديوها</p></div>
              <div><span>٠٢</span><p>طلب ساهل<br />بخطوات قليلة</p></div>
              <div><span>٠٣</span><p>الخلّاص<br />ملي يوصلكم الطلب</p></div>
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section section-wrap" aria-labelledby="faq-title">
          <div className="faq-intro">
            <p className="eyebrow">باغيين شي توضيح؟</p>
            <h2 id="faq-title">أجوبة سريعة،<br /><em>قبل ما تختارو.</em></h2>
            <a href="/faq" className="text-link">شوفو جميع الأجوبة <ArrowRight size={15} /></a>
          </div>
          <div className="faq-list">
            {QUESTIONS.slice(0, 3).map((item, index) => (
              <div key={item.question} className={`faq-item ${faqOpen === index ? 'faq-item-open' : ''}`}>
                <button type="button" aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? null : index)}>
                  <span>{item.question}</span><ChevronDown size={18} />
                </button>
                {faqOpen === index && <p>{item.answer}</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="commander" className="order-section" aria-labelledby="order-title">
          <div className="order-card section-wrap">
            <div className="order-intro">
              <p className="eyebrow">طلبكم</p>
              <h2 id="order-title">الهدية واجدة،<br /><em>والطلب ساهل.</em></h2>
              <p>عمّرو المعلومات ديالكم، وغادي نتاصلو بيكم باش نأكدو الطلب قبل ما نصيفطوه.</p>
              <div className="order-assurance"><PackageCheck size={20} /><span>كتخلصو غير ملي يوصلكم الطلب.</span></div>
            </div>

            <div className="order-form-wrap">
              <div className="order-summary">
                <div className="summary-heading"><span>تفاصيل الطلب</span><span>{pack.name}</span></div>
                <div className="summary-line"><span>العدد</span><div className="quantity-control"><button type="button" aria-label="نقصو العدد" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button type="button" aria-label="زيدو العدد" onClick={() => setQty(qty + 1)}>+</button></div></div>
                <div className="summary-line"><span>اللون</span><span className="color-choice">{COLORS[colorIdx].name}<span className="color-dots">{COLORS.map((color, index) => <button key={color.name} type="button" aria-label={`اختيار اللون ${color.name}`} aria-pressed={index === colorIdx} onClick={() => setColorIdx(index)} style={{ backgroundColor: color.hex }} />)}</span></span></div>
                <div className="summary-line"><span>التوصيل</span><span>{delivery === 0 ? 'علينا' : `${delivery} درهم`}</span></div>
                <div className="summary-total"><span>المجموع ملي يوصل الطلب</span><strong>{total} <small>درهم</small></strong></div>
              </div>

              <div className="form-fields">
                <label htmlFor="customer-name">الاسم الكامل</label>
                <input id="customer-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="الاسم الكامل" />
                <label htmlFor="customer-phone">رقم التليفون</label>
                <input id="customer-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="06 00 00 00 00" />
                <div className="form-row">
                  <div><label htmlFor="customer-city">المدينة</label><select id="customer-city" value={ville} onChange={(event) => setVille(event.target.value)}>{['الدار البيضاء', 'الرباط', 'مراكش', 'فاس', 'مكناس', 'طنجة', 'أكادير', 'القنيطرة', 'تطوان', 'وجدة', 'مدينة أخرى'].map((city) => <option key={city}>{city}</option>)}</select></div>
                  <div><label htmlFor="customer-address">الحي</label><input id="customer-address" autoComplete="address-level3" value={adresse} onChange={(event) => setAdresse(event.target.value)} placeholder="الحي اللي ساكنين فيه" /></div>
                </div>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button type="button" onClick={orderWhatsApp} className="button button-dark order-button"><Phone size={18} /> كملو الطلب فالواتساب <ArrowRight size={17} /></button>
                {!WHATSAPP_NUMBER && <p className="form-note">الطلب فالواتساب غادي يتفعل قريب. تاصلو بينا باش نعاونوكم.</p>}
                <p className="privacy-note">المعلومات ديالكم كنستعملوها غير باش نعالجو الطلب ونأكدو معاكم.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="mobile-order-bar"><div><span>{pack.name}</span><strong>{total} درهم</strong></div><a href="#commander">طلبو دابا <ArrowRight size={16} /></a></div>
    </>
  );
}
