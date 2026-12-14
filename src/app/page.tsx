'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowRight, Check, ChevronDown, Gift, Heart, PackageCheck, Phone, ShieldCheck, Truck } from 'lucide-react';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '';

const COLORS = [
  { name: 'Beige doré', hex: '#cbb59c' },
  { name: 'Noir profond', hex: '#292521' },
  { name: 'Rose poudré', hex: '#d8a6a3' },
];

const PACKS = [
  { id: 'douceur', name: 'Coffret Douceur', price: 249, oldPrice: 349, description: 'Chapka, gants tactiles, boîte cadeau et carte.' },
  { id: 'prestige', name: 'Coffret Prestige', price: 349, oldPrice: 499, description: 'Coffret Douceur, écharpe assortie et mini bougie.' },
  { id: 'duo', name: 'Coffret Duo', price: 449, oldPrice: 698, description: 'Deux Coffrets Douceur, avec livraison offerte.', featured: true },
];

const QUESTIONS = [
  { question: 'Comment régler ma commande ?', answer: 'Le règlement se fait à la réception, directement auprès du livreur.' },
  { question: 'Où livrez-vous ?', answer: 'La livraison est proposée au Maroc. Nous confirmons la disponibilité et le délai avec vous avant l’expédition.' },
  { question: 'Comment confirmer ma commande ?', answer: 'Après votre demande sur WhatsApp, la boutique vous contacte pour confirmer les détails.' },
  { question: 'Puis-je choisir la couleur ?', answer: 'Oui. Sélectionnez votre couleur préférée avant d’envoyer la commande.' },
];

type PackId = (typeof PACKS)[number]['id'];

