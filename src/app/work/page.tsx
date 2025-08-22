import Link from 'next/link';

export default function WorkPage() {
  const projects = [
    {
      slug: 'm-pesa-integration',
      title: 'M-Pesa Daraja Integration for FinTech Startup',
      client: 'PaySwift Africa',
      year: 2024,
      stack: ['M-Pesa STK Push', 'Django', 'Python', 'REST API'],
      image: '/images/work-1.jpg',
      excerpt: 'Integrated secure M-Pesa payments into a lending platform, reducing checkout time by 60%.',
      tags: ['Payments', 'API', 'Kenya'],
    },
    {
      slug: 'ai-document-processor',
      title: 'AI-Powered Document Processing System',
      client: 'LegalAid Kenya',
      year: 2023,
      stack: ['Python', 'LangChain', 'OpenAI', 'React'],
      image: '/images/work-2.jpg',
      excerpt: 'Automated intake of legal forms using AI, cutting processing time from 3 hours to 15 minutes.',
      tags: ['AI', 'Automation', 'NLP'],
    },
    {
      slug: 'hospital-management-system',
      title: 'Hospital Management System (HMS)',
      client: 'MediCare Nairobi',
      year: 2022,
      stack: ['React', 'Django', 'PostgreSQL', 'Tailwind'],
      image: '/images/work-3.jpg',
      excerpt: 'Built a full-featured HMS with patient records, billing, and lab integration.',
      tags: ['Healthcare', 'Full Stack', 'Security'],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Work</h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Real solutions for ambitious organizations across Africa. We ship software that works — securely, reliably, and at scale.
        </p>
      </div>

      {/* Filter Bar (Future-Ready) */}
      <div className="flex flex-wrap gap-2 mb-10 justify-center">
        {['All', 'Payments', 'AI', 'Healthcare', 'Full Stack'].map((tag) => (
          <button
            key={tag}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="block border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition group"
          >
            <div className="aspect-video bg-gray-200 dark:bg-gray-700 relative">
              {/* Replace with real image later */}
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                {project.title}
              </div>
            </div>
            <div className="p-6">
              <div className="text-sm text-accent-500 font-medium">{project.client} · {project.year}</div>
              <h2 className="text-xl font-semibold mt-1 group-hover:text-primary-600 transition">{project.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">{project.excerpt}</p>

              <div className="flex flex-wrap gap-1 mt-4">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-16">
        <Link
          href="/contact"
          className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-medium inline-block"
        >
          Need a similar solution? Let’s talk
        </Link>
      </div>
    </div>
  );
}