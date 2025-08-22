'use client';

import { useState } from 'react';
import Link from 'next/link';
import { List, X } from 'phosphor-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="backdrop-blur-md bg-white/80 dark:bg-neutral-900/80 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-xl text-primary-600">Teklini</Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-accent-500 transition">Home</Link>
            <Link href="/services" className="hover:text-accent-500 transition">Services</Link>
            <Link href="/work" className="hover:text-accent-500 transition">Work</Link>
            <Link href="/insights" className="hover:text-accent-500 transition">Insights</Link>
            <Link href="/company" className="hover:text-accent-500 transition">Company</Link>
            <Link href="/contact" className="hover:text-accent-500 transition">Contact</Link>
            <Link href="/resources" className="hover:text-accent-500 transition">Resources</Link>
          </nav>

          {/* Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={24} /> : <List size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white dark:bg-neutral-900 border-t border-gray-200 dark:border-gray-800">
            <div className="px-4 py-2 space-y-3">
              <Link href="/" className="block py-2" onClick={() => setIsOpen(false)}>Home</Link>
              <Link href="/services" className="block py-2" onClick={() => setIsOpen(false)}>Services</Link>
              <Link href="/work" className="block py-2" onClick={() => setIsOpen(false)}>Work</Link>
              <Link href="/insights" className="block py-2" onClick={() => setIsOpen(false)}>Insights</Link>
              <Link href="/company" className="block py-2" onClick={() => setIsOpen(false)}>Company</Link>
              <Link href="/contact" className="block py-2" onClick={() => setIsOpen(false)}>Contact</Link>
              <Link href="/resources" className="block py-2" onClick={() => setIsOpen(false)}>Resources</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}