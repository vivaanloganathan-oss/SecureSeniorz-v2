'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { useState } from 'react';

export default function ScamTracking() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedScam, setSelectedScam] = useState(null);

  const categories = [
    { id: 'all', name: 'All Scams', icon: 'ri-shield-line', color: 'slate' },
    { id: 'phone', name: 'Phone Scams', icon: 'ri-phone-line', color: 'rose' },
    { id: 'email', name: 'Email Phishing', icon: 'ri-mail-line', color: 'amber' },
    { id: 'romance', name: 'Romance Scams', icon: 'ri-heart-line', color: 'fuchsia' },
    { id: 'lottery', name: 'Lottery Scams', icon: 'ri-award-line', color: 'sky' },
    { id: 'tech', name: 'Tech Support', icon: 'ri-computer-line', color: 'emerald' },
    { id: 'investment', name: 'Investment Fraud', icon: 'ri-bank-line', color: 'violet' }
  ];

  const scams = [
    {
      id: 1,
      category: 'phone',
      title: 'IRS Tax Scam',
      description: 'Scammers impersonate IRS agents claiming you owe back taxes and threatening arrest if not paid immediately.',
      severity: 'High',
      victims: 15890,
      avgLoss: 4200,
      date: '2024-01-15',
      details: 'Fraudsters call claiming to be from the IRS, using aggressive tactics and threats of arrest, deportation, or license suspension. They demand immediate payment via wire transfer, prepaid debit cards, or gift cards. The IRS will never call to demand immediate payment, threaten to bring in law enforcement, or ask for payment via gift cards.',
      redFlags: [
        'Demands immediate payment',
        'Threatens arrest or legal action',
        'Requests payment via gift cards or wire transfer',
        'Caller ID shows "IRS" or government agency',
        'Aggressive or threatening tone'
      ],
      protection: [
        'Hang up immediately if threatened',
        'Contact the IRS directly using official numbers',
        'Never provide personal information over the phone',
        'Report the call to the Treasury Inspector General',
        'Remember: IRS contacts by mail first, not phone'
      ]
    },
    {
      id: 2,
      category: 'phone',
      title: 'Grandparent Scam',
      description: 'Caller pretends to be a grandchild in urgent trouble, needing money immediately for bail or emergency.',
      severity: 'Critical',
      victims: 12450,
      avgLoss: 8900,
      date: '2024-01-18',
      details: 'Scammers call seniors pretending to be a grandchild in distress, claiming they\'ve been arrested, in an accident, or facing an emergency. They beg the grandparent not to tell their parents and request immediate money transfer. Often, a second person poses as a lawyer or police officer to add legitimacy.',
      redFlags: [
        'Urgent plea for money',
        'Requests secrecy from other family members',
        'Claims of arrest or accident',
        'Demands wire transfer or gift cards',
        'Voice sounds similar but slightly off'
      ],
      protection: [
        'Ask questions only the real grandchild would know',
        'Hang up and call your grandchild directly',
        'Contact other family members to verify',
        'Never send money without verification',
        'Establish a family code word for emergencies'
      ]
    },
    {
      id: 3,
      category: 'email',
      title: 'Bank Account Verification',
      description: 'Fake emails claiming your bank account has been compromised and needs immediate verification.',
      severity: 'High',
      victims: 23100,
      avgLoss: 3200,
      date: '2024-01-20',
      details: 'Phishing emails appear to come from your bank, warning of suspicious activity or account compromise. They include urgent language and links to fake websites that look identical to your bank\'s site. Once you enter your credentials, scammers steal your login information and drain your account.',
      redFlags: [
        'Urgent security warnings',
        'Generic greetings like "Dear Customer"',
        'Suspicious sender email address',
        'Links that don\'t match bank\'s official URL',
        'Requests for full account credentials'
      ],
      protection: [
        'Never click links in suspicious emails',
        'Type your bank\'s URL directly into browser',
        'Call your bank using the number on your card',
        'Check sender email address carefully',
        'Enable two-factor authentication'
      ]
    },
    {
      id: 4,
      category: 'email',
      title: 'Package Delivery Scam',
      description: 'Fake delivery notifications claiming you need to pay fees or update information to receive a package.',
      severity: 'Medium',
      victims: 18700,
      avgLoss: 450,
      date: '2024-01-22',
      details: 'Scammers send emails or texts claiming to be from UPS, FedEx, USPS, or Amazon, stating there\'s a problem with a delivery. They ask you to click a link to pay a small fee, update your address, or track your package. The link leads to a fake website designed to steal your credit card information.',
      redFlags: [
        'Unexpected delivery notifications',
        'Requests for small "delivery fees"',
        'Suspicious tracking links',
        'Poor grammar or spelling',
        'Urgent deadline to claim package'
      ],
      protection: [
        'Check your actual orders directly on retailer sites',
        'Don\'t click links in unexpected messages',
        'Use official tracking numbers from your orders',
        'Contact the shipping company directly',
        'Be wary of small fee requests'
      ]
    },
    {
      id: 5,
      category: 'romance',
      title: 'Online Dating Investment Scam',
      description: 'Romance scammer builds relationship then introduces fake investment opportunity promising high returns.',
      severity: 'Critical',
      victims: 8900,
      avgLoss: 15600,
      date: '2024-01-12',
      details: 'After establishing an online romantic relationship over weeks or months, the scammer introduces a "lucrative investment opportunity" in cryptocurrency, forex, or other markets. They may show fake profits to build trust, then convince the victim to invest larger amounts. When the victim tries to withdraw funds, the money is gone.',
      redFlags: [
        'Quick profession of love',
        'Never wants to meet in person or video chat',
        'Introduces investment opportunities',
        'Shows screenshots of "profits"',
        'Asks for money or investment'
      ],
      protection: [
        'Be skeptical of online relationships that move quickly',
        'Never send money to someone you haven\'t met',
        'Research investment opportunities independently',
        'Video chat to verify identity',
        'Discuss with trusted friends or family'
      ]
    },
    {
      id: 6,
      category: 'romance',
      title: 'Military Romance Scam',
      description: 'Scammer poses as military personnel stationed overseas, eventually requesting money for various emergencies.',
      severity: 'High',
      victims: 11200,
      avgLoss: 12800,
      date: '2024-01-25',
      details: 'Fraudsters create fake profiles claiming to be U.S. military members deployed overseas. They use stolen photos of real service members and build emotional connections. Eventually, they claim to need money for emergency leave, medical bills, or to ship items home. Real military members have access to medical care and don\'t need to pay for leave.',
      redFlags: [
        'Claims to be deployed overseas',
        'Uses military jargon incorrectly',
        'Requests money for leave or medical care',
        'Can\'t video chat due to "security"',
        'Asks for money to be sent via wire transfer'
      ],
      protection: [
        'Reverse image search profile photos',
        'Know that military members don\'t pay for leave',
        'Be wary of quick emotional attachment',
        'Never send money to online contacts',
        'Report suspicious profiles to dating sites'
      ]
    },
    {
      id: 7,
      category: 'lottery',
      title: 'Foreign Lottery Winner',
      description: 'Notification claiming you won a foreign lottery you never entered, requiring fees to claim prize.',
      severity: 'Medium',
      victims: 9800,
      avgLoss: 2100,
      date: '2024-01-28',
      details: 'You receive a letter, email, or call claiming you\'ve won a lottery in another country (often Canada, Australia, or Europe). To claim your "winnings," you must pay taxes, processing fees, or customs charges upfront. After payment, the scammer disappears and there is no prize.',
      redFlags: [
        'Winning a lottery you didn\'t enter',
        'Requests for upfront fees or taxes',
        'Pressure to act quickly',
        'Claims of international lottery',
        'Requests for bank account information'
      ],
      protection: [
        'Remember: you can\'t win a lottery you didn\'t enter',
        'Legitimate lotteries deduct taxes from winnings',
        'Never pay fees to claim a prize',
        'Don\'t provide bank account information',
        'Report lottery scams to the FTC'
      ]
    },
    {
      id: 8,
      category: 'lottery',
      title: 'Publishers Clearing House Scam',
      description: 'Fake notification claiming you won PCH sweepstakes, demanding payment for taxes or processing.',
      severity: 'High',
      victims: 7600,
      avgLoss: 3800,
      date: '2024-01-30',
      details: 'Scammers impersonate Publishers Clearing House, calling or emailing to say you\'ve won a major prize. They ask for payment to cover taxes, insurance, or processing fees before you can receive your winnings. Real PCH winners are notified in person by the Prize Patrol and never asked to pay fees.',
      redFlags: [
        'Requests for payment to claim prize',
        'Asks for bank account or credit card info',
        'Claims you must act immediately',
        'Contact via phone or email (not in person)',
        'Threatens to give prize to someone else'
      ],
      protection: [
        'Know that PCH notifies winners in person',
        'Never pay to claim a prize',
        'Don\'t provide financial information',
        'Contact PCH directly to verify',
        'Report impersonators to PCH and authorities'
      ]
    },
    {
      id: 9,
      category: 'tech',
      title: 'Microsoft Tech Support Scam',
      description: 'Fake tech support calls claiming your computer has viruses and offering to fix it for a fee.',
      severity: 'Critical',
      victims: 19400,
      avgLoss: 1800,
      date: '2024-01-16',
      details: 'Scammers call claiming to be from Microsoft or another tech company, warning that your computer is infected with viruses or has been hacked. They ask for remote access to "fix" the problem, then either install malware, steal personal information, or charge hundreds of dollars for unnecessary services.',
      redFlags: [
        'Unsolicited calls about computer problems',
        'Claims of virus or security breach',
        'Requests for remote access',
        'High-pressure sales tactics',
        'Demands immediate payment'
      ],
      protection: [
        'Hang up on unsolicited tech support calls',
        'Microsoft never makes unsolicited calls',
        'Never give remote access to strangers',
        'Use reputable antivirus software',
        'Contact tech companies directly if concerned'
      ]
    },
    {
      id: 10,
      category: 'tech',
      title: 'Pop-up Virus Warning',
      description: 'Fake virus warnings appear on screen with urgent messages to call a tech support number.',
      severity: 'High',
      victims: 14200,
      avgLoss: 950,
      date: '2024-02-01',
      details: 'While browsing, a pop-up appears claiming your computer is infected, often with alarming sounds and messages. It displays a phone number to call for "immediate support." These are fake warnings designed to scare you into calling scammers who will charge for unnecessary services or steal your information.',
      redFlags: [
        'Pop-ups that won\'t close',
        'Alarming sounds or messages',
        'Phone numbers in error messages',
        'Claims computer is locked',
        'Urgent warnings to call immediately'
      ],
      protection: [
        'Close browser using Task Manager',
        'Don\'t call numbers in pop-ups',
        'Run legitimate antivirus scan',
        'Clear browser cache and cookies',
        'Keep browser and OS updated'
      ]
    },
    {
      id: 11,
      category: 'investment',
      title: 'Cryptocurrency Investment Scam',
      description: 'Fake investment platform promising guaranteed high returns on cryptocurrency investments.',
      severity: 'Critical',
      victims: 13800,
      avgLoss: 22400,
      date: '2024-01-19',
      details: 'Scammers create professional-looking cryptocurrency investment platforms promising unrealistic returns. They may show fake profits in your account to encourage larger investments. When you try to withdraw funds, they demand additional fees or taxes, or simply disappear with your money.',
      redFlags: [
        'Guaranteed high returns',
        'Pressure to invest quickly',
        'Requests for additional fees to withdraw',
        'Unsolicited investment offers',
        'Celebrity endorsements (often fake)'
      ],
      protection: [
        'Research investments thoroughly',
        'Be skeptical of guaranteed returns',
        'Use only regulated exchanges',
        'Never invest money you can\'t afford to lose',
        'Consult with licensed financial advisors'
      ]
    },
    {
      id: 12,
      category: 'investment',
      title: 'Ponzi Scheme',
      description: 'Investment fraud where returns to earlier investors are paid using funds from new investors.',
      severity: 'Critical',
      victims: 6700,
      avgLoss: 45000,
      date: '2024-01-24',
      details: 'A fraudulent investment operation where returns to existing investors are paid from funds contributed by new investors rather than from legitimate profits. The scheme requires a constant flow of new money to survive and eventually collapses when recruitment slows or too many investors try to cash out.',
      redFlags: [
        'Consistent high returns regardless of market',
        'Overly complex or secretive strategies',
        'Difficulty receiving payments',
        'Pressure to recruit new investors',
        'Unregistered investments'
      ],
      protection: [
        'Verify investments are registered with SEC',
        'Be wary of consistent high returns',
        'Research the company and principals',
        'Get everything in writing',
        'Consult independent financial advisors'
      ]
    }
  ];

  const filteredScams = selectedCategory === 'all'
    ? scams
    : scams.filter(scam => scam.category === selectedCategory);

  const getCategoryColor = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : 'slate';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Scam Detail Modal */}
      {selectedScam && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedScam.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                      selectedScam.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {selectedScam.severity} Alert
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-${getCategoryColor(selectedScam.category)}-100 text-${getCategoryColor(selectedScam.category)}-700`}>
                      {categories.find(c => c.id === selectedScam.category)?.name}
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedScam.title}</h2>
                  <p className="text-gray-600">{selectedScam.description}</p>
                </div>
                <button
                  onClick={() => setSelectedScam(null)}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer ml-4 flex-shrink-0"
                >
                  <i className="ri-close-line text-2xl text-gray-500"></i>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <i className="ri-group-line"></i>
                    <span className="text-sm">Victims</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{formatNumber(selectedScam.victims)}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <i className="ri-money-dollar-circle-line"></i>
                    <span className="text-sm">Avg Loss</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(selectedScam.avgLoss)}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <i className="ri-calendar-line"></i>
                    <span className="text-sm">Reported</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{new Date(selectedScam.date).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <i className="ri-information-line"></i>
                    How This Scam Works
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{selectedScam.details}</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <i className="ri-alert-line text-red-600"></i>
                    Red Flags to Watch For
                  </h3>
                  <ul className="space-y-2">
                    {selectedScam.redFlags.map((flag, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <i className="ri-close-circle-fill text-red-500 mt-1"></i>
                        <span className="text-gray-700">{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <i className="ri-shield-check-line text-green-600"></i>
                    How to Protect Yourself
                  </h3>
                  <ul className="space-y-2">
                    {selectedScam.protection.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <i className="ri-checkbox-circle-fill text-green-500 mt-1"></i>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 flex-shrink-0">
                    <i className="ri-phone-line text-xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Been Targeted by This Scam?</h4>
                    <p className="text-gray-700 mb-3">
                      If you've encountered this scam or lost money, report it immediately and get help from our support team.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href="https://reportfraud.ftc.gov/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Report to FTC
                      </a>
                      <Link
                        href="/contact"
                        className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Contact Support
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <i className="ri-alarm-warning-line text-xl"></i>
              <span className="font-semibold">Training library</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Scam examples
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-red-100">
              Learn to recognize common tactics in these historical examples.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === category.id
                    ? `bg-${category.color}-100 text-${category.color}-700 border-2 border-${category.color}-300`
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-transparent'
                }`}
              >
                <i className={`${category.icon} text-lg`}></i>
                <span>{category.name}</span>
                {category.id !== 'all' && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    selectedCategory === category.id
                      ? `bg-${category.color}-200`
                      : 'bg-gray-200'
                  }`}>
                    {scams.filter(s => s.category === category.id).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Scams Grid */}
      <section className="py-12 bg-gray-50 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-gray-600">
              Showing <span className="font-bold text-gray-900">{filteredScams.length}</span> active scam{filteredScams.length !== 1 ? 's' : ''}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <i className="ri-time-line"></i>
              <span>Updated daily</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScams.map((scam) => (
              <div
                key={scam.id}
                onClick={() => setSelectedScam(scam)}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className={`h-2 bg-${getCategoryColor(scam.category)}-500`}></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      scam.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                      scam.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {scam.severity}
                    </span>
                    <i className={`${categories.find(c => c.id === scam.category)?.icon} text-2xl text-${getCategoryColor(scam.category)}-500`}></i>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {scam.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {scam.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 flex items-center gap-1">
                        <i className="ri-group-line"></i>
                        Victims
                      </span>
                      <span className="font-bold text-gray-900">{formatNumber(scam.victims)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 flex items-center gap-1">
                        <i className="ri-money-dollar-circle-line"></i>
                        Avg Loss
                      </span>
                      <span className="font-bold text-gray-900">{formatCurrency(scam.avgLoss)}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {new Date(scam.date).toLocaleDateString()}
                    </span>
                    <span className="text-sm font-medium text-blue-600 group-hover:text-blue-700 flex items-center gap-1">
                      View Details
                      <i className="ri-arrow-right-line"></i>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <i className="ri-shield-check-line text-5xl mb-4"></i>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Encountered a Scam?
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                Don't face it alone. Our team is here to help you report fraud, protect your accounts, and recover from scams.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Get Help Now
                </Link>
                <a
                  href="https://reportfraud.ftc.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Report to FTC
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
