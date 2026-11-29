import Link from 'next/link';
import { SITE, canonical, waLink } from '../../data/site';

export const metadata = {
  title: { absolute: 'Shipping & Delivery Policy | Vape Shop Gurugram' },
  description: 'Delivery areas, timelines and packaging details for Vape Shop Gurugram — 30-40 minute express delivery across Gurugram (Gurgaon).',
  keywords: ['vape shop gurugram delivery policy', 'vape delivery time gurugram', 'vape shipping gurgaon'],
  alternates: canonical('/shipping-policy'),
  robots: { index: true, follow: true },
};

export default function ShippingPolicyPage() {
  return (
    <main className="ab-page loc-page">
      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">Shipping &amp; Delivery Policy</span>
          </nav>
          <span className="ab-pill">Legal</span>
          <h1 className="ab-title">Shipping &amp; <span>Delivery Policy</span></h1>
          <p className="ab-lead">Last updated: November 2026</p>
        </div>
      </section>

      <section className="ab-container ab-section">
        <div className="pd-panel loc-panel policy-panel">
          <h2>Delivery Area</h2>
          <p>
            We deliver across {SITE.city} ({SITE.cityAlt}), Haryana — including Cyber City &amp; DLF, the Golf
            Course Belt, Sohna Road &amp; South Gurugram, and Old &amp; New Gurugram. See our full{' '}
            <Link href="/vape-shop">Delivery Areas</Link> page for the complete list, or message us your pincode to
            confirm coverage.
          </p>
          <h2>Delivery Time</h2>
          <p>
            Most orders in central Gurugram — Cyber City, Cyber Hub, Golf Course Road, MG Road and Sohna Road —
            are delivered within 30-40 minutes of confirmation, subject to stock and traffic. Newer or outer
            sectors may take longer; we will give you an honest estimate on WhatsApp before you confirm your order.
          </p>
          <h2>Order Confirmation Before Dispatch</h2>
          <p>
            Every order is confirmed on WhatsApp — product, flavour, price and delivery address — before it is
            packed and dispatched. Nothing ships without that confirmation.
          </p>
          <h2>Packaging</h2>
          <p>
            Orders are packed discreetly with no branding that reveals the contents, suitable for delivery to
            homes, offices, PGs or hotels.
          </p>
          <h2>Delivery to a Third Party</h2>
          <p>
            You can arrange delivery to someone else&apos;s address in Gurugram — just share the recipient&apos;s
            address and any delivery instructions clearly when you place the order.
          </p>
          <h2>Orders Outside Gurugram</h2>
          <p>
            Our express delivery is focused on Gurugram. If you are ordering from outside the city, message us and
            we will let you know whether delivery to your location is possible and what timeline to expect.
          </p>
        </div>
      </section>

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Check Delivery to Your Address</h2>
          <p>Message us your area or pincode in Gurugram and we will confirm delivery time.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, can you confirm delivery to my area in Gurugram?')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">Ask on WhatsApp</a>
            <Link href="/vape-shop" className="ab-btn ab-btn-primary">See Delivery Areas</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
