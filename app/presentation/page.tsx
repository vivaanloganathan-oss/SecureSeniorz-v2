'use client';

import Booking from "@/components/Booking"
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Presentation() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="py-20" style={{ backgroundColor: 'rgb(30,64,175)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Free Fraud Prevention Presentations</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Bring senior fraud prevention education directly to your community.
              Our expert team delivers engaging, informative presentations tailored to your audience.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What You'll Get</h2>
            <p className="text-xl text-gray-600">Comprehensive fraud prevention education</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-blue-50">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-presentation-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Presentation</h3>
              <p className="text-gray-700 leading-relaxed">
                60-90 minute interactive session covering current scam trends and protection strategies.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-blue-50">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-file-text-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Educational Materials</h3>
              <p className="text-gray-700 leading-relaxed">
                Take-home guides, checklists, and reference materials for ongoing protection.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-blue-50">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-question-answer-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Q&A Session</h3>
              <p className="text-gray-700 leading-relaxed">
                Open discussion time to address specific concerns and questions from your group.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-blue-50">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-heart-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Personalized Content</h3>
              <p className="text-gray-700 leading-relaxed">
                Tailored presentation focusing on scams most relevant to your community.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-blue-50">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-team-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Follow-up Support</h3>
              <p className="text-gray-700 leading-relaxed">
                Ongoing resources and contact information for future questions or concerns.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-blue-50">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-money-dollar-circle-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Completely Free</h3>
              <p className="text-gray-700 leading-relaxed">
                No cost to your organization. We're committed to community education and protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Schedule Your Free Presentation</h2>
            <p className="text-lg text-gray-600">Contact us to arrange a presentation for your community</p>
            <Booking/>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-white">
              <div className="w-12 h-12 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-phone-line text-xl text-white"></i>
              </div>
              <a className="underline font-bold text-blue-800" href="mailto:support@secureseniorz.com?subject=Free%20presentation%20request">Request a presentation by email</a>
            </div>

            <div className="text-center p-6 rounded-xl bg-white">
              <div className="w-12 h-12 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-mail-line text-xl text-white"></i>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
              <p className="font-medium" style={{ color: 'rgb(30,64,175)' }}>support@secureseniorz.com</p>
              <p className="text-sm text-gray-600">Response within 24 hours</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-white">
              <div className="w-12 h-12 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgb(30,64,175)' }}>
                <i className="ri-map-pin-line text-xl text-white"></i>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Service Area</h3>
              <p className="text-gray-700 font-medium">Nationwide</p>
              <p className="text-sm text-gray-600">Virtual presentations available</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
