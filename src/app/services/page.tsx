import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      slug: 'web-development',
      title: 'Web & Software Development',
      description: 'End-to-end development of scalable, secure web applications using React, Django, and modern DevOps.',
      stack: ['React', 'Next.js', 'Django', 'TypeScript', 'PostgreSQL'],
      icon: '💻',
    },
    {
      slug: 'ai-automation',
      title: 'AI & Automation',
      description: 'Intelligent workflows, chatbots, document processing, and predictive tools using Python and AI APIs.',
      stack: ['Python', 'LangChain', 'OpenAI', 'Node.js', 'Zapier'],
      icon: '🤖',
    },
    {
      slug: 'api-integration',
      title: 'API & Systems Integration',
      description: 'Seamless integration of M-Pesa, Africa’s Talking, ERPs, CRMs, and legacy systems via REST and webhooks.',
      stack: ['M-Pesa Daraja', 'Africa’s Talking', 'Django REST', 'Node.js', 'Postman'],
      icon: '🔗',
    },
    {
      slug: 'digital-strategy',
      title: 'Digital Strategy & SEO',
      description: 'Data-driven digital transformation with SEO, content strategy, and performance audits for African markets.',
      stack: ['SEO', 'GA4', 'Google Search Console', 'Notion', 'Figma'],
      icon: '📈',
    },
    {
      slug: 'managed-hosting',
      title: 'Managed Hosting & Support',
      description: 'Secure, monitored hosting with 24/7 support, backups, and uptime SLAs for mission-critical apps.',
      stack: ['Vercel', 'Render', 'Railway', 'Cloudflare', 'Sentry'],
      icon: '🔧',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Our Services</h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          We help ambitious organizations ship secure, high-performance software and strengthen their digital operations.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="block border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg transition"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
            <div className="flex flex-wrap gap-2">
              {service.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full"
                >
                  {tech}
                </span>
              ))}
              {service.stack.length > 3 && (
                <span className="text-xs px-2 py-1 text-gray-500">+{service.stack.length - 3}</span>
              )}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link
          href="/contact"
          className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-medium inline-block"
        >
          Get a Custom Quote
        </Link>
      </div>
    </div>
  );
}