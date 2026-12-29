
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Team() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="py-20" style={{backgroundColor: 'rgb(30,64,175)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Meet Our Team</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Experienced security experts and educators dedicated to protecting seniors
              from fraud and financial abuse.
            </p>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Developer 1 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="w-48 h-48 rounded-full overflow-hidden mb-6 shadow-lg">
                  <img
                    src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/66c3b35359dd76e29d33790444770251.jfif"
                    alt="Brinda Paladugu"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Brinda Paladugu</h3>
                <p className="text-lg font-semibold mb-2" style={{color: 'rgb(30,64,175)'}}>Co-Founder</p>
                <p className="text-gray-600">Sophomore of Lynbrook High School</p>
              </div>
            </div>

            {/* Developer 2 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="w-48 h-48 rounded-full overflow-hidden mb-6 shadow-lg">
                  <img
                    src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/dbb5443ea9099cfd6f24bf53bc3dedc9.jfif"
                    alt="Vivaan Loganathan"
                    className="w-full h-full object-cover object-top scale-125"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Vivaan Loganathan</h3>
                <p className="text-lg font-semibold mb-2" style={{color: 'rgb(30,64,175)'}}>Co-Founder</p>
                <p className="text-gray-600">Freshman of San Ramon Valley High School</p>
              </div>
            </div>

            {/* Developer 3 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="w-48 h-48 rounded-full overflow-hidden mb-6 shadow-lg">
                  <img
                    src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/1f743ef7c102601ea2795fa0e79c766c.jfif"
                    alt="Keyaan Shah"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Keyaan Shah</h3>
                <p className="text-lg font-semibold mb-2" style={{color: 'rgb(30,64,175)'}}>Co-Founder</p>
                <p className="text-gray-600">Freshman of Dougherty Valley High School</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600">Building a safer future for seniors</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{backgroundColor: 'rgb(30,64,175)'}}>
                <i className="ri-shield-star-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Education</h3>
              <div className="text-gray-600">Empowering seniors with knowledge to recognize and avoid scams</div>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{backgroundColor: 'rgb(30,64,175)'}}>
                <i className="ri-community-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community</h3>
              <div className="text-gray-600">Building networks of informed and protected seniors</div>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{backgroundColor: 'rgb(30,64,175)'}}>
              <i className="ri-heart-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Support</h3>
              <div className="text-gray-600">Providing ongoing guidance and resources for financial security</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Work With Our Team</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to bring our expertise to your community? Our team is available for
            presentations, workshops, and consultations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/presentation" className="text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors cursor-pointer whitespace-nowrap" style={{backgroundColor: 'rgb(30,64,175)'}} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(30,64,175,0.9)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(30,64,175)'}>
              Request Presentation
            </Link>
            <Link href="/about" className="border-2 border-gray-300 text-gray-300 hover:bg-gray-300 hover:text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
