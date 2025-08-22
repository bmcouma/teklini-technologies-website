export default function SLAPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Service Level Commitment</h1>

      <div className="prose dark:prose-invert max-w-none">
        <p>
          Teklini Technologies is committed to reliability, responsiveness, and transparency.
        </p>

        <h2>1. Uptime</h2>
        <p>
          <strong>99.9%</strong> uptime for hosted applications. Downtime beyond this triggers a service credit.
        </p>

        <h2>2. Support Response</h2>
        <ul>
          <li><strong>Critical (System Down):</strong> < 1 hour (WhatsApp + Email)</li>
          <li><strong>High (Major Bug):</strong> < 4 business hours</li>
          <li><strong>Normal (Feature Request):</strong> < 24 business hours</li>
        </ul>

        <h2>3. Deployment & Updates</h2>
        <p>
          Scheduled updates communicated 48h in advance. Emergency patches deployed immediately.
        </p>

        <h2>4. Backups</h2>
        <p>
          Daily encrypted backups. 7-day retention. Restores tested monthly.
        </p>

        <h2>5. Security</h2>
        <p>
          All systems follow OWASP standards. Regular dependency scanning and updates.
        </p>
      </div>
    </div>
  );
}