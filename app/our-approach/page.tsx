'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function OurApproachPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const presentations = [
    {
      title: "Team at Elore Senior Living",
      location: "Elore Luxury Senior Living",
      image: "https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/ff91705655639114dd2e80b73627e523.jpeg"
    },
    {
      title: "How We Do It Workshop",
      location: "Senior Community Center",
      image: "https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/b4b844c9ab30a286f919df7849e811be.jpeg"
    },
    {
      title: "AI Scams Prevention Workshop",
      location: "Community Center",
      image: "https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/9088435e26f1e35d251eaad2ca8d6754.jpeg"
    },
    {
      title: "Secure Seniorz Belmont Workshop",
      location: "Belmont Community",
      image: "https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/9d911695de7b8428dba7939f27f6b194.jpeg"
    },
    {
      title: "Deepfake Video Scams Workshop",
      location: "Senior Community Center",
      image: "https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/732ad3024c31fe3e5472c144eb6678b4.jpeg"
    },
    {
      title: "Sunrise Senior Living Workshop",
      location: "Sunrise Senior Living",
      image: "https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/df1c19930bfc4b6f607832df24d383f8.jpeg"
    }
  ];

  const scrollToProgress = () => {
    const element = document.getElementById('progress-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openModal = (imageUrl: string) => {
    setSelectedImage(imageUrl);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section - Full Screen Impact */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: '#E8F4F8' }}>

        <div className={`relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 leading-tight">
            Our Approach to Protecting Seniors from Digital Fraud
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Local communities, led by tech-savvy high schoolers, creating an unstoppable defense against AI-powered fraud targeting seniors across America.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.facebook.com/groups/1542994897061247/" target="_blank" rel="noopener noreferrer" className="px-10 py-5 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 rounded-full text-lg font-bold hover:shadow-2xl hover:scale-105 transition-all cursor-pointer whitespace-nowrap">
              Join the Community
            </a>
            <Link href="/presentation" className="px-10 py-5 bg-white text-gray-900 rounded-full text-lg font-bold border-2 border-gray-300 hover:bg-gray-50 transition-all cursor-pointer whitespace-nowrap">
              Request Presentation
            </Link>
          </div>

          <div className="mt-12">
            <button
              onClick={scrollToProgress}
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full text-lg font-bold hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Our Progress</span>
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-arrow-down-line"></i>
              </div>
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <i className="ri-arrow-down-line text-4xl text-gray-400"></i>
        </div>
      </section>

      {/* The Crisis Section */}
      <section className="py-24 bg-gradient-to-br from-red-50 to-orange-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-200 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-200 rounded-full filter blur-3xl opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-6 py-2 bg-red-100 rounded-full">
              <span className="text-red-700 font-bold text-sm">⚠️ THE CRISIS</span>
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Seniors Are Under Attack
            </h2>
            <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
              AI-powered fraud has reached epidemic levels, and traditional solutions aren't working.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=worried%20senior%20citizen%20looking%20at%20smartphone%20with%20concerned%20expression%2C%20scam%20alert%20notification%20on%20screen%2C%20dramatic%20lighting%20showing%20vulnerability%2C%20professional%20photography%20depicting%20digital%20fraud%20threat%20and%20confusion&width=700&height=500&seq=crisis-visual-new&orientation=landscape"
                alt="Senior facing fraud"
                className="w-full h-96 object-cover object-top rounded-3xl shadow-2xl"
              />
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-red-500 hover:shadow-xl transition-shadow">
                <div className="flex items-start">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-100 mr-4 flex-shrink-0">
                    <i className="ri-money-dollar-circle-line text-2xl text-red-600"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Multi-Billion Dollar Problem</h3>
                    <p className="text-gray-600 text-lg">Thousands of seniors lose their life savings every year to increasingly sophisticated scams.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-orange-500 hover:shadow-xl transition-shadow">
                <div className="flex items-start">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-orange-100 mr-4 flex-shrink-0">
                    <i className="ri-robot-line text-2xl text-orange-600"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">AI Makes It Worse</h3>
                    <p className="text-gray-600 text-lg">Deepfake voices, AI-generated emails, and personalized scams are nearly impossible to detect.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-red-500 hover:shadow-xl transition-shadow">
                <div className="flex items-start">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-100 mr-4 flex-shrink-0">
                    <i className="ri-error-warning-line text-2xl text-red-600"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Traditional Solutions Fail</h3>
                    <p className="text-gray-600 text-lg">Government programs lack local reach. Nonprofits can't keep pace with evolving tactics.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="py-24 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-200 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-200 rounded-full filter blur-3xl opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-6 py-2 bg-green-100 rounded-full">
              <span className="text-green-700 font-bold text-sm">✨ THE SOLUTION</span>
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              High Schoolers Are the Answer
            </h2>
            <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
              Today's students have exactly what seniors need: tech fluency, AI awareness, and the time to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 mr-4">
                    <i className="ri-smartphone-line text-2xl text-white"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Tech-Savvy</h3>
                </div>
                <p className="text-gray-600 text-lg">Students grew up with technology and understand digital threats intuitively.</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 mr-4">
                    <i className="ri-brain-line text-2xl text-white"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">AI-Aware</h3>
                </div>
                <p className="text-gray-600 text-lg">They understand AI capabilities and can spot AI-generated scams seniors miss.</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 mr-4">
                    <i className="ri-heart-line text-2xl text-white"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Community-Driven</h3>
                </div>
                <p className="text-gray-600 text-lg">Local volunteers create trust and provide personalized, hands-on support.</p>
              </div>
            </div>

            <div>
              <img
                src="https://readdy.ai/api/search-image?query=enthusiastic%20diverse%20high%20school%20students%20teaching%20happy%20seniors%20about%20technology%20in%20bright%20modern%20library%2C%20intergenerational%20learning%2C%20students%20showing%20tablets%20to%20elderly%20people%2C%20warm%20collaborative%20atmosphere%2C%20professional%20photography%20showing%20mentorship%20and%20connection&width=700&height=600&seq=solution-visual-new&orientation=portrait"
                alt="Students helping seniors"
                className="w-full h-full object-cover object-top rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Model Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block mb-4 px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="text-white font-bold text-sm">🎯 THE MODEL</span>
            </div>
            <h2 className="text-5xl font-black text-white mb-6">
              How Secure Seniorz Works
            </h2>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              A scalable, chapter-based program that turns every high school into a fraud prevention hub.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all h-full">
                <div className="absolute -top-6 left-8 w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-gray-900 font-black text-2xl shadow-lg">
                  1
                </div>
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 mb-6 mt-4">
                  <i className="ri-school-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Form Chapters</h3>
                <p className="text-blue-100 text-lg leading-relaxed">
                  Establish Secure Seniorz chapters in high schools nationwide with structured guidance and materials.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all h-full">
                <div className="absolute -top-6 left-8 w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-gray-900 font-black text-2xl shadow-lg">
                  2
                </div>
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 mb-6 mt-4">
                  <i className="ri-team-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Train Volunteers</h3>
                <p className="text-blue-100 text-lg leading-relaxed">
                  Equip students with fraud education materials and teaching techniques from secureseniorz.com.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all h-full">
                <div className="absolute -top-6 left-8 w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-gray-900 font-black text-2xl shadow-lg">
                  3
                </div>
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 mb-6 mt-4">
                  <i className="ri-presentation-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Educate Seniors</h3>
                <p className="text-blue-100 text-lg leading-relaxed">
                  Host interactive sessions at libraries, community centers, and online to teach fraud prevention.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all h-full">
                <div className="absolute -top-6 left-8 w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-gray-900 font-black text-2xl shadow-lg">
                  4
                </div>
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-600 mb-6 mt-4">
                  <i className="ri-refresh-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Continuous Updates</h3>
                <p className="text-blue-100 text-lg leading-relaxed">
                  Provide monthly updates on new scams and AI-driven fraud tactics to keep communities protected.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Math Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full filter blur-3xl opacity-30"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-6 py-2 bg-blue-100 rounded-full">
              <span className="text-blue-700 font-bold text-sm">📊 THE NUMBERS</span>
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              The Math That Changes Everything
            </h2>
            <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
              A simple calculation reveals the massive potential of youth-powered fraud prevention.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-12 shadow-2xl border-2 border-blue-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="text-6xl font-black text-blue-600 mb-3">23,000</div>
                  <div className="text-xl font-semibold text-gray-700">High Schools</div>
                  <div className="text-gray-600 mt-2">Across the USA</div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="text-5xl font-black text-gray-400">×</div>
                </div>

                <div className="text-center">
                  <div className="text-6xl font-black text-purple-600 mb-3">10</div>
                  <div className="text-xl font-semibold text-gray-700">Volunteers</div>
                  <div className="text-gray-600 mt-2">Per School</div>
                </div>
              </div>

              <div className="flex items-center justify-center mb-12">
                <div className="w-full h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
              </div>

              <div className="text-center mb-12">
                <div className="text-7xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                  230,000
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-2">Total Volunteers</div>
                <div className="text-xl text-gray-600">Ready to protect seniors nationwide</div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-center mb-6">
                  <div className="text-5xl font-black text-green-600 mb-2">540</div>
                  <div className="text-xl font-semibold text-gray-700">Seniors per Volunteer</div>
                </div>
                <p className="text-center text-gray-600 text-lg">
                  With 124 million seniors (50+) in the US, each volunteer can make a meaningful impact on hundreds of lives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Works Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-6 py-2 bg-green-100 rounded-full">
              <span className="text-green-700 font-bold text-sm">✅ WHY IT WORKS</span>
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Built on What Seniors Need Most
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all">
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 mb-6">
                <i className="ri-user-heart-line text-4xl text-white"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Human Connection</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Seniors prefer face-to-face guidance from real people they can trust. Our volunteers provide the personal touch that online resources can't match.
              </p>
              <div className="flex items-center text-blue-600 font-semibold">
                <i className="ri-check-line text-2xl mr-2"></i>
                <span>Personal, not digital</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all">
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 mb-6">
                <i className="ri-question-answer-line text-4xl text-white"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Interactive Learning</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Seniors can ask questions, share concerns, and practice identifying scams in a safe, supportive environment with patient volunteers.
              </p>
              <div className="flex items-center text-purple-600 font-semibold">
                <i className="ri-check-line text-2xl mr-2"></i>
                <span>Hands-on practice</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all">
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 mb-6">
                <i className="ri-map-pin-line text-4xl text-white"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Local Reach</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Every community gets its own protection network. No senior is too remote or isolated to receive help from nearby volunteers.
              </p>
              <div className="flex items-center text-green-600 font-semibold">
                <i className="ri-check-line text-2xl mr-2"></i>
                <span>Nationwide coverage</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all">
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 mb-6">
                <i className="ri-refresh-line text-4xl text-white"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Continuous Education</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Fraud tactics evolve constantly. Our monthly updates ensure seniors always know about the latest scams and how to avoid them.
              </p>
              <div className="flex items-center text-orange-600 font-semibold">
                <i className="ri-check-line text-2xl mr-2"></i>
                <span>Always up-to-date</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="text-white font-bold text-sm">🎯 THE IMPACT</span>
            </div>
            <h2 className="text-5xl font-black text-white mb-6">
              Transforming Communities
            </h2>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              Every chapter creates ripples of protection that extend far beyond individual seniors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-br from-green-400 to-green-600 mx-auto mb-6 shadow-2xl">
                <i className="ri-shield-check-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Prevention</h3>
              <p className="text-blue-100 text-lg">Stop fraud before it happens</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-br from-blue-400 to-blue-600 mx-auto mb-6 shadow-2xl">
                <i className="ri-book-open-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Education</h3>
              <p className="text-blue-100 text-lg">Knowledge over fear</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-br from-purple-400 to-purple-600 mx-auto mb-6 shadow-2xl">
                <i className="ri-community-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Community</h3>
              <p className="text-blue-100 text-lg">Connection over isolation</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-500 mx-auto mb-6 shadow-2xl">
                <i className="ri-rocket-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Youth Leadership</h3>
              <p className="text-blue-100 text-lg">Empowerment over limits</p>
            </div>
          </div>

          <div className="mt-20 text-center">
            <p className="text-3xl font-bold text-white mb-8">
              By empowering high school students to protect seniors locally,<br />
              <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                Secure Seniorz turns every community into a line of defense against fraud.
              </span>
            </p>
            <Link href="/contact" className="inline-block px-12 py-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 rounded-full text-xl font-black hover:shadow-2xl hover:scale-105 transition-all cursor-pointer whitespace-nowrap">
              Start a Chapter Today
            </Link>
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section id="progress-section" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-6 py-2 bg-blue-100 rounded-full">
              <span className="text-blue-700 font-bold text-sm">📈 OUR PROGRESS</span>
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Making Real Impact
            </h2>
            <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
              Track our journey as we build a nationwide network of protection for seniors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-200 hover:shadow-xl transition-all text-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 mx-auto mb-4">
                <i className="ri-school-line text-3xl text-gray-900"></i>
              </div>
              <div className="text-5xl font-black text-gray-900 mb-2">3</div>
              <div className="text-gray-700 font-semibold text-lg">High Schools</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border-2 border-green-200 hover:shadow-xl transition-all text-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 mx-auto mb-4">
                <i className="ri-team-line text-3xl text-white"></i>
              </div>
              <div className="text-5xl font-black text-gray-900 mb-2">3</div>
              <div className="text-gray-700 font-semibold text-lg">Volunteers</div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border-2 border-purple-200 hover:shadow-xl transition-all text-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 mx-auto mb-4">
                <i className="ri-user-heart-line text-3xl text-white"></i>
              </div>
              <div className="text-5xl font-black text-gray-900 mb-2">300+</div>
              <div className="text-gray-700 font-semibold text-lg">Seniors Coached</div>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-8 border-2 border-pink-200 hover:shadow-xl transition-all text-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 mx-auto mb-4">
                <i className="ri-presentation-line text-3xl text-white"></i>
              </div>
              <div className="text-5xl font-black text-gray-900 mb-2">9</div>
              <div className="text-gray-700 font-semibold text-lg">Senior Living Centers</div>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-8 border-2 border-teal-200 hover:shadow-xl transition-all text-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 mx-auto mb-4">
                <i className="ri-chat-smile-3-line text-3xl text-white"></i>
              </div>
              <div className="text-5xl font-black text-gray-900 mb-2">45+</div>
              <div className="text-gray-700 font-semibold text-lg">Chat Bot Interactions</div>
            </div>

            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-8 border-2 border-orange-300 shadow-2xl text-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 mx-auto mb-4">
                <i className="ri-rocket-line text-3xl text-white"></i>
              </div>
              <div className="text-5xl font-black text-gray-900 mb-2">Growing</div>
              <div className="text-gray-900 font-bold text-lg">Join Us Today!</div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Every number represents real seniors protected, real volunteers empowered, and real communities made safer.
              <span className="font-bold"> Be part of our growing movement.</span>
            </p>
            <Link href="/contact" className="inline-block px-10 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-lg font-bold hover:shadow-2xl hover:scale-105 transition-all cursor-pointer whitespace-nowrap">
              Start Making a Difference
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Community in Action</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              See how we're making a difference in senior communities across the nation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              className="group cursor-pointer"
              onClick={() => openModal('https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/ff91705655639114dd2e80b73627e523.jpeg')}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/ff91705655639114dd2e80b73627e523.jpeg"
                  alt="Team at Elore Senior Living"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">Team at Elore Senior Living</h3>
                    <p className="text-sm opacity-90">Community outreach visit</p>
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
                  alt="How We Do it Workshop"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">How We Do it Workshop</h3>
                    <p className="text-sm opacity-90">Senior education presentation</p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group cursor-pointer"
              onClick={() => openModal('https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/9088435e26f1e35d251eaad2ca8d6754.jpeg')}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/9088435e26f1e35d251eaad2ca8d6754.jpeg"
                  alt="AI Scams Prevention Workshop"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">AI Scams Prevention Workshop</h3>
                    <p className="text-sm opacity-90">Interactive education session</p>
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">Secure Seniorz Belmont Workshop</h3>
                    <p className="text-sm opacity-90">Senior center presentation</p>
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">Deepfake Video Scams Workshop</h3>
                    <p className="text-sm opacity-90">Advanced fraud detection training</p>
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">Sunrise Senior Living Workshop</h3>
                    <p className="text-sm opacity-90">Senior living education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ backgroundColor: '#1434CB' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="text-white font-bold text-sm">🎯 THE IMPACT</span>
            </div>
            <h2 className="text-5xl font-black text-white mb-6">
              Transforming Communities
            </h2>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              Every chapter creates ripples of protection that extend far beyond individual seniors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-br from-green-400 to-green-600 mx-auto mb-6 shadow-2xl">
                <i className="ri-shield-check-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Prevention</h3>
              <p className="text-blue-100 text-lg">Stop fraud before it happens</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-br from-blue-400 to-blue-600 mx-auto mb-6 shadow-2xl">
                <i className="ri-book-open-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Education</h3>
              <p className="text-blue-100 text-lg">Knowledge over fear</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-br from-purple-400 to-purple-600 mx-auto mb-6 shadow-2xl">
                <i className="ri-community-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Community</h3>
              <p className="text-blue-100 text-lg">Connection over isolation</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-500 mx-auto mb-6 shadow-2xl">
                <i className="ri-rocket-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Youth Leadership</h3>
              <p className="text-blue-100 text-lg">Empowerment over limits</p>
            </div>
          </div>

          <div className="mt-20 text-center">
            <p className="text-3xl font-bold text-white mb-8">
              By empowering high school students to protect seniors locally,<br />
              <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                Secure Seniorz turns every community into a line of defense against fraud.
              </span>
            </p>
            <Link href="/contact" className="inline-block px-12 py-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 rounded-full text-xl font-black hover:shadow-2xl hover:scale-105 transition-all cursor-pointer whitespace-nowrap">
              Start a Chapter Today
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
