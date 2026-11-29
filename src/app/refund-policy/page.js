import Link from 'next/link';
import { SITE, canonical, waLink } from '../../data/site';

export const metadata = {
  title: { absolute: 'Refund & Return Policy | Vape Shop Gurugram' },
  description: 'Our refund and return policy for disposable vapes, vape kits and accessories ordered from Vape Shop Gurugram.',
  keywords: ['vape shop gurugram refund policy', 'vape return policy gurugram', 'defective vape replacement gurugram'],
  alternates: canonical('/refund-policy'),
  robots: { index: true, follow: true },
};

export default function RefundPolicyPage() {
  return (
    <main className="ab-page loc-page">
      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">Refund &amp; Return Policy</span>
          </nav>
          <span className="ab-pill">Legal</span>
          <h1 className="ab-title">Refund &amp; <span>Return Policy</span></h1>
          <p className="ab-lead">Last updated: November 2026</p>
        </div>
      </section>

      <section className="ab-container ab-section">
        <div className="pd-panel loc-panel policy-panel">
          <h2>No Returns on Opened Products</h2>
          <p>
            For health and safety reasons, we do not accept returns on disposable vapes, e-liquids, coils or pods
            once a product has been opened or used. This is standard practice for nicotine and vaping products.
          </p>
          <h2>Defective Products</h2>
          <p>
            If your device arrives defective, damaged, or not working straight out of the box, contact us on
            WhatsApp within 24 hours of delivery with a description of the issue. We will review each case and
            arrange a replacement or resolution where the fault is confirmed to be with the product on arrival.
          </p>
          <h2>Wrong Item Delivered</h2>
          <p>
            If you receive a different product or flavour than what you confirmed with us on WhatsApp, let us know
            within 24 hours and we will arrange a correction at no extra cost.
          </p>
          <h2>Refunds</h2>
          <p>
            Where a refund is agreed, it will be processed to the same payment method used (UPI) or adjusted in
            cash for cash-on-delivery orders, within a reasonable timeframe after the issue is confirmed.
          </p>
          <h2>How to Raise an Issue</h2>
          <p>
            Message us on WhatsApp with your order details, a description of the problem, and photos if the issue
            is visible (e.g. damaged packaging or a faulty device). This is the fastest way to get a resolution.
          </p>
        </div>
      </section>

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Have an Issue With an Order?</h2>
          <p>Message us on WhatsApp within 24 hours of delivery and we will help resolve it.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, I have an issue with my order and need help.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">Message Us on WhatsApp</a>
            <Link href="/contact" className="ab-btn ab-btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
