import Link from 'next/link';
import { SITE, abs, canonical, toJsonLd, waLink } from '../../data/site';
import { PinIcon } from '../Icons';

export const metadata = {
  title: { absolute: 'Contact Us | Vape Shop Gurugram – WhatsApp Order & Delivery Help' },
  description: 'Contact Vape Shop Gurugram for orders, delivery questions or support. WhatsApp +91 98282 75698, 24/7. Serving Cyber City, Golf Course Road, Sohna Road and all of Gurugram (Gurgaon).',
  keywords: [
    'contact vape shop gurugram',
    'vape shop gurugram phone number',
    'vape shop gurgaon contact',
    'vape delivery helpline gurugram',
    'whatsapp vape order gurugram',
  ],
  alternates: canonical('/contact'),
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region} ${SITE.address.postalCode}`
)}`;

const cards = [
  {
    title: 'WhatsApp Order & Support',
    text: 'Fastest way to reach us — available 24/7 for new orders, stock questions and delivery updates.',
    action: { label: `Message ${SITE.phoneDisplay}`, href: waLink('Hi, I have a question for Vape Shop Gurugram.') },
    icon: <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />,
  },
  {
    title: 'Call Us',
    text: 'Prefer to talk? Call our team directly during business hours for urgent order queries.',
    action: { label: SITE.phoneDisplay, href: `tel:${SITE.phoneE164}` },
    icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.967.361 1.917.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.893.339 1.843.573 2.81.7A2 2 0 0 1 22 16.92z" />,
  },
  {
    title: 'Delivery Area',
    text: 'We deliver across Gurugram (Gurgaon) — Cyber City, Golf Course Road, Sohna Road and every sector in between.',
    action: { label: 'See All Delivery Areas', href: '/vape-shop' },
    icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></>,
  },
];

export default function ContactPage() {
  const faqs = [
    { q: 'What is the fastest way to contact Vape Shop Gurugram?', a: 'WhatsApp is the fastest option — message us anytime, 24/7, and our team will confirm stock, price and delivery time.' },
    { q: 'What areas do you deliver to?', a: `We deliver across ${SITE.city} (${SITE.cityAlt}), including Cyber City, Cyber Hub, Golf Course Road, Sohna Road and every sector. See our full list on the Delivery Areas page.` },
    { q: 'Can I visit a physical store?', a: 'We operate as a delivery-first vape store across Gurugram. Message us on WhatsApp and we can discuss your order and delivery options directly.' },
  ];

  const contactLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Vape Shop Gurugram',
    url: abs('/contact'),
  };

  return (
    <main className="ab-page loc-page">
      {SITE.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(contactLd) }} />}

      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">Contact</span>
          </nav>
          <span className="ab-pill"><PinIcon />Gurugram (Gurgaon), Haryana</span>
          <h1 className="ab-title">
            Get In <span>Touch</span>
          </h1>
          <p className="ab-lead">
            Questions about a flavour, an order, or delivery to your area in Gurugram? Reach us on WhatsApp for the
            fastest response, 24/7.
          </p>
          <div className="ab-btn-row">
            <a href={waLink('Hi, I want to get in touch with Vape Shop Gurugram.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Order on WhatsApp
            </a>
            <Link href="/shop" className="ab-btn ab-btn-primary">Shop All Vapes</Link>
          </div>
        </div>
      </section>

      <section className="ab-container ab-section">
        <div className="ab-section-head">
          <span className="ab-kicker">Reach Us</span>
          <h2 className="ab-h2">Three Ways to Contact Us</h2>
        </div>
        <div className="ab-features">
          {cards.map((c, i) => (
            <div key={c.title} className="ab-feature">
              <span className="ab-feature-num">0{i + 1}</span>
              <div className="ab-feature-icon">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{c.icon}</svg>
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.action.href.startsWith('/') ? (
                <Link href={c.action.href} className="contact-card-link">{c.action.label}</Link>
              ) : (
                <a href={c.action.href} target={c.action.href.startsWith('tel:') ? undefined : '_blank'} rel={c.action.href.startsWith('tel:') ? undefined : 'noreferrer'} className="contact-card-link">{c.action.label}</a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="ab-container ab-section">
        <div className="pd-panel loc-panel">
          <h2>Our Details</h2>
          <p>
            <strong>{SITE.name}</strong><br />
            {SITE.address.street}, {SITE.address.locality}, {SITE.address.region} {SITE.address.postalCode}, India
          </p>
          <p>
            Phone / WhatsApp: <a href={waLink('Hi, I want to order a vape.')} target="_blank" rel="noreferrer">{SITE.phoneDisplay}</a><br />
            Hours: Open 24/7 for WhatsApp orders
          </p>
          <p>
            <a href={mapsHref} target="_blank" rel="noreferrer">Get Directions on Google Maps</a>
          </p>
        </div>
      </section>

      <section className="ab-container ab-section">
        <div className="ab-section-head">
          <span className="ab-kicker">FAQ</span>
          <h2 className="ab-h2">Quick Answers</h2>
        </div>
        <div className="pd-policies loc-faq">
          {faqs.map((f) => (
            <details key={f.q} className="pd-policy">
              <summary>{f.q} <span aria-hidden="true">+</span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Ready to Order?</h2>
          <p>Message us your product, flavour and address in Gurugram — we will confirm availability and delivery time.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, I want to order a vape.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Order on WhatsApp
            </a>
            <Link href="/vape-shop" className="ab-btn ab-btn-primary">Check Delivery Areas</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
