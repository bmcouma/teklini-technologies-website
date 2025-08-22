import Link from 'next/link';

export default function ResourcesPage() {
  const resources = [
    {
      slug: 'm-pesa-integration-checklist',
      title: 'M-Pesa Integration Readiness Checklist',
      description: 'Ensure your system is secure, compliant, and ready for STK Push, C2B, B2C, and reconciliation.',
      type: 'PDF',
      size: '12KB',
      tags: ['M-Pesa', 'Payments', 'Security'],
    },
    {
      slug: 'website-performance-audit',
      title: 'Website Performance Starter Audit',
      description: '10-point checklist to improve speed, SEO, and user experience for African audiences.',
      type: 'PDF',
      size: '8KB',
      tags: ['SEO', 'Performance', 'Audit'],
    },
    {
      slug: 'api-security-best-practices',
      title: 'API Security Best Practices for African Startups',
      description: 'Protect your data with rate limiting, auth, logging, and M-Pesa webhook validation.',
      type: 'PDF',
      size: '15KB',
      tags: ['API', 'Security', 'Django'],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Free Resources</h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Download practical guides to help you build better software, faster — for free.
        </p>
      </div>

      <div className="grid gap-6">
        {resources.map((res) => (
          <div
            key={res.slug}
            className="border border-gray-200 dark:border-gray-800 rounded-lg p-6"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div className="flex-1">
                <div className="text-sm text-accent-500 font-medium">{res.type} · {res.size}</div>
                <h2 className="text-2xl font-semibold mt-1">{res.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{res.description}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {res.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <button className="self-start px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium">
                Download {res.type}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Want more guides? <a href="/insights" className="text-primary-600 hover:underline">Read our blog</a> or{' '}
          <a href="/contact" className="text-primary-600 hover:underline">request a custom template</a>.
        </p>
      </div>
    </div>
  );
}