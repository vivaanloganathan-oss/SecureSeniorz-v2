'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { useState } from 'react';

export default function About() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const openModal = (imageUrl: string) => {
    setSelectedImage(imageUrl);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="py-20" style={{ backgroundColor: '#1434CB' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">About Secure Seniorz</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Protecting seniors from AI-powered fraud and financial exploitation through education, awareness, and trusted support.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At Secure Seniorz, we believe that every senior deserves to feel safe and secure in their golden years.
                Our mission is to empower older adults with the knowledge and tools they need to protect themselves
                from increasingly sophisticated fraud schemes and scams.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Through education, community engagement, and ongoing support, we're building a network of
                informed and protected seniors who can enjoy their retirement without fear of financial exploitation.
              </p>
            </div>
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=diverse%20group%20of%20happy%20senior%20citizens%20attending%20educational%20seminar%20about%20financial%20security%2C%20bright%20community%20center%20setting%2C%20people%20taking%20notes%20and%20engaging%20actively%2C%20warm%20welcoming%20atmosphere&width=600&height=500&seq=mission-image&orientation=landscape"
                alt="Seniors at educational seminar"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: '#1434CB' }}>
                <i className="ri-shield-star-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Trust & Integrity</h3>
              <p className="text-gray-600 leading-relaxed">
                We build trust through honest, transparent communication and never compromise on our integrity.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: '#1434CB' }}>
                <i className="ri-heart-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Compassion</h3>
              <p className="text-gray-600 leading-relaxed">
                We understand the unique challenges seniors face and approach every interaction with empathy and care.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: '#1434CB' }}>
                <i className="ri-lightbulb-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Education First</h3>
              <p className="text-gray-600 leading-relaxed">
                Knowledge is power. We prioritize education and awareness as the best defense against fraud.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Story</h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-6">
              <p>
                Secure Seniorz was founded with a simple but powerful mission: to protect seniors from the devastating
                impact of financial fraud and scams that target our most vulnerable community members.
              </p>
              <p>
                Our commitment to this cause became deeply personal when one of our co-founders experienced
                the heartbreak of elder fraud firsthand. A couple of years ago, his grandmother received a
                phone call from someone claiming to be a sheriff's officer, saying his cousin had been in a
                car accident and injured another driver, and that $7,000 in bail money was needed immediately
                to keep him out of jail.
              </p>
              <p>
                The caller spoke with authority and even put a shaky, tearful voice on the line pretending
                to be his cousin. Panicked and wanting to help her grandson, she withdrew the cash, read the
                bill serial numbers over the phone, and sent the money through a Bitcoin ATM at a nearby store,
                believing she was helping him. By the time his mom called later that day, the money was gone,
                and police confirmed it was a "grandparent scam."
              </p>
              <p>
                This devastating experience opened our eyes to how criminals impersonate loved ones or officials,
                pressure victims to act quickly, and demand payment through irreversible methods like cryptocurrency,
                cash, or gift cards. It reinforced our determination to educate and protect other families from
                experiencing this same heartbreak.
              </p>
              <p>
                Recognizing that seniors are disproportionately targeted by scammers, we set out to create
                comprehensive educational programs that would empower older adults with the knowledge and
                tools they need to stay safe. Our approach combines expert knowledge in cybersecurity and
                financial protection with a deep understanding of the unique challenges that seniors face
                in today's digital world.
              </p>
              <p>
                We're committed to building safer communities where seniors can enjoy their retirement years
                without fear of financial exploitation or fraud, ensuring that no other family has to endure
                what ours did.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Dedicated co-founders committed to protecting seniors from fraud and financial abuse
            </p>
          </div>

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
                <p className="text-lg font-semibold mb-2" style={{ color: '#1434CB' }}>Co-Founder</p>
                <p className="text-gray-600">Junior of Lynbrook High School</p>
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
                <p className="text-lg font-semibold mb-2" style={{ color: '#1434CB' }}>Co-Founder</p>
                <p className="text-gray-600">Sophomore of San Ramon Valley High School</p>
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
                <p className="text-lg font-semibold mb-2" style={{ color: '#1434CB' }}>Co-Founder</p>
                <p className="text-gray-600">Sophomore of Dougherty Valley High School</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements-section" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real workshops, real impact. See the communities we've reached with our fraud prevention education.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600">300+</div>
                <div className="text-gray-600">Total Attendees</div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600">6</div>
                <div className="text-gray-600">Workshops Completed</div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600">9</div>
                <div className="text-gray-600">Locations Reached</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              onClick={() => openModal('https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/ff91705655639114dd2e80b73627e523.jpeg')}
              className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/ff91705655639114dd2e80b73627e523.jpeg"
                  alt="Team at Elore Senior Living"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-bold text-lg">Team at Elore Senior Living</h3>
                  <p className="text-sm text-gray-200">Community outreach at luxury senior living facility</p>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <i className="ri-zoom-in-line text-white text-xl"></i>
                </div>
              </div>
            </div>

            <div className="group cursor-pointer" onClick={() => openModal('https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/9088435e26f1e35d251eaad2ca8d6754.jpeg')}>
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/9088435e26f1e35d251eaad2ca8d6754.jpeg"
                  alt="AI Scams Prevention Workshop"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">AI Scams Prevention Workshop</h3>
                    <p className="text-sm opacity-90">Interactive education session</p>
                    <div className="flex items-center mt-2 text-sm">
                      <i className="ri-group-line mr-1"></i>
                      <span>45+ attendees</span>
                      <span className="mx-2">•</span>
                      <i className="ri-map-pin-line mr-1"></i>
                      <span>Community Center</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group cursor-pointer"
              onClick={() => openModal('https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/9d911695de7b8428dba7939f27f6b194.jpeg')}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/9d911695de7b8428dba7939f27f6b194.jpeg"
                  alt="Secure Seniorz Belmont Workshop"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg mb-1">Secure Seniorz Belmont Workshop</h3>
                    <div className="flex items-center text-sm opacity-90 mb-1">
                      <i className="ri-map-pin-line mr-1"></i>
                      <span>Belmont Community</span>
                    </div>
                    <div className="flex items-center text-sm opacity-90">
                      <i className="ri-group-line mr-1"></i>
                      <span>60+ Attendees</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group cursor-pointer"
              onClick={() => openModal('https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/732ad3024c31fe3e5472c144eb6678b4.jpeg')}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/732ad3024c31fe3e5472c144eb6678b4.jpeg"
                  alt="Deepfake Video Scams Workshop"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg mb-1">Deepfake Video Scams Workshop</h3>
                    <div className="flex items-center text-sm opacity-90 mb-1">
                      <i className="ri-map-pin-line mr-1"></i>
                      <span>Senior Community Center</span>
                    </div>
                    <div className="flex items-center text-sm opacity-90">
                      <i className="ri-group-line mr-1"></i>
                      <span>55+ Attendees</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group cursor-pointer"
              onClick={() => openModal('https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/df1c19930bfc4b6f607832df24d383f8.jpeg')}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/df1c19930bfc4b6f607832df24d383f8.jpeg"
                  alt="Sunrise Senior Living Workshop"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg mb-1">Sunrise Senior Living Workshop</h3>
                    <div className="flex items-center text-sm opacity-90 mb-1">
                      <i className="ri-map-pin-line mr-1"></i>
                      <span>Sunrise Senior Living</span>
                    </div>
                    <div className="flex items-center text-sm opacity-90">
                      <i className="ri-group-line mr-1"></i>
                      <span>40+ Attendees</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group cursor-pointer"
              onClick={() => openModal('https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/b4b844c9ab30a286f919df7849e811be.jpeg')}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/b4b844c9ab30a286f919df7849e811be.jpeg"
                  alt="How We Do It Workshop"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg mb-1">How We Do It Workshop</h3>
                    <div className="flex items-center text-sm opacity-90 mb-1">
                      <i className="ri-map-pin-line mr-1"></i>
                      <span>Senior Community Center</span>
                    </div>
                    <div className="flex items-center text-sm opacity-90">
                      <i className="ri-group-line mr-1"></i>
                      <span>50+ Attendees</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Join Our Mission</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Help us protect more seniors in your community. Request a presentation
            or learn more about our team of dedicated security experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/presentation" className="text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors cursor-pointer whitespace-nowrap" style={{ backgroundColor: '#1434CB' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1129A3'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1434CB'}>
              Request Presentation
            </Link>
            <Link href="/team" className="border-2 border-gray-300 text-gray-300 hover:bg-gray-300 hover:text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
              Meet Our Team
            </Link>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-6xl w-full">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <i className="ri-close-line text-4xl"></i>
            </button>
            <img
              src={selectedImage}
              alt="Workshop"
              className="w-full h-auto rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