export default function Home() {
  const [colorIdx, setColorIdx] = useState(0);
  const [packId, setPackId] = useState<PackId>('duo');
  const [qty, setQty] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ville, setVille] = useState('Casablanca');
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
    const normalizedPhone = phone.replace(/\D/g, '');
    if (!name.trim() || !/^(?:0[5-7]\d{8}|212[5-7]\d{8}|[5-7]\d{8})$/.test(normalizedPhone)) {
      setFormError('Vérifiez votre nom complet et votre numéro de téléphone marocain.');
      return;
    }
    if (!WHATSAPP_NUMBER) {
      setFormError('La commande en ligne sera bientôt disponible. Contactez la boutique pour commander.');
      return;
    }

    setFormError('');
    const message = [
      'Bonjour COCOONELLE, je souhaite commander :',
      '',
      `• ${pack.name} × ${qty} : ${pack.price * qty} DH`,
      `• Couleur : ${COLORS[colorIdx].name}`,
      `• Livraison : ${delivery === 0 ? 'offerte' : `${delivery} DH`}`,
      `• Total à la réception : ${total} DH`,
      '',
      `Nom : ${name.trim()}`,
      `Téléphone : ${phone.trim()}`,
      `Ville : ${ville}`,
      `Adresse : ${adresse.trim() || 'À préciser'}`,
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className="announcement-bar">
        <span>Un cadeau tout doux, livré chez vous</span>
        <span className="announcement-divider" aria-hidden="true">·</span>
        <span>Paiement à la réception</span>
      </div>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> L’art d’offrir autrement</p>
            <h1 id="hero-title">Un peu de douceur,<br /><em>beaucoup d’attention.</em></h1>
            <p className="hero-description">Des coffrets soigneusement composés pour réchauffer les journées et faire plaisir, tout simplement.</p>
            <div className="hero-actions">
              <a href="#coffrets" className="button button-dark">Découvrir les coffrets <ArrowRight size={17} /></a>
              <a href="#histoire" className="text-link">Notre promesse <ArrowDown size={15} /></a>
            </div>
            <div className="hero-note"><span className="note-mark">✳</span><span>Préparé avec soin au Maroc</span></div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <Image
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
                alt="Ambiance douce et chaleureuse, photo illustrative"
                width={900}
                height={1100}
                unoptimized
                priority
                className="hero-image"
              />
              <div className="image-caption"><span>COCOONELLE</span><span>Offrir, avec le cœur.</span></div>
            </div>
            <div className="floating-note"><Gift size={19} strokeWidth={1.5} /><span>Le plaisir<br />d’offrir</span></div>
            <div className="hero-orbit" aria-hidden="true" />
            <p className="visual-note">Photo d’ambiance — visuels produits à venir</p>
          </div>
        </section>

        <section className="benefit-strip" aria-label="Informations de commande">
          <div><Gift size={19} /><span>Emballage cadeau inclus</span></div>
          <div><Truck size={19} /><span>Livraison au Maroc</span></div>
          <div><ShieldCheck size={19} /><span>Paiement à la réception</span></div>
        </section>

        <section id="coffrets" className="collection-section section-wrap" aria-labelledby="collection-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">La collection</p>
              <h2 id="collection-title">Trois façons de faire plaisir.</h2>
            </div>
            <p>Choisissez le coffret qui correspond à votre attention. Chaque détail est pensé pour être offert.</p>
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
                  {item.featured && <span className="product-ribbon">Pour partager</span>}
                  <span className={`product-number product-number-${index + 1}`}>0{index + 1}</span>
                  <span className="product-card-top"><Gift size={23} strokeWidth={1.4} /><span>{item.featured ? 'Le duo' : 'Le coffret'}</span></span>
                  <span className="product-name">{item.name}</span>
                  <span className="product-description">{item.description}</span>
                  <span className="product-price-row"><span className="product-price">{item.price} <small>DH</small></span><s>{item.oldPrice} DH</s></span>
                  <span className="product-select">{selected ? <><Check size={16} /> Sélectionné</> : <>Choisir ce coffret <ArrowRight size={16} /></>}</span>
                </button>
              );
            })}
          </div>
          <p className="collection-footnote">Prix en dirhams marocains. Les frais de livraison sont indiqués avant la confirmation.</p>
        </section>

        <section id="histoire" className="story-section">
          <div className="story-inner section-wrap">
            <div className="story-mark"><Heart size={27} strokeWidth={1.2} /></div>
            <div className="story-copy">
              <p className="eyebrow">La promesse Cocoonelle</p>
              <h2>Le cadeau se reconnaît<br /><em>à l’attention qu’on y met.</em></h2>
              <p>Une sélection douce, une jolie présentation et une commande simple. COCOONELLE vous accompagne du choix du coffret jusqu’à sa livraison.</p>
            </div>
            <div className="story-details">
              <div><span>01</span><p>Des coffrets<br />prêts à offrir</p></div>
              <div><span>02</span><p>Une commande<br />en quelques clics</p></div>
              <div><span>03</span><p>Un paiement<br />à la réception</p></div>
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section section-wrap" aria-labelledby="faq-title">
          <div className="faq-intro">
            <p className="eyebrow">Besoin d’aide ?</p>
            <h2 id="faq-title">Quelques réponses,<br /><em>avant de choisir.</em></h2>
            <a href="/faq" className="text-link">Voir toutes les questions <ArrowRight size={15} /></a>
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
              <p className="eyebrow">Votre sélection</p>
              <h2 id="order-title">Un joli cadeau<br /><em>en quelques étapes.</em></h2>
              <p>Renseignez vos coordonnées. La boutique vous contactera pour confirmer les détails avant l’envoi.</p>
              <div className="order-assurance"><PackageCheck size={20} /><span>Vous ne payez qu’à la réception.</span></div>
            </div>

            <div className="order-form-wrap">
              <div className="order-summary">
                <div className="summary-heading"><span>Récapitulatif</span><span>{pack.name}</span></div>
                <div className="summary-line"><span>Quantité</span><div className="quantity-control"><button type="button" aria-label="Réduire la quantité" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button type="button" aria-label="Augmenter la quantité" onClick={() => setQty(qty + 1)}>+</button></div></div>
                <div className="summary-line"><span>Couleur</span><span className="color-choice">{COLORS[colorIdx].name}<span className="color-dots">{COLORS.map((color, index) => <button key={color.name} type="button" aria-label={`Choisir ${color.name}`} aria-pressed={index === colorIdx} onClick={() => setColorIdx(index)} style={{ backgroundColor: color.hex }} />)}</span></span></div>
                <div className="summary-line"><span>Livraison</span><span>{delivery === 0 ? 'Offerte' : `${delivery} DH`}</span></div>
                <div className="summary-total"><span>Total à la réception</span><strong>{total} <small>DH</small></strong></div>
              </div>

              <div className="form-fields">
                <label htmlFor="customer-name">Nom complet</label>
                <input id="customer-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Votre nom et prénom" />
                <label htmlFor="customer-phone">Téléphone</label>
                <input id="customer-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="06 00 00 00 00" />
                <div className="form-row">
                  <div><label htmlFor="customer-city">Ville</label><select id="customer-city" value={ville} onChange={(event) => setVille(event.target.value)}>{['Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Meknès', 'Tanger', 'Agadir', 'Kénitra', 'Tétouan', 'Oujda', 'Autre'].map((city) => <option key={city}>{city}</option>)}</select></div>
                  <div><label htmlFor="customer-address">Quartier</label><input id="customer-address" autoComplete="address-level3" value={adresse} onChange={(event) => setAdresse(event.target.value)} placeholder="Votre quartier" /></div>
                </div>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button type="button" onClick={orderWhatsApp} className="button button-dark order-button"><Phone size={18} /> Continuer sur WhatsApp <ArrowRight size={17} /></button>
                {!WHATSAPP_NUMBER && <p className="form-note">La commande WhatsApp sera activée prochainement.</p>}
                <p className="privacy-note">Vos informations servent uniquement à traiter et confirmer votre commande.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="mobile-order-bar"><div><span>{pack.name}</span><strong>{total} DH</strong></div><a href="#commander">Commander <ArrowRight size={16} /></a></div>
    </>
  );
}
