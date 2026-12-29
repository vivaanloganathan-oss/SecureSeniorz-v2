
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactSupportPage() {
  const handleGmailCompose = () => {
    const subject = encodeURIComponent('Support Request - SecureSeniorz');
    const body = encodeURIComponent('Hello,\\n\\nI would like to get in touch regarding:\\n\\n\\n\\nThank you,\\n');
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=support@secureseniorz.com&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');
  };

  const handleOutlookCompose = () => {
    const subject = encodeURIComponent('Support Request - SecureSeniorz');
    const body = encodeURIComponent('Hello,\\n\\nI would like to get in touch regarding:\\n\\n\\n\\nThank you,\\n');
    const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=support@secureseniorz.com&subject=${subject}&body=${body}`;
    window.open(outlookUrl, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="relative py-16 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-6 bg-white/20">
            <i className="ri-mail-line text-2xl"></i>
          </div>
          <h1 className="text-4xl font-bold mb-4">Contact Support</h1>
          <p className="text-lg opacity-90">Get in touch with our support team</p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-8 text-center">
              <div className="w-20 h-20 flex items-center justify-center rounded-full mx-auto mb-6" style={{backgroundColor: 'rgb(30,64,175)'}}>
                <i className="ri-mail-send-line text-3xl text-white"></i>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Send us an Email</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Choose your preferred email client to compose your message to our support team.
                We typically respond within 24 hours.
              </p>

              <div className="bg-blue-50 rounded-lg p-6 mb-8">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full mr-3" style={{backgroundColor: 'rgb(30,64,175)'}}>
                    <i className="ri-at-line text-white"></i>
                  </div>
                  <span className="font-semibold text-gray-900">support@secureseniorz.com</span>
                </div>
                <p className="text-sm text-gray-600">Our dedicated support email address</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleGmailCompose}
                  className="px-6 py-3 text-white rounded-lg text-base font-semibold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center justify-center"
                  style={{backgroundColor: 'rgb(30,64,175)'}}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(30,64,175,0.9)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(30,64,175)'}
                >
                  <i className="ri-google-line mr-2"></i>
                  Open in Gmail
                </button>

                <button
                  onClick={handleOutlookCompose}
                  className="px-6 py-3 text-white rounded-lg text-base font-semibold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center justify-center"
                  style={{backgroundColor: 'rgb(30,64,175)'}}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(30,64,175,0.9)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(30,64,175)'}
                >
                  <i className="ri-microsoft-line mr-2"></i>
                  Open in Outlook
                </button>
              </div>

              <p className="text-sm text-gray-500 mt-4">
                This will open your preferred email client in a new tab with our support email pre-filled
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg mb-4" style={{backgroundColor: 'rgb(30,64,175)'}}>
                <i className="ri-phone-line text-xl text-white"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Report Fraud</h3>
              <p className="text-gray-600 mb-3">If you're experiencing an active scam situation</p>
              <p className="font-semibold text-gray-900">(833) FRAUD-11</p>
              <p className="text-sm text-gray-500">(833) 372-8311</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg mb-4" style={{backgroundColor: 'rgb(30,64,175)'}}>
                <i className="ri-time-line text-xl text-white"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Response Time</h3>
              <p className="text-gray-600 mb-3">We aim to respond to all emails within</p>
              <p className="font-semibold text-gray-900">24 hours</p>
              <p className="text-sm text-gray-500">Monday - Friday</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
