export default function WebDevelopmentPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-4">Web & Software Development</h1>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        We build modern, scalable, and secure web applications using React, Next.js, and Django.
      </p>

      <div className="prose dark:prose-invert max-w-none">
        <h2>The Challenge</h2>
        <p>Many organizations struggle with slow, insecure, or outdated web platforms that hinder growth.</p>

        <h2>Our Approach</h2>
        <p>We use modern full-stack practices to deliver fast, accessible, and maintainable applications.</p>

        <h2>Tech Stack</h2>
        <ul>
          <li>Frontend: React, Next.js, Tailwind CSS</li>
          <li>Backend: Django, Python, REST APIs</li>
          <li>Database: PostgreSQL, MySQL</li>
          <li>Hosting: Vercel, Render, Railway</li>
        </ul>

        <h2>Deliverables</h2>
        <ul>
          <li>Responsive, accessible UI</li>
          <li>Secure backend with API docs</li>
          <li>CI/CD pipeline</li>
          <li>1-year support SLA</li>
        </ul>

        <div className="mt-8">
          <a href="/contact" className="text-primary-600 font-medium">→ Ready to start? Get a quote</a>
        </div>
      </div>
    </div>
  );
}