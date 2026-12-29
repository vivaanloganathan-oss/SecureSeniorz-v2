'use client';

import { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ScamWatchPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: "👋 Hello! I'm Fraud Shield Assistant, here to protect you and your loved ones from fraud. I can help you identify potential scams, answer questions about fraud prevention, and provide guidance on staying safe. What would you like to know?",
        timestamp: new Date()
      }
    ]);
  }, []);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const quickQuestions = [
    { icon: 'ri-question-line', text: "What is scam and fraud?", color: 'from-indigo-500 to-indigo-600' },
    { icon: 'ri-phone-line', text: "How can I identify a phone scam?", color: 'from-blue-500 to-blue-600' },
    { icon: 'ri-mail-line', text: "What are common email phishing tactics?", color: 'from-purple-500 to-purple-600' },
    { icon: 'ri-shield-check-line', text: "How do I protect my financial information?", color: 'from-green-500 to-green-600' },
    { icon: 'ri-alert-line', text: "What should I do if I've been scammed?", color: 'from-red-500 to-red-600' },
    { icon: 'ri-user-search-line', text: "How can I verify if a call is legitimate?", color: 'from-orange-500 to-orange-600' },
    { icon: 'ri-heart-line', text: "What are romance scam warning signs?", color: 'from-pink-500 to-pink-600' }
  ];

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      scrollToBottom();
    }, 100);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/chatgpt-assistant`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        },
        body: JSON.stringify({
          message: currentInput
        })
      });

      const data = await response.json();
      if (!response.ok || !data.reply) throw Error('Chat is unavailable');

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply || "I'm here to help! Please ask me about fraud prevention, scams, or any security concerns.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment, or contact our team directly at (833) FRAUD-11 for immediate assistance.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: "👋 Hello! I'm Fraud Shield Assistant, here to protect you and your loved ones from fraud. I can help you identify potential scams, answer questions about fraud prevention, and provide guidance on staying safe. What would you like to know?",
        timestamp: new Date()
      }
    ]);
  };

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-lg shadow-sm border h-[600px] flex flex-col">
            <div className="px-6 py-6 border-b bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white relative overflow-hidden">
                    <img
                      src="https://readdy.ai/api/search-image?query=friendly%20cute%20robot%20chatbot%20assistant%20character%20with%20blue%20color%20scheme%20simple%20clean%20design%20white%20background%20modern%20digital%20illustration%20smiling%20helpful%20ai%20bot%20mascot%20icon%20style%20minimalist%20tech%20support%20assistant&width=200&height=200&seq=chatbot-icon-005&orientation=squarish"
                      alt="Chatbot"
                      className="w-14 h-14 object-contain"
                    />
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                  </div>
                  <div className="text-white">
                    <h1 className="text-2xl font-bold mb-1">Fraud Shield Assistant</h1>
                    <p className="text-blue-100">AI-powered scam and fraud detection assistant - Powered by ChatGPT</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6"></div>
            <div className="p-4 border-t bg-gray-50">
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value=""
                  placeholder="Ask about suspicious calls, emails, or any scam concerns..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  disabled
                  readOnly
                />
                <button
                  disabled
                  className="text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: '#1434CB' }}
                >
                  <div className="flex items-center space-x-2">
                    <span>Send</span>
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-send-plane-fill"></i>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white rounded-lg shadow-sm border h-[500px] flex flex-col">
          <div className="px-4 py-3 border-b bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white relative overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=friendly%20cute%20robot%20chatbot%20assistant%20character%20with%20blue%20color%20scheme%20simple%20clean%20design%20white%20background%20modern%20digital%20illustration%20smiling%20helpful%20ai%20bot%20mascot%20icon%20style%20minimalist%20tech%20support%20assistant&width=200&height=200&seq=chatbot-icon-006&orientation=squarish"
                    alt="Chatbot"
                    className="w-10 h-10 object-contain"
                  />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div className="text-white">
                  <h1 className="text-lg font-bold mb-0.5">Fraud Shield Assistant</h1>
                  <p className="text-xs text-blue-100">AI-powered scam detection - Powered by ChatGPT</p>
                </div>
              </div>
              <button
                onClick={clearChat}
                className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded transition-all cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-add-line text-sm"></i>
                </div>
                <span className="font-medium text-sm">New Chat</span>
              </button>
            </div>
          </div>

          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50"
            style={{ scrollBehavior: 'smooth' }}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center mr-2 flex-shrink-0" style={{ backgroundColor: '#1434CB' }}>
                    <i className="ri-robot-2-line text-sm text-white"></i>
                  </div>
                )}
                <div
                  className={`max-w-[75%] p-3 rounded-lg ${
                    message.role === 'user'
                      ? 'text-white shadow-sm'
                      : 'bg-white text-gray-800 border border-gray-200 shadow-sm'
                  }`}
                  style={message.role === 'user' ? { backgroundColor: '#1434CB' } : {}}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="w-8 h-8 rounded-full flex items-center justify-center mr-2" style={{ backgroundColor: '#1434CB' }}>
                  <i className="ri-robot-2-line text-sm text-white"></i>
                </div>
                <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t bg-gray-50">
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about suspicious calls, emails, or any scam concerns..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#1434CB' }}
              >
                <div className="flex items-center space-x-2">
                  <span>Send</span>
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-send-plane-fill"></i>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
          <div className="flex items-start space-x-3">
            <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <i className="ri-information-line text-yellow-600"></i>
            </div>
            <div>
              <h3 className="font-semibold text-yellow-900 mb-1 text-sm">Important Notice</h3>
              <p className="text-xs text-yellow-800">
                This AI agent provides guidance based on common scam patterns. For urgent situations or to report active fraud, please contact local authorities or call the FTC at 1-877-382-4357.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 mt-4">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Popular Questions</h3>
          <div className="space-y-2">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(question.text)}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer group"
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${question.color}`}>
                    <i className={`${question.icon} text-white text-sm`}></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600">{question.text}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
