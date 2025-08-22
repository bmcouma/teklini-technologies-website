import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section: Logo & Links */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="font-bold text-xl text-primary-600">Teklini</Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Build with clarity. Scale with confidence.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <Link href="/services" className="hover:text-accent-500 transition">Services</Link>
            <Link href="/work" className="hover:text-accent-500 transition">Work</Link>
            <Link href="/insights" className="hover:text-accent-500 transition">Insights</Link>
            <Link href="/resources" className="hover:text-accent-500 transition">Resources</Link>
            <Link href="/company" className="hover:text-accent-500 transition">Company</Link>
            <Link href="/contact" className="hover:text-accent-500 transition">Contact</Link>
          </div>
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-500">
          <Link href="/legal/privacy" className="hover:text-gray-700 dark:hover:text-gray-300">
            Privacy Policy
          </Link>
          <Link href="/legal/terms" className="hover:text-gray-700 dark:hover:text-gray-300">
            Terms of Service
          </Link>
          <Link href="/legal/sla" className="hover:text-gray-700 dark:hover:text-gray-300">
            Service Level Agreement
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8 text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Teklini Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
}