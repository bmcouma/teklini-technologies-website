import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
          Build with clarity.<br />
          <span className="text-neutral-900 dark:text-white">Scale with confidence.</span>
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          Teklini Technologies designs and ships secure, high-performance software for ambitious organizations in Africa and beyond.
        </p>
        <div className="space-x-4">
          <Link
            href="/contact"
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-medium transition"
          >
            Start a Project
          </Link>
          <Link
            href="/work"
            className="border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 px-8 py-3 rounded-lg font-medium transition"
          >
            See Our Work
          </Link>
        </div>
      </div>

      <div className="mt-32 grid md:grid-cols-3 gap-8">
        {[
          'Web & Software Development',
          'AI & Automation',
          'API & Systems Integration',
        ].map((service) => (
          <div
            key={service}
            className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{service}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Modern solutions built with React, Django, and M-Pesa Daraja.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}