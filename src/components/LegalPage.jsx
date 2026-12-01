import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import './LegalPage.css';

export default function LegalPage({ type, onNavigate, experience = 'studio' }) {
  const isPrivacy = type === 'privacy';
  const isHospitality = experience === 'hospitality';

  return (
    <section
      className={`section legal-page ${isHospitality ? 'exp-hospitality h-canvas-cream legal-page--hospitality' : 'canvas-ivory'}`}
      aria-labelledby="legal-heading"
    >
      <div className="container legal-page__container">
        <a
          href="/"
          className="text-link legal-page__back"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to Home
        </a>

        <div className="legal-page__card">
          <p className={isHospitality ? 'h-eyebrow' : 'eyebrow'}>
            {isHospitality && <span className="h-eyebrow__diamond" aria-hidden="true" />}
            Legal
          </p>
          <h1
            id="legal-heading"
            className={`${isHospitality ? 'h-section-heading' : 'section-heading'} legal-page__title`}
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="legal-page__updated">Last updated: November 2026</p>

          {isPrivacy ? (
            <div className="legal-page__body">
              <h2>1. Information We Collect</h2>
              <p>
                This website does not collect personal information through on-site forms.
                If you contact stick_dev by email or Instagram, we receive only the
                information you choose to share in your message.
              </p>

              <h2>2. How We Use Your Information</h2>
              <p>
                We use information you share via email or direct message solely to
                respond to your enquiry, discuss software or web development work, and
                communicate regarding your project. We do not sell, rent, or trade your
                information with third parties.
              </p>

              <h2>3. Cookies &amp; Analytics</h2>
              <p>
                This website does not use advertising trackers or third-party marketing
                cookies.
              </p>

              <h2>4. Your Rights &amp; Contact</h2>
              <p>
                You may request access to, correction of, or deletion of any personal
                information you have shared with us at any time by emailing{' '}
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
              </p>
            </div>
          ) : (
            <div className="legal-page__body">
              <h2>1. Scope of Services</h2>
              <p>
                stick_dev provides Software as a Service, web design, custom web
                application development, redesigns, and maintenance for businesses
                worldwide. Specific deliverables, timelines, and pricing are agreed in
                writing by contract before work begins.
              </p>

              <h2>2. Use of This Website</h2>
              <p>
                You may browse this website and contact us for genuine business
                enquiries. You agree not to attempt unauthorized access or disrupt site
                availability.
              </p>

              <h2>3. Intellectual Property</h2>
              <p>
                All site branding, copy, and visual assets on this website belong to
                stick_dev unless otherwise stated. Ownership and licensing of client
                deliverables are governed by each written project contract.
              </p>

              <h2>4. Limitation of Liability</h2>
              <p>
                Information on this website is provided for general informational
                purposes. To the extent permitted by law, stick_dev is not liable for
                indirect or consequential damages arising from use of this website.
              </p>

              <h2>5. Contact</h2>
              <p>
                Questions regarding these Terms &amp; Conditions can be sent to{' '}
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
