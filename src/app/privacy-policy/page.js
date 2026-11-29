import Link from 'next/link';
import { SITE, canonical, waLink } from '../../data/site';

export const metadata = {
  title: { absolute: 'Privacy Policy | Vape Shop Gurugram' },
  description: 'How Vape Shop Gurugram collects, uses and protects your information when you order on WhatsApp or browse our website.',
  keywords: ['vape shop gurugram privacy policy', 'vape shop gurgaon privacy'],
  alternates: canonical('/privacy-policy'),
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="ab-page loc-page">
      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">Privacy Policy</span>
          </nav>
          <span className="ab-pill">Legal</span>
          <h1 className="ab-title">Privacy <span>Policy</span></h1>
          <p className="ab-lead">Last updated: November 2026</p>
        </div>
      </section>

      <section className="ab-container ab-section">
        <div className="pd-panel loc-panel policy-panel">
          <h2>What Information We Collect</h2>
          <p>
            Because every order is placed over WhatsApp rather than a website checkout, we only collect the
            information you choose to share with us in that conversation — typically your name, delivery address,
            phone number and order details. We do not ask for or store payment card details anywhere, since payment
            is by cash on delivery or UPI.
          </p>
          <h2>How We Use Your Information</h2>
          <p>
            Your details are used solely to confirm, prepare and deliver your order, and to respond to any support
            questions you raise with us. We do not sell, rent or share your personal information with third parties
            for marketing purposes.
          </p>
          <h2>WhatsApp Communication</h2>
          <p>
            Messages exchanged with us on WhatsApp are subject to WhatsApp&apos;s own privacy practices in addition
            to ours. We recommend reviewing WhatsApp&apos;s privacy policy for details on how the platform itself
            handles your data.
          </p>
          <h2>Website Browsing</h2>
          <p>
            Browsing our website (viewing products, using the cart) does not require you to create an account or
            submit personal information. Standard technical data such as browser type may be logged by our hosting
            provider for security and performance purposes.
          </p>
          <h2>Data Security</h2>
          <p>
            We take reasonable steps to keep any information you share with us secure and will never share your
            personal details with third parties without your explicit consent, except where required by law.
          </p>
          <h2>Contact Us</h2>
          <p>
            Questions about this policy can be sent to us directly on{' '}
            <a href={waLink('Hi, I have a question about your privacy policy.')} target="_blank" rel="noreferrer">WhatsApp</a>.
          </p>
        </div>
      </section>

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Questions About This Policy?</h2>
          <p>Message us on WhatsApp and we will clarify anything you are unsure about.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, I have a question about your privacy policy.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">Ask on WhatsApp</a>
            <Link href="/contact" className="ab-btn ab-btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
