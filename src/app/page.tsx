'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowRight, Check, ChevronDown, Gift, Heart, PackageCheck, Phone, ShieldCheck, Truck } from 'lucide-react';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '';

const COLORS = [
  { name: 'بيج ذهبي', hex: '#cbb59c' },
  { name: 'أسود أنيق', hex: '#292521' },
  { name: 'وردي بودري', hex: '#d8a6a3' },
];

const PACKS = [
  { id: 'douceur', name: 'طقم النعومة', price: 249, oldPrice: 349, description: 'قبعة شتوية، قفازات تعمل باللمس، علبة هدية وبطاقة.' },
  { id: 'prestige', name: 'الطقم الفاخر', price: 349, oldPrice: 499, description: 'طقم النعومة مع وشاح متناسق وشمعة صغيرة.' },
  { id: 'duo', name: 'طقم الثنائي', price: 449, oldPrice: 698, description: 'طقما نعومة، مع توصيل مجاني.', featured: true },
];

const QUESTIONS = [
  { question: 'كيف يمكنني دفع ثمن الطلب؟', answer: 'يتم الدفع عند الاستلام مباشرةً إلى عامل التوصيل.' },
  { question: 'إلى أين يتم التوصيل؟', answer: 'نوفر التوصيل داخل المغرب. سنتواصل معكم لتأكيد إمكانية التوصيل والمدة قبل الإرسال.' },
  { question: 'كيف أؤكد طلبي؟', answer: 'بعد إرسال طلبكم عبر واتساب، سيتواصل معكم فريق المتجر لتأكيد التفاصيل.' },
  { question: 'هل يمكنني اختيار اللون؟', answer: 'نعم، يمكنكم اختيار اللون المفضل قبل إرسال الطلب.' },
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
      setFormError('يرجى التحقق من الاسم الكامل ورقم الهاتف المغربي.');
      return;
    }
    if (!WHATSAPP_NUMBER) {
      setFormError('الطلب عبر واتساب غير متاح حالياً. يرجى التواصل مع المتجر لإتمام طلبكم.');
      return;
    }

    setFormError('');
    const message = [
      'السلام عليكم COCOONELLE، أود طلب:',
      '',
      `• ${pack.name} × ${qty}: ${pack.price * qty} درهم`,
      `• اللون: ${COLORS[colorIdx].name}`,
      `• التوصيل: ${delivery === 0 ? 'مجاني' : `${delivery} درهم`}`,
      `• الإجمالي عند الاستلام: ${total} درهم`,
      '',
      `الاسم: ${name.trim()}`,
      `الهاتف: ${phone.trim()}`,
      `المدينة: ${ville}`,
      `الحي: ${adresse.trim() || 'سيتم تحديده لاحقاً'}`,
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className="announcement-bar">
        <span>هدية دافئة تصلكم حتى باب المنزل</span>
        <span className="announcement-divider" aria-hidden="true">·</span>
        <span>الدفع عند الاستلام</span>
      </div>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> فنّ الإهداء بأسلوب مختلف</p>
            <h1 id="hero-title">امنحوا أحباءكم<br /><em>لحظات من الدفء.</em></h1>
            <p className="hero-description">أطقم هدايا مختارة بعناية لتمنح أيامكم دفئاً ولحظات جميلة ببساطة.</p>
            <div className="hero-actions">
              <a href="#coffrets" className="button button-dark">اكتشفوا أطقم الهدايا <ArrowRight size={17} /></a>
              <a href="#histoire" className="text-link">رؤيتنا <ArrowDown size={15} /></a>
            </div>
            <div className="hero-note"><span className="note-mark">✳</span><span>يُحضّر بعناية في المغرب</span></div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <Image
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
                alt="أجواء دافئة، صورة توضيحية"
                width={900}
                height={1100}
                unoptimized
                priority
                className="hero-image"
              />
              <div className="image-caption"><span>COCOONELLE</span><span>هدية من القلب</span></div>
            </div>
            <div className="floating-note"><Gift size={19} strokeWidth={1.5} /><span>متعة<br />الإهداء</span></div>
            <div className="hero-orbit" aria-hidden="true" />
            <p className="visual-note">صورة توضيحية — ستُضاف صور المنتجات قريباً</p>
          </div>
        </section>

        <section className="benefit-strip" aria-label="معلومات الطلب">
          <div><Gift size={19} /><span>تغليف هدايا أنيق</span></div>
          <div><Truck size={19} /><span>التوصيل داخل المغرب</span></div>
          <div><ShieldCheck size={19} /><span>الدفع عند الاستلام</span></div>
        </section>

        <section id="coffrets" className="collection-section section-wrap" aria-labelledby="collection-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">المجموعة</p>
              <h2 id="collection-title">ثلاث طرق لإسعاد من تحبون.</h2>
            </div>
            <p>اختاروا الطقم الذي يعبّر عن محبتكم. تفاصيل كل هدية صُممت لتُقدّم بكل أناقة.</p>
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
                  {item.featured && <span className="product-ribbon">هدية لشخصين</span>}
                  <span className={`product-number product-number-${index + 1}`}>0{index + 1}</span>
                  <span className="product-card-top"><Gift size={23} strokeWidth={1.4} /><span>{item.featured ? 'الثنائي' : 'طقم هدايا'}</span></span>
                  <span className="product-name">{item.name}</span>
                  <span className="product-description">{item.description}</span>
                  <span className="product-price-row"><span className="product-price" dir="rtl">{item.price} <small>درهم</small></span><s>{item.oldPrice} درهم</s></span>
                  <span className="product-select">{selected ? <><Check size={16} /> تم الاختيار</> : <>اختاروا هذا الطقم <ArrowRight size={16} /></>}</span>
                </button>
              );
            })}
          </div>
          <p className="collection-footnote">الأسعار بالدرهم المغربي. تظهر رسوم التوصيل قبل تأكيد الطلب.</p>
        </section>

        <section id="histoire" className="story-section">
          <div className="story-inner section-wrap">
            <div className="story-mark"><Heart size={27} strokeWidth={1.2} /></div>
            <div className="story-copy">
              <p className="eyebrow">وعد COCOONELLE</p>
              <h2>جمال الهدية يبدأ<br /><em>من الاهتمام بتفاصيلها.</em></h2>
              <p>اختيارات ناعمة، وتغليف أنيق، وطلب بسيط. ترافقكم COCOONELLE من اختيار الطقم حتى وصوله إلى أحبائكم.</p>
            </div>
            <div className="story-details">
              <div><span>٠١</span><p>أطقم جاهزة<br />للإهداء</p></div>
              <div><span>٠٢</span><p>طلب سهل<br />بخطوات بسيطة</p></div>
              <div><span>٠٣</span><p>الدفع<br />عند الاستلام</p></div>
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section section-wrap" aria-labelledby="faq-title">
          <div className="faq-intro">
            <p className="eyebrow">هل تحتاجون إلى مساعدة؟</p>
            <h2 id="faq-title">إجابات سريعة،<br /><em>قبل اختياركم.</em></h2>
            <a href="/faq" className="text-link">عرض جميع الأسئلة <ArrowRight size={15} /></a>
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
              <p className="eyebrow">اختياركم</p>
              <h2 id="order-title">هدية جميلة،<br /><em>بخطوات بسيطة.</em></h2>
              <p>أدخلوا بياناتكم، وسنتواصل معكم لتأكيد التفاصيل قبل إرسال الطلب.</p>
              <div className="order-assurance"><PackageCheck size={20} /><span>الدفع عند الاستلام فقط.</span></div>
            </div>

            <div className="order-form-wrap">
              <div className="order-summary">
                <div className="summary-heading"><span>ملخص الطلب</span><span>{pack.name}</span></div>
                <div className="summary-line"><span>الكمية</span><div className="quantity-control"><button type="button" aria-label="تقليل الكمية" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button type="button" aria-label="زيادة الكمية" onClick={() => setQty(qty + 1)}>+</button></div></div>
                <div className="summary-line"><span>اللون</span><span className="color-choice">{COLORS[colorIdx].name}<span className="color-dots">{COLORS.map((color, index) => <button key={color.name} type="button" aria-label={`اختيار اللون ${color.name}`} aria-pressed={index === colorIdx} onClick={() => setColorIdx(index)} style={{ backgroundColor: color.hex }} />)}</span></span></div>
                <div className="summary-line"><span>التوصيل</span><span>{delivery === 0 ? 'مجاني' : `${delivery} درهم`}</span></div>
                <div className="summary-total"><span>الإجمالي عند الاستلام</span><strong>{total} <small>درهم</small></strong></div>
              </div>

              <div className="form-fields">
                <label htmlFor="customer-name">الاسم الكامل</label>
                <input id="customer-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="الاسم والنسب" />
                <label htmlFor="customer-phone">رقم الهاتف</label>
                <input id="customer-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="06 00 00 00 00" />
                <div className="form-row">
                  <div><label htmlFor="customer-city">المدينة</label><select id="customer-city" value={ville} onChange={(event) => setVille(event.target.value)}>{['الدار البيضاء', 'الرباط', 'مراكش', 'فاس', 'مكناس', 'طنجة', 'أكادير', 'القنيطرة', 'تطوان', 'وجدة', 'مدينة أخرى'].map((city) => <option key={city}>{city}</option>)}</select></div>
                  <div><label htmlFor="customer-address">الحي</label><input id="customer-address" autoComplete="address-level3" value={adresse} onChange={(event) => setAdresse(event.target.value)} placeholder="اسم الحي" /></div>
                </div>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button type="button" onClick={orderWhatsApp} className="button button-dark order-button"><Phone size={18} /> متابعة الطلب عبر واتساب <ArrowRight size={17} /></button>
                {!WHATSAPP_NUMBER && <p className="form-note">سيتم تفعيل الطلب عبر واتساب قريباً.</p>}
                <p className="privacy-note">تُستخدم بياناتكم لمعالجة الطلب وتأكيده فقط.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="mobile-order-bar"><div><span>{pack.name}</span><strong>{total} درهم</strong></div><a href="#commander">اطلبوا الآن <ArrowRight size={16} /></a></div>
    </>
  );
}
