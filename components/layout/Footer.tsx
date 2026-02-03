import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Mail } from 'lucide-react';

// Footer navigation links
const FOOTER_LINKS = [
  {
    title: 'Product',
    links: [
      { title: 'Features', href: '/#features' },
      { title: 'Pricing', href: '/pricing' },
      { title: 'Roadmap', href: '/roadmap' },
      { title: 'Changelog', href: '/changelog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { title: 'About', href: '/about' },
      { title: 'Blog', href: '/blog' },
      { title: 'Careers', href: '/careers' },
      { title: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { title: 'Documentation', href: '/docs' },
      { title: 'Support', href: '/support' },
      { title: 'API', href: '/api' },
      { title: 'Community', href: '/community' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { title: 'Privacy Policy', href: '/privacy' },
      { title: 'Terms of Service', href: '/terms' },
      { title: 'Cookie Policy', href: '/cookies' },
      { title: 'Security', href: '/security' },
    ],
  },
];

const SOCIAL_LINKS = [
  { title: 'GitHub', href: 'https://github.com', icon: Github },
  { title: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { title: 'Email', href: 'mailto:hello@example.com', icon: Mail },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-t from-indigo-50 to-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">TF</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                TaskFlow
              </span>
            </div>
            <p className="text-gray-600 mb-4 max-w-sm">
              A professional task management solution for individuals and teams.
              Organize, prioritize, and accomplish your goals with ease.
            </p>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={social.title}
                    variant="outline"
                    size="sm"
                    className="rounded-full border-2 border-gray-300 hover:border-indigo-400"
                    asChild
                  >
                    <Link href={social.href} aria-label={social.title}>
                      <Icon className="h-4 w-4 text-gray-600" />
                    </Link>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {FOOTER_LINKS.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-gray-800 mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-indigo-600 text-sm transition-colors"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-200" />

        {/* Copyright and Secondary Links */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © {currentYear} TaskFlow. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-600 hover:text-indigo-600 text-sm">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-600 hover:text-indigo-600 text-sm">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-gray-600 hover:text-indigo-600 text-sm">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;