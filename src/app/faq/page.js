import Link from 'next/link';
import { SITE, abs, canonical, toJsonLd, waLink } from '../../data/site';

export const metadata = {
  title: { absolute: 'FAQ | Vape Shop Gurugram – Ordering, Delivery, Payment & Flavours' },
  description: 'Answers to common questions about ordering, delivery time, cash on delivery, UPI payment, product authenticity and flavours at Vape Shop Gurugram (Gurgaon).',
  keywords: [
    'vape shop gurugram faq',
    'vape delivery time gurugram',
    'cod vape gurugram',
    'vape shop gurgaon questions',
    'authentic vape gurugram',
    'vape flavours faq',
  ],
  alternates: canonical('/faq'),
};

const FAQ_GROUPS = [
  {
    group: 'Ordering & Delivery',
    items: [
      { q: 'How do I place an order?', a: 'Browse the shop, pick a product and tap "Buy on WhatsApp", or add multiple items to the cart and send one combined order. There is no account or checkout form — everything is confirmed directly with our team on WhatsApp.' },
      { q: 'How long does delivery take in Gurugram?', a: 'Most central areas — Cyber City, Cyber Hub, Golf Course Road, MG Road, Sohna Road — get 30-40 minute express delivery. Outer or newly developed sectors may take a little longer; we confirm the exact window on WhatsApp before you order.' },
      { q: 'Do you deliver to every area of Gurugram?', a: 'We cover Cyber City & DLF, the Golf Course Belt, Sohna Road & South Gurugram, and Old & New Gurugram. See the full list on our Delivery Areas page, or message us your pincode to confirm.' },
      { q: 'Can I order from outside Gurugram for delivery there?', a: 'Yes. Message us the delivery address in Gurugram even if you are ordering remotely — we coordinate delivery and payment directly with you on WhatsApp.' },
      { q: 'Is delivery discreet?', a: 'Yes, every order is packed discreetly with no branding that reveals the contents.' },
    ],
  },
  {
    group: 'Payment',
    items: [
      { q: 'What payment methods do you accept?', a: 'Cash on delivery (COD) and UPI. There is no card checkout on the website — payment is confirmed and collected at the point of delivery or via UPI as agreed on WhatsApp.' },
      { q: 'Is there an extra charge for cash on delivery?', a: 'No, COD and UPI are offered at the same confirmed price with no surcharge either way.' },
      { q: 'When do I pay?', a: 'For COD, you pay when your order arrives. For UPI, we share payment details once your order and delivery time are confirmed, so you pay only after stock and price are settled.' },
    ],
  },
  {
    group: 'Products & Authenticity',
    items: [
      { q: 'Are your vapes genuine?', a: 'Yes, we sell 100% authentic products from Elf Bar, AAOK, IGET, VOOPOO, Uwell and Terea. Most devices carry an original QR code you can verify yourself.' },
      { q: 'Do your products contain nicotine?', a: 'Yes, all disposable vapes, pods and e-liquids we sell contain nicotine and are intended strictly for adult users.' },
      { q: 'What brands do you stock?', a: 'Elf Bar (TE6000, EP8000, RAYA D3/D3 PRO, ICE KING/ICE KING PRO, FS18000), AAOK (15000 up to 90000 puffs), IGET (MOVE B50000), VOOPOO (Argus and Drag kits), Uwell (Caliburn) and Terea heated tobacco sticks.' },
      { q: 'A flavour I want is not listed — can I still ask?', a: 'Yes. Assorted-flavour packs rotate stock often, so message us on WhatsApp and we will confirm exactly what is available before you order.' },
    ],
  },
  {
    group: 'Returns & Support',
    items: [
      { q: 'Can I return a vape after opening it?', a: 'We do not accept returns on disposable vapes, e-liquids or coils once opened, due to health and safety regulations.' },
      { q: 'What if my device arrives defective?', a: 'Contact us within 24 hours of delivery with details of the issue, and we will review it with you — see our Refund & Return Policy for details.' },
      { q: 'How do I get help choosing a product?', a: 'Message us on WhatsApp with your flavour preference, budget or how often you vape, and our team will recommend a specific product. Our blog also has flavour and brand comparison guides.' },
    ],
  },
];

export default function FaqPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="ab-page loc-page">
      {SITE.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqLd) }} />}

      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">FAQ</span>
          </nav>
          <span className="ab-pill">Help Centre</span>
          <h1 className="ab-title">
            Frequently Asked <span>Questions</span>
          </h1>
          <p className="ab-lead">
            Everything about ordering, delivery, payment and our products at Vape Shop Gurugram (Gurgaon). Can&apos;t
            find your answer? Ask us directly on WhatsApp.
          </p>
          <div className="ab-btn-row">
            <a href={waLink('Hi, I have a question that is not in your FAQ.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Ask on WhatsApp
            </a>
            <Link href="/blog" className="ab-btn ab-btn-primary">Read Our Blog</Link>
          </div>
        </div>
      </section>

      {FAQ_GROUPS.map((group) => (
        <section key={group.group} className="ab-container ab-section">
          <div className="ab-section-head">
            <span className="ab-kicker">FAQ</span>
            <h2 className="ab-h2">{group.group}</h2>
          </div>
          <div className="pd-policies loc-faq">
            {group.items.map((f) => (
              <details key={f.q} className="pd-policy">
                <summary>{f.q} <span aria-hidden="true">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Still Have Questions?</h2>
          <p>Message us directly on WhatsApp — our team replies 24/7 with order and delivery help.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, I have a question for Vape Shop Gurugram.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Ask on WhatsApp
            </a>
            <Link href="/contact" className="ab-btn ab-btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
