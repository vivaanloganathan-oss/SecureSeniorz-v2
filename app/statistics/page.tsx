'use client';

import FraudStats from '@/components/FraudStats';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Statistics() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-r from-red-600 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-6xl font-bold mb-8">The Reality of Senior Fraud in America</h1>
            <p className="text-2xl max-w-3xl mx-auto leading-relaxed">
              Understanding the scope and impact of financial fraud against seniors
              helps us better protect our communities and loved ones.
            </p>
          </div>
        </div>
      </section>

      <FraudStats />
      <h2 className="text-center text-3xl font-bold pt-12">Historical data through 2023</h2>
      {/* US Detailed Statistics */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Detailed US Analysis</h2>
            <p className="text-xl text-gray-600">FBI IC3 and FTC data reveals the scope</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-red-100 rounded-lg mr-4">
                      <i className="ri-arrow-up-line text-red-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">2023 vs 2022</h3>
                  </div>
                  <div className="text-2xl font-bold text-red-600">+11%</div>
                </div>
                <p className="text-gray-600 mb-2">$3.4B in 2023 vs $3.1B in 2022</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{width: '100%'}}></div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-orange-100 rounded-lg mr-4">
                      <i className="ri-line-chart-line text-orange-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">2021-2023 Trend</h3>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">+101%</div>
                </div>
                <p className="text-gray-600 mb-2">From $1.7B in 2021 to $3.4B in 2023</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-yellow-100 rounded-lg mr-4">
                      <i className="ri-question-line text-yellow-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Underreporting</h3>
                  </div>
                  <div className="text-2xl font-bold text-yellow-600">50%</div>
                </div>
                <p className="text-gray-600 mb-2">Only half of IC3 complaints include age data</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-lg mr-4">
                      <i className="ri-government-line text-blue-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">FTC Additional Data</h3>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">$2B</div>
                </div>
                <p className="text-gray-600 mb-2">Additional $2B reported to FTC in 2023</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '55%'}}></div>
                </div>
              </div>
            </div>

            <div>
              <img
                src="https://readdy.ai/api/search-image?query=senior%20person%20looking%20concerned%20while%20reviewing%20financial%20documents%20with%20calculator%20and%20phone%20nearby%2C%20worried%20expression%20about%20potential%20fraud%2C%20realistic%20home%20setting%20showing%20financial%20security%20concerns&width=600&height=500&seq=fraud-statistics-2024&orientation=landscape"
                alt="Senior reviewing financial documents with concern"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg mb-6"
              />
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Hidden Scale of the Problem</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    True losses may range from $7-61 billion annually
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Many victims don't report due to embarrassment
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Family financial abuse often goes undetected
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Cross-border scams complicate reporting
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Some victims unaware they've been scammed
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Scams */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Top Scam Types Targeting US Seniors</h2>
            <p className="text-xl text-gray-600">Based on 2023 FBI and FTC data</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-red-100 rounded-lg mr-4">
                      <i className="ri-heart-line text-red-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Romance Scams</h3>
                  </div>
                  <div className="text-2xl font-bold text-red-600">$139M</div>
                </div>
                <p className="text-gray-600 mb-2">Average loss: $15,000 per victim</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{width: '100%'}}></div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-orange-100 rounded-lg mr-4">
                      <i className="ri-computer-line text-orange-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Tech Support</h3>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">$124M</div>
                </div>
                <p className="text-gray-600 mb-2">Average loss: $8,500 per victim</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-yellow-100 rounded-lg mr-4">
                      <i className="ri-government-line text-yellow-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Government Imposter</h3>
                  </div>
                  <div className="text-2xl font-bold text-yellow-600">$109M</div>
                </div>
                <p className="text-gray-600 mb-2">Average loss: $7,200 per victim</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-lg mr-4">
                      <i className="ri-award-line text-blue-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Lottery/Prize</h3>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">$78M</div>
                </div>
                <p className="text-gray-600 mb-2">Average loss: $5,900 per victim</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '55%'}}></div>
                </div>
              </div>
            </div>

            <div>
              <img
                src="https://readdy.ai/api/search-image?query=senior%20person%20looking%20worried%20while%20holding%20smartphone%20with%20scam%20call%20alert%2C%20serious%20expression%20showing%20concern%20about%20fraud%2C%20modern%20home%20interior%2C%20realistic%20professional%20photography%20showing%20digital%20security%20awareness&width=600&height=500&seq=scam-statistics&orientation=landscape"
                alt="Senior concerned about phone scam"
                className="w-full h-96 object-cover object-top rounded-xl shadow-lg mb-6"
              />
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Why Seniors Are Targeted</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Often have substantial savings and assets
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    May be more trusting and polite to strangers
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Less familiar with modern scam techniques
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Often live alone with limited social networks
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    May have cognitive decline that affects judgment
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Age Demographics */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Fraud by Age Group</h2>
            <p className="text-xl text-gray-600">Loss amounts increase with age</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-blue-600 mb-1">Ages 60-69</div>
              <div className="text-3xl font-bold text-gray-900 mb-2">$9,900</div>
              <div className="text-sm text-gray-600">Average loss per victim</div>
              <div className="text-xs text-gray-500 mt-2">32,000+ victims reported</div>
            </div>

            <div className="text-center p-6 bg-orange-50 rounded-xl">
              <div className="text-2xl font-bold text-orange-600 mb-1">Ages 70-79</div>
              <div className="text-3xl font-bold text-gray-900 mb-2">$18,250</div>
              <div className="text-sm text-gray-600">Average loss per victim</div>
              <div className="text-xs text-gray-500 mt-2">28,500+ victims reported</div>
            </div>

            <div className="text-center p-6 bg-red-50 rounded-xl">
              <div className="text-2xl font-bold text-red-600 mb-1">Ages 80+</div>
              <div className="text-3xl font-bold text-gray-900 mb-2">$35,100</div>
              <div className="text-sm text-gray-600">Average loss per victim</div>
              <div className="text-xs text-gray-500 mt-2">15,200+ victims reported</div>
            </div>

            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <div className="text-2xl font-bold text-purple-600 mb-1">Overall</div>
              <div className="text-3xl font-bold text-gray-900 mb-2">$33,915</div>
              <div className="text-sm text-gray-600">Overall average loss</div>
              <div className="text-xs text-gray-500 mt-2">101,068 total victims</div>
            </div>
          </div>
        </div>
      </section>

      {/* Geographic Data */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">States Most Affected</h2>
            <p className="text-xl text-gray-600">By total reported losses (2023)</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm">
              <div className="text-xl font-bold text-red-600 mb-1">1. California</div>
              <div className="text-2xl font-bold text-gray-900">$201M</div>
              <div className="text-sm text-gray-600">12,850 victims</div>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm">
              <div className="text-xl font-bold text-orange-600 mb-1">2. Florida</div>
              <div className="text-2xl font-bold text-gray-900">$156M</div>
              <div className="text-sm text-gray-600">9,200 victims</div>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm">
              <div className="text-xl font-bold text-yellow-600 mb-1">3. Texas</div>
              <div className="text-2xl font-bold text-gray-900">$134M</div>
              <div className="text-sm text-gray-600">8,100 victims</div>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm">
              <div className="text-xl font-bold text-green-600 mb-1">4. New York</div>
              <div className="text-2xl font-bold text-gray-900">$118M</div>
              <div className="text-sm text-gray-600">7,500 victims</div>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm">
              <div className="text-xl font-bold text-blue-600 mb-1">5. Pennsylvania</div>
              <div className="text-2xl font-bold text-gray-900">$89M</div>
              <div className="text-sm text-gray-600">5,800 victims</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-white mb-8">Don't Become a Statistic</h2>
          <p className="text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Knowledge is your best defense against fraud. Request a free presentation
            to learn how to protect yourself and your loved ones from becoming victims.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/presentation" className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-5 rounded-lg text-xl font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xl">
              Schedule Free Presentation
            </Link>
            <Link href="/about" className="border-4 border-white text-white hover:bg-white hover:text-blue-600 px-10 py-5 rounded-lg text-xl font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xl">
              Learn About Our Mission
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
