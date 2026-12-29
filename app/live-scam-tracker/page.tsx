'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

interface ScamData {
  state: string;
  stateCode: string;
  scams: Array<{
    id: number;
    scamType: string;
    reportCount: number;
    victims: number;
    totalLoss: number;
    date: string;
    description: string;
    source: string;
  }>;
  reports: number;
  victims: number;
  losses: number;
}

interface Statistics {
  totalReports: number;
  totalVictims: number;
  totalLosses: number;
  topScams: Array<{
    type: string;
    reports: number;
    victims: number;
    losses: number;
  }>;
}

export default function LiveScamTracker() {
  const [scamData, setScamData] = useState<ScamData[]>([]);
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [dateRange, setDateRange] = useState<string>('');
  const [expandedState, setExpandedState] = useState<string | null>(null);
  const [nextUpdate, setNextUpdate] = useState(300);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [trendingScams, setTrendingScams] = useState([
    {
      id: 1,
      rank: 1,
      title: "Fake Grandchild Emergency Calls",
      type: "Phone Scams",
      icon: "ri-phone-line",
      color: "rose",
      reports24h: 1847,
      trend: "+156%",
      severity: "critical",
      description: "Someone calls pretending to be your grandchild saying they're in trouble and need money right away. They may say they're in jail, had a car accident, or need help urgently. They ask you to send money through wire transfer or gift cards.",
      avgLoss: "$8,500",
      topStates: ["CA", "FL", "TX"]
    },
    {
      id: 2,
      rank: 2,
      title: "Fake IRS or Social Security Calls",
      type: "Phone Scams",
      icon: "ri-phone-line",
      color: "rose",
      reports24h: 1923,
      trend: "+142%",
      severity: "critical",
      description: "Callers claim to be from the IRS or Social Security Administration saying you owe money or your benefits will be stopped. They threaten arrest or legal action if you don't pay immediately. Real government agencies never call demanding immediate payment.",
      avgLoss: "$4,200",
      topStates: ["NY", "CA", "FL"]
    },
    {
      id: 3,
      rank: 3,
      title: "Computer Tech Support Pop-ups",
      type: "Tech Support",
      icon: "ri-computer-line",
      color: "emerald",
      reports24h: 1756,
      trend: "+98%",
      severity: "high",
      description: "A warning suddenly appears on your computer screen saying you have a virus. A phone number is shown to call for help. When you call, they ask for remote access to your computer and payment to fix the fake problem.",
      avgLoss: "$2,400",
      topStates: ["TX", "FL", "PA"]
    },
    {
      id: 4,
      rank: 4,
      title: "Fake Package Delivery Texts",
      type: "Phone Scams",
      icon: "ri-message-3-line",
      color: "orange",
      reports24h: 1634,
      trend: "+87%",
      severity: "high",
      description: "You receive a text message saying a package couldn't be delivered and asking you to click a link. The link takes you to a fake website that steals your credit card or personal information.",
      avgLoss: "$1,200",
      topStates: ["CA", "NY", "WA"]
    },
    {
      id: 5,
      rank: 5,
      title: "Medicare Card Replacement Scam",
      type: "Medicare Fraud",
      icon: "ri-hospital-line",
      color: "cyan",
      reports24h: 1489,
      trend: "+76%",
      severity: "high",
      description: "Someone calls saying they need to send you a new Medicare card and asks for your Medicare number, Social Security number, or bank information. Medicare will never call asking for this information.",
      avgLoss: "$3,100",
      topStates: ["FL", "AZ", "NC"]
    },
    {
      id: 6,
      rank: 6,
      title: "Sweepstakes and Lottery Scams",
      type: "Lottery Scams",
      icon: "ri-award-line",
      color: "sky",
      reports24h: 1367,
      trend: "+65%",
      severity: "medium",
      description: "You're told you won a prize or lottery but need to pay taxes or fees first to claim it. Real lotteries and sweepstakes never ask winners to pay money upfront to receive their prize.",
      avgLoss: "$5,400",
      topStates: ["FL", "PA", "OH"]
    },
    {
      id: 7,
      rank: 7,
      title: "Utility Company Shutoff Threats",
      type: "Phone Scams",
      icon: "ri-flashlight-line",
      color: "yellow",
      reports24h: 1245,
      trend: "+58%",
      severity: "medium",
      description: "Someone calls claiming to be from your electric, gas, or water company saying your service will be shut off today unless you pay immediately. They demand payment through gift cards or wire transfer.",
      avgLoss: "$900",
      topStates: ["CA", "TX", "NY"]
    },
    {
      id: 8,
      rank: 8,
      title: "Romance and Dating Scams",
      type: "Romance Scams",
      icon: "ri-heart-line",
      color: "pink",
      reports24h: 1178,
      trend: "+52%",
      severity: "medium",
      description: "Someone you met online develops a romantic relationship with you over weeks or months, then asks for money for an emergency, travel to visit you, or business opportunity. They always have an excuse why they can't meet in person.",
      avgLoss: "$15,000",
      topStates: ["TX", "GA", "NC"]
    },
    {
      id: 9,
      rank: 9,
      title: "Fake Charity Donation Requests",
      type: "Phone Scams",
      icon: "ri-hand-heart-line",
      color: "purple",
      reports24h: 1089,
      trend: "+47%",
      severity: "medium",
      description: "Callers claim to represent a charity, often after natural disasters or holidays, asking for donations. They pressure you to donate immediately over the phone. Always verify charities before donating.",
      avgLoss: "$600",
      topStates: ["CA", "NY", "MA"]
    },
    {
      id: 10,
      rank: 10,
      title: "Home Repair and Contractor Scams",
      type: "Shopping Scams",
      icon: "ri-tools-line",
      color: "amber",
      reports24h: 967,
      trend: "+41%",
      severity: "medium",
      description: "Someone knocks on your door offering to fix your roof, driveway, or other home repairs at a great price. They demand full payment upfront, do poor work or no work at all, then disappear.",
      avgLoss: "$7,200",
      topStates: ["CA", "TX", "FL"]
    }
  ]);

  const scamTypes = [
    { id: 'all', name: 'All Types', icon: 'ri-shield-line', color: 'blue' },
    { id: 'Phone Scams', name: 'Phone Scams', icon: 'ri-phone-line', color: 'rose', resourceUrl: 'https://consumer.ftc.gov/articles/phone-scams' },
    { id: 'Email Scams', name: 'Email Scams', icon: 'ri-mail-line', color: 'amber', resourceUrl: 'https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams' },
    { id: 'Romance Scams', name: 'Romance Scams', icon: 'ri-heart-line', color: 'pink', resourceUrl: 'https://consumer.ftc.gov/articles/what-you-need-know-about-romance-scams' },
    { id: 'Tech Support Scams', name: 'Tech Support Scams', icon: 'ri-computer-line', color: 'emerald', resourceUrl: 'https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams' },
    { id: 'Investment Scams', name: 'Investment Scams', icon: 'ri-bank-line', color: 'violet', resourceUrl: 'https://www.sec.gov/investor/pubs/ponzi' },
    { id: 'Medicare Scams', name: 'Medicare Scams', icon: 'ri-hospital-line', color: 'cyan', resourceUrl: 'https://www.medicare.gov/forms-help-resources/help-fight-medicare-fraud' },
    { id: 'Identity Theft', name: 'Identity Theft', icon: 'ri-user-search-line', color: 'orange', resourceUrl: 'https://consumer.ftc.gov/articles/what-know-about-identity-theft' },
    { id: 'Lottery & Prize Scams', name: 'Lottery & Prize Scams', icon: 'ri-award-line', color: 'sky', resourceUrl: 'https://consumer.ftc.gov/articles/prize-sweepstakes-and-lottery-scams' },
    { id: 'Family Emergency Scams', name: 'Family Emergency Scams', icon: 'ri-parent-line', color: 'fuchsia', resourceUrl: 'https://www.aarp.org/money/scams-fraud/info-2019/grandparent.html' },
    { id: 'Shopping & Home Repair Scams', name: 'Shopping & Home Repair Scams', icon: 'ri-shopping-bag-line', color: 'indigo', resourceUrl: 'https://consumer.ftc.gov/articles/online-shopping' }
  ];

  const usStates = [
    { code: 'all', name: 'All States' },
    { code: 'AL', name: 'Alabama' },
    { code: 'AK', name: 'Alaska' },
    { code: 'AZ', name: 'Arizona' },
    { code: 'AR', name: 'Arkansas' },
    { code: 'CA', name: 'California' },
    { code: 'CO', name: 'Colorado' },
    { code: 'CT', name: 'Connecticut' },
    { code: 'DE', name: 'Delaware' },
    { code: 'FL', name: 'Florida' },
    { code: 'GA', name: 'Georgia' },
    { code: 'HI', name: 'Hawaii' },
    { code: 'ID', name: 'Idaho' },
    { code: 'IL', name: 'Illinois' },
    { code: 'IN', name: 'Indiana' },
    { code: 'IA', name: 'Iowa' },
    { code: 'KS', name: 'Kansas' },
    { code: 'KY', name: 'Kentucky' },
    { code: 'LA', name: 'Louisiana' },
    { code: 'ME', name: 'Maine' },
    { code: 'MD', name: 'Maryland' },
    { code: 'MA', name: 'Massachusetts' },
    { code: 'MI', name: 'Michigan' },
    { code: 'MN', name: 'Minnesota' },
    { code: 'MS', name: 'Mississippi' },
    { code: 'MO', name: 'Missouri' },
    { code: 'MT', name: 'Montana' },
    { code: 'NE', name: 'Nebraska' },
    { code: 'NV', name: 'Nevada' },
    { code: 'NH', name: 'New Hampshire' },
    { code: 'NJ', name: 'New Jersey' },
    { code: 'NM', name: 'New Mexico' },
    { code: 'NY', name: 'New York' },
    { code: 'NC', name: 'North Carolina' },
    { code: 'ND', name: 'North Dakota' },
    { code: 'OH', name: 'Ohio' },
    { code: 'OK', name: 'Oklahoma' },
    { code: 'OR', name: 'Oregon' },
    { code: 'PA', name: 'Pennsylvania' },
    { code: 'RI', name: 'Rhode Island' },
    { code: 'SC', name: 'South Carolina' },
    { code: 'SD', name: 'South Dakota' },
    { code: 'TN', name: 'Tennessee' },
    { code: 'TX', name: 'Texas' },
    { code: 'UT', name: 'Utah' },
    { code: 'VT', name: 'Vermont' },
    { code: 'VA', name: 'Virginia' },
    { code: 'WA', name: 'Washington' },
    { code: 'WV', name: 'West Virginia' },
    { code: 'WI', name: 'Wisconsin' },
    { code: 'WY', name: 'Wyoming' }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
  };

  const getDateRangeLabel = (dateString: string) => {
    const reportDate = new Date(dateString);
    const today = new Date();
    const startDate = new Date('2025-01-01');

    return `${startDate.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })} - ${today.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })}`;
  };

  useEffect(() => {
    fetchScamData();

    const refreshInterval = setInterval(() => {
      fetchScamData();
    }, 300000);

    return () => clearInterval(refreshInterval);
  }, [selectedState, selectedType]);

  useEffect(() => {
    const countdownInterval = setInterval(() => {
      setNextUpdate((prev) => {
        if (prev <= 1) {
          return 300;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, []);

  const fetchScamData = async () => {
    if (!loading) {
      setIsRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/fetch-government-scam-data`,
        {
          headers: {
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success && result.data) {
        const rawData = result.data;

        const stateCodeMap: { [key: string]: string } = {
          'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR', 'California': 'CA',
          'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE', 'Florida': 'FL', 'Georgia': 'GA',
          'Hawaii': 'HI', 'Idaho': 'ID', 'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA',
          'Kansas': 'KS', 'Kentucky': 'KY', 'Louisiana': 'LA', 'Maine': 'ME', 'Maryland': 'MD',
          'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN', 'Mississippi': 'MS', 'Missouri': 'MO',
          'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV', 'New Hampshire': 'NH', 'New Jersey': 'NJ',
          'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH',
          'Oklahoma': 'OK', 'Oregon': 'OR', 'Pennsylvania': 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC',
          'South Dakota': 'SD', 'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT', 'Vermont': 'VT',
          'Virginia': 'VA', 'Washington': 'WA', 'West Virginia': 'WV', 'Wisconsin': 'WI', 'Wyoming': 'WY'
        };

        let filteredData = rawData;
        if (selectedState !== 'all') {
          const stateName = usStates.find(s => s.code === selectedState)?.name;
          filteredData = filteredData.filter((item: any) => item.state === stateName);
        }
        if (selectedType !== 'all') {
          filteredData = filteredData.filter((item: any) => item.scam_type === selectedType);
        }

        const grouped: { [key: string]: ScamData } = {};

        filteredData.forEach((item: any) => {
          const stateCode = stateCodeMap[item.state] || item.state.substring(0, 2).toUpperCase();

          if (!grouped[stateCode]) {
            grouped[stateCode] = {
              state: item.state,
              stateCode: stateCode,
              scams: [],
              reports: 0,
              victims: 0,
              losses: 0
            };
          }

          grouped[stateCode].scams.push({
            id: item.id,
            scamType: item.scam_type,
            reportCount: item.report_count,
            victims: item.victim_count,
            totalLoss: item.total_loss,
            date: item.report_date,
            description: item.description,
            source: item.source
          });

          grouped[stateCode].reports += item.report_count;
          grouped[stateCode].victims += item.victim_count;
          grouped[stateCode].losses += item.total_loss;
        });

        const groupedArray = Object.values(grouped).sort((a, b) => b.losses - a.losses);
        setScamData(groupedArray);

        const stats: Statistics = {
          totalReports: filteredData.reduce((sum: number, item: any) => sum + item.report_count, 0),
          totalVictims: filteredData.reduce((sum: number, item: any) => sum + item.victim_count, 0),
          totalLosses: filteredData.reduce((sum: number, item: any) => sum + item.total_loss, 0),
          topScams: []
        };

        const scamTypeStats: { [key: string]: { reports: number; victims: number; losses: number } } = {};
        filteredData.forEach((item: any) => {
          if (!scamTypeStats[item.scam_type]) {
            scamTypeStats[item.scam_type] = { reports: 0, victims: 0, losses: 0 };
          }
          scamTypeStats[item.scam_type].reports += item.report_count;
          scamTypeStats[item.scam_type].victims += item.victim_count;
          scamTypeStats[item.scam_type].losses += item.total_loss;
        });

        stats.topScams = Object.entries(scamTypeStats)
          .map(([type, data]) => ({ type, ...data }))
          .sort((a, b) => b.losses - a.losses)
          .slice(0, 3);

        setStatistics(stats);
        setLastUpdated(new Date(result.last_updated || Date.now()).toLocaleString());
        setDateRange(result.date_range || '');
        setNextUpdate(300);
      }
    } catch (error) {
      console.error('Error fetching scam data:', error);
      setScamData([]);
      setStatistics(null);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleManualRefresh = () => {
    fetchScamData();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatCurrency = (amount: number) => {
    if (typeof amount !== 'number' || isNaN(amount)) {
      return '$0';
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    if (typeof num !== 'number' || isNaN(num)) {
      return '0';
    }
    return new Intl.NumberFormat('en-US').format(num);
  };

  const getScamTypeColor = (type: string) => {
    const scamType = scamTypes.find(t => t.id === type);
    return scamType ? scamType.color : 'gray';
  };

  const getScamTypeIcon = (type: string) => {
    const scamType = scamTypes.find(t => t.id === type);
    return scamType ? scamType.icon : 'ri-alert-line';
  };

  const getScamResourceUrl = (type: string) => {
    const scamType = scamTypes.find(t => t.id === type);
    return scamType?.resourceUrl || 'https://consumer.ftc.gov/articles/how-avoid-scam';
  };

  const getTopScamsForState = (stateData: ScamData) => {
    return stateData.scams
      .sort((a, b) => b.reportCount - a.reportCount)
      .slice(0, 10);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              {statistics && <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>}
              <span className="font-semibold text-lg">{loading?"Loading examples…":statistics?"Simulation ready":"Simulation unavailable"}</span>
              {!loading && !statistics && <a className="underline" href="https://consumer.ftc.gov/consumer-alerts">See FTC alerts</a>}
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Scam Tracker
            </h1>
            <p className="text-xl md:text-2xl mb-4 max-w-3xl mx-auto text-blue-100">
              Simulated state data for practice only. Counts and losses are generated examples.
            </p>
            {dateRange && (
              <p className="text-lg mb-8 max-w-2xl mx-auto text-blue-200 font-semibold">
                Example period: {dateRange}
              </p>
            )}
            <div className="flex items-center justify-center gap-6 flex-wrap text-base">
              {lastUpdated && (
                <div className="flex items-center gap-2 text-blue-100">
                  <i className="ri-time-line text-xl"></i>
                  <span>Simulation generated: {lastUpdated}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-blue-100">
                <i className="ri-refresh-line text-xl"></i>
                <span>Next update: {formatTime(nextUpdate)}</span>
              </div>
              <button
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-5 py-2.5 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                <i className={`ri-refresh-line text-xl ${isRefreshing ? 'animate-spin' : ''}`}></i>
                <span>{isRefreshing ? 'Updating...' : 'Refresh Now'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Overview */}
      {statistics && (
        <section className="py-12 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isRefreshing && (
              <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-blue-800 font-medium text-base">Getting latest information...</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white/20">
                    <i className="ri-file-list-line text-3xl"></i>
                  </div>
                  <i className="ri-arrow-up-line text-2xl"></i>
                </div>
                <p className="text-blue-100 mb-2 text-base">Total Reports</p>
                <p className="text-4xl font-black">{formatNumber(statistics.totalReports)}</p>
                <p className="text-blue-100 text-sm mt-2">People who reported scams</p>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white/20">
                    <i className="ri-group-line text-3xl"></i>
                  </div>
                  <i className="ri-alert-line text-2xl"></i>
                </div>
                <p className="text-orange-100 mb-2 text-base">Total Victims</p>
                <p className="text-4xl font-black">{formatNumber(statistics.totalVictims)}</p>
                <p className="text-orange-100 text-sm mt-2">People affected by scams</p>
              </div>

              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-8 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white/20">
                    <i className="ri-money-dollar-circle-line text-3xl"></i>
                  </div>
                  <i className="ri-arrow-down-line text-2xl"></i>
                </div>
                <p className="text-red-100 mb-2 text-base">Money Lost</p>
                <p className="text-4xl font-black">{formatCurrency(statistics.totalLosses)}</p>
                <p className="text-red-100 text-sm mt-2">Total stolen by scammers</p>
              </div>
            </div>

            {/* Top Scams */}
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Most Common Scams Right Now</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {statistics.topScams.map((scam, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 flex items-center justify-center rounded-full bg-${getScamTypeColor(scam.type)}-100`}>
                        <i className={`${getScamTypeIcon(scam.type)} text-xl text-${getScamTypeColor(scam.type)}-600`}></i>
                      </div>
                      <h4 className="font-bold text-gray-900 text-base">{scam.type}</h4>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-base">
                        <span className="text-gray-600">Reports:</span>
                        <span className="font-semibold text-gray-900">{formatNumber(scam.reports)}</span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-600">Money Lost:</span>
                        <span className="font-semibold text-gray-900">{formatCurrency(scam.losses)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filters */}
      <section className="py-6 bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* State Filter */}
            <div className="flex-1">
              <label className="block text-base font-semibold text-gray-700 mb-2">Choose Your State</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-4 py-3 pr-8 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-base"
              >
                {usStates.map((state) => (
                  <option key={state.code} value={state.code}>{state.name}</option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="flex-1">
              <label className="block text-base font-semibold text-gray-700 mb-2">Choose Scam Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-3 pr-8 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-base"
              >
                {scamTypes.map((type) => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSelectedState('all');
                  setSelectedType('all');
                }}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap text-base"
              >
                Show All
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* State Data */}
      <section className="py-12 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600 text-lg">Loading information...</p>
              </div>
            </div>
          ) : scamData.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gray-100 mx-auto mb-4">
                <i className="ri-search-line text-4xl text-gray-400"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Information Found</h3>
              <p className="text-gray-600 text-lg">Try selecting different options above to see results.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {scamData.map((stateData) => (
                <div key={stateData.stateCode} className="bg-white rounded-xl shadow-sm border-2 border-gray-200 overflow-hidden">
                  <div
                    onClick={() => setExpandedState(expandedState === stateData.stateCode ? null : stateData.stateCode)}
                    className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100">
                          <span className="text-2xl font-bold text-blue-600">{stateData.stateCode}</span>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">{stateData.state}</h3>
                          <p className="text-base text-gray-600">{stateData.scams.length} different scam type{stateData.scams.length !== 1 ? 's' : ''}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Reports</p>
                          <p className="text-2xl font-bold text-gray-900">{formatNumber(stateData.reports)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Victims</p>
                          <p className="text-2xl font-bold text-orange-600">{formatNumber(stateData.victims)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Money Lost</p>
                          <p className="text-2xl font-bold text-red-600">{formatCurrency(stateData.losses)}</p>
                        </div>
                        <i className={`ri-arrow-${expandedState === stateData.stateCode ? 'up' : 'down'}-s-line text-3xl text-gray-400`}></i>
                      </div>
                    </div>
                  </div>

                  {expandedState === stateData.stateCode && (
                    <div className="border-t-2 border-gray-200 bg-gray-50">
                      {/* Top 10 Scams Section */}
                      <div className="p-6 border-b-2 border-gray-200 bg-gradient-to-br from-red-50 to-orange-50">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600">
                            <i className="ri-fire-line text-2xl text-white"></i>
                          </div>
                          <div>
                            <h4 className="text-2xl font-bold text-gray-900">Top 10 Scams in {stateData.state}</h4>
                            <p className="text-base text-gray-600">Most reported scams in your state</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {getTopScamsForState(stateData).map((scam, index) => (
                            <div key={scam.id} className="bg-white rounded-lg p-5 border-2 border-gray-200 hover:border-red-300 transition-all">
                              <div className="flex items-start gap-3">
                                <div className={`w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0 ${
                                  index === 0 ? 'bg-red-600 text-white' :
                                  index === 1 ? 'bg-orange-600 text-white' :
                                  index === 2 ? 'bg-amber-600 text-white' :
                                  'bg-gray-200 text-gray-700'
                                }`}>
                                  <span className="text-base font-bold">#{index + 1}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-2">
                                    <div className={`w-9 h-9 flex items-center justify-center rounded-full bg-${getScamTypeColor(scam.scamType)}-100`}>
                                      <i className={`${getScamTypeIcon(scam.scamType)} text-lg text-${getScamTypeColor(scam.scamType)}-600`}></i>
                                    </div>
                                    <h5 className="font-bold text-gray-900 text-base">{scam.scamType}</h5>
                                  </div>
                                  <div className="grid grid-cols-3 gap-2 text-sm">
                                    <div>
                                      <p className="text-gray-500">Reports</p>
                                      <p className="font-bold text-gray-900">{formatNumber(scam.reportCount)}</p>
                                    </div>
                                    <div>
                                      <p className="text-gray-500">Victims</p>
                                      <p className="font-bold text-orange-600">{formatNumber(scam.victims)}</p>
                                    </div>
                                    <div>
                                      <p className="text-gray-500">Lost</p>
                                      <p className="font-bold text-red-600">{formatCurrency(scam.totalLoss)}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Detailed Scam List */}
                      <div className="p-6">
                        <h4 className="text-xl font-bold text-gray-900 mb-4">Complete Details</h4>
                        <div className="space-y-4">
                          {stateData.scams.map((scam) => (
                            <div key={scam.id} className="bg-white rounded-lg p-5 border-2 border-gray-200">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3 flex-1">
                                  <div className={`w-12 h-12 flex items-center justify-center rounded-full bg-${getScamTypeColor(scam.scamType)}-100`}>
                                    <i className={`${getScamTypeIcon(scam.scamType)} text-2xl text-${getScamTypeColor(scam.scamType)}-600`}></i>
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                      <h4 className="font-bold text-gray-900 text-lg">{scam.scamType}</h4>
                                      <a
                                        href={getScamResourceUrl(scam.scamType)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer whitespace-nowrap"
                                      >
                                        <i className="ri-information-line"></i>
                                        Learn More
                                        <i className="ri-external-link-line"></i>
                                      </a>
                                    </div>
                                    <p className="text-base text-gray-600 leading-relaxed">{scam.description}</p>
                                  </div>
                                </div>
                                <div className="text-right ml-3">
                                  <span className="text-sm text-gray-500 block whitespace-nowrap">
                                    Time Period:
                                  </span>
                                  <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">
                                    {getDateRangeLabel(scam.date)}
                                  </span>
                                </div>
                              </div>

                              <div className="grid grid-cols-3 gap-4 mb-3">
                                <div className="bg-gray-50 rounded-lg p-4">
                                  <p className="text-sm text-gray-600 mb-1">Reports</p>
                                  <p className="text-xl font-bold text-gray-900">{formatNumber(scam.reportCount)}</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                  <p className="text-sm text-gray-600 mb-1">Victims</p>
                                  <p className="text-xl font-bold text-orange-600">{formatNumber(scam.victims)}</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                  <p className="text-sm text-gray-600 mb-1">Money Lost</p>
                                  <p className="text-xl font-bold text-red-600">{formatCurrency(scam.totalLoss)}</p>
                                </div>
                              </div>

                              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                <span className="text-sm text-gray-500 flex items-center gap-1">
                                  <i className="ri-shield-check-line text-green-600 text-lg"></i>
                                  Simulated example
                                </span>
                                <a
                                  href={getScamResourceUrl(scam.scamType)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-base font-semibold transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  <i className="ri-book-open-line text-lg"></i>
                                  How to Protect Yourself
                                  <i className="ri-arrow-right-line text-lg"></i>
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
