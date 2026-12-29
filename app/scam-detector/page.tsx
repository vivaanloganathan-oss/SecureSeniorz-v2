'use client';

import { useState } from 'react';
import Inspect from '@/components/Inspect';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

type AnalysisMode = 'text' | 'image' | 'audio';

import { analyze, type AnalysisResult } from '@/components/analyze'

export default function ScamDetectorPage() {
  const [mode, setMode] = useState<AnalysisMode>('text');
  const [textInput, setTextInput] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const exampleScams = [
    {
      title: "IRS Tax Scam",
      text: "URGENT: This is your final notice from the IRS. You owe $5,847 in back taxes. If you don't pay within 24 hours, a warrant will be issued for your arrest. Call us immediately at 1-800-XXX-XXXX to resolve this matter. Do NOT ignore this message or you will face legal consequences."
    },
    {
      title: "Bank Security Alert",
      text: "SECURITY ALERT: Unusual activity detected on your account. Your account has been temporarily locked. Click here to verify your identity: http://secure-bank-verify.com/login. You must verify within 2 hours or your account will be permanently closed."
    },
    {
      title: "Prize Winner",
      text: "Congratulations! You've been selected as the winner of our $10,000 cash prize! To claim your prize, please send $500 for processing fees via gift cards to: prizes@winner-claim.com. This offer expires in 48 hours!"
    },
    {
      title: "Tech Support",
      text: "WARNING: Your computer has been infected with a virus! Microsoft has detected malicious software on your device. Call our certified technicians immediately at 1-888-XXX-XXXX. Do not turn off your computer. We need remote access to fix this critical issue."
    }
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAudioFile(file);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setResult(null);

    try {
      let requestBody: any = {};

      if (mode === 'text') {
        requestBody.text = textInput;
      } else if (mode === 'image' && imagePreview) {
        requestBody.image = imagePreview;
      } else if (mode === 'audio' && audioFile) {
        const reader = new FileReader();
        const audioData = await new Promise<string>((resolve) => {
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(audioFile);
        });
        requestBody.audio = audioData;
        requestBody.audioName = audioFile.name;
      }

      setResult(await analyze(requestBody));
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to analyze. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadExample = (text: string) => {
    setTextInput(text);
    setResult(null);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'HIGH': return 'from-red-500 to-red-600';
      case 'MEDIUM': return 'from-orange-500 to-orange-600';
      case 'LOW': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'HIGH': return 'ri-error-warning-fill';
      case 'MEDIUM': return 'ri-alert-fill';
      case 'LOW': return 'ri-checkbox-circle-fill';
      default: return 'ri-information-fill';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <Header />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-6 shadow-lg">
              <i className="ri-shield-check-line text-4xl text-white"></i>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">AI Scam Detector</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Remove private details first. AI checks send content to OpenAI via Supabase. Audio is transcribed to evaluate the words. AI can make mistakes.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <button
              onClick={() => { setMode('text'); setResult(null); }}
              className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
                mode === 'text'
                  ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
              }`}
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center ${
                mode === 'text' ? 'bg-blue-500' : 'bg-gray-100'
              }`}>
                <i className={`ri-file-text-line text-3xl ${mode === 'text' ? 'text-white' : 'text-gray-600'}`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Text Analysis</h3>
              <p className="text-sm text-gray-600">Analyze suspicious messages and emails</p>
            </button>

            <button
              onClick={() => { setMode('image'); setResult(null); }}
              className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
                mode === 'image'
                  ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
              }`}
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center ${
                mode === 'image' ? 'bg-blue-500' : 'bg-gray-100'
              }`}>
                <i className={`ri-image-line text-3xl ${mode === 'image' ? 'text-white' : 'text-gray-600'}`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Image Analysis</h3>
              <p className="text-sm text-gray-600">Upload screenshots of suspicious content</p>
            </button>

            <button
              onClick={() => { setMode('audio'); setResult(null); }}
              className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
                mode === 'audio'
                  ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
              }`}
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center ${
                mode === 'audio' ? 'bg-blue-500' : 'bg-gray-100'
              }`}>
                <i className={`ri-voiceprint-line text-3xl ${mode === 'audio' ? 'text-white' : 'text-gray-600'}`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Voice Call Analysis</h3>
              <p className="text-sm text-gray-600">Upload phone call recordings</p>
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">

            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-upload-cloud-line text-xl text-blue-600"></i>
                </div>
                Input Content
              </h2>

              {mode === 'text' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Paste Suspicious Text
                    </label>
                    <textarea
                      value={textInput}
                      onChange={(e) => {setResult(null);setTextInput(e.target.value)}}
                      placeholder="Paste the suspicious message, email, or text here..."
                      className="w-full h-64 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                      maxLength={500}
                    />
                    <p className="text-xs text-gray-500 mt-2">{textInput.length}/500 characters</p><Inspect text={textInput}/>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-3">Try These Examples:</p>
                    <div className="grid grid-cols-2 gap-3">
                      {exampleScams.map((example, idx) => (
                        <button
                          key={idx}
                          onClick={() => loadExample(example.text)}
                          className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border border-blue-200 rounded-xl transition-all text-left group"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <i className="ri-file-text-line text-sm text-white"></i>
                            </div>
                            <span className="text-sm font-bold text-gray-900">{example.title}</span>
                          </div>
                          <p className="text-xs text-gray-600 line-clamp-2">{example.text}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {mode === 'image' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Upload Suspicious Image
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        {imagePreview ? (
                          <div className="space-y-4">
                            <img src={imagePreview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-md" />
                            <p className="text-sm text-blue-600 font-medium">Click to change image</p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto flex items-center justify-center">
                              <i className="ri-image-add-line text-4xl text-blue-600"></i>
                            </div>
                            <div>
                              <p className="text-lg font-semibold text-gray-900 mb-1">Click to upload image</p>
                              <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                            </div>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <i className="ri-lightbulb-line text-blue-600"></i>
                      What to Upload:
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                        <span>Screenshots of suspicious emails</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                        <span>Fake invoices or payment requests</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                        <span>Phishing website screenshots</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                        <span>Suspicious social media posts</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {mode === 'audio' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Upload Voice Call Recording
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                      <input
                        type="file"
                        accept="audio/*"
                        onChange={handleAudioUpload}
                        className="hidden"
                        id="audio-upload"
                      />
                      <label htmlFor="audio-upload" className="cursor-pointer">
                        {audioFile ? (
                          <div className="space-y-4">
                            <div className="w-20 h-20 bg-green-100 rounded-full mx-auto flex items-center justify-center">
                              <i className="ri-file-music-line text-4xl text-green-600"></i>
                            </div>
                            <div>
                              <p className="text-lg font-semibold text-gray-900">{audioFile.name}</p>
                              <p className="text-sm text-gray-500">{(audioFile.size / 1024 / 1024).toFixed(2)} MB</p>
                              <p className="text-sm text-blue-600 font-medium mt-2">Click to change file</p>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto flex items-center justify-center">
                              <i className="ri-voiceprint-line text-4xl text-blue-600"></i>
                            </div>
                            <div>
                              <p className="text-lg font-semibold text-gray-900 mb-1">Click to upload audio</p>
                              <p className="text-sm text-gray-500">MP3, WAV, M4A up to 25MB</p>
                            </div>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <i className="ri-shield-check-line text-blue-600"></i>
                      Common Phone Scams Detected:
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <i className="ri-arrow-right-s-fill text-blue-600 mt-0.5"></i>
                        <span>IRS impersonation calls</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-arrow-right-s-fill text-blue-600 mt-0.5"></i>
                        <span>Tech support scams</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-arrow-right-s-fill text-blue-600 mt-0.5"></i>
                        <span>Bank fraud calls</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-arrow-right-s-fill text-blue-600 mt-0.5"></i>
                        <span>Prize/lottery scams</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-arrow-right-s-fill text-blue-600 mt-0.5"></i>
                        <span>Social Security threats</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-arrow-right-s-fill text-blue-600 mt-0.5"></i>
                        <span>Grandparent scams</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || (mode === 'text' && textInput.trim().length < 10) || (mode === 'image' && !imageFile) || (mode === 'audio' && !audioFile)}
                className="w-full mt-6 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl whitespace-nowrap flex items-center justify-center gap-3"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <i className="ri-search-eye-line text-2xl"></i>
                    <span>Analyze Now</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="ri-file-list-3-line text-xl text-green-600"></i>
                </div>
                Analysis Results
              </h2>

              {!result && !isAnalyzing && (
                <div className="h-full flex items-center justify-center py-20">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <i className="ri-file-search-line text-6xl text-gray-400"></i>
                    </div>
                    <p className="text-gray-500 text-lg">No analysis yet</p>
                    <p className="text-gray-400 text-sm mt-2">Submit content to see results</p>
                  </div>
                </div>
              )}

              {isAnalyzing && (
                <div className="h-full flex items-center justify-center py-20">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <p className="text-gray-900 text-lg font-semibold">Analyzing content...</p>
                    <p className="text-gray-500 text-sm mt-2">This may take a few moments</p>
                  </div>
                </div>
              )}

              {result && (
                <div className="space-y-6">
                  <div className={`bg-gradient-to-r ${getRiskColor(result.riskLevel)} rounded-xl p-6 text-white shadow-lg`}>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                        <i className={`${getRiskIcon(result.riskLevel)} text-4xl`}></i>
                      </div>
                      <div>
                        <p className="text-sm font-medium opacity-90">Risk Level</p>
                        <p className="text-3xl font-bold">{result.riskLevel}</p>
                      </div>
                    </div>
                    <p className="text-white/95 leading-relaxed">{result.summary}</p>
                  </div>

                  <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                      <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                        <i className="ri-alert-line text-white"></i>
                      </div>
                      Red Flags Detected
                    </h3>
                    <ul className="space-y-3">
                      {result.indicators.map((indicator, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-700">
                          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <i className="ri-close-line text-white text-sm"></i>
                          </div>
                          <span className="text-sm leading-relaxed">{indicator}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                        <i className="ri-lightbulb-line text-white"></i>
                      </div>
                      Recommended Actions
                    </h3>
                    <ul className="space-y-3">
                      {result.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-700">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <i className="ri-check-line text-white text-sm"></i>
                          </div>
                          <span className="text-sm leading-relaxed">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white shadow-xl">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <i className="ri-information-line text-3xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-3">Need More Help?</h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                If you believe you've encountered a scam or need additional assistance, our team is here to help you 24/7
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="/get-help"
                  className="px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-lg whitespace-nowrap"
                >
                  Get Help Now
                </a>
                <a
                  href="/contact"
                  className="px-6 py-3 bg-white/10 text-white rounded-xl font-bold hover:bg-white/20 transition-all border-2 border-white/30 whitespace-nowrap"
                >
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
