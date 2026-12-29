'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-blue-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="font-bold text-2xl mb-4" style={{color: '#1434CB'}}>
              Secure Seniorz
            </div>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Protecting seniors from fraud and scams through education, awareness, and community support. Your security is our priority.
            </p>
          </div>

          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-blue-700 cursor-pointer">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/statistics" className="text-gray-600 hover:text-blue-700 cursor-pointer">
                  Security Statistics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Get Help</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/get-help" className="text-gray-600 hover:text-blue-700 cursor-pointer">
                  Get Help After a Scam
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-blue-700 cursor-pointer">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/presentation" className="text-gray-600 hover:text-blue-700 cursor-pointer">
                  Request Presentation
                </Link>
              </li>
              <li>
                <a href="tel:1-833-372-8311" className="text-gray-600 hover:text-blue-700 cursor-pointer">
                  Report Fraud: (833) FRAUD-11
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-300">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Secure Seniorz. All rights reserved. Protecting seniors nationwide.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <Link href="/privacy" className="text-gray-600 hover:text-gray-900 text-sm cursor-pointer">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-600 hover:text-gray-900 text-sm cursor-pointer">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
