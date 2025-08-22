export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">Last updated: April 5, 2025</p>

      <div className="prose dark:prose-invert max-w-none">
        <p>
          Teklini Technologies ("we", "us", or "our") respects your privacy and is committed to protecting your personal data.
          This policy explains how we collect, use, and protect your information when you visit our website or engage our services.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          When you contact us, we may collect:
        </p>
        <ul>
          <li>Name, email, phone number</li>
          <li>Project details and business needs</li>
          <li>Usage data (via cookies and analytics)</li>
        </ul>

        <h2>2. How We Use Your Data</h2>
        <p>We use your data to:</p>
        <ul>
          <li>Respond to inquiries and provide quotes</li>
          <li>Improve our website and services</li>
          <li>Send updates (only if subscribed)</li>
        </ul>

        <h2>3. Data Protection</h2>
        <p>
          We follow industry best practices and comply with the <strong>Kenyan Data Protection Act (2019)</strong>.
          Data is stored securely and never shared with third parties for marketing.
        </p>

        <h2>4. Cookies & Analytics</h2>
        <p>
          We use first-party analytics (GA4) and cookie consent to improve your experience.
          You can manage preferences at any time.
        </p>

        <h2>5. Your Rights</h2>
        <p>
          You have the right to access, correct, or delete your data. Contact us at <strong>hello@teklini.tech</strong>.
        </p>
      </div>
    </div>
  );
}