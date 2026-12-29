
'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function TechnicalDetails() {
  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-24 pb-16 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl mb-6">
              <i className="ri-code-s-slash-line text-4xl text-white"></i>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              Original platform documentation
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Historical reference only. These descriptions of security, retention and providers are not verified for V2.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-sm border p-8 md:p-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Technical Documentation</h1>
              <p className="text-lg text-gray-600">Complete technical architecture and specifications</p>
            </div>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-download-line"></i>
              Download PDF
            </button>
          </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <i className="ri-stack-line text-2xl text-blue-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Technology Stack</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-reactjs-line text-2xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Frontend Framework</h3>
                  <p className="text-gray-600 mb-3">Next.js 14 with React 18</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Server-side rendering for optimal performance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Static site generation for fast page loads</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>TypeScript for type-safe development</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-palette-line text-2xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Styling & UI</h3>
                  <p className="text-gray-600 mb-3">Tailwind CSS 3.4</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Utility-first CSS framework</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Remix Icon library for consistent iconography</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Responsive design for all devices</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-database-2-line text-2xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Backend Infrastructure</h3>
                  <p className="text-gray-600 mb-3">Supabase Platform</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>PostgreSQL database with real-time capabilities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Row Level Security (RLS) for data protection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Edge Functions for serverless computing</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-terminal-box-line text-2xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Runtime Environment</h3>
                  <p className="text-gray-600 mb-3">Deno for Edge Functions</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Secure by default runtime</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>TypeScript native support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-checkbox-circle-fill text-green-600 mt-0.5"></i>
                      <span>Fast cold start times</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <i className="ri-brain-line text-2xl text-purple-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">AI & Machine Learning</h2>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200 rounded-2xl p-8 mb-6">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-openai-fill text-3xl text-white"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">OpenAI GPT-4o Integration</h3>
                <p className="text-gray-700 mb-4">
                  Advanced language model powering the Fraud Shield Assistance chatbot with specialized fraud prevention knowledge
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 border border-purple-100">
                    <div className="text-sm font-semibold text-purple-600 mb-1">Model Version</div>
                    <div className="text-lg font-bold text-gray-900">GPT-4o</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-purple-100">
                    <div className="text-sm font-semibold text-purple-600 mb-1">Temperature</div>
                    <div className="text-lg font-bold text-gray-900">0.7 (Balanced)</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-purple-100">
                    <div className="text-sm font-semibold text-purple-600 mb-1">Max Tokens</div>
                    <div className="text-lg font-bold text-gray-900">500 per response</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-purple-100">
                    <div className="text-sm font-semibold text-purple-600 mb-1">Response Time</div>
                    <div className="text-lg font-bold text-gray-900">&lt; 3 seconds</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h4 className="text-lg font-bold text-gray-900 mb-4">AI Capabilities</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-shield-check-line text-xl text-blue-600"></i>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Scam Detection</div>
                  <p className="text-sm text-gray-600">Identifies fraud patterns and red flags</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-question-answer-line text-xl text-green-600"></i>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Conversational AI</div>
                  <p className="text-sm text-gray-600">Natural language understanding</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-heart-pulse-line text-xl text-purple-600"></i>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Empathetic Support</div>
                  <p className="text-sm text-gray-600">Compassionate victim assistance</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <i className="ri-database-line text-2xl text-red-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Database Architecture</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Database Tables</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <i className="ri-file-list-3-line text-blue-600"></i>
                  <span className="font-mono text-sm text-gray-900">contact_submissions</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <i className="ri-article-line text-blue-600"></i>
                  <span className="font-mono text-sm text-gray-900">blog_articles</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <i className="ri-shield-check-line text-blue-600"></i>
                  <span className="font-mono text-sm text-gray-900">verification_attempts</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <i className="ri-mail-line text-blue-600"></i>
                  <span className="font-mono text-sm text-gray-900">newsletter_subscribers</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <i className="ri-team-line text-blue-600"></i>
                  <span className="font-mono text-sm text-gray-900">community_memberships</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <i className="ri-alarm-warning-line text-blue-600"></i>
                  <span className="font-mono text-sm text-gray-900">community_scam_reports</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <i className="ri-chat-3-line text-blue-600"></i>
                  <span className="font-mono text-sm text-gray-900">community_messages</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <i className="ri-user-line text-blue-600"></i>
                  <span className="font-mono text-sm text-gray-900">community_users</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Security Features</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-lock-line text-xl text-green-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Row Level Security (RLS)</div>
                    <p className="text-sm text-gray-600">Database-level access control ensuring users can only access authorized data</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-key-line text-xl text-blue-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">API Key Protection</div>
                    <p className="text-sm text-gray-600">Sensitive keys stored in Supabase secrets, never exposed to frontend</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-shield-keyhole-line text-xl text-purple-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Encrypted Connections</div>
                    <p className="text-sm text-gray-600">All data transmitted over HTTPS with TLS encryption</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-time-line text-xl text-orange-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Real-time Validation</div>
                    <p className="text-sm text-gray-600">Input sanitization and validation on all user submissions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <i className="ri-function-line text-2xl text-green-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Edge Functions & APIs</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-robot-line text-xl text-blue-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">ChatGPT Assistant</h4>
              </div>
              <p className="text-sm text-gray-600">AI-powered fraud prevention chatbot</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="ri-mail-send-line text-xl text-green-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">Contact Email System</h4>
              </div>
              <p className="text-sm text-gray-600">Enhanced contact form processing</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i className="ri-newspaper-line text-xl text-purple-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">Newsletter System</h4>
              </div>
              <p className="text-sm text-gray-600">Subscription and email distribution</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-chat-4-line text-xl text-orange-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">Community Chat</h4>
              </div>
              <p className="text-sm text-gray-600">Real-time messaging system</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <i className="ri-shield-check-line text-xl text-red-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">Membership Verification</h4>
              </div>
              <p className="text-sm text-gray-600">User authentication and validation</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <i className="ri-government-line text-xl text-yellow-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">Government Data Fetch</h4>
              </div>
              <p className="text-sm text-gray-600">Real-time fraud statistics retrieval</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                  <i className="ri-article-line text-xl text-pink-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">Blog Management</h4>
              </div>
              <p className="text-sm text-gray-600">Content creation and publishing</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <i className="ri-alarm-warning-line text-xl text-indigo-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">Scam Report Submission</h4>
              </div>
              <p className="text-sm text-gray-600">Community fraud reporting system</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <i className="ri-user-voice-line text-xl text-teal-600"></i>
                </div>
                <h4 className="font-bold text-gray-900">User Greeting</h4>
              </div>
              <p className="text-sm text-gray-600">Personalized welcome messages</p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <i className="ri-line-chart-line text-2xl text-yellow-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Data Sources & Integration</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <i className="ri-government-line text-2xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">FBI IC3 Database</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Internet Crime Complaint Center annual reports providing comprehensive cybercrime statistics
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <i className="ri-checkbox-circle-fill text-blue-600"></i>
                  <span>Annual cybercrime reports</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <i className="ri-checkbox-circle-fill text-blue-600"></i>
                  <span>State-by-state breakdown</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <i className="ri-checkbox-circle-fill text-blue-600"></i>
                  <span>Financial loss tracking</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white border-2 border-green-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                  <i className="ri-shield-user-line text-2xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">FTC Consumer Sentinel</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Federal Trade Commission consumer fraud reporting network with real-time data
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <i className="ri-checkbox-circle-fill text-green-600"></i>
                  <span>Consumer fraud reports</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <i className="ri-checkbox-circle-fill text-green-600"></i>
                  <span>Identity theft tracking</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <i className="ri-checkbox-circle-fill text-green-600"></i>
                  <span>Scam pattern analysis</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white border border-gray-200 rounded-2xl p-6">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Tracked Fraud Categories</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-phone-line text-red-600"></i>
                <span>Phone Scams</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-mail-line text-red-600"></i>
                <span>Email Phishing</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-bank-card-line text-red-600"></i>
                <span>Credit Card Fraud</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-user-line text-red-600"></i>
                <span>Identity Theft</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-money-dollar-circle-line text-red-600"></i>
                <span>Investment Scams</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-heart-line text-red-600"></i>
                <span>Romance Scams</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-shopping-cart-line text-red-600"></i>
                <span>Online Shopping Fraud</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-computer-line text-red-600"></i>
                <span>Tech Support Scams</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <i className="ri-home-line text-red-600"></i>
                <span>Real Estate Fraud</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
              <i className="ri-shield-star-line text-2xl text-indigo-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Security & Compliance</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <i className="ri-https-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">SSL/TLS Encryption</h3>
              <p className="text-sm text-gray-600">All data transmitted over secure HTTPS connections with modern TLS protocols</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <i className="ri-shield-check-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Data Privacy</h3>
              <p className="text-sm text-gray-600">GDPR and CCPA compliant data handling with user consent management</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <i className="ri-lock-password-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Secure Authentication</h3>
              <p className="text-sm text-gray-600">JWT-based authentication with secure token management and refresh mechanisms</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-4">
            <i className="ri-code-box-line text-3xl text-white"></i>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">
            Built with Modern Best Practices
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Secure Seniorz leverages cutting-edge technology and industry-standard security practices to deliver a reliable, scalable, and secure fraud prevention platform
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap"
          >
            <i className="ri-home-line"></i>
            Back to Home
          </Link>
        </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
