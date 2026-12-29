'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function GetHelpPage() {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const toggleStep = (index: number) => {
    setExpandedStep(expandedStep === index ? null : index);
  };

  const immediateSteps = [
    {
      icon: 'ri-stop-circle-line',
      title: 'Stop All Communication',
      description: 'Immediately cease all contact with the scammer. Do not respond to calls, emails, or messages.',
      color: 'rgb(220, 38, 38)'
    },
    {
      icon: 'ri-bank-line',
      title: 'Contact Your Bank',
      description: 'Call your bank or credit card company immediately to report fraudulent transactions and freeze accounts if necessary.',
      color: 'rgb(234, 88, 12)'
    },
    {
      icon: 'ri-lock-password-line',
      title: 'Change Your Passwords',
      description: 'Update passwords for all accounts, especially if you shared login credentials. Enable two-factor authentication.',
      color: 'rgb(202, 138, 4)'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Monitor Your Credit',
      description: 'Place a fraud alert on your credit reports and monitor for suspicious activity. Consider a credit freeze.',
      color: 'rgb(22, 163, 74)'
    }
  ];

  const reportingResources = [
    {
      name: 'Federal Trade Commission (FTC)',
      description: 'Report fraud and identity theft',
      website: 'ReportFraud.ftc.gov',
      phone: '1-877-382-4357',
      icon: 'ri-government-line',
      color: 'rgb(37, 99, 235)'
    },
    {
      name: 'FBI Internet Crime Complaint Center',
      description: 'Report internet-facilitated crimes',
      website: 'ic3.gov',
      phone: 'Online reporting only',
      icon: 'ri-shield-star-line',
      color: 'rgb(79, 70, 229)'
    },
    {
      name: 'Social Security Administration',
      description: 'Report Social Security number misuse',
      website: 'oig.ssa.gov',
      phone: '1-800-269-0271',
      icon: 'ri-id-card-line',
      color: 'rgb(147, 51, 234)'
    },
    {
      name: 'Local Police Department',
      description: 'File a police report for documentation',
      website: 'Find your local department',
      phone: 'Non-emergency line',
      icon: 'ri-police-car-line',
      color: 'rgb(219, 39, 119)'
    }
  ];

  const recoverySteps = [
    {
      title: 'Document Everything',
      description: 'Keep detailed records of all communications, transactions, and evidence related to the scam.',
      icon: 'ri-file-list-3-line'
    },
    {
      title: 'Notify Credit Bureaus',
      description: 'Contact Equifax, Experian, and TransUnion to place fraud alerts on your credit reports.',
      icon: 'ri-alert-line'
    },
    {
      title: 'Review Account Statements',
      description: 'Carefully check all bank, credit card, and financial statements for unauthorized charges.',
      icon: 'ri-search-line'
    },
    {
      title: 'Update Security Settings',
      description: 'Review and strengthen security settings on all online accounts and devices.',
      icon: 'ri-settings-3-line'
    },
    {
      title: 'Seek Professional Help',
      description: 'Consider consulting with identity theft specialists or legal professionals if needed.',
      icon: 'ri-user-star-line'
    },
    {
      title: 'Educate Yourself',
      description: 'Learn about common scams to protect yourself in the future and share knowledge with others.',
      icon: 'ri-book-open-line'
    }
  ];

  const detailedSteps = [
    {
      id: 'stop-contact',
      number: 1,
      title: 'Stop Contact and Preserve Evidence (Right Now)',
      icon: 'ri-stop-circle-line',
      color: 'rgb(220, 38, 38)',
      actions: [
        'Stop talking to the scammer - no calls, texts, emails, or clicking links',
        'Screenshot and save everything: texts, emails, caller ID numbers, receipts, wire/transfer details, crypto wallet addresses, gift card numbers/receipts, shipping tracking, chat logs',
        'Write down a quick timeline: date/time, how you paid, how much, who you spoke to, and what they claimed'
      ]
    },
    {
      id: 'contact-bank',
      number: 2,
      title: 'Contact Bank/Card Company Immediately (Same Day)',
      icon: 'ri-bank-line',
      color: 'rgb(234, 88, 12)',
      actions: [
        'Tell them: "I was scammed / unauthorized transaction / I need a fraud claim"',
        'Ask them to freeze/secure the account and reverse/stop payments if possible',
        'Request to open a fraud case immediately',
        'If you shared online banking login details, ask them to change credentials and add extra security'
      ],
      note: 'The FTC specifically advises contacting your financial institution and asking to reverse/stop the transaction when possible.'
    },
    {
      id: 'payment-method',
      number: 3,
      title: 'Take Action Based on How You Paid',
      icon: 'ri-money-dollar-circle-line',
      color: 'rgb(202, 138, 4)',
      paymentTypes: [
        {
          type: 'Credit/Debit Card',
          action: 'Ask the card issuer to dispute the charge as fraud',
          icon: 'ri-bank-card-line'
        },
        {
          type: 'Bank Transfer / ACH / Zelle',
          action: 'Ask the bank to reverse (if unauthorized) and/or attempt a recall immediately',
          icon: 'ri-exchange-line'
        },
        {
          type: 'Wire Transfer',
          action: 'Ask the bank to initiate a wire recall right away',
          icon: 'ri-send-plane-line'
        },
        {
          type: 'Gift Cards',
          action: 'Contact the gift card company immediately and request a refund; keep the card + receipt',
          icon: 'ri-gift-line'
        },
        {
          type: 'Cryptocurrency',
          action: 'Contact the exchange you used; provide wallet/transaction IDs. Recovery is harder, but reporting still matters',
          icon: 'ri-coin-line'
        }
      ]
    },
    {
      id: 'secure-identity',
      number: 4,
      title: 'Secure Your Identity If Personal Info Was Shared',
      icon: 'ri-shield-user-line',
      color: 'rgb(22, 163, 74)',
      actions: [
        'Go to IdentityTheft.gov and follow the guided recovery steps',
        'Place a fraud alert or credit freeze with the credit bureaus to prevent new accounts being opened',
        'Monitor your credit reports for suspicious activity'
      ],
      applies: 'If you gave SSN, bank login, card numbers, photos of ID, or account access'
    },
    {
      id: 'report-authorities',
      number: 5,
      title: 'Report to the Right Authorities (Same Week)',
      icon: 'ri-police-badge-line',
      color: 'rgb(37, 99, 235)',
      actions: [
        'FTC fraud report: Report at ReportFraud.ftc.gov (used to track scams and share with law enforcement)',
        'FBI IC3 (Internet crimes): File a complaint if it involved online scams, email/text scams, romance scams, crypto, tech support scams, etc. at ic3.gov',
        'Local police/sheriff + state Attorney General: Report to local law enforcement and your state AG',
        'If you\'re over 60 and need help filing: DOJ Elder Justice Hotline is 1-833-FRAUD-11 (833-372-8311)'
      ],
      warning: 'Important: The FBI warns scammers spoof the IC3 site—type "ic3.gov" directly into your browser.'
    },
    {
      id: 'lock-accounts',
      number: 6,
      title: 'Lock Down Your Accounts and Devices',
      icon: 'ri-lock-password-line',
      color: 'rgb(79, 70, 229)',
      actions: [
        'Change passwords for email first (it\'s the "master key"), then banking, shopping, and social media',
        'Turn on two-factor authentication where you can',
        'If you installed "support" software or gave device access, get help removing it (trusted family member, bank fraud team guidance, or reputable local computer shop)'
      ]
    },
    {
      id: 'monitor',
      number: 7,
      title: 'Monitor and Follow Up (Next 30-90 Days)',
      icon: 'ri-eye-line',
      color: 'rgb(147, 51, 234)',
      actions: [
        'Check bank/credit card transactions daily',
        'Review your credit reports (watch for new accounts)',
        'Keep a folder with: case numbers, names of reps, dates, and copies of reports'
      ]
    }
  ];

  const whoToContact = [
    {
      priority: 'Emergency',
      name: 'Call 911',
      when: 'If you\'re in danger',
      description: 'If the scammer is threatening you, showing up at your home, or you feel unsafe',
      phone: '911',
      icon: 'ri-alarm-warning-line',
      color: 'rgb(220, 38, 38)'
    },
    {
      priority: 'First Call',
      name: 'Your Bank / Credit Union / Card Company',
      when: 'Immediately',
      description: 'Call the phone number on the back of your card (or your bank\'s fraud number)',
      whatToSay: '"I was scammed. Please stop/undo any transfers, freeze my account/card, and open a fraud claim."',
      icon: 'ri-bank-line',
      color: 'rgb(234, 88, 12)',
      note: 'The FTC\'s guidance is to contact the company you used to send money and ask them to reverse/stop the transaction if possible.'
    },
    {
      priority: 'Specialized Help',
      name: 'National Elder Fraud Hotline',
      when: 'For seniors 60+',
      description: 'They assign you a case manager who helps you with reporting and connects you to resources',
      phone: '1-833-FRAUD-11 (1-833-372-8311)',
      hours: 'Open weekdays during business hours Eastern Time',
      icon: 'ri-shield-star-line',
      color: 'rgb(22, 163, 74)'
    },
    {
      priority: 'Support & Guidance',
      name: 'AARP Fraud Watch Network Helpline',
      when: 'Free guidance + emotional support',
      description: 'They provide practical steps, support, and referrals (available to anyone, not just AARP members)',
      phone: '877-908-3360',
      icon: 'ri-customer-service-2-line',
      color: 'rgb(37, 99, 235)'
    },
    {
      priority: 'Report the Scam',
      name: 'Federal Trade Commission (FTC)',
      when: 'To help authorities track it',
      description: 'Report at ReportFraud.ftc.gov even if you already called your bank',
      website: 'ReportFraud.ftc.gov',
      icon: 'ri-government-line',
      color: 'rgb(79, 70, 229)'
    },
    {
      priority: 'Report the Scam',
      name: 'FBI Internet Crime Complaint Center (IC3)',
      when: 'For online scams',
      description: 'Especially if it involved online contact, email/text, tech support scams, romance scams, crypto, etc.',
      website: 'ic3.gov',
      icon: 'ri-shield-star-line',
      color: 'rgb(79, 70, 229)',
      note: 'If you need help filing IC3, the FBI notes you can use the Elder Fraud Hotline for assistance. Important: Type "ic3.gov" directly into your browser as scammers spoof the IC3 site.'
    },
    {
      priority: 'Extra Enforcement',
      name: 'Local Police + State Attorney General',
      when: 'For documentation and recovery',
      description: 'File a report with your local police/sheriff and contact your State Attorney General (consumer protection)',
      icon: 'ri-police-badge-line',
      color: 'rgb(147, 51, 234)',
      note: 'The CFPB lists these as key reporting steps for additional enforcement options.'
    },
    {
      priority: 'Identity Protection',
      name: 'IdentityTheft.gov + Credit Bureaus',
      when: 'If personal info was stolen',
      description: 'If you shared your SSN, bank login, or ID info, go to IdentityTheft.gov for the official recovery plan',
      website: 'IdentityTheft.gov',
      icon: 'ri-shield-user-line',
      color: 'rgb(219, 39, 119)',
      note: 'Consider a fraud alert or credit freeze with the credit bureaus. IdentityTheft.gov will walk you through it.'
    },
    {
      priority: 'Community Support',
      name: 'Adult Protective Services (APS) + Eldercare Locator',
      when: 'For ongoing exploitation (60+)',
      description: 'If the victim is 60+ and there\'s ongoing exploitation (including by a caregiver/relative), report to Adult Protective Services',
      phone: '1-800-677-1116',
      icon: 'ri-user-heart-line',
      color: 'rgb(202, 138, 4)',
      note: 'Eldercare Locator (call/text) connects you to local services (Area Agency on Aging, etc.). CFPB specifically recommends APS for elder financial abuse.'
    },
    {
      priority: 'Legal Help',
      name: 'Legal Services Corporation (LSC)',
      when: 'For free/low-cost legal help',
      description: 'If money is tied up, contracts signed, eviction risk, etc. - helps you locate local legal aid offices',
      website: 'lsc.gov',
      icon: 'ri-scales-3-line',
      color: 'rgb(37, 99, 235)'
    }
  ];

  const quickCallList = [
    { name: 'Bank/Card Issuer Fraud Dept', contact: 'Number on card', icon: 'ri-bank-card-line' },
    { name: 'National Elder Fraud Hotline', contact: '1-833-FRAUD-11 (833-372-8311)', icon: 'ri-phone-line' },
    { name: 'AARP Fraud Helpline', contact: '877-908-3360', icon: 'ri-customer-service-2-line' },
    { name: 'FTC', contact: 'ReportFraud.ftc.gov', icon: 'ri-government-line', isWebsite: true },
    { name: 'FBI IC3', contact: 'ic3.gov', icon: 'ri-shield-star-line', isWebsite: true },
    { name: 'Local Police + State Attorney General', contact: 'Contact your local offices', icon: 'ri-police-badge-line' },
    { name: 'Eldercare Locator', contact: '1-800-677-1116', icon: 'ri-map-pin-user-line' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <section className="relative bg-gradient-to-br from-red-600 via-red-700 to-orange-600 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=abstract%20digital%20network%20connections%20with%20shield%20protection%20symbols%20and%20security%20elements%20in%20deep%20red%20and%20white%20colors%20modern%20technology%20background%20with%20geometric%20patterns%20and%20glowing%20lines%20representing%20cybersecurity%20and%20fraud%20protection%20clean%20minimalist%20design&width=1920&height=400&seq=gethelp002&orientation=landscape')] opacity-10 bg-cover bg-center"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm mb-8">
            <i className="ri-lifebuoy-line text-5xl text-white"></i>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white mb-8">
            Get Help Now
          </h1>

          <p className="text-2xl md:text-3xl text-white max-w-4xl mx-auto leading-relaxed mb-12">
            If you've been scammed, time is critical. Follow our step-by-step guide to protect yourself, report the fraud, and begin your recovery journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="tel:833-372-8311"
              className="inline-flex items-center justify-center px-10 py-6 bg-white text-red-700 rounded-xl font-bold text-2xl hover:bg-red-50 transition-colors cursor-pointer whitespace-nowrap shadow-2xl"
            >
              <i className="ri-phone-line mr-3 text-3xl"></i>
              Call Emergency Hotline
            </a>
            <a
              href="#action-checklist"
              className="inline-flex items-center justify-center px-10 py-6 bg-red-700 text-white rounded-xl font-bold text-2xl hover:bg-red-800 transition-colors cursor-pointer whitespace-nowrap shadow-2xl border-4 border-white/30"
            >
              <i className="ri-file-list-3-line mr-3 text-3xl"></i>
              View Action Checklist
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-10 text-white shadow-2xl">
              <div className="flex items-start gap-5 mb-8">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/20 flex-shrink-0">
                  <i className="ri-phone-line text-3xl"></i>
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-3">Emergency Hotline</h2>
                  <p className="text-red-100 text-lg">24/7 immediate assistance</p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-6">
                <p className="text-4xl font-bold mb-2">(833) FRAUD-11</p>
                <p className="text-2xl text-red-100">(833) 372-8311</p>
              </div>

              <p className="text-lg text-red-100 leading-relaxed">
                Call immediately if you're experiencing an active scam or have just been victimized. Our team is available 24/7 to provide immediate guidance and support.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-6 right-6 bg-yellow-400 text-purple-900 px-5 py-2 rounded-full text-base font-bold">
                FREE
              </div>

              <div className="flex items-start gap-5 mb-8">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/20 flex-shrink-0">
                  <i className="ri-graduation-cap-line text-3xl"></i>
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-3">Financial Recovery Program</h2>
                  <p className="text-purple-100 text-lg">Wayne State University - Institute of Gerontology</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <i className="ri-checkbox-circle-fill text-green-400 text-2xl flex-shrink-0 mt-0.5"></i>
                  <p className="text-lg text-purple-100">Financial & emotional recovery support after victimization</p>
                </div>
                <div className="flex items-start gap-4">
                  <i className="ri-checkbox-circle-fill text-green-400 text-2xl flex-shrink-0 mt-0.5"></i>
                  <p className="text-lg text-purple-100">Education about scam techniques, protection & reporting</p>
                </div>
                <div className="flex items-start gap-4">
                  <i className="ri-checkbox-circle-fill text-green-400 text-2xl flex-shrink-0 mt-0.5"></i>
                  <p className="text-lg text-purple-100">Interactive financial literacy workshops</p>
                </div>
              </div>

              <a
                href="https://iog.wayne.edu/outreach/success-after-financial-exploitation--safe-"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-white text-purple-700 text-center py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                Learn More About FREE Program
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="action-checklist" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Step-by-Step Action Checklist</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these steps in order, starting with the fastest actions that can stop or undo transfers.
            </p>
          </div>

          <div className="space-y-6">
            {detailedSteps.map((step) => (
              <div
                key={step.id}
                className="bg-white rounded-xl shadow-lg border-2 border-gray-100 overflow-hidden"
              >
                <div
                  className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedSection(expandedSection === step.id ? null : step.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div
                        className="w-14 h-14 flex items-center justify-center rounded-full flex-shrink-0"
                        style={{ backgroundColor: `${step.color}15` }}
                      >
                        <i className={`${step.icon} text-2xl`} style={{ color: step.color }}></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span
                            className="w-8 h-8 flex items-center justify-center rounded-full text-white font-bold text-sm"
                            style={{ backgroundColor: step.color }}
                          >
                            {step.number}
                          </span>
                          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                        </div>
                        {step.applies && (
                          <p className="text-sm text-gray-600 italic ml-11">{step.applies}</p>
                        )}
                      </div>
                    </div>
                    <i className={`ri-arrow-${expandedSection === step.id ? 'up' : 'down'}-s-line text-2xl text-gray-400`}></i>
                  </div>
                </div>

                {expandedSection === step.id && (
                  <div className="px-6 pb-6 border-t border-gray-100 pt-6">
                    {step.actions && (
                      <ul className="space-y-3">
                        {step.actions.map((action, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <i className="ri-checkbox-circle-fill text-green-500 text-xl mt-0.5 flex-shrink-0"></i>
                            <span className="text-gray-700 leading-relaxed">{action}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {step.paymentTypes && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {step.paymentTypes.map((payment, index) => (
                          <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-yellow-100 flex-shrink-0">
                                <i className={`${payment.icon} text-yellow-600`}></i>
                              </div>
                              <div>
                                <h4 className="font-bold text-gray-900 mb-1">{payment.type}</h4>
                                <p className="text-sm text-gray-700">{payment.action}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {step.note && (
                      <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-information-line text-blue-600 text-xl flex-shrink-0"></i>
                          <p className="text-sm text-blue-900">{step.note}</p>
                        </div>
                      </div>
                    )}

                    {step.warning && (
                      <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-alert-line text-red-600 text-xl flex-shrink-0"></i>
                          <p className="text-sm text-red-900 font-semibold">{step.warning}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who to Contact - In Order</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start at the top and work your way down. Each contact serves a specific purpose in your recovery.
            </p>
          </div>

          <div className="space-y-6">
            {whoToContact.map((contact, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 flex items-center justify-center rounded-full flex-shrink-0"
                    style={{ backgroundColor: `${contact.color}15` }}
                  >
                    <i className={`${contact.icon} text-2xl`} style={{ color: contact.color }}></i>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: contact.color }}
                      >
                        {contact.priority}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900">{contact.name}</h3>
                    </div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">{contact.when}</p>
                    <p className="text-gray-700 mb-4 leading-relaxed">{contact.description}</p>

                    {contact.whatToSay && (
                      <div className="mb-4 p-4 bg-gray-50 rounded-lg border-l-4" style={{ borderColor: contact.color }}>
                        <p className="text-sm font-semibold text-gray-700 mb-1">What to say:</p>
                        <p className="text-gray-900 italic">{contact.whatToSay}</p>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-4">
                      {contact.phone && (
                        <a
                          href={`tel:${contact.phone.replace(/[^0-9]/g, '')}`}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                          style={{ backgroundColor: contact.color }}
                        >
                          <i className="ri-phone-line"></i>
                          {contact.phone}
                        </a>
                      )}
                      {contact.website && (
                        <a
                          href={`https://${contact.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold border-2 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                          style={{ borderColor: contact.color, color: contact.color }}
                        >
                          <i className="ri-global-line"></i>
                          {contact.website}
                        </a>
                      )}
                    </div>

                    {contact.hours && (
                      <p className="text-sm text-gray-600 mt-3">
                        <i className="ri-time-line mr-1"></i>
                        {contact.hours}
                      </p>
                    )}

                    {contact.note && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-900">{contact.note}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-100 mx-auto mb-6">
              <i className="ri-file-list-3-line text-3xl text-blue-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Call List</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Copy this list and keep it handy. Work through each contact to ensure complete reporting and protection.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quickCallList.map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-5 shadow-sm border border-blue-100">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-100 flex-shrink-0">
                      <i className={`${item.icon} text-blue-600`}></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 mb-1 text-sm">{item.name}</h3>
                      {item.isWebsite ? (
                        <a
                          href={`https://${item.contact}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer text-sm break-all"
                        >
                          {item.contact}
                        </a>
                      ) : (
                        <p className="text-gray-700 font-semibold text-sm break-words">{item.contact}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-white rounded-lg border-2 border-blue-300">
              <div className="flex items-start gap-3">
                <i className="ri-information-line text-blue-600 text-xl flex-shrink-0"></i>
                <p className="text-sm text-gray-700">
                  <strong>Tip:</strong> Save this page or take a screenshot of this list for quick reference. Having these contacts readily available can save valuable time in an emergency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Immediate Actions to Take</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Time is critical. Follow these steps immediately to minimize damage and protect yourself.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {immediateSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-6 hover:shadow-xl transition-all cursor-pointer"
                onClick={() => setActiveStep(activeStep === index ? null : index)}
              >
                <div className="flex items-start">
                  <div
                    className="w-14 h-14 flex items-center justify-center rounded-full mr-4 flex-shrink-0"
                    style={{ backgroundColor: `${step.color}15` }}
                  >
                    <i className={`${step.icon} text-2xl`} style={{ color: step.color }}></i>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                      <span
                        className="w-8 h-8 flex items-center justify-center rounded-full text-white font-bold text-sm"
                        style={{ backgroundColor: step.color }}
                      >
                        {index + 1}
                      </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Where to Report the Scam</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Reporting helps authorities track and stop scammers. Contact these organizations to file official reports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reportingResources.map((resource, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <div
                    className="w-12 h-12 flex items-center justify-center rounded-lg mr-4 flex-shrink-0"
                    style={{ backgroundColor: `${resource.color}15` }}
                  >
                    <i className={`${resource.icon} text-2xl`} style={{ color: resource.color }}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{resource.name}</h3>
                    <p className="text-gray-600 text-sm">{resource.description}</p>
                  </div>
                </div>

                <div className="space-y-3 pl-16">
                  <div className="flex items-center">
                    <i className="ri-global-line text-gray-400 mr-2"></i>
                    <span className="text-gray-700 font-medium">{resource.website}</span>
                  </div>
                  <div className="flex items-center">
                    <i className="ri-phone-line text-gray-400 mr-2"></i>
                    <span className="text-gray-700 font-medium">{resource.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Recovery & Protection Steps</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              After taking immediate action, follow these steps to recover and protect yourself from future incidents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recoverySteps.map((step, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-600 mb-4">
                  <i className={`${step.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-700 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="w-20 h-20 flex items-center justify-center rounded-full bg-white/20 mx-auto mb-8">
            <i className="ri-heart-pulse-line text-4xl"></i>
          </div>
          <h2 className="text-4xl font-bold mb-6">You're Not Alone</h2>
          <p className="text-2xl opacity-90 mb-10 leading-relaxed">
            Millions of people fall victim to scams each year. It's not your fault. What matters now is taking action to protect yourself and helping others avoid similar situations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center px-10 py-5 bg-white text-blue-700 rounded-xl font-bold text-xl hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap shadow-xl">
              <i className="ri-mail-line mr-3 text-2xl"></i>
              Contact Support
            </Link>
            <Link href="/community" className="inline-flex items-center justify-center px-10 py-5 bg-blue-700 text-white rounded-xl font-bold text-xl hover:bg-blue-600 transition-colors cursor-pointer whitespace-nowrap border-4 border-white/30 shadow-xl">
              <i className="ri-group-line mr-3 text-2xl"></i>
              Join Community
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Resources</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-100 mr-4 flex-shrink-0">
                  <i className="ri-article-line text-xl text-purple-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Identity Theft Resource Center</h3>
                  <p className="text-gray-600 text-sm mb-2">Free assistance for identity theft victims</p>
                  <p className="text-purple-600 font-medium">1-888-400-5530</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 mr-4 flex-shrink-0">
                  <i className="ri-customer-service-2-line text-xl text-green-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">AARP Fraud Watch Network</h3>
                  <p className="text-gray-600 text-sm mb-2">Support and resources for seniors</p>
                  <p className="text-green-600 font-medium">1-877-908-3360</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-100 mr-4 flex-shrink-0">
                  <i className="ri-bank-card-line text-xl text-orange-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Credit Bureaus</h3>
                  <p className="text-gray-600 text-sm mb-2">Place fraud alerts and credit freezes</p>
                  <p className="text-orange-600 font-medium text-sm">Equifax, Experian, TransUnion</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-red-100 mr-4 flex-shrink-0">
                  <i className="ri-shield-cross-line text-xl text-red-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">National Elder Fraud Hotline</h3>
                  <p className="text-gray-600 text-sm mb-2">Department of Justice resource</p>
                  <p className="text-red-600 font-medium">1-833-372-8311</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
