
'use client';
import {database} from '@/components/client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Subscribers() {
  const [subscribers, setSubscribers] = useState([]);
  const [stats, setStats] = useState({
    totalSubscribers: 0,
    todaySubscribers: 0
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async () => {
    try {
      const {data:{session}}=await database().auth.getSession();
      if(!session || session.user.app_metadata.role!=="admin"){window.location.replace("/account");return}
      const response = await fetch('' + process.env.NEXT_PUBLIC_SUPABASE_URL + '/functions/v1/newsletter-subscribe', {
        method: 'GET',
        headers: {
          Authorization: "Bearer "+session.access_token,
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        }
      });
      const data = await response.json();

      if (data.success) {
        setSubscribers(data.subscribers || []);
        setStats({
          totalSubscribers: data.totalSubscribers,
          todaySubscribers: data.todaySubscribers
        });
      }
    } catch (error) {
      console.error('Error fetching subscribers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSubscribers = subscribers.filter(subscriber =>
    subscriber.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading subscribers...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Newsletter Subscribers</h1>
            <p className="text-xl text-gray-600">Monitor and manage your newsletter subscriber base</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 flex items-center justify-center rounded-full mr-4" style={{ backgroundColor: '#1434CB' }}>
                  <i className="ri-group-line text-white text-xl"></i>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Subscribers</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalSubscribers.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 flex items-center justify-center rounded-full mr-4" style={{ backgroundColor: '#10B981' }}>
                  <i className="ri-calendar-line text-white text-xl"></i>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">New Today</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.todaySubscribers}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 flex items-center justify-center rounded-full mr-4" style={{ backgroundColor: '#F59E0B' }}>
                  <i className="ri-mail-line text-white text-xl"></i>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Growth Rate</p>
                  <p className="text-3xl font-bold text-gray-900">+{((stats.todaySubscribers / Math.max(stats.totalSubscribers - stats.todaySubscribers, 1)) * 100).toFixed(1)}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <i className="ri-search-line text-gray-400"></i>
                </div>
                <input
                  type="text"
                  placeholder="Search subscribers by email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={fetchSubscribers}
                  className="flex items-center space-x-2 px-4 py-3 text-white rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: '#1434CB' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1129A3'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1434CB'}
                >
                  <i className="ri-refresh-line"></i>
                  <span>Refresh</span>
                </button>
              </div>
            </div>
          </div>

          {/* Subscribers Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email Address
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Subscription Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Source
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredSubscribers.length > 0 ? (
                    filteredSubscribers.map((subscriber) => (
                      <tr key={subscriber.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-8 h-8 flex items-center justify-center rounded-full mr-3" style={{ backgroundColor: '#1434CB' }}>
                              <i className="ri-mail-line text-white text-sm"></i>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">{subscriber.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(subscriber.created_at)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                            {subscriber.source || 'website'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            subscriber.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {subscriber.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                        {searchTerm ? 'No subscribers found matching your search.' : 'No subscribers yet.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          {filteredSubscribers.length > 0 && (
            <div className="mt-6 text-center text-sm text-gray-500">
              Showing {filteredSubscribers.length} of {subscribers.length} total subscribers
            </div>
          )}

        </div>
      </div>

      <Footer />
    </div>
  );
}
