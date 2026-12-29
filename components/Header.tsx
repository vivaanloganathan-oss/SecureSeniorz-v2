'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAwarenessDropdown, setShowAwarenessDropdown] = useState(false);
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="Secure Seniorz Logo"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span className="font-bold text-xl sm:text-2xl" style={{ color: '#1434CB' }}>
                Secure Seniorz
              </span>
            </Link>
          </div>

          <nav className="hidden xl:flex items-center space-x-6">
            <Link href="/our-approach" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap">
              Our Approach
            </Link>
            <div
              className="relative group"
              onMouseEnter={() => setShowAwarenessDropdown(true)}
              onMouseLeave={() => setShowAwarenessDropdown(false)}
            >
              <button className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1">
                Awareness
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className={`ri-arrow-down-s-line text-lg transition-transform duration-200 ${showAwarenessDropdown ? 'rotate-180' : ''}`}></i>
                </div>
              </button>
              <div className={`absolute top-full left-0 mt-2 bg-white shadow-xl rounded-xl border border-gray-200 py-2 min-w-[200px] z-50 transition-all duration-200 ${showAwarenessDropdown ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                <Link
                  href="/live-scam-tracker"
                  className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-radar-line"></i>
                    </div>
                    <span>Scam Tracker</span>
                  </div>
                </Link>
                <Link
                  href="/interactive-training"
                  className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-gamepad-line"></i>
                    </div>
                    <span>Interactive Training</span>
                  </div>
                </Link>
                <Link
                  href="/resources"
                  className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-folder-info-line"></i>
                    </div>
                    <span>Resources</span>
                  </div>
                </Link>
                <Link
                  href="/get-help"
                  className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-question-line"></i>
                    </div>
                    <span>Get Help After a Scam</span>
                  </div>
                </Link>
                <Link
                  href="/statistics"
                  className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-bar-chart-line"></i>
                    </div>
                    <span>Statistics</span>
                  </div>
                </Link>
              </div>
            </div>
            <div
              className="relative group"
              onMouseEnter={() => setShowCompanyDropdown(true)}
              onMouseLeave={() => setShowCompanyDropdown(false)}
            >
              <button className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1">
                Company
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className={`ri-arrow-down-s-line text-lg transition-transform duration-200 ${showCompanyDropdown ? 'rotate-180' : ''}`}></i>
                </div>
              </button>
              <div className={`absolute top-full left-0 mt-2 bg-white shadow-xl rounded-xl border border-gray-200 py-2 min-w-[180px] z-50 transition-all duration-200 ${showCompanyDropdown ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                <Link
                  href="/about"
                  className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-information-line"></i>
                    </div>
                    <span>About</span>
                  </div>
                </Link>
                <Link
                  href="/contact"
                  className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-mail-line"></i>
                    </div>
                    <span>Contact</span>
                  </div>
                </Link>
              </div>
            </div>
          </nav>

          <div className="flex items-center space-x-3">
            <Link
              href="/scam-detector"
              className="hidden xl:flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg cursor-pointer whitespace-nowrap"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-shield-check-line"></i>
              </div>
              <span>AI Scam Detector</span>
            </Link>

            <Link
              href="/scam-watch"
              className="hidden xl:flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg font-medium transition-all hover:from-green-700 hover:to-green-800 shadow-md hover:shadow-lg cursor-pointer whitespace-nowrap"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-robot-2-line"></i>
              </div>
              <span>AI Chat Assistant</span>
            </Link>

            <a
              href="https://www.facebook.com/groups/1542994897061247/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:flex items-center justify-center w-10 h-10 text-white rounded-lg transition-colors cursor-pointer"
              style={{ backgroundColor: '#1434CB' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1129A3')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1434CB')}
              title="Join our Facebook Community"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-facebook-fill text-xl"></i>
              </div>
            </a>

            <a
              href="https://www.youtube.com/@SecureSeniorz"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:flex items-center justify-center w-10 h-10 bg-red-600 text-white rounded-lg transition-colors cursor-pointer hover:bg-red-700"
              title="Visit our YouTube Channel"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-youtube-fill text-xl"></i>
              </div>
            </a>

            <button
              aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 cursor-pointer"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <span className="text-2xl text-blue-900">{isMenuOpen ? "×" : "☰"}</span>
              </div>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <Link href="/get-help" className="font-bold text-blue-800 py-3">I’ve been scammed — get help</Link>
              <Link href="/our-approach" className="text-gray-700 hover:text-blue-600 py-2 cursor-pointer whitespace-nowrap">
                Our Approach
              </Link>
              <div className="py-2">
                <button
                  onClick={() => setShowAwarenessDropdown(!showAwarenessDropdown)}
                  className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap flex items-center gap-1 w-full"
                >
                  Awareness
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className={`ri-arrow-down-s-line text-lg transition-transform ${showAwarenessDropdown ? 'rotate-180' : ''}`}></i>
                  </div>
                </button>
                {showAwarenessDropdown && (
                  <div className="pl-4 mt-2 space-y-2">
                    <Link href="/live-scam-tracker" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 py-1 cursor-pointer whitespace-nowrap">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-radar-line"></i>
                      </div>
                      <span>Scam Tracker</span>
                    </Link>
                    <Link href="/interactive-training" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 py-1 cursor-pointer whitespace-nowrap">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-gamepad-line"></i>
                      </div>
                      <span>Interactive Training</span>
                    </Link>
                    <Link href="/resources" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 py-1 cursor-pointer whitespace-nowrap">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-folder-info-line"></i>
                      </div>
                      <span>Resources</span>
                    </Link>
                    <Link href="/get-help" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 py-1 cursor-pointer whitespace-nowrap">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-question-line"></i>
                      </div>
                      <span>Get Help After a Scam</span>
                    </Link>
                    <Link href="/statistics" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 py-1 cursor-pointer whitespace-nowrap">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-bar-chart-line"></i>
                      </div>
                      <span>Statistics</span>
                    </Link>
                  </div>
                )}
              </div>
              <div className="py-2">
                <button
                  onClick={() => setShowCompanyDropdown(!showCompanyDropdown)}
                  className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap flex items-center gap-1 w-full"
                >
                  Company
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className={`ri-arrow-down-s-line text-lg transition-transform ${showCompanyDropdown ? 'rotate-180' : ''}`}></i>
                  </div>
                </button>
                {showCompanyDropdown && (
                  <div className="pl-4 mt-2 space-y-2">
                    <Link href="/about" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 py-1 cursor-pointer whitespace-nowrap">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-information-line"></i>
                      </div>
                      <span>About</span>
                    </Link>
                    <Link href="/contact" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 py-1 cursor-pointer whitespace-nowrap">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-mail-line"></i>
                      </div>
                      <span>Contact</span>
                    </Link>
                  </div>
                )}
              </div>
              <div className="pt-2 space-y-2">
                <Link
                  href="/scam-detector"
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all hover:from-blue-700 hover:to-blue-800 shadow-md cursor-pointer whitespace-nowrap w-fit"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-shield-check-line"></i>
                  </div>
                  <span>AI Scam Detector</span>
                </Link>
                <Link
                  href="/scam-watch"
                  className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg font-medium transition-all hover:from-green-700 hover:to-green-800 shadow-md cursor-pointer whitespace-nowrap w-fit"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-robot-2-line"></i>
                  </div>
                  <span>AI Chat Assistant</span>
                </Link>
                <a
                  href="https://www.facebook.com/groups/1542994897061247/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap w-fit"
                  style={{ backgroundColor: '#1434CB' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1129A3')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1434CB')}
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-facebook-fill"></i>
                  </div>
                  <span>Community</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
