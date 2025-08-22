export default function CaseStudyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link href="/work" className="text-primary-600 text-sm font-medium">← Back to Work</Link>

      <h1 className="text-3xl font-bold mt-4 mb-2">M-Pesa Daraja Integration for FinTech Startup</h1>
      <p className="text-xl text-gray-700 dark:text-gray-300">Client: PaySwift Africa • Year: 2024</p>

      <div className="prose dark:prose-invert max-w-none mt-8">
        <h2>Challenge</h2>
        <p>
          PaySwift Africa needed a secure, seamless M-Pesa payment flow for their lending platform. 
          Users were dropping off during checkout due to slow, unreliable payment processing.
        </p>

        <h2>Solution</h2>
        <p>
          We integrated M-Pesa STK Push using Django and Python, with idempotency, retry logic, 
          and real-time status updates via Africa’s Talking SMS.
        </p>

        <h2>Tech Stack</h2>
        <ul>
          <li><strong>Backend:</strong> Django, Python, Celery (async tasks)</li>
          <li><strong>Payments:</strong> M-Pesa Daraja API (STK Push)</li>
          <li><strong>Notifications:</strong> Africa’s Talking SMS</li>
          <li><strong>Database:</strong> PostgreSQL</li>
          <li><strong>Hosting:</strong> Render (Django), Vercel (Frontend)</li>
        </ul>

        <h2>Results</h2>
        <ul>
          <li>Checkout time reduced by <strong>60%</strong></li>
          <li>Payment success rate improved to <strong>99.2%</strong></li>
          <li>Automated reconciliation via webhook logging</li>
        </ul>

        <figure>
          <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            [Screenshot: M-Pesa Checkout Flow]
          </div>
          <figcaption>Secure STK Push flow with real-time feedback</figcaption>
        </figure>

        <blockquote>
          “Teklini delivered a rock-solid integration on time. Their deep knowledge of M-Pesa and Django made all the difference.”
          <br />
          <strong>— Jane M., CTO, PaySwift Africa</strong>
        </blockquote>

        <div className="mt-12 text-center">
          <a href="/contact" className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-medium inline-block">
            Build Your M-Pesa Solution
          </a>
        </div>
      </div>
    </div>
  );
}