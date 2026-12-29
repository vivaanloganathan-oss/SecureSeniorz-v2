'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function FraudResources() {
  const [selectedTab, setSelectedTab] = useState('basics');

  const basics = [
    {
      title: 'Learn about common types of scams',
      description: 'Scams are constantly changing. You can protect yourself by knowing what to look out for.',
      link: '/blog'
    },
    {
      title: 'Understand identity theft',
      description: 'Identity theft occurs when someone steals your personal information to commit fraud. No matter how much goes missing, you should take action.',
      link: '/blog'
    },
    {
      title: 'Learn how to protect yourself and others from fraud and scams',
      description: 'Fraud and scams can happen at any time and any place. It\'s important to know the warning signs.',
      link: '/blog'
    }
  ];

  const keyTerms = [
    { term: 'Elder financial exploitation', description: 'Financial abuse targeting older adults through deception or manipulation' },
    { term: 'Foreclosure relief scam', description: 'Fraudulent offers to help homeowners avoid foreclosure' },
    { term: 'Fraud alert for prevention', description: 'A notice placed on your credit report to help prevent identity theft' },
    { term: 'Fraud by fiduciaries', description: 'When someone entrusted with managing your money misuses it' },
    { term: 'Identity theft', description: 'Unauthorized use of your personal information to commit fraud' },
    { term: 'Imposter scams', description: 'Scammers pretending to be someone you trust' },
    { term: 'Mail fraud', description: 'Using postal services to carry out fraudulent schemes' },
    { term: 'Phishing', description: 'Fraudulent attempts to obtain sensitive information via email or text' },
    { term: 'Security freeze for prevention', description: 'Restricting access to your credit report to prevent fraud' },
    { term: 'Spoofing', description: 'Disguising communication to appear from a trusted source' },
    { term: 'Wire or money transfer fraud', description: 'Scams involving fraudulent wire transfers or money orders' }
  ];

  const commonIssues = [
    {
      title: 'You notice an unauthorized transaction or money missing from your bank account',
      description: 'Contact your bank immediately to report the unauthorized transaction and request a fraud investigation.',
      icon: 'ri-bank-line'
    },
    {
      title: 'You and your family are worried about fraud after a natural disaster',
      description: 'Be alert for disaster-related scams. Verify all relief organizations and never give personal information to unsolicited callers.',
      icon: 'ri-flood-line'
    },
    {
      title: 'You think a family member or friend might be the victim of financial exploitation',
      description: 'Look for warning signs like sudden changes in financial situation, unusual bank activity, or isolation from family.',
      icon: 'ri-user-heart-line'
    }
  ];

  const yourRights = [
    {
      title: 'Get your money back if someone took funds without approval',
      description: 'You have the right to dispute unauthorized transactions. Contact your financial institution within 60 days.',
      icon: 'ri-refund-line'
    },
    {
      title: 'Add your phone number to the National Do Not Call Registry',
      description: 'Register your phone number to reduce unwanted telemarketing calls.',
      link: 'https://www.donotcall.gov/',
      icon: 'ri-phone-lock-line'
    },
    {
      title: 'Contact adult protective services',
      description: 'If the victim is an older person or person with a disability, contact your local adult protective services agency.',
      icon: 'ri-shield-user-line'
    }
  ];

  const howToGuides = [
    {
      title: 'How to get help if you are the victim of a scam',
      steps: [
        'Stop all contact with the scammer immediately',
        'Contact your bank or credit card company',
        'File a report with the FTC at ReportFraud.ftc.gov',
        'Report to the FBI Internet Crime Complaint Center (IC3)',
        'Contact local law enforcement',
        'Place a fraud alert on your credit reports'
      ],
      icon: 'ri-lifebuoy-line'
    },
    {
      title: 'How to manage someone else\'s money responsibly',
      steps: [
        'Keep detailed records of all transactions',
        'Never mix your money with the person\'s money',
        'Avoid conflicts of interest',
        'Get written permission for major decisions',
        'Keep family members informed',
        'Consult professionals when needed'
      ],
      icon: 'ri-hand-coin-line'
    },
    {
      title: 'How to spot the classic warning signs of fraud and scams',
      steps: [
        'Pressure to act immediately or urgently',
        'Requests for payment via gift cards, wire transfer, or cryptocurrency',
        'Offers that seem too good to be true',
        'Requests for personal or financial information',
        'Threats of arrest, lawsuit, or other consequences',
        'Claims you\'ve won a prize but must pay fees first'
      ],
      icon: 'ri-eye-line'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <section className="relative py-24 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Fraud and Scams
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Losing money or property to scams and fraud can be devastating. Our resources can help you prevent, recognize, and report scams and fraud.
            </p>
          </div>
        </div>
      </section>

      <section className="py-4 bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedTab('basics')}
              className={`px-5 py-2.5 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap text-sm ${
                selectedTab === 'basics'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Get Started
            </button>
            <button
              onClick={() => setSelectedTab('terms')}
              className={`px-5 py-2.5 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap text-sm ${
                selectedTab === 'terms'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Key Terms
            </button>
            <button
              onClick={() => setSelectedTab('situation')}
              className={`px-5 py-2.5 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap text-sm ${
                selectedTab === 'situation'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Your Situation
            </button>
            <button
              onClick={() => setSelectedTab('action')}
              className={`px-5 py-2.5 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap text-sm ${
                selectedTab === 'action'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Take Action
            </button>
          </div>
        </div>
      </section>

      {selectedTab === 'basics' && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Basics</h2>
                  <div className="w-20 h-1 bg-emerald-600 rounded-full"></div>
                </div>

                <div className="space-y-6">
                  {basics.map((item, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {item.description}
                      </p>
                      <Link
                        href={item.link}
                        className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 cursor-pointer whitespace-nowrap"
                      >
                        Read more
                        <i className="ri-arrow-right-line"></i>
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Explore all basics
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>

              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Quick Safety Reminders</h2>
                  <div className="w-20 h-1 bg-teal-600 rounded-full"></div>
                </div>

                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 flex-shrink-0">
                        <i className="ri-shield-check-line text-xl text-white"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Verify Before You Trust</h4>
                        <p className="text-gray-700">Always verify the identity of anyone asking for personal information or money. Look up official contact information independently.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 flex-shrink-0">
                        <i className="ri-lock-line text-xl text-white"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Protect Your Information</h4>
                        <p className="text-gray-700">Never share passwords, PINs, or Social Security numbers. Legitimate organizations won't ask for this information.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 flex-shrink-0">
                        <i className="ri-time-line text-xl text-white"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Don't Rush</h4>
                        <p className="text-gray-700">Scammers create urgency to pressure you. Take time to think, research, and consult with trusted family or friends.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 flex-shrink-0">
                        <i className="ri-alert-line text-xl text-white"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Report Suspicious Activity</h4>
                        <p className="text-gray-700">If something feels wrong, report it. Your report can help protect others from falling victim to the same scam.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-white border-2 border-emerald-200 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-emerald-100 flex-shrink-0">
                      <i className="ri-phone-line text-xl text-emerald-600"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Still have a question?</h4>
                      <p className="text-gray-700 mb-3">Call us if you still can't find what you're looking for.</p>
                      <p className="text-2xl font-bold text-emerald-600">(855) 411-2372</p>
                      <p className="text-sm text-gray-600 mt-1">TTY/TDD: (855) 729-2372</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {selectedTab === 'terms' && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Terms</h2>
              <p className="text-xl text-gray-600">Understanding common fraud and scam terminology</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {keyTerms.map((item, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all hover:border-emerald-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-emerald-100 flex-shrink-0">
                      <i className="ri-bookmark-line text-emerald-600"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{item.term}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-10 text-white">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm flex-shrink-0">
                  <i className="ri-book-open-line text-3xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Want to Learn More?</h3>
                  <p className="text-emerald-100 mb-4">Explore our comprehensive guides and educational resources to protect yourself from fraud.</p>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View All Resources
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {selectedTab === 'situation' && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Common Issues</h2>
                  <div className="w-20 h-1 bg-emerald-600 rounded-full"></div>
                </div>

                <div className="space-y-6">
                  {commonIssues.map((issue, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-emerald-100 flex-shrink-0">
                          <i className={`${issue.icon} text-xl text-emerald-600`}></i>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{issue.title}</h3>
                          <p className="text-gray-600 leading-relaxed">{issue.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Get Help Now
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>

              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Know Your Rights</h2>
                  <div className="w-20 h-1 bg-teal-600 rounded-full"></div>
                </div>

                <div className="space-y-6">
                  {yourRights.map((right, index) => (
                    <div key={index} className="bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-100 rounded-xl p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-teal-600 flex-shrink-0">
                          <i className={`${right.icon} text-xl text-white`}></i>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{right.title}</h3>
                          <p className="text-gray-700 leading-relaxed mb-3">{right.description}</p>
                          {right.link && (
                            <a
                              href={right.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 cursor-pointer whitespace-nowrap"
                            >
                              Learn more
                              <i className="ri-external-link-line"></i>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 bg-white border-2 border-orange-200 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-100 flex-shrink-0">
                      <i className="ri-information-line text-xl text-orange-600"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Consumer Financial Protection Bureau</h4>
                      <p className="text-gray-700 mb-3">We're a U.S. government agency that makes sure banks, lenders, and other financial companies treat you fairly.</p>
                      <a
                        href="https://www.consumerfinance.gov/about-us/the-bureau/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 cursor-pointer whitespace-nowrap"
                      >
                        Learn about CFPB
                        <i className="ri-external-link-line"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {selectedTab === 'action' && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Take Action</h2>
              <p className="text-xl text-gray-600">Step-by-step guides to protect yourself and respond to fraud</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {howToGuides.map((guide, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-shadow">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-emerald-100 mb-6">
                    <i className={`${guide.icon} text-2xl text-emerald-600`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">{guide.title}</h3>
                  <ul className="space-y-3">
                    {guide.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex items-start gap-3">
                        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-emerald-600 text-white text-xs font-bold flex-shrink-0 mt-0.5">
                          {stepIndex + 1}
                        </div>
                        <span className="text-gray-700 text-sm leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl p-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-red-500 flex-shrink-0">
                  <i className="ri-alarm-warning-line text-3xl text-white"></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Submit a Complaint</h3>
                  <p className="text-lg text-gray-700 mb-6">
                    You can submit a complaint with the Federal Trade Commission to report fraud and help protect others.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="https://reportfraud.ftc.gov/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Report to FTC
                      <i className="ri-external-link-line"></i>
                    </a>
                    <a
                      href="https://www.ic3.gov"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Report to FBI IC3
                      <i className="ri-external-link-line"></i>
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 border-2 border-red-600 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Contact Us
                      <i className="ri-arrow-right-line"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-8 text-white">
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm mb-6">
                  <i className="ri-presentation-line text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold mb-3">Free Educational Presentations</h3>
                <p className="text-emerald-100 mb-6 leading-relaxed">
                  Request a free fraud prevention presentation for your community group, senior center, or organization.
                </p>
                <Link
                  href="/presentation"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Schedule Now
                  <i className="ri-arrow-right-line"></i>
                </Link>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm mb-6">
                  <i className="ri-line-chart-line text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold mb-3">Track Scam Reports</h3>
                <p className="text-blue-100 mb-6 leading-relaxed">
                  View real-time scam reports and statistics from your community and across the nation.
                </p>
                <Link
                  href="/scam-tracking"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  View Tracker
                  <i className="ri-arrow-right-line"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-gray-200">
            <div className="text-center mb-10">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4 bg-emerald-100">
                <i className="ri-mail-send-line text-2xl text-emerald-600"></i>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Stay Informed</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Subscribe to receive the latest fraud alerts and prevention tips
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-sm"
              />
              <button className="px-8 py-4 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
