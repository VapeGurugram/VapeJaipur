import Link from 'next/link';
import { SITE, canonical, waLink } from '../../data/site';

export const metadata = {
  title: { absolute: 'Terms & Conditions | Vape Shop Gurugram' },
  description: 'Terms and conditions for ordering from Vape Shop Gurugram, including age restrictions, ordering, pricing and delivery terms.',
  keywords: ['vape shop gurugram terms and conditions', 'vape shop gurgaon terms'],
  alternates: canonical('/terms-conditions'),
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="ab-page loc-page">
      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">Terms &amp; Conditions</span>
          </nav>
          <span className="ab-pill">Legal</span>
          <h1 className="ab-title">Terms &amp; <span>Conditions</span></h1>
          <p className="ab-lead">Last updated: November 2026</p>
        </div>
      </section>

      <section className="ab-container ab-section">
        <div className="pd-panel loc-panel policy-panel">
          <h2>Age Restriction</h2>
          <p>
            All products sold on this website contain nicotine and are strictly intended for adult users. By
            ordering, you confirm that you are of legal age to purchase nicotine products in your jurisdiction.
          </p>
          <h2>Ordering Process</h2>
          <p>
            Orders are placed and confirmed over WhatsApp rather than through an online checkout. An order is only
            considered confirmed once our team has verified stock availability, final price and your delivery
            address with you directly in the chat.
          </p>
          <h2>Pricing</h2>
          <p>
            Prices shown on the website are indicative and may change based on stock availability. The final price
            is always confirmed with you on WhatsApp before your order is dispatched.
          </p>
          <h2>Delivery</h2>
          <p>
            We aim for 30-40 minute express delivery across central Gurugram, and reasonable delivery times for
            outer areas, but delivery windows are estimates and may vary with traffic, stock and order volume.
          </p>
          <h2>Payment</h2>
          <p>
            Payment is accepted by cash on delivery or UPI, as agreed with you on WhatsApp before dispatch. We do
            not process card payments through this website.
          </p>
          <h2>Product Authenticity</h2>
          <p>
            We only sell products sourced as genuine from their respective brands. Many devices include an original
            QR code that you can verify independently.
          </p>
          <h2>Changes to These Terms</h2>
          <p>
            We may update these terms from time to time. Continued use of our website or WhatsApp ordering service
            after changes are posted constitutes acceptance of the updated terms.
          </p>
        </div>
      </section>

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Questions About These Terms?</h2>
          <p>Message us on WhatsApp and we will clarify anything you are unsure about.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, I have a question about your terms and conditions.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">Ask on WhatsApp</a>
            <Link href="/contact" className="ab-btn ab-btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
