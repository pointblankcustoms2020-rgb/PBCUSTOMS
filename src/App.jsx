import React, { useMemo, useState } from "react";
import { Check, Truck } from "lucide-react";

const BRAND = {
  name: "Point Blank Customs",
  email: "orders@pointblankcustoms.com",
  phone: "(207) 000-0000",
  location: "Nationwide Shipping • Made in Maine",
};

const PRICING = {
  "T-Shirts": [
    { min: 1, max: 23, each: 15 },
    { min: 24, max: 49, each: 14 },
    { min: 50, max: 99, each: 13 },
    { min: 100, max: 250, each: 12 }
  ],
  Hoodies: [
    { min: 1, max: 23, each: 40 },
    { min: 24, max: 49, each: 37 },
    { min: 50, max: 99, each: 35 },
    { min: 100, max: 250, each: 30 }
  ],
  Hats: [
    { min: 1, max: 23, each: 20 },
    { min: 24, max: 49, each: 18.5 },
    { min: 50, max: 99, each: 17 },
    { min: 100, max: 250, each: 15.5 }
  ]
};

const GALLERY = [
  { src: "/gallery/1.png", caption: "Full-color DTF • Tee print" },
  { src: "/gallery/2.png", caption: "Hoodie front + back • DTF" },
  { src: "/gallery/3.png", caption: "Richardson 112 • Logo print" },
  { src: "/gallery/4.png", caption: "Vintage style • DTF" },
  { src: "/gallery/5.png", caption: "Bright gradients • DTF" },
  { src: "/gallery/6.png", caption: "Local brand apparel" },
  { src: "/gallery/7.png", caption: "Custom hoodie set" },
  { src: "/gallery/8.png", caption: "Clean vector artwork" },
  { src: "/gallery/9.png", caption: "In-house design" }
];

const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(n || 0);

export default function App() {
  const [product, setProduct] = useState("T-Shirts");
  const [qty, setQty] = useState(24);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    artworkLink: ""
  });

  const tier = useMemo(() => {
    const tiers = PRICING[product];
    return tiers.find((t) => qty >= t.min && qty <= t.max) || tiers[0];
  }, [product, qty]);

  const total = tier.each * qty;

  function submitQuote(e) {
    e.preventDefault();

    const subject = encodeURIComponent("Quote Request – Point Blank Customs");
    const body = encodeURIComponent(`
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}

Product: ${product}
Quantity: ${qty}
Each: ${money(tier.each)}
Estimated Total: ${money(total)}

Artwork link:
${form.artworkLink || "None"}

Details:
${form.message}`);

    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <a
        href="#contact"
        className="fixed bottom-5 right-5 z-50 bg-orange-500 text-black font-bold px-6 py-3 rounded-full shadow-lg hover:bg-orange-400"
      >
        Request a Quote
      </a>

      <header className="border-b border-gray-800">
        <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-extrabold text-orange-400">{BRAND.name}</h1>
            <p className="text-xs text-gray-400">Custom Apparel & DTF Printing</p>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#shop">Shop</a>
            <a href="#pricing">Pricing</a>
            <a href="#dtf">DTF</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-4xl font-extrabold text-orange-400">High Quality Custom Apparel</h2>
          <p className="mt-4 text-gray-300">Premium t-shirts, hoodies, and Richardson 112 hats with bold, long-lasting DTF prints. Built for businesses, teams, and brands.</p>

          <div className="mt-6 flex gap-3">
            <a href="#contact" className="bg-orange-500 text-black px-6 py-3 rounded-xl font-bold">Start a Quote</a>
            <a href="#pricing" className="border border-gray-700 px-6 py-3 rounded-xl">View Pricing</a>
          </div>

          <div className="mt-6 text-sm text-gray-400 flex gap-4">
            <span className="flex items-center gap-2"><Truck size={16} /> Nationwide Shipping</span>
            <span className="flex items-center gap-2"><Check size={16} /> Proofs Before Print</span>
          </div>
        </div>

        <div className="bg-neutral-900 rounded-3xl p-6">
          <h3 className="font-bold mb-4">Quick Estimate</h3>

          <select className="w-full mb-3 bg-black border border-gray-700 p-3 rounded-xl" value={product} onChange={(e) => setProduct(e.target.value)}>
            <option>T-Shirts</option>
            <option>Hoodies</option>
            <option>Hats</option>
          </select>

          <input type="number" min={1} max={250} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full mb-3 bg-black border border-gray-700 p-3 rounded-xl" placeholder="Quantity" />

          <div className="bg-black/40 rounded-xl p-4">
            <div className="text-orange-400 text-2xl font-extrabold">{money(tier.each)} <span className="text-sm">each</span></div>
            <div className="text-gray-300 mt-1">Total: {money(total)}</div>
            <p className="text-xs text-gray-400 mt-2">Estimate only. Final price confirmed after proof.</p>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-neutral-900 py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          {Object.entries(PRICING).map(([name, tiers]) => (
            <div key={name} className="bg-black rounded-3xl p-6">
              <h4 className="font-bold text-orange-400 mb-3">{name}</h4>
              {tiers.map((t) => (
                <div key={t.min} className="flex justify-between text-sm text-gray-300 mb-1"><span>{t.min}–{t.max}</span><span>{money(t.each)}</span></div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="dtf" className="py-16 max-w-6xl mx-auto px-4">
        <h3 className="text-2xl font-bold mb-6">What is DTF Printing?</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-neutral-900 rounded-3xl p-6"><h4 className="font-bold mb-2">Bold Color</h4><p className="text-gray-400 text-sm">Full-color prints with crisp detail on light or dark garments.</p></div>
          <div className="bg-neutral-900 rounded-3xl p-6"><h4 className="font-bold mb-2">Durable</h4><p className="text-gray-400 text-sm">Designed to hold up to heavy wear and washing.</p></div>
          <div className="bg-neutral-900 rounded-3xl p-6"><h4 className="font-bold mb-2">Flexible</h4><p className="text-gray-400 text-sm">Ideal for small runs or bulk orders.</p></div>
        </div>
      </section>

      <section id="gallery" className="bg-neutral-900 py-16">
        <div className="max-w-6xl mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY.map((g) => (
            <div key={g.src} className="relative overflow-hidden rounded-3xl bg-black">
              <img src={g.src} alt={g.caption} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-3 text-sm">{g.caption}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="py-16 max-w-3xl mx-auto px-4">
        <h3 className="text-2xl font-bold mb-6">Request a Quote</h3>
        <form onSubmit={submitQuote} className="grid gap-4">
          <input placeholder="Name" required className="p-3 bg-black border border-gray-700 rounded-xl" onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" required className="p-3 bg-black border border-gray-700 rounded-xl" onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone (optional)" className="p-3 bg-black border border-gray-700 rounded-xl" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="Artwork link (Drive, Dropbox, WeTransfer…) (optional)" className="p-3 bg-black border border-gray-700 rounded-xl" onChange={(e) => setForm({ ...form, artworkLink: e.target.value })} />
          <textarea placeholder="Tell us about your order" rows={5} required className="p-3 bg-black border border-gray-700 rounded-xl" onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <button className="bg-orange-500 text-black font-bold py-3 rounded-xl">Send Quote Request</button>
        </form>
      </section>

      <footer className="border-t border-gray-800 py-6 text-center text-xs text-gray-500">© {new Date().getFullYear()} {BRAND.name} • Nationwide Shipping</footer>
    </div>
  );
}