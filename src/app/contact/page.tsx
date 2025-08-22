'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In Phase 2: Send to API or serverless function
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Thank You!</h1>
        <p className="text-gray-700 dark:text-gray-300">
          We’ve received your message and will respond within 24 hours.
        </p>
        <p className="mt-4">
          For urgent requests, call or WhatsApp: <strong>+254 700 000 000</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Let’s Build Together</h1>
      <p className="text-xl text-gray-700 dark:text-gray-300 mb-12">
        Whether you need a custom web app, API integration, or AI automation — we’re here to help.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold mb-6">Get a Quote</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input type="text" required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Project Type</label>
              <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800">
                <option>Web Development</option>
                <option>AI & Automation</option>
                <option>API Integration</option>
                <option>Digital Strategy</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Tell Us About Your Project</label>
              <textarea rows={5} required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800"></textarea>
            </div>
            <button
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-medium"
            >
              Send Request
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Contact Info</h2>
          <div className="space-y-4">
            <div>
              <strong>Email:</strong> hello@teklini.tech
            </div>
            <div>
              <strong>Phone / WhatsApp:</strong> +254 700 000 000
            </div>
            <div>
              <strong>Location:</strong> Nairobi, Kenya
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <strong>Note:</strong> We accept deposits via M-Pesa. Invoices include STK Push support.
          </div>

          <div className="mt-8">
            <a
              href="https://wa.me/254791832015"
              target="_blank"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg inline-flex items-center"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}