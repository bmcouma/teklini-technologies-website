import Link from 'next/link';

const posts = [
  {
    slug: 'm-pesa-stk-guide',
    title: 'A Practical Guide to M-Pesa STK Push for Modern Web Apps',
    excerpt: 'Step-by-step integration using Django and Python, with error handling and security best practices.',
    date: 'April 1, 2025',
    readTime: '8 min read',
    category: 'Engineering',
  },
  {
    slug: 'django-react-apis',
    title: 'From Request to Response: Building Fast, Resilient APIs with Django and React',
    excerpt: 'How we design APIs for performance, scalability, and developer experience.',
    date: 'March 15, 2025',
    readTime: '10 min read',
    category: 'Engineering',
  },
  {
    slug: 'ai-automation-kenya',
    title: 'AI Automation for African Businesses: Real Use Cases That Work',
    excerpt: 'From chatbots to document processing — how Kenyan startups are using AI today.',
    date: 'March 5, 2025',
    readTime: '6 min read',
    category: 'AI',
  },
];

export default function InsightsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Insights</h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Practical guides, technical deep dives, and strategy for building software in Africa.
        </p>
      </div>

      <div className="grid gap-8">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="block border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-md transition"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="text-sm text-accent-500 font-medium">{post.category}</div>
                <h2 className="text-2xl font-semibold mt-1 group-hover:text-primary-600">{post.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{post.excerpt}</p>
              </div>
              <div className="text-sm text-gray-500">
                {post.date} · {post.readTime}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/resources"
          className="text-primary-600 hover:underline font-medium"
        >
          → Download Free Guides & Templates
        </Link>
      </div>
    </div>
  );
}