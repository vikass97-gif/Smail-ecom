'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Gift, Truck, ShieldCheck, Phone, Check, ChevronDown } from 'lucide-react';

// Set NEXT_PUBLIC_WHATSAPP_NUMBER to the store number with country code and no + sign.
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '';

// 🖼️ PLACEHOLDERS - Remplace ces liens par /images/ta-photo.jpg quand tu les auras
const COLORS = [
  {
    name: "Beige Doré",
    hex: "#E8DCCF",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Noir Chic",
    hex: "#1a1a1a",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Rose Poudré",
    hex: "#E8B4B8",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
  }
];

const PACKS = [
  { id: 0, name: "COFFRET DOUCEUR", price: 249, old: 349, desc: "Chapka + Gants + Boîte cadeau + Carte Noël" },
  { id: 1, name: "COFFRET DUO", price: 449, old: 698, desc: "2x Douceur + Paquet cadeau OFFERT + Livraison OFFERTE", badge: "BEST-SELLER -36%" },
  { id: 2, name: "COFFRET PRESTIGE", price: 349, old: 499, desc: "Douceur + Écharpe assortie + Mini bougie" },
];

const VILLES = ["Casablanca","Rabat","Marrakech","Fès","Meknès","Tanger","Agadir","Kénitra","Tétouan","Oujda","Autre"];

export default function Home() {
  const [colorIdx, setColorIdx] = useState(0);
  const [packId, setPackId] = useState(1);
  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [ville, setVille] = useState("Casablanca");
  const [adresse, setAdresse] = useState("");
  const [daysLeft, setDaysLeft] = useState(10);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  useEffect(() => {
    const updateCountdown = () => {
      const deadline = new Date('2026-12-24T00:00:00').getTime();
      setDaysLeft(Math.max(0, Math.ceil((deadline - Date.now()) / 86400000)));
    };
    const initialUpdate = window.setTimeout(updateCountdown, 0);
    const interval = window.setInterval(updateCountdown, 60000);
    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, []);

  const pack = PACKS.find(p => p.id === packId)!;
  const livraison = pack.id === 1 ? 0 : 29;
  const total = pack.price * qty + livraison;

  const orderWhatsApp = () => {
    if (!WHATSAPP_NUMBER) {
      alert('La commande WhatsApp n’est pas encore configurée. Contactez la boutique directement.');
      return;
    }
    const normalizedPhone = phone.replace(/\D/g, '');
    if (!name.trim() || !/^(?:0[5-7]\d{8}|212[5-7]\d{8}|[5-7]\d{8})$/.test(normalizedPhone)) {
      alert('Saisissez votre nom complet et un numéro de téléphone marocain valide.');
      return;
    }
    const msg = [
      "Salam COCOONELLE 🎁", "", "Bghit ncommander:",
      `📦 Pack: ${pack.name} - ${pack.price} DH`,
      `🎨 Couleur: ${COLORS[colorIdx].name}`, `🔢 Quantité: ${qty}`,
      `🚚 Livraison: ${livraison === 0 ? "OFFERTE" : `${livraison} DH`}`,
      `💰 Total: ${total} DH COD`, "", `👤 Nom: ${name.trim()}`,
      `📞 Tél: ${phone.trim()}`, `📍 Ville: ${ville}`, `🏠 Adresse: ${adresse.trim() || "À préciser"}`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <div className="bg-[#A63E2F] text-white text-center text-[13px] md:text-sm py-2 px-4 font-medium">
        🎁 PAQUET CADEAU OFFERT + الدفع عند الاستلام - Commande 9bel Noël ({daysLeft}j restants)
      </div>

      <header className="sticky top-0 bg-[#F9F5EF]/95 backdrop-blur border-b border-[#C9A27A]/30 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <div className="text-xl md:text-2xl tracking-[0.2em] font-bold">COCOONELLE</div>
          <div className="hidden md:block text-sm">Coffrets cadeaux au Maroc</div>
          <a href="#commander" className="bg-[#2B2118] text-white px-5 py-2 rounded-full text-sm font-bold">COMMANDER 🎁</a>
        </div>
      </header>

      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 p-4 md:p-6 items-start">
        <div>
          <div className="relative">
            {packId === 1 && <span className="absolute top-4 left-4 bg-[#A63E2F] text-white text-xs font-bold px-3 py-1 rounded-full z-10">-36% + LIVRAISON OFFERTE</span>}
            <Image src={COLORS[colorIdx].image} alt={`Photo illustrative, couleur ${COLORS[colorIdx].name}`} width={800} height={1000} unoptimized priority className="rounded-3xl shadow-xl w-full object-cover aspect-[4/5] bg-[#E8DCCF]" />
          </div>
          <div className="flex gap-3 mt-3">
            {COLORS.map((c, i) => (
              <button key={c.name} type="button" onClick={() => setColorIdx(i)} aria-label={`Choisir la couleur ${c.name}`} aria-pressed={i === colorIdx} className={`rounded-xl border-2 ${i===colorIdx ? "border-[#A63E2F]" : "border-transparent opacity-70"}`}>
                <Image src={c.image} alt="" width={80} height={96} unoptimized className="w-20 h-24 object-cover rounded-lg" />
              </button>
            ))}
          </div>
          <p className="text-xs opacity-60 mt-2 text-center">Photos illustratives à remplacer par les photos réelles des produits.</p>
        </div>

        <div>
          <h1 className="text-4xl md:text-5xl leading-[1.1] mt-2">Le cadeau qu&apos;elle va adorer ouvrir</h1>
          <p className="mt-3 opacity-80">Chapka ultra-douce + gants tactiles, livrés en <b>coffret prêt à offrir</b> partout au Maroc.</p>

          <div className="mt-5">
            <p className="font-bold text-sm mb-2">1. CHOISIS TA COULEUR : {COLORS[colorIdx].name}</p>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c,i)=>(
                <button key={i} onClick={()=>setColorIdx(i)} className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm ${i===colorIdx ? "bg-[#2B2118] text-white" : "bg-white"}`}>
                  <span className="w-4 h-4 rounded-full border" style={{background:c.hex}}></span>{c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="font-bold text-sm mb-2">2. CHOISIS TON PACK :</p>
            <div className="space-y-3">
              {PACKS.map(p=>(
                <button type="button" key={p.id} onClick={()=>setPackId(p.id)} aria-pressed={packId===p.id} className={`w-full text-left cursor-pointer border rounded-2xl p-4 bg-white relative ${packId===p.id ? "border-[#A63E2F] ring-2 ring-[#A63E2F]/20" : "border-[#C9A27A]/40"}`}>
                  {p.badge && <span className="absolute -top-3 right-4 bg-[#A63E2F] text-white text-[11px] px-2 py-0.5 rounded-full">{p.badge}</span>}
                  <div className="flex justify-between font-bold"><span>{p.name}</span><span>{p.price} DH <s className="text-red-800 font-normal text-sm">{p.old} DH</s></span></div>
                  <p className="text-sm opacity-70">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5 text-xs text-center font-medium">
            <div className="bg-white rounded-xl p-3 border"><Gift className="mx-auto mb-1" size={20}/>Paquet Offert</div>
            <div className="bg-white rounded-xl p-3 border"><Truck className="mx-auto mb-1" size={20}/>COD 24-48h</div>
            <div className="bg-white rounded-xl p-3 border"><ShieldCheck className="mx-auto mb-1" size={20}/>Satisfait ou remboursé</div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-3xl text-center mb-6">Questions fréquentes</h2>
        <div className="space-y-3">
          {[
            ["Comment payer ma commande ?", "Le paiement se fait à la livraison, directement au livreur (paiement à la réception)."],
            ["Quels sont les délais de livraison ?", "Le délai dépend de votre ville. Nous vous confirmons le délai par téléphone avant l’expédition."],
            ["Comment confirmer ma commande ?", "Après l’envoi de votre demande sur WhatsApp, notre équipe vous contacte pour confirmer les détails."],
          ].map(([question, answer], index) => (
            <div key={question} className="rounded-2xl border border-[#C9A27A]/40 bg-white">
              <button type="button" className="flex w-full items-center justify-between gap-4 p-4 text-left font-semibold" aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? null : index)}>
                {question}<ChevronDown size={18} className={`shrink-0 transition-transform ${faqOpen === index ? "rotate-180" : ""}`} />
              </button>
              {faqOpen === index && <p className="px-4 pb-4 text-sm opacity-75">{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-10 px-4 mt-6">
        <h2 className="text-3xl text-center mb-6">Un coffret prêt à offrir</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-4 text-center">
          <div className="bg-[#F9F5EF] p-5 rounded-2xl text-sm"><Gift className="mx-auto mb-2"/><b>Une idée cadeau</b><p className="mt-2">Choisissez le coffret adapté à votre occasion.</p></div>
          <div className="bg-[#F9F5EF] p-5 rounded-2xl text-sm"><Truck className="mx-auto mb-2"/><b>Livraison au Maroc</b><p className="mt-2">Le délai est confirmé avec vous avant l’expédition.</p></div>
          <div className="bg-[#F9F5EF] p-5 rounded-2xl text-sm"><ShieldCheck className="mx-auto mb-2"/><b>Paiement à la réception</b><p className="mt-2">Payez votre commande au livreur.</p></div>
        </div>
      </section>

      <section id="commander" className="max-w-xl mx-auto p-4 md:p-6 my-8">
        <div className="bg-white rounded-3xl shadow-xl border p-5 md:p-7">
          <h2 className="text-3xl text-center">Commander - الدفع عند الاستلام</h2>
          <div className="bg-[#F9F5EF] rounded-2xl p-4 my-4 text-sm">
            <div className="flex justify-between"><span>{pack.name} x {qty}</span><span>{pack.price * qty} DH</span></div>
            <div className="flex justify-between"><span>Couleur</span><span>{COLORS[colorIdx].name}</span></div>
            <div className="flex justify-between"><span>Livraison</span><span>{livraison===0 ? "OFFERTE" : livraison+" DH"}</span></div>
            <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t"><span>Total COD</span><span className="text-[#A63E2F]">{total} DH</span></div>
          </div>

          <label className="sr-only" htmlFor="customer-name">Nom complet</label>
          <input id="customer-name" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Smiya kamla / Nom complet" className="w-full border rounded-xl p-3 mb-3" />
          <label className="sr-only" htmlFor="customer-phone">Téléphone</label>
          <input id="customer-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Téléphone : 06 XX XX XX XX" className="w-full border rounded-xl p-3 mb-3" />
          <div className="grid grid-cols-2 gap-3 mb-3">
            <select value={ville} onChange={e=>setVille(e.target.value)} className="border rounded-xl p-3">
              {VILLES.map(v=><option key={v}>{v}</option>)}
            </select>
            <div className="flex items-center justify-center gap-3 border rounded-xl">
              <button onClick={()=>setQty(Math.max(1,qty-1))} className="px-3 py-1 text-xl">-</button><b>{qty}</b><button onClick={()=>setQty(qty+1)} className="px-3 py-1 text-xl">+</button>
            </div>
          </div>
          <label className="sr-only" htmlFor="customer-address">Adresse et quartier</label>
          <input id="customer-address" autoComplete="street-address" value={adresse} onChange={e=>setAdresse(e.target.value)} placeholder="Adresse / Quartier" className="w-full border rounded-xl p-3 mb-4" />

          <button onClick={orderWhatsApp} disabled={!WHATSAPP_NUMBER} className="w-full bg-green-600 hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60 text-white py-4 rounded-full font-bold flex justify-center gap-2 items-center text-lg">
            <Phone size={20}/> {WHATSAPP_NUMBER ? 'COMMANDER SUR WHATSAPP' : 'WHATSAPP À CONFIGURER'}
          </button>
          <p className="text-center text-xs opacity-60 mt-3 flex items-center justify-center gap-1"><Check size={14}/> Nous vous appellerons pour confirmer la commande.</p>
          {!WHATSAPP_NUMBER && <p className="mt-2 text-center text-xs text-[#A63E2F]">Ajoutez NEXT_PUBLIC_WHATSAPP_NUMBER au fichier .env.local pour activer les commandes.</p>}
        </div>
      </section>

      <footer className="text-center text-sm py-8 opacity-60">© COCOONELLE - Offrez de la Douceur - Made in Morocco</footer>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-3 z-50">
        <a href="#commander" className="block text-center bg-[#2B2118] text-white py-3 rounded-full font-bold">Commander 🎁 - {total} DH</a>
      </div>
    </div>
  );
}
