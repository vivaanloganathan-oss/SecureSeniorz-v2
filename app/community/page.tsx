
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimatedCounter from '@/components/AnimatedCounter';

export default function CommunityPage() {
  const [selectedRoom, setSelectedRoom] = useState('general');
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [messages, setMessages] = useState({});
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [userInfo, setUserInfo] = useState({ name: '', isVerified: false, isMember: false, memberId: null });
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showMemberVerification, setShowMemberVerification] = useState(false);
  const [membershipStatus, setMembershipStatus] = useState('checking');

  useEffect(() => {
    const initialMessages = {
      general: [],
      members_only: [],
      scam_alerts: [],
      support: [],
      education: [],
      questions: []
    };

    const sampleUsers = [
      { name: 'Security Expert', status: 'online', verified: true, isMember: true },
      { name: 'Community Moderator', status: 'online', verified: true, isMember: true },
      { name: 'Member Coordinator', status: 'online', verified: true, isMember: true },
      { name: 'Margaret S. (SS2401)', status: 'online', verified: false, isMember: true },
      { name: 'Robert K. (SS2398)', status: 'online', verified: false, isMember: true },
      { name: 'Dorothy M. (SS2402)', status: 'away', verified: false, isMember: true }
    ];

    setMessages(initialMessages);
    setOnlineUsers(sampleUsers);

    checkMembershipStatus();
  }, []);

  const checkMembershipStatus = () => {
    const savedUserInfo = localStorage.getItem('secureSeninorzUserInfo');
    const membershipInfo = localStorage.getItem('secureSeninorzMembership');

    if (savedUserInfo && membershipInfo) {
      const userInfo = JSON.parse(savedUserInfo);
      const membership = JSON.parse(membershipInfo);

      setUserInfo({
        ...userInfo,
        isMember: membership.verified,
        memberId: membership.memberId
      });
      setMembershipStatus(membership.verified ? 'verified' : 'pending');
    } else {
      setMembershipStatus('pending');
      if (savedUserInfo) {
        setUserInfo(JSON.parse(savedUserInfo));
      }
      setTimeout(() => setShowWelcomeModal(true), 1000);
    }
  };

  const rooms = [
    {
      id: 'general',
      name: 'General Discussion',
      icon: 'ri-chat-3-line',
      description: 'Open conversations - all visitors welcome',
      members: 124,
      color: 'blue',
      requiresMembership: false
    },
    {
      id: 'members_only',
      name: ' Members Only',
      icon: 'ri-shield-user-line',
      description: 'EXCLUSIVE: Verified Secure Seniorz members only',
      members: 89,
      color: 'gold',
      requiresMembership: true
    },
    {
      id: 'scam_alerts',
      name: 'Scam Alerts',
      icon: 'ri-alarm-warning-line',
      description: 'Latest fraud warnings and community reports',
      members: 98,
      color: 'red',
      requiresMembership: false
    },
    {
      id: 'support',
      name: 'Support Circle',
      icon: 'ri-heart-line',
      description: 'Emotional support for scam victims',
      members: 76,
      color: 'green',
      requiresMembership: false
    },
    {
      id: 'education',
      name: 'Security Education',
      icon: 'ri-book-line',
      description: 'Learn about fraud prevention and digital safety',
      members: 89,
      color: 'purple',
      requiresMembership: false
    },
    {
      id: 'questions',
      name: 'Ask Questions',
      icon: 'ri-question-line',
      description: 'Get help with suspicious activities',
      members: 67,
      color: 'orange',
      requiresMembership: false
    }
  ];

  const getCurrentMessages = () => {
    return messages[selectedRoom] || [];
  };

  const getRoomColor = (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    const colors = {
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      red: 'bg-red-100 text-red-800 border-red-200',
      green: 'bg-green-100 text-green-800 border-green-200',
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
      orange: 'bg-orange-100 text-orange-800 border-orange-200',
      gold: 'bg-yellow-100 text-yellow-800 border-yellow-400'
    };
    return colors[room?.color] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const canAccessRoom = (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room?.requiresMembership) return true;
    return membershipStatus === 'verified' && userInfo.isMember;
  };

  const selectRoom = (roomId) => {
    if (!canAccessRoom(roomId)) {
      setShowMemberVerification(true);
      return;
    }
    setSelectedRoom(roomId);
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const room = rooms.find(r => r.id === selectedRoom);
    if (room?.requiresMembership && !userInfo.isMember) {
      alert('This room is for verified members only. Please verify your membership first.');
      return;
    }

    const message = {
      id: Date.now(),
      user: userInfo.isMember ? `${userInfo.name} (${userInfo.memberId})` : userInfo.name || 'Anonymous User',
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      verified: userInfo.isVerified,
      isMember: userInfo.isMember,
      reactions: {}
    };

    setMessages(prev => ({
      ...prev,
      [selectedRoom]: [...(prev[selectedRoom] || []), message]
    }));

    setNewMessage('');
  };

  const verifyMembership = (memberId, email) => {
    if (email) {
      const membershipInfo = {
        verified: true,
        memberId: `SS${Math.floor(Math.random() * 9000) + 1000}`,
        verifiedAt: new Date().toISOString()
      };

      localStorage.setItem('secureSeninorzMembership', JSON.stringify(membershipInfo));

      setUserInfo(prev => ({
        ...prev,
        isMember: true,
        memberId: membershipInfo.memberId
      }));

      setMembershipStatus('verified');
      setShowMemberVerification(false);

      setSelectedRoom('members_only');
    }
  };

  const addReaction = (messageId, emoji) => {
    setMessages(prev => ({
      ...prev,
      [selectedRoom]: prev[selectedRoom].map(msg => {
        if (msg.id === messageId) {
          const currentCount = msg.reactions[emoji] || 0;
          return {
            ...msg,
            reactions: {
              ...msg.reactions,
              [emoji]: currentCount + 1
            }
          };
        }
        return msg;
      })
    }));
  };

  const handleUserSetup = (name) => {
    const newUserInfo = { name, isVerified: false, isMember: false, memberId:null };
    setUserInfo(newUserInfo);
    localStorage.setItem('secureSeninorzUserInfo', JSON.stringify(newUserInfo));
    setShowWelcomeModal(false);

    setTimeout(() => setShowMemberVerification(true), 1000);
  };

  const emojis = ['👍', '❤️', '🛡️', '⚠️', '🤔', '🙏', '💪', '✅'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section
        className="py-20 relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(20,52,203,0.8), rgba(20,52,203,0.8)), url('https://readdy.ai/api/search-image?query=secure%20private%20community%20center%20with%20locked%20doors%20and%20member%20access%20badges%2C%20exclusive%20senior%20protection%20environment%20with%20security%20shields%20and%20verification%20symbols&width=1200&height=600&seq=secure-seniorz-members-only&orientation=landscape')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="flex items-center justify-center mb-4">
              <img
                src="https://static.readdy.ai/image/7d6badfdcdb13be9b90559590740894f/e164ff66ce75ee81c6a29ddf9a983767.png"
                alt="Secure Seniorz"
                className="w-16 h-16 object-contain mr-4"
              />
              <h1 className="text-5xl font-bold">Community demo</h1>
            </div>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Simulated conversations on this device only
            </p>
          </div>
        </div>
      </section>

      {/* Membership Status Banner */}
      {membershipStatus === 'verified' ? (
        <div className="bg-green-600 text-white py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center space-x-3">
              <i className="ri-shield-check-line"></i>
              <span className="font-medium"> Membership Verified - Access to all rooms including Members-Only</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-yellow-600 text-white py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center space-x-3">
              <i className="ri-lock-line"></i>
              <span className="font-medium"> Verify your Secure Seniorz membership to access exclusive member rooms</span>
              <button
                onClick={() => setShowMemberVerification(true)}
                className="bg-white text-yellow-600 px-4 py-1 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Verify Now
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Rooms */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6 sticky top-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Chat Rooms</h3>
                <button
                  onClick={() => setShowRules(true)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-information-line"></i>
                  </div>
                </button>
              </div>

              <div className="space-y-2">
                {rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => selectRoom(room.id)}
                    disabled={room.requiresMembership && !canAccessRoom(room.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors cursor-pointer relative ${
                      selectedRoom === room.id
                        ? getRoomColor(room.id)
                        : canAccessRoom(room.id)
                          ? 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-60'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-1">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className={room.icon}></i>
                      </div>
                      <span className="font-medium text-sm">{room.name}</span>
                      {room.requiresMembership && !canAccessRoom(room.id) && (
                        <div className="w-4 h-4 flex items-center justify-center">
                          <i className="ri-lock-line text-xs"></i>
                        </div>
                      )}
                    </div>
                    <p className="text-xs opacity-75 ml-8">{room.description}</p>
                    <div className="flex items-center justify-between mt-2 ml-8">
                      <span className="text-xs opacity-60">{room.members} members</span>
                      {room.id === selectedRoom && (
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      )}
                    </div>
                    {room.requiresMembership && (
                      <div className="absolute top-2 right-2">
                        <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                          <i className="ri-vip-crown-line text-white text-xs"></i>
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Online Members */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Online Members ({onlineUsers.filter(u => u.status === 'online').length})
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {onlineUsers.map((user, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1434CB, #3B82F6)' }}>
                        <i className="ri-user-line text-white text-sm"></i>
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                        user.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                      }`}></div>
                      {user.isMember && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                          <i className="ri-vip-crown-line text-white text-xs"></i>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1">
                        <span className="text-sm font-medium text-gray-900">{user.name}</span>
                        {user.verified && (
                          <div className="w-4 h-4 flex items-center justify-center">
                            <i className="ri-verified-badge-fill text-xs" style={{ color: '#1434CB' }}></i>
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 capitalize">
                        {user.status} {user.isMember && '• Verified Member'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border h-96 lg:h-[600px] flex flex-col">
              {/* Chat Header */}
              <div className="px-6 py-4 border-b bg-gray-50 rounded-t-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${getRoomColor(selectedRoom)} relative`}>
                      <i className={rooms.find(r => r.id === selectedRoom)?.icon}></i>
                      {rooms.find(r => r.id === selectedRoom)?.requiresMembership && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                          <i className="ri-vip-crown-line text-white text-xs"></i>
                        </div>
                      )}
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">
                        {rooms.find(r => r.id === selectedRoom)?.name}
                      </h2>
                      <p className="text-sm text-gray-600">
                        {rooms.find(r => r.id === selectedRoom)?.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">
                      {rooms.find(r => r.id === selectedRoom)?.members} members
                    </span>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Room Access Check */}
              {!canAccessRoom(selectedRoom) ? (
                <div className="flex-1 flex items-center justify-center p-8">
                  <div className="text-center max-w-md">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-yellow-100">
                      <i className="ri-lock-line text-3xl text-yellow-600"></i>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Members Only Room</h3>
                    <p className="text-gray-600 mb-6">
                      This is an exclusive chat room for verified Secure Seniorz members only.
                      Verify your membership to access private conversations and member benefits.
                    </p>
                    <button
                      onClick={() => setShowMemberVerification(true)}
                      className="text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: '#1434CB' }}
                    >
                      Verify Membership
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {getCurrentMessages().map((message) => (
                      <div key={message.id} className={`${message.isAlert ? 'bg-red-50 border border-red-200 rounded-lg p-4' : message.isMemberOnly ? 'bg-yellow-50 border border-yellow-200 rounded-lg p-4' : ''}`}>
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative" style={{ background: 'linear-gradient(135deg, #1434CB, #3B82F6)' }}>
                            <i className="ri-user-line text-white text-sm"></i>
                            {message.isMember && (
                              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                                <i className="ri-vip-crown-line text-white text-xs"></i>
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-semibold text-gray-900 text-sm">{message.user}</span>
                              {message.verified && (
                                <div className="w-4 h-4 flex items-center justify-center">
                                  <i className="ri-verified-badge-fill text-xs" style={{ color: '#1434CB' }}></i>
                                </div>
                              )}
                              <span className="text-xs text-gray-500">{message.time}</span>
                              {message.isAlert && (
                                <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                                  ALERT
                                </span>
                              )}
                              {message.isMemberOnly && (
                                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                                  MEMBERS
                                </span>
                              )}
                            </div>
                            <p className={`text-gray-700 ${message.isAlert || message.isMemberOnly ? 'font-medium' : ''}`}>{message.message}</p>
                            {/* Reactions */}
                            {Object.keys(message.reactions).length > 0 && (
                              <div className="flex items-center space-x-2 mt-2">
                                {Object.entries(message.reactions).map(([emoji, count]) => (
                                  <button
                                    key={emoji}
                                    onClick={() => addReaction(message.id, emoji)}
                                    className="flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 rounded-full px-2 py-1 text-xs transition-colors cursor-pointer"
                                  >
                                    <span>{emoji === 'heart' ? '❤️' : emoji === 'thumbsUp' ? '👍' : emoji === 'warning' ? '⚠️' : emoji === 'shield' ? '🛡️' : '👍'}</span>
                                    <span className="text-gray-600">{String(count)}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t bg-gray-50">
                    {userInfo.name ? (
                      <div className="flex items-center space-x-3">
                        <div className="flex-1 relative">
                          <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.currentTarget.value)}
                            placeholder={rooms.find(r => r.id === selectedRoom)?.requiresMembership ? "Share privately with verified members..." : "Share your thoughts or ask a question..."}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-blue-500 pr-12"
                            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                          />
                          <button
                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 cursor-pointer"
                          >
                            <div className="w-5 h-5 flex items-center justify-center">
                              <i className="ri-emotion-happy-line"></i>
                            </div>
                          </button>
                        </div>
                        <button
                          onClick={sendMessage}
                          disabled={!newMessage.trim()}
                          className="text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{ backgroundColor: '#1434CB' }}
                        >
                          Send
                        </button>
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <p className="text-gray-600 mb-4">Join our secure community to participate in conversations</p>
                        <button
                          onClick={() => setShowWelcomeModal(true)}
                          className="text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all cursor-pointer whitespace-nowrap"
                          style={{ backgroundColor: '#1434CB' }}
                        >
                          Join Community
                        </button>
                      </div>
                    )}

                    {/* Emoji Picker */}
                    {showEmojiPicker && (
                      <div className="absolute bottom-20 right-6 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-10">
                        <div className="flex space-x-2">
                          {emojis.map((emoji) => (
                            <button
                              key={emoji}
                              onClick={() => {
                                setNewMessage(prev => prev + emoji);
                                setShowEmojiPicker(false);
                              }}
                              className="p-2 hover:bg-gray-100 rounded cursor-pointer text-lg"
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Modal */}
      {showWelcomeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full">
            <div className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#1434CB' }}>
                  <i className="ri-shield-user-line text-3xl text-white"></i>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to the demo Community</h2>
                <p className="text-gray-600">Join our members-only safe space for seniors focused on fraud prevention.</p>
              </div>

              <div className="border rounded-lg p-4 mb-6" style={{ borderColor: '#1434CB', backgroundColor: '#f8faff' }}>
                <h3 className="font-semibold mb-2" style={{ color: '#1434CB' }}> Members-Only Benefits:</h3>
                <ul className="space-y-1 text-sm" style={{ color: '#1434CB' }}>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#1434CB' }}></div>
                    <span>Access to exclusive Members-Only chat room</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#1434CB' }}></div>
                    <span>Private conversations with verified members</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#1434CB' }}></div>
                    <span>Share sensitive experiences securely</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#1434CB' }}></div>
                    <span>No outsiders or non-members allowed</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
                  <input
                    type="text"
                    placeholder="Enter your nickname (e.g., Margaret S.)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-blue-500"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                        handleUserSetup(e.currentTarget.value.trim());
                      }
                    }}
                  />
                  <p className="text-xs text-gray-500 mt-1">Use first name and last initial for privacy</p>
                </div>

                <button
                  onClick={() => {
                    const nameInput = document.querySelector<HTMLInputElement>('input[placeholder*="Enter your nickname"]');
                    if (nameInput.value.trim()) {
                      handleUserSetup(nameInput.value.trim());
                    }
                  }}
                  className="w-full text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: '#1434CB' }}
                >
                  Continue to Membership Verification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Membership Verification Modal */}
      {showMemberVerification && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full">
            <div className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-yellow-100">
                  <i className="ri-vip-crown-line text-3xl text-yellow-600"></i>
                </div>
                <h2 className="text-xl font-bold">Community demo</h2><p>Sample conversations only. No real members are connected. Do not share personal details.</p></div><div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowMemberVerification(false)}
                    className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-all cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => verifyMembership(null, "demo")}
                    className="flex-1 text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: '#1434CB' }}
                  >
                    Try demo
                  </button>
                </div>

                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-2">Not a member yet?</p>
                  <Link href="/contact" className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer">
                    Contact us to learn about membership benefits
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Community Rules Modal */}
      {showRules && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Secure Seniorz Community Guidelines</h2>
                <button
                  onClick={() => setShowRules(false)}
                  className="p-2 rounded-full hover:bg-gray-100 cursor-pointer"
                >
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className="ri-close-line text-gray-500"></i>
                  </div>
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-bold text-yellow-900 mb-3 flex items-center">
                    <div className="w-5 h-5 flex items-center justify-center mr-2">
                      <i className="ri-vip-crown-line"></i>
                    </div>
                    Members-Only Room Rules
                  </h3>
                  <ul className="space-y-2 text-yellow-800">
                    <li>• EXCLUSIVE ACCESS: Only verified Secure Seniorz members allowed</li>
                    <li>• PRIVATE CONVERSATIONS: Share sensitive experiences safely</li>
                    <li>• NO SCREENSHOTS: What's shared here stays here</li>
                    <li>• MEMBER VERIFICATION: All participants must verify membership</li>
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-bold text-green-900 mb-3 flex items-center">
                    <div className="w-5 h-5 flex items-center justify-center mr-2">
                      <i className="ri-shield-check-line"></i>
                    </div>
                    Protection First
                  </h3>
                  <ul className="space-y-2 text-green-800">
                    <li>• Never share personal information like Social Security numbers, addresses, or financial details</li>
                    <li>• Report suspicious private messages or requests for personal information</li>
                    <li>• Verify any advice with official Secure Seniorz experts or trusted sources</li>
                    <li>• Be cautious of anyone asking to contact you outside this platform</li>
                  </ul>
                </div>

                <div className="border rounded-lg p-4" style={{ borderColor: '#1434CB', backgroundColor: '#f8faff' }}>
                  <h3 className="font-bold mb-3 flex items-center" style={{ color: '#1434CB' }}>
                    <div className="w-5 h-5 flex items-center justify-center mr-2">
                      <i className="ri-heart-line"></i>
                    </div>
                    Respectful Community
                  </h3>
                  <ul className="space-y-2" style={{ color: '#1434CB' }}>
                    <li>• Treat all members with kindness and respect</li>
                    <li>• Support those who have experienced fraud without judgment</li>
                    <li>• Stay focused on security, safety, and fraud prevention topics</li>
                    <li>• Be patient with members learning about technology</li>
                  </ul>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-bold text-red-900 mb-3 flex items-center">
                    <div className="w-5 h-5 flex items-center justify-center mr-2">
                      <i className="ri-prohibited-line"></i>
                    </div>
                    Not Allowed
                  </h3>
                  <ul className="space-y-2 text-red-800">
                    <li>• Sharing member conversations outside the community</li>
                    <li>• Attempting to access Members-Only rooms without verification</li>
                    <li>• Spam, advertising, or promotional content</li>
                    <li>• Harassment, discrimination, or inappropriate language</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">
                  This demo is not monitored. Never post personal information.
                </p>
                <button
                  onClick={() => setShowRules(false)}
                  className="text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: '#1434CB' }}
                >
                  I Understand
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
