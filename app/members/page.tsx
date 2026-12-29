
'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimatedCounter from '@/components/AnimatedCounter';

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [stats, setStats] = useState({
    totalMembers: 454,
    onlineNow: 67,
    verifiedExperts: 8,
    newToday: 12
  });

  useEffect(() => {
    // Initialize with sample member data representing your community
    const sampleMembers = [
      // Verified Security Experts
      { id: 1, name: 'Dr. Sarah Miller', email: 'sarah.m@expert', status: 'online', verified: true, role: 'Fraud Prevention Specialist', joinDate: '2024-01-15', location: 'California', lastActive: '2 min ago', expertise: 'Medicare Fraud Prevention' },
      { id: 2, name: 'Robert Chen', email: 'robert.c@expert', status: 'online', verified: true, role: 'Cybersecurity Expert', joinDate: '2024-01-20', location: 'New York', lastActive: '5 min ago', expertise: 'Digital Safety & Privacy' },
      { id: 3, name: 'Maria Rodriguez', email: 'maria.r@expert', status: 'away', verified: true, role: 'Financial Security Advisor', joinDate: '2024-02-01', location: 'Texas', lastActive: '1 hour ago', expertise: 'Banking & Investment Scams' },
      { id: 4, name: 'James Wilson', email: 'james.w@expert', status: 'online', verified: true, role: 'Community Moderator', joinDate: '2024-01-10', location: 'Florida', lastActive: '1 min ago', expertise: 'Community Safety' },

      // Community Helpers
      { id: 5, name: 'Community Helper', email: 'helper@community', status: 'online', verified: true, role: 'Support Specialist', joinDate: '2024-02-15', location: 'Online', lastActive: 'Just now', expertise: 'Emotional Support' },
      { id: 6, name: 'Alert System', email: 'alerts@system', status: 'online', verified: true, role: 'Automated Alerts', joinDate: '2024-01-01', location: 'System', lastActive: 'Active', expertise: 'Scam Detection' },

      // Senior Community Members
      { id: 7, name: 'Margaret S.', email: 'margaret.s@member', status: 'online', verified: false, role: 'Community Member', joinDate: '2024-03-01', location: 'Arizona', lastActive: '15 min ago', expertise: 'Sharing Experiences' },
      { id: 8, name: 'Robert K.', email: 'robert.k@member', status: 'away', verified: false, role: 'Community Member', joinDate: '2024-02-28', location: 'Ohio', lastActive: '2 hours ago', expertise: 'Tech Questions' },
      { id: 9, name: 'Dorothy M.', email: 'dorothy.m@member', status: 'online', verified: false, role: 'Community Member', joinDate: '2024-03-10', location: 'Michigan', lastActive: '30 min ago', expertise: 'Medicare Questions' },
      { id: 10, name: 'Frank T.', email: 'frank.t@member', status: 'offline', verified: false, role: 'Community Member', joinDate: '2024-03-05', location: 'Nevada', lastActive: '1 day ago', expertise: 'Phone Scam Prevention' },

      // More Senior Members
      { id: 11, name: 'Helen G.', email: 'helen.g@member', status: 'online', verified: false, role: 'Community Member', joinDate: '2024-02-20', location: 'Illinois', lastActive: '45 min ago', expertise: 'Email Safety' },
      { id: 12, name: 'William R.', email: 'william.r@member', status: 'online', verified: false, role: 'Community Member', joinDate: '2024-03-12', location: 'Pennsylvania', lastActive: '20 min ago', expertise: 'Banking Security' },
      { id: 13, name: 'Betty L.', email: 'betty.l@member', status: 'away', verified: false, role: 'Community Member', joinDate: '2024-02-25', location: 'Georgia', lastActive: '3 hours ago', expertise: 'Social Security Scams' },
      { id: 14, name: 'Charles P.', email: 'charles.p@member', status: 'online', verified: false, role: 'Community Member', joinDate: '2024-03-08', location: 'North Carolina', lastActive: '10 min ago', expertise: 'Investment Fraud' },
      { id: 15, name: 'Nancy W.', email: 'nancy.w@member', status: 'online', verified: false, role: 'Community Member', joinDate: '2024-03-15', location: 'Virginia', lastActive: '5 min ago', expertise: 'Romance Scams' },

      // Recent New Members
      { id: 16, name: 'George H.', email: 'george.h@member', status: 'online', verified: false, role: 'New Member', joinDate: '2024-03-18', location: 'Tennessee', lastActive: 'Just joined', expertise: 'Learning' },
      { id: 17, name: 'Patricia D.', email: 'patricia.d@member', status: 'online', verified: false, role: 'New Member', joinDate: '2024-03-18', location: 'Missouri', lastActive: 'Just joined', expertise: 'Learning' },
      { id: 18, name: 'Richard M.', email: 'richard.m@member', status: 'online', verified: false, role: 'New Member', joinDate: '2024-03-18', location: 'Wisconsin', lastActive: 'Just joined', expertise: 'Learning' },

      // Frequent Contributors
      { id: 19, name: 'Linda K.', email: 'linda.k@member', status: 'online', verified: false, role: 'Active Member', joinDate: '2024-01-30', location: 'Colorado', lastActive: '8 min ago', expertise: 'Charity Scam Prevention' },
      { id: 20, name: 'David S.', email: 'david.s@member', status: 'away', verified: false, role: 'Active Member', joinDate: '2024-02-10', location: 'Oregon', lastActive: '1 hour ago', expertise: 'Tech Support Scams' }
    ];

    setMembers(sampleMembers);
    setLoading(false);
  }, []);

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.expertise.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterStatus === 'all') return matchesSearch;
    if (filterStatus === 'online') return matchesSearch && member.status === 'online';
    if (filterStatus === 'verified') return matchesSearch && member.verified;
    if (filterStatus === 'experts') return matchesSearch && member.verified && member.role.includes('Expert');

    return matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getRoleColor = (role, verified) => {
    if (verified) {
      if (role.includes('Expert') || role.includes('Specialist')) return 'bg-blue-100 text-blue-800';
      if (role.includes('Moderator') || role.includes('Helper')) return 'bg-purple-100 text-purple-800';
    }
    if (role === 'New Member') return 'bg-green-100 text-green-800';
    if (role === 'Active Member') return 'bg-orange-100 text-orange-800';
    return 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading community members...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section
        className="py-20 relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(20,52,203,0.8), rgba(20,52,203,0.8)), url('https://readdy.ai/api/search-image?query=diverse%20group%20of%20senior%20citizens%20in%20community%20center%20meeting%20room%20with%20security%20badges%20and%20name%20tags%2C%20friendly%20welcoming%20atmosphere%20with%20technology%20and%20safety%20focus&width=1200&height=600&seq=secure-seniorz-members&orientation=landscape')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Sample community members</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Meet the {stats.totalMembers} seniors and security experts protecting each other from fraud
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2" style={{ color: '#1434CB' }}>
                <AnimatedCounter end={stats.totalMembers} />
              </div>
              <p className="text-gray-600">Total Members</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                <AnimatedCounter end={stats.onlineNow} />
              </div>
              <p className="text-gray-600">Online Now</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                <AnimatedCounter end={stats.verifiedExperts} />
              </div>
              <p className="text-gray-600">Security Experts</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                <AnimatedCounter end={stats.newToday} />
              </div>
              <p className="text-gray-600">Joined Today</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <i className="ri-search-line text-gray-400"></i>
              </div>
              <input
                type="text"
                placeholder="Search members by name, role, or expertise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {['all', 'online', 'verified', 'experts'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setFilterStatus(filter)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    filterStatus === filter
                      ? 'text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  style={filterStatus === filter ? { backgroundColor: '#1434CB' } : {}}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1434CB, #3B82F6)' }}>
                      <i className="ri-user-line text-white text-lg"></i>
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(member.status)}`}></div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900">{member.name}</h3>
                      {member.verified && (
                        <div className="w-5 h-5 flex items-center justify-center">
                          <i className="ri-verified-badge-fill" style={{ color: '#1434CB' }}></i>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 capitalize">{member.status}</p>
                  </div>
                </div>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(member.role, member.verified)}`}>
                  {member.role}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-4 h-4 flex items-center justify-center mr-2">
                    <i className="ri-map-pin-line"></i>
                  </div>
                  <span>{member.location}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-4 h-4 flex items-center justify-center mr-2">
                    <i className="ri-calendar-line"></i>
                  </div>
                  <span>Joined {new Date(member.joinDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-4 h-4 flex items-center justify-center mr-2">
                    <i className="ri-time-line"></i>
                  </div>
                  <span>{member.lastActive}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-start space-x-2">
                  <div className="w-4 h-4 flex items-center justify-center mt-0.5">
                    <i className="ri-lightbulb-line text-yellow-500"></i>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-700 mb-1">Expertise:</p>
                    <p className="text-sm text-gray-600">{member.expertise}</p>
                  </div>
                </div>
              </div>

              {member.verified && (
                <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#f8faff', border: '1px solid #e0e7ff' }}>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-shield-check-line" style={{ color: '#1434CB' }}></i>
                    </div>
                    <span className="text-xs font-medium" style={{ color: '#1434CB' }}>
                      Verified Security Expert
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#f3f4f6' }}>
              <i className="ri-user-search-line text-2xl text-gray-400"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No members found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Note about member count */}
        <div className="mt-8 text-center">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-8 h-8 flex items-center justify-center rounded-full mr-3" style={{ backgroundColor: '#1434CB' }}>
                <i className="ri-information-line text-white"></i>
              </div>
              <h3 className="text-lg font-semibold" style={{ color: '#1434CB' }}>Community Overview</h3>
            </div>
            <p className="text-gray-700 mb-2">
              Showing sample of active members from your {stats.totalMembers} total community members.
            </p>
            <p className="text-sm text-gray-600">
              Your full community includes seniors from across the United States, verified security experts, and dedicated volunteers working together to prevent fraud.
            </p>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}
