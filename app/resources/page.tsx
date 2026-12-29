'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface FraudData {
  id: number;
  year: number;
  month: string;
  date: string;
  scam_type: string;
  report_count: number;
  victim_count: number;
  total_loss: number;
  average_loss: number;
  source: string;
  source_url: string;
  category: string;
  age_group: string;
  product_type: string;
  severity: string;
  trend: string;
}

interface Statistics {
  total_reports: number;
  total_victims: number;
  total_losses: number;
  yearly_breakdown: {
    [year: string]: {
      reports: number;
      victims: number;
      losses: number;
    };
  };
  top_scams: Array<{
    type: string;
    reports: number;
    victims: number;
    losses: number;
  }>;
}

const newsArticles = [
  {
    id: 1,
    title: "Louisiana Passes Law Helping Seniors Recover Scam Losses",
    source: "State Legislature",
    date: "2025",
    category: "Legal Protection",
    impact: "High Impact",
    description: "New state protections allow seniors to recover approximately $200,000 lost to cryptocurrency scams specifically targeting elderly victims. Landmark legislation provides legal recourse for fraud victims.",
    affectedGroups: "Louisiana Seniors",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 2,
    title: "82-Year-Old Couple Scammed of $1.3M by Fraudsters Impersonating FTC",
    source: "Law Enforcement",
    date: "2025",
    category: "Government Impersonation",
    impact: "Critical",
    description: "Scammers convinced retirees to convert their entire life savings to bitcoin and gold under false pretenses, claiming to be Federal Trade Commission officials investigating fraud.",
    affectedGroups: "Retirees",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 3,
    title: "Omaha Senior Center Highlights Rising AI-Assisted Fraud",
    source: "Community Alert",
    date: "2025",
    category: "AI Fraud",
    impact: "Severe",
    description: "Local officials report fraud losses rising dramatically as scammers now use artificial intelligence to create more convincing schemes targeting older adults. FBI elder fraud report shows growing losses.",
    affectedGroups: "Omaha Seniors",
    link: "https://www.ic3.gov/Home/IndustryAlerts"
  },
  {
    id: 4,
    title: "Man Arrested in Florida for Scamming Senior Out of $50K",
    source: "Law Enforcement",
    date: "2025",
    category: "Criminal Prosecution",
    impact: "High Risk",
    description: "Court documents reveal charges in a fraud case targeting an elderly North Carolina victim. Arrest demonstrates increased law enforcement focus on elder fraud prosecution.",
    affectedGroups: "North Carolina Seniors",
    link: "https://www.justice.gov/news"
  },
  {
    id: 5,
    title: "Fraud Awareness Summit for Seniors Announced in Alabama",
    source: "Community Event",
    date: "2025",
    category: "Prevention Education",
    impact: "Community Resource",
    description: "Community event offers practical tools and education for spotting and preventing scams. Local authorities partner with senior organizations to provide fraud prevention training.",
    affectedGroups: "Alabama Seniors",
    link: "https://www.aarp.org/money/scams-fraud/"
  },
  {
    id: 6,
    title: "Police Warn of Gold Bar and FTC Impersonation Phone Scams",
    source: "Police Department",
    date: "2025",
    category: "Phone Scams",
    impact: "Critical",
    description: "Warnings about fraud calls targeting seniors and coercing victims into purchasing gold bars or making financial transfers. Scammers impersonate government officials to create urgency.",
    affectedGroups: "All Seniors",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 7,
    title: "FTC Reports Sharp Spike in Fraud Losses by Seniors - $2.4 Billion",
    source: "FTC",
    date: "2025",
    category: "Statistics Report",
    impact: "Critical",
    description: "Federal Trade Commission reports fraud losses among adults 60+ have jumped sharply to $2.4 billion, especially in investment and government impersonation scams. Law enforcement warns trend continues into 2026.",
    affectedGroups: "Seniors 60+",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 8,
    title: "Yonkers Police Educate Seniors on Financial Scams",
    source: "Police Department",
    date: "2025",
    category: "Community Education",
    impact: "Prevention Initiative",
    description: "Local law enforcement hosting educational events to raise awareness and help older adults avoid fraud. Free workshops teach seniors to recognize and report scam attempts.",
    affectedGroups: "Yonkers Seniors",
    link: "https://www.ic3.gov/Home/IndustryAlerts"
  },
  {
    id: 9,
    title: "Deed Theft Surge Targets Seniors in Palm Beach County",
    source: "County Officials",
    date: "2025",
    category: "Property Fraud",
    impact: "Severe",
    description: "Property fraud skyrockets as scammers use AI technology to find and target older homeowners. Fraudsters file fake deeds to steal homes from elderly victims.",
    affectedGroups: "Palm Beach Homeowners",
    link: "https://www.consumerfinance.gov/about-us/newsroom/"
  },
  {
    id: 10,
    title: "San Diego Teens Help Seniors Avoid Online Scams",
    source: "Community Initiative",
    date: "2025",
    category: "Youth Education Program",
    impact: "Positive Initiative",
    description: "High school brothers teaching seniors about scam threats and prevention. Intergenerational program helps bridge digital literacy gap and protect older adults from online fraud.",
    affectedGroups: "San Diego Seniors",
    link: "https://www.aarp.org/money/scams-fraud/"
  },
  {
    id: 11,
    title: "Stamford Police Warn of FTC Impersonation Scams",
    source: "Police Department",
    date: "2025",
    category: "Government Impersonation",
    impact: "High Risk",
    description: "Phone scammers pose as federal officials to defraud community members, including seniors. Police urge residents to verify caller identity before sharing personal information.",
    affectedGroups: "Stamford Residents",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 12,
    title: "Elderly Targeted in NSW Car Park Scam",
    source: "Australian Police",
    date: "2025",
    category: "Physical Scams",
    impact: "High Risk",
    description: "Two men charged for scamming elderly women in shopping center parking lots. Distraction techniques used to steal wallets and personal items from senior victims.",
    affectedGroups: "Australian Seniors",
    link: "https://www.ic3.gov/Home/IndustryAlerts"
  },
  {
    id: 13,
    title: "Michigan Woman Scammed $200K in Fake Sweepstakes Scam",
    source: "Law Enforcement",
    date: "2025",
    category: "Prize Scams",
    impact: "Severe",
    description: "Authorities arrest suspect after elderly victim loses large sum to fake lottery winnings scheme. Victim convinced to pay taxes and fees for non-existent prize.",
    affectedGroups: "Michigan Seniors",
    link: "https://www.justice.gov/news"
  },
  {
    id: 14,
    title: "Bay Area Authorities Return $350K to Senior Crypto Scam Victim",
    source: "Law Enforcement",
    date: "2025",
    category: "Recovery Success",
    impact: "Positive Outcome",
    description: "Police recover the majority of a 70-year-old woman's savings lost years earlier in a cryptocurrency investment scam. Rare successful recovery demonstrates importance of reporting fraud immediately.",
    affectedGroups: "Bay Area Seniors",
    link: "https://www.ic3.gov/Home/IndustryAlerts"
  },
  {
    id: 15,
    title: "FTC Consumer Alerts - Latest Scam Warnings",
    source: "FTC",
    date: "Updated Daily",
    category: "Consumer Protection",
    impact: "Critical",
    description: "Stay informed about the latest scams, frauds, and consumer protection issues. The FTC publishes daily alerts about new fraud schemes targeting consumers.",
    affectedGroups: "All Consumers",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 16,
    title: "FBI Internet Crime Complaint Center (IC3) News",
    source: "FBI",
    date: "Updated Regularly",
    category: "Cybercrime",
    impact: "Critical",
    description: "Official FBI alerts about internet crimes, cyber fraud, and online scams. Includes public service announcements and crime statistics.",
    affectedGroups: "Internet Users",
    link: "https://www.ic3.gov/Home/IndustryAlerts"
  },
  {
    id: 17,
    title: "AARP Fraud Watch Network Alerts",
    source: "AARP",
    date: "Updated Weekly",
    category: "Senior Protection",
    impact: "High Risk",
    description: "Latest fraud alerts specifically targeting older adults. Includes scam tracking map and fraud prevention resources.",
    affectedGroups: "Seniors 50+",
    link: "https://www.aarp.org/money/scams-fraud/tracking-map/"
  },
  {
    id: 18,
    title: "Consumer Financial Protection Bureau Warnings",
    source: "CFPB",
    date: "Updated Monthly",
    category: "Financial Fraud",
    impact: "Severe",
    description: "Official warnings about financial scams, predatory lending, and consumer financial protection issues.",
    affectedGroups: "Financial Consumers",
    link: "https://www.consumerfinance.gov/about-us/newsroom/"
  },
  {
    id: 19,
    title: "Social Security Administration Scam Alerts",
    source: "SSA",
    date: "Updated Regularly",
    category: "Identity Theft",
    impact: "Critical",
    description: "Official alerts about Social Security-related scams, including phone scams and identity theft schemes.",
    affectedGroups: "Social Security Recipients",
    link: "https://blog.ssa.gov/category/scam-awareness/"
  },
  {
    id: 20,
    title: "IRS Tax Scam Alerts",
    source: "IRS",
    date: "Updated Seasonally",
    category: "Tax Fraud",
    impact: "High Risk",
    description: "Official IRS warnings about tax-related scams, phishing attempts, and identity theft schemes targeting taxpayers.",
    affectedGroups: "Taxpayers",
    link: "https://www.irs.gov/newsroom/tax-scams-consumer-alerts"
  },
  {
    id: 21,
    title: "Better Business Bureau Scam Tracker",
    source: "BBB",
    date: "Updated Daily",
    category: "Business Fraud",
    impact: "Medium",
    description: "Real-time scam reports from consumers across North America. Search and report scams in your area.",
    affectedGroups: "All Consumers",
    link: "https://www.bbb.org/scamtracker"
  },
  {
    id: 22,
    title: "Federal Trade Commission Data & Reports",
    source: "FTC",
    date: "Updated Quarterly",
    category: "Statistics",
    impact: "High Risk",
    description: "Comprehensive fraud statistics, consumer sentinel data, and detailed reports on fraud trends and losses.",
    affectedGroups: "Researchers & Consumers",
    link: "https://www.ftc.gov/news-events/data-visualizations/explore-data"
  },
  {
    id: 23,
    title: "CISA Cybersecurity Alerts",
    source: "CISA",
    date: "Updated Daily",
    category: "Cybersecurity",
    impact: "Critical",
    description: "Cybersecurity and Infrastructure Security Agency alerts about cyber threats, vulnerabilities, and security advisories.",
    affectedGroups: "All Internet Users",
    link: "https://www.cisa.gov/news-events/cybersecurity-advisories"
  },
  {
    id: 24,
    title: "FDA Health Fraud Scams",
    source: "FDA",
    date: "Updated Monthly",
    category: "Health Fraud",
    impact: "Severe",
    description: "FDA warnings about fraudulent health products, fake medications, and medical device scams.",
    affectedGroups: "Healthcare Consumers",
    link: "https://www.fda.gov/consumers/health-fraud-scams"
  },
  {
    id: 25,
    title: "Department of Justice Press Releases",
    source: "DOJ",
    date: "Updated Daily",
    category: "Legal Actions",
    impact: "High Risk",
    description: "Official DOJ announcements about fraud prosecutions, enforcement actions, and consumer protection cases.",
    affectedGroups: "All Consumers",
    link: "https://www.justice.gov/news"
  },
  {
    id: 26,
    title: "SEC Investor Alerts",
    source: "SEC",
    date: "Updated Regularly",
    category: "Investment Fraud",
    impact: "Critical",
    description: "Securities and Exchange Commission alerts about investment scams, Ponzi schemes, and fraudulent securities offerings.",
    affectedGroups: "Investors",
    link: "https://www.sec.gov/investor/alerts"
  },
  {
    id: 27,
    title: "Quantum Computing Fraud Schemes Emerging",
    source: "FBI",
    date: "March 2025",
    category: "Technology Fraud",
    impact: "Critical",
    description: "New investment scams exploiting quantum computing hype. Fraudsters promise unrealistic returns on quantum technology investments.",
    affectedGroups: "Tech Investors",
    link: "https://www.ic3.gov/Home/IndustryAlerts"
  },
  {
    id: 28,
    title: "Deepfake Video Call Scams on the Rise",
    source: "FTC",
    date: "February 2025",
    category: "AI Fraud",
    impact: "Severe",
    description: "Scammers using AI-generated deepfake videos in video calls to impersonate executives and family members for financial fraud.",
    affectedGroups: "Business Executives & Families",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 29,
    title: "Smart Home Device Hijacking Alert",
    source: "CISA",
    date: "March 2025",
    category: "IoT Security",
    impact: "High Risk",
    description: "Cybercriminals exploiting vulnerabilities in smart home devices to conduct surveillance and extortion schemes.",
    affectedGroups: "Smart Home Users",
    link: "https://www.cisa.gov/news-events/cybersecurity-advisories"
  },
  {
    id: 30,
    title: "Biometric Payment Fraud Warning",
    source: "CFPB",
    date: "January 2025",
    category: "Financial Technology",
    impact: "Critical",
    description: "New fraud schemes targeting biometric payment systems including facial recognition and fingerprint authentication vulnerabilities.",
    affectedGroups: "Mobile Payment Users",
    link: "https://www.consumerfinance.gov/about-us/newsroom/"
  },
  {
    id: 31,
    title: "Metaverse Real Estate Scams Exposed",
    source: "SEC",
    date: "February 2025",
    category: "Virtual Assets",
    impact: "Severe",
    description: "Fraudulent virtual real estate schemes in metaverse platforms promising guaranteed returns on digital property investments.",
    affectedGroups: "Cryptocurrency Investors",
    link: "https://www.sec.gov/investor/alerts"
  },
  {
    id: 32,
    title: "AI-Generated Phishing Emails Surge",
    source: "FBI",
    date: "March 2025",
    category: "Cybercrime",
    impact: "Critical",
    description: "Sophisticated phishing campaigns using AI to create highly personalized and convincing fraudulent emails at massive scale.",
    affectedGroups: "All Email Users",
    link: "https://www.ic3.gov/Home/IndustryAlerts"
  },
  {
    id: 33,
    title: "Telehealth Prescription Fraud Alert",
    source: "FDA",
    date: "January 2025",
    category: "Healthcare Fraud",
    impact: "Severe",
    description: "Fake telehealth platforms prescribing counterfeit medications and stealing patient health information and payment data.",
    affectedGroups: "Telehealth Patients",
    link: "https://www.fda.gov/consumers/health-fraud-scams"
  },
  {
    id: 34,
    title: "Green Energy Investment Scams Warning",
    source: "SEC",
    date: "February 2025",
    category: "Investment Fraud",
    impact: "High Risk",
    description: "Fraudulent green energy and carbon credit investment schemes exploiting environmental concerns for financial gain.",
    affectedGroups: "ESG Investors",
    link: "https://www.sec.gov/investor/alerts"
  },
  {
    id: 35,
    title: "Synthetic Identity Theft Epidemic",
    source: "FTC",
    date: "March 2025",
    category: "Identity Theft",
    impact: "Critical",
    description: "Criminals creating synthetic identities by combining real and fake information to open fraudulent accounts and obtain credit.",
    affectedGroups: "All Consumers",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 36,
    title: "Voice Cloning Scams Target Families",
    source: "AARP",
    date: "January 2025",
    category: "AI Fraud",
    impact: "Severe",
    description: "AI voice cloning technology used to impersonate family members in emergency scams targeting seniors and parents.",
    affectedGroups: "Seniors & Parents",
    link: "https://www.aarp.org/money/scams-fraud/tracking-map/"
  },
  {
    id: 37,
    title: "Cryptocurrency ATM Fraud Schemes",
    source: "FBI",
    date: "February 2025",
    category: "Financial Fraud",
    impact: "High Risk",
    description: "Scammers directing victims to cryptocurrency ATMs to send untraceable payments for fake debts, taxes, and emergencies.",
    affectedGroups: "Cryptocurrency Users",
    link: "https://www.ic3.gov/Home/IndustryAlerts"
  },
  {
    id: 38,
    title: "Romance Scam Losses Hit Record High",
    source: "FTC",
    date: "March 2025",
    category: "Romance Fraud",
    impact: "Critical",
    description: "Romance scams reached $1.3 billion in losses in 2024, with scammers using dating apps and social media to target victims.",
    affectedGroups: "Online Daters",
    link: "https://consumer.ftc.gov/consumer-alerts"
  },
  {
    id: 39,
    title: "Tech Support Scams Evolve with AI",
    source: "Microsoft",
    date: "January 2025",
    category: "Tech Fraud",
    impact: "Severe",
    description: "Tech support scammers now using AI chatbots and voice assistants to appear more legitimate and convincing to victims.",
    affectedGroups: "Computer Users",
    link: "https://www.microsoft.com/security"
  },
  {
    id: 40,
    title: "Medicare Advantage Enrollment Fraud",
    source: "CMS",
    date: "February 2025",
    category: "Healthcare Fraud",
    impact: "High Risk",
    description: "Fraudulent Medicare Advantage enrollment schemes targeting seniors during open enrollment periods with misleading information.",
    affectedGroups: "Medicare Beneficiaries",
    link: "https://www.cms.gov/press"
  }
];

const podcasts = [
  {
    id: 1,
    title: 'The Perfect Scam',
    host: 'AARP',
    description: 'Real stories from real scam victims and the psychology behind why people fall for fraud. Features interviews with victims, law enforcement, and fraud experts. Weekly episodes covering everything from romance scams to investment fraud.',
    episodes: '200+',
    link: 'https://www.aarp.org/podcasts/the-perfect-scam/',
    category: 'True Crime & Prevention',
    rating: '4.8/5'
  },
  {
    id: 2,
    title: 'How To Protect the Elderly From Senior Scams',
    host: 'The Senior Soup Podcast',
    description: 'Episode focused on recognizing and preventing scams targeting seniors. Practical advice for families and caregivers on what to do if an elderly parent is being scammed.',
    episodes: 'Featured Episode',
    link: 'https://theseniorsoup.com/podcast/what-to-do-if-your-elderly-parent-is-being-scammed/',
    category: 'Elder Protection',
    rating: '4.7/5'
  },
  {
    id: 3,
    title: 'Senior Scam Alerts',
    host: 'Spotify Original',
    description: 'Ongoing discussions including Medicare fraud, healthcare scams, and evolving scam tactics targeting older adults. Regular updates on the latest fraud schemes.',
    episodes: 'Ongoing Series',
    link: 'https://open.spotify.com/show/4BofgmN1H4lL5i6vNaZwKR',
    category: 'Healthcare Fraud',
    rating: '4.6/5'
  },
  {
    id: 4,
    title: 'Scam Alert: Pig-Butchering, Phishing and More',
    host: 'Boomer Banter',
    description: 'Deep dive into modern scams affecting Boomers and seniors, including cryptocurrency scams, phishing attacks, and romance fraud. Practical prevention strategies.',
    episodes: 'Featured Episode',
    link: 'https://podcasts.apple.com/ga/podcast/scam-alert-pig-butchering-phishing-and-more/id1527617276?i=1000727007380',
    category: 'Modern Scams',
    rating: '4.7/5'
  },
  {
    id: 5,
    title: 'Why Seniors Fall for Scams & How to Prevent Them',
    host: 'Simplify Senior Transitions Podcast',
    description: 'Recent episode focused on elder fraud prevention. Explores the psychology behind why seniors are targeted and how to prevent scams before they happen.',
    episodes: 'Episode 157',
    link: 'https://simplifyseniortransitionspodcast.buzzsprout.com/2455450/episodes/18464264-ep-157-why-seniors-fall-for-scams-and-how-to-prevent-it-before-it-happens',
    category: 'Psychology & Prevention',
    rating: '4.8/5'
  },
  {
    id: 6,
    title: 'What You Need to Know About Elder Fraud Prevention',
    host: 'Seniority Authority',
    description: 'Episode 83 covering essential information about elder fraud prevention. Expert insights on protecting seniors from financial exploitation and scams.',
    episodes: 'Episode 83',
    link: 'https://seniorityauthority.org/ep-83-what-you-need-to-know-now-about-elder-fraud-prevention-',
    category: 'Expert Insights',
    rating: '4.7/5'
  },
  {
    id: 7,
    title: 'Protecting Seniors: Combating Elder Financial Abuse',
    host: 'Elder Protection Podcast',
    description: 'Episode focused on fraud schemes and prevention strategies for seniors. Covers financial abuse, exploitation tactics, and how families can protect their loved ones.',
    episodes: 'Featured Episode',
    link: 'https://podcasts.apple.com/us/podcast/protecting-seniors-combating-elder-financial-abuse/id1546685351?i=1000662397054',
    category: 'Financial Protection',
    rating: '4.8/5'
  },
  {
    id: 8,
    title: 'Elder Abuse-Financial Exploitation and Fraud',
    host: 'Elder Abuse Prevention',
    description: 'Covers elder abuse, scams, and financial exploitation with tips and statistics. In-depth discussion on recognizing warning signs and taking action.',
    episodes: 'Featured Episode',
    link: 'https://podcasts.apple.com/us/podcast/elder-abuse-financial-exploitation-and-fraud/id1552628616?i=1000663321638',
    category: 'Elder Abuse',
    rating: '4.7/5'
  },
  {
    id: 9,
    title: 'Inside The Senior Alliance — Elder Abuse Task Force',
    host: 'The Senior Alliance',
    description: 'Episode 39 featuring Attorney General Dana Nessel and Scott Teter. Discussion on elder abuse reporting, scams affecting seniors, and legal protections.',
    episodes: 'Episode 39',
    link: 'https://thesenioralliance.org/podcast/inside-the-senior-alliance-elder-abuse-task-force-with-attorney-general-dana-nessel-scott-teter-ep-39/',
    category: 'Legal Protection',
    rating: '4.8/5'
  },
  {
    id: 10,
    title: 'Scam & Fraud Prevention',
    host: 'Money Donuts Podcast',
    description: 'Episode 36 covering fraud and scam prevention tips. While not senior-specific, provides valuable insights on recognizing and avoiding common scams.',
    episodes: 'Episode 36',
    link: 'https://www.rcu.org/education-resources/financial-education/money-donuts-podcast/scam-and-fraud-prevention',
    category: 'General Prevention',
    rating: '4.6/5'
  },
  {
    id: 11,
    title: 'Fraud Talk',
    host: 'ACFE',
    description: 'Monthly podcast on fraud case studies and prevention. Stories and tools to spot and prevent scams, featuring expert interviews and real-world examples.',
    episodes: '100+',
    link: 'https://open.spotify.com/show/0fRLg5ta18zBtfZF949WaX',
    category: 'Case Studies',
    rating: '4.7/5'
  },
  {
    id: 12,
    title: 'Scam Rangers Podcast',
    host: 'About Fraud',
    description: 'Interview-style podcast about the human side of fraud and how to protect yourself. Real stories from scam victims and prevention experts.',
    episodes: '50+',
    link: 'https://www.about-fraud.com/resources/podcasts/',
    category: 'Victim Stories',
    rating: '4.6/5'
  },
  {
    id: 13,
    title: 'Scam Goddess',
    host: 'Laci Mosley',
    description: 'Comedian Laci Mosley explores famous scams, cons, and frauds throughout history with humor and expert analysis. While not focused on seniors, many episodes help listeners recognize scam tactics.',
    episodes: '150+',
    link: 'https://podcasts.apple.com/us/podcast/scam-goddess/id1479455008',
    category: 'Comedy & Education',
    rating: '4.7/5'
  },
  {
    id: 14,
    title: 'Swindled',
    host: 'Anonymous',
    description: 'True stories of white-collar criminals, con artists, and corporate evil. Deep dives into major fraud cases with detailed research and compelling storytelling that helps understand fraud risks.',
    episodes: '100+',
    link: 'http://swindledpodcast.com/',
    category: 'True Crime',
    rating: '4.9/5'
  }
];

interface Video {
  id: number;
  title: string;
  channel: string;
  duration: string;
  views: string;
  thumbnail: string;
  url: string;
  description: string;
  category: string;
}

const videos = [
  {
    id: 1,
    title: 'Scam & Fraud Prevention for Older Adults',
    description: 'Comprehensive guide on recognizing and preventing common scams targeting seniors.',
    videoUrl: 'https://www.youtube.com/embed/K22fH5mlbb4',
    youtubeUrl: 'https://www.youtube.com/watch?v=K22fH5mlbb4',
    category: 'Senior Protection'
  },
  {
    id: 2,
    title: 'Tips for Seniors to Avoid Scams | Elder Fraud',
    description: 'Essential tips and strategies to help seniors protect themselves from fraud.',
    videoUrl: 'https://www.youtube.com/embed/PL75c5vTA1w',
    youtubeUrl: 'https://www.youtube.com/watch?v=PL75c5vTA1w',
    category: 'Senior Protection'
  },
  {
    id: 3,
    title: 'Live with Greg | Older Adults: Avoiding Scams and Fraud',
    description: 'Interactive discussion on fraud prevention strategies for older adults.',
    videoUrl: 'https://www.youtube.com/embed/fPlvX54Zbto',
    youtubeUrl: 'https://www.youtube.com/watch?v=fPlvX54Zbto',
    category: 'Senior Protection'
  },
  {
    id: 4,
    title: '10 Senior Scams in 2025 – And How to Protect Yourself',
    description: 'Latest scam tactics targeting seniors and how to stay protected.',
    videoUrl: 'https://www.youtube.com/embed/NJvFG5rc3Lk',
    youtubeUrl: 'https://www.youtube.com/watch?v=NJvFG5rc3Lk',
    category: 'Senior Protection'
  },
  {
    id: 5,
    title: 'Scam Alert! How to Protect Older Adults from Fraud',
    description: 'Important alerts and protection strategies for seniors and their families.',
    videoUrl: 'https://www.youtube.com/embed/DYI9v8udoYI',
    youtubeUrl: 'https://www.youtube.com/watch?v=DYI9v8udoYI',
    category: 'Senior Protection'
  },
  {
    id: 6,
    title: 'Protecting Older Adults from Scams',
    description: 'Expert advice on safeguarding seniors from various fraud schemes.',
    videoUrl: 'https://www.youtube.com/embed/YHQ_xfWIADI',
    youtubeUrl: 'https://www.youtube.com/watch?v=YHQ_xfWIADI',
    category: 'Senior Protection'
  },
  {
    id: 7,
    title: 'Elder Fraud Prevention: Spot the Red Flags',
    description: 'Learn to identify warning signs of fraud targeting elderly individuals.',
    videoUrl: 'https://www.youtube.com/embed/U5VEEPApjJI',
    youtubeUrl: 'https://www.youtube.com/watch?v=U5VEEPApjJI',
    category: 'Senior Protection'
  },
  {
    id: 8,
    title: 'Elder Fraud Prevention: Recognize & Stop Common Scams',
    description: 'Detailed guide on recognizing and stopping the most common elder fraud schemes.',
    videoUrl: 'https://www.youtube.com/embed/V5vKghBrlmw',
    youtubeUrl: 'https://www.youtube.com/watch?v=V5vKghBrlmw',
    category: 'Senior Protection'
  },
  {
    id: 9,
    title: 'Scams and Frauds for Seniors',
    description: 'Overview of various scams and frauds specifically targeting senior citizens.',
    videoUrl: 'https://www.youtube.com/embed/qCZNVMJMbp8',
    youtubeUrl: 'https://www.youtube.com/watch?v=qCZNVMJMbp8',
    category: 'Senior Protection'
  },
  {
    id: 10,
    title: 'Protecting Yourself Against Scams Targeting Older Adults',
    description: 'WebMD expert talk on protecting yourself from scams targeting older adults.',
    videoUrl: 'https://www.youtube.com/embed/a3dXzGE40fc',
    youtubeUrl: 'https://www.youtube.com/watch?v=a3dXzGE40fc',
    category: 'Senior Protection'
  },
  {
    id: 11,
    title: 'Fraud Prevention Expert Discusses Scams Targeting Older Adults',
    description: 'Expert insights on the latest fraud tactics and prevention strategies.',
    videoUrl: 'https://www.youtube.com/embed/dHB-xfr0V8E',
    youtubeUrl: 'https://www.youtube.com/watch?v=dHB-xfr0V8E',
    category: 'Senior Protection'
  },
  {
    id: 12,
    title: 'Scams Targeting Seniors',
    description: 'Michigan Attorney General discusses common scams targeting senior citizens.',
    videoUrl: 'https://www.youtube.com/embed/qQQvGCQJupY',
    youtubeUrl: 'https://www.youtube.com/watch?v=qQQvGCQJupY',
    category: 'Senior Protection'
  },
  {
    id: 13,
    title: 'Scams, AI & Heartbreak: Protecting Older Adults in a Digital World',
    description: 'Modern digital threats including AI scams and how to protect older adults.',
    videoUrl: 'https://www.youtube.com/embed/tWAI4FSHCYU',
    youtubeUrl: 'https://www.youtube.com/watch?v=tWAI4FSHCYU',
    category: 'Senior Protection'
  },
  {
    id: 14,
    title: 'Protecting the Elderly from Financial Scams',
    description: 'Financial protection strategies for elderly individuals and their families.',
    videoUrl: 'https://www.youtube.com/embed/ezvVN3aEhRo',
    youtubeUrl: 'https://www.youtube.com/watch?v=ezvVN3aEhRo',
    category: 'Senior Protection'
  },
  {
    id: 15,
    title: '3 Ways to Avoid Social Media Scams',
    description: 'Tips for older adults to stay safe on social media platforms.',
    videoUrl: 'https://www.youtube.com/embed/8_0xVIlNDdA',
    youtubeUrl: 'https://www.youtube.com/watch?v=8_0xVIlNDdA',
    category: 'Senior Protection'
  },
  {
    id: 16,
    title: 'How Seniors Can Prevent Scams and Financial Exploitation',
    description: 'Comprehensive prevention strategies for seniors to avoid financial exploitation.',
    videoUrl: 'https://www.youtube.com/embed/bpktlUgfy4k',
    youtubeUrl: 'https://www.youtube.com/watch?v=bpktlUgfy4k',
    category: 'Senior Protection'
  },
  {
    id: 17,
    title: 'Senior Scams Playlist - Various Tips & FBI Guidance',
    description: 'Collection of videos covering various senior scam prevention tips and FBI guidance.',
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLPwRFwjVXzjQaLG2menPW2EKRL773awbG',
    youtubeUrl: 'https://www.youtube.com/playlist?list=PLPwRFwjVXzjQaLG2menPW2EKRL773awbG',
    category: 'Senior Protection'
  },
  {
    id: 18,
    title: 'Scams Against Seniors Playlist',
    description: 'Comprehensive playlist covering various scams targeting senior citizens.',
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PLNKi1vScciEcjOrho4yWbdeFnvR_mUCLQ',
    youtubeUrl: 'https://www.youtube.com/playlist?list=PLNKi1vScciEcjOrho4yWbdeFnvR_mUCLQ',
    category: 'Senior Protection'
  }
];

const tabs = [
  { id: 'statistics', name: 'Statistics', icon: 'ri-bar-chart-line' },
  { id: 'news', name: 'News', icon: 'ri-newspaper-line' },
  { id: 'podcasts', name: 'Podcasts', icon: 'ri-mic-line' },
  { id: 'videos', name: 'Videos', icon: 'ri-video-line' },
  { id: 'guides', name: 'Guides', icon: 'ri-book-line' }
];

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState('guides');
  const [fraudData, setFraudData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fraudNews, setFraudNews] = useState<any[]>([]);
  const [newsLoading, setNewsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchRealFraudData();
  }, []);

  useEffect(() => {
    if (activeTab === 'news') {
      fetchFraudNews();
    }
  }, [activeTab]);

  const fetchRealFraudData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/fetch-comprehensive-fraud-data`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch fraud data');
      }

      const result = await response.json();

      if (result.success && result.data) {
        setFraudData(result.data);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      console.error('Error fetching fraud data:', err);
      setError('Unable to load real-time data. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFraudNews = async () => {
    setNewsLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/fetch-fraud-news`,
        {
          headers: {
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch fraud news');
      }

      const result = await response.json();
      if (result.news) {
        setFraudNews(result.news);
      }
    } catch (err) {
      console.error('Error fetching fraud news:', err);
    } finally {
      setNewsLoading(false);
    }
  };

  const getYearlyStats = (year: number) => {
    const yearData = fraudData.filter(item => {
      const itemYear = new Date(item.report_date).getFullYear();
      return itemYear === year;
    });

    return {
      reports: yearData.reduce((sum, item) => sum + item.report_count, 0),
      victims: yearData.reduce((sum, item) => sum + item.victim_count, 0),
      losses: yearData.reduce((sum, item) => sum + item.total_loss, 0)
    };
  };

  const getTopScamsByYear = (year: number) => {
    const yearData = fraudData.filter(item => {
      const itemYear = new Date(item.report_date).getFullYear();
      return itemYear === year;
    });

    const scamTypeMap = new Map();

    yearData.forEach(item => {
      const existing = scamTypeMap.get(item.scam_type) || {
        type: item.scam_type,
        reports: 0,
        victims: 0,
        losses: 0,
        description: item.description
      };

      existing.reports += item.report_count;
      existing.victims += item.victim_count;
      existing.losses += item.total_loss;

      scamTypeMap.set(item.scam_type, existing);
    });

    return Array.from(scamTypeMap.values())
      .sort((a, b) => b.losses - a.losses)
      .slice(0, 10);
  };

  const getStateStats = () => {
    const stateMap = new Map();

    fraudData.forEach(item => {
      const existing = stateMap.get(item.state) || {
        state: item.state,
        reports: 0,
        victims: 0,
        losses: 0
      };

      existing.reports += item.report_count;
      existing.victims += item.victim_count;
      existing.losses += item.total_loss;

      stateMap.set(item.state, existing);
    });

    return Array.from(stateMap.values())
      .sort((a, b) => b.losses - a.losses);
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000000) return `$${(amount / 1000000000).toFixed(2)}B`;
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(2)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(2)}K`;
    return `$${amount.toFixed(2)}`;
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-600 bg-red-50';
      case 'High': return 'text-orange-600 bg-orange-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const years = [2024, 2025, 2026];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'Severe': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'High Risk': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case 'FTC': return 'blue';
      case 'FBI': return 'red';
      case 'AARP': return 'teal';
      case 'CFPB': return 'purple';
      default: return 'gray';
    }
  };

  const categories = [
    'All News',
    'Legal Protection',
    'Government Impersonation',
    'AI Fraud',
    'Criminal Prosecution',
    'Prevention Education',
    'Phone Scams',
    'Statistics Report',
    'Community Education',
    'Property Fraud',
    'Youth Education Program',
    'Physical Scams',
    'Prize Scams',
    'Recovery Success',
    'Consumer Protection',
    'Cybercrime',
    'Senior Protection',
    'Financial Fraud',
    'Identity Theft',
    'Tax Fraud',
    'Business Fraud',
    'Statistics',
    'Cybersecurity',
    'Health Fraud',
    'Legal Actions',
    'Investment Fraud',
    'Technology Fraud',
    'IoT Security',
    'Financial Technology',
    'Virtual Assets',
    'Healthcare Fraud',
    'Romance Fraud',
    'Tech Fraud'
  ];

  const filteredArticles = newsArticles.filter(article => {
    if (selectedCategory === 'all') return true;
    return article.category === selectedCategory;
  });

  const renderVideos = () => {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative aspect-video bg-gray-900">
              <iframe
                src={video.videoUrl}
                title={video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-full flex-shrink-0">
                  <i className="ri-shield-check-line text-lg text-blue-600"></i>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{video.title}</h3>
                  <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded">{video.category}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{video.description}</p>
              <a
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm cursor-pointer"
              >
                <span>Watch on YouTube</span>
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-external-link-line text-base"></i>
                </div>
              </a>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-5xl md:text-6xl font-black mb-6">
                Fraud Prevention Resources
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-100">
                Everything you need to protect yourself from scams
              </p>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="bg-white border-b sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-2 overflow-x-auto py-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <i className={`${tab.icon} text-xl`}></i>
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Tab */}
        {activeTab === 'statistics' && (
          <section className="py-12 flex-1">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-center text-lg mb-5">Historical reference data. Verify figures in the original agency reports.</p>
              {isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg">Loading fraud statistics...</p>
                  </div>
                </div>
              ) : error ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 flex items-center justify-center rounded-full bg-red-100 mx-auto mb-4">
                    <i className="ri-error-warning-line text-4xl text-red-600"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Unable to Load Data</h3>
                  <p className="text-gray-600 text-lg mb-6">{error}</p>
                  <button
                    onClick={fetchRealFraudData}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <>
                  {/* Year Cards */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Fraud Statistics by Year</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {years.map((year, index) => {
                        const yearData = fraudData.filter(item => item.year === year);
                        const totalReports = yearData.reduce((sum, item) => sum + item.report_count, 0);
                        const totalVictims = yearData.reduce((sum, item) => sum + item.victim_count, 0);
                        const totalLosses = yearData.reduce((sum, item) => sum + item.total_loss, 0);

                        const gradients = [
                          'from-blue-500 to-blue-600',
                          'from-purple-500 to-purple-600',
                          'from-orange-500 to-orange-600'
                        ];

                        const iconColors = [
                          'text-blue-600',
                          'text-purple-600',
                          'text-orange-600'
                        ];

                        return (
                          <div
                            key={year}
                            className={`bg-gradient-to-br ${gradients[index]} rounded-2xl p-8 text-white transform hover:scale-105 transition-all duration-300 hover:shadow-2xl`}
                          >
                            <div className="flex items-center justify-between mb-6">
                              <h3 className="text-5xl font-black">{year}</h3>
                              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                                <i className={`ri-calendar-line text-3xl`}></i>
                              </div>
                            </div>

                            {year === 2026 && (
                              <div className="mb-4 bg-white/20 backdrop-blur-sm rounded-lg p-3 border border-white/30">
                                <p className="text-white text-sm flex items-center gap-2">
                                  <i className="ri-information-line text-lg"></i>
                                  <span className="font-medium">Projected Data - Estimated based on historical trends</span>
                                </p>
                              </div>
                            )}

                            <div className="space-y-4">
                              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                <p className="text-white/80 text-sm mb-1">Total Reports</p>
                                <p className="text-3xl font-bold">{formatNumber(totalReports)}</p>
                              </div>

                              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                <p className="text-white/80 text-sm mb-1">Total Victims</p>
                                <p className="text-3xl font-bold">{formatNumber(totalVictims)}</p>
                              </div>

                              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                <p className="text-white/80 text-sm mb-1">Total Losses</p>
                                <p className="text-3xl font-bold">{formatCurrency(totalLosses)}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Top Scams by Year */}
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Top 10 Scams by Year</h2>
                    <div className="space-y-8">
                      {years.map((year) => {
                        const yearData = fraudData.filter(item => item.year === year);

                        const scamTotals: { [key: string]: { reports: number; victims: number; losses: number } } = {};
                        yearData.forEach(item => {
                          if (!scamTotals[item.scam_type]) {
                            scamTotals[item.scam_type] = { reports: 0, victims: 0, losses: 0 };
                          }
                          scamTotals[item.scam_type].reports += item.report_count;
                          scamTotals[item.scam_type].victims += item.victim_count;
                          scamTotals[item.scam_type].losses += item.total_loss;
                        });

                        const topScams = Object.entries(scamTotals)
                          .map(([type, data]) => ({ type, ...data }))
                          .sort((a, b) => b.losses - a.losses)
                          .slice(0, 10);

                        return (
                          <div key={year} className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden">
                            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
                              <h3 className="text-3xl font-bold text-white">{year} Top Scams</h3>
                            </div>

                            <div className="p-6">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {topScams.map((scam, index) => (
                                  <div
                                    key={index}
                                    className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200 hover:border-blue-300 transition-all"
                                  >
                                    <div className="flex items-center gap-4">
                                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                                        index < 3 ? 'bg-red-600' : 'bg-orange-600'
                                      }`}>
                                        <span className="text-lg font-bold">#{index + 1}</span>
                                      </div>
                                      <div>
                                        <h4 className="font-bold text-gray-900 text-lg mb-3">{scam.type}</h4>
                                        <p className="text-sm text-gray-600">{scam.reports.toLocaleString()} reports • ${scam.losses.toLocaleString()}</p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {activeTab === 'scams' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Scams</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[2024, 2023].map(year => {
                const topScams = getTopScamsByYear(year);

                return (
                  <div key={year}>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{year} Top Scams</h3>
                    <div className="space-y-3">
                      {topScams.map((scam, idx) => (
                        <div key={scam.type} className="bg-white rounded-xl p-4 border border-gray-200 hover:border-red-300 transition-colors">
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                              idx < 3 ? 'bg-red-100' : 'bg-orange-100'
                            }`}>
                              <span className={`text-xl font-bold ${
                                idx < 3 ? 'text-red-600' : 'text-orange-600'
                              }`}>
                                #{idx + 1}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{scam.type}</h4>
                              <p className="text-sm text-gray-600">{scam.description}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            <div className="bg-blue-50 rounded-lg p-3">
                              <p className="text-xs text-blue-600 mb-1">Reports</p>
                              <p className="text-lg font-bold text-blue-900">{scam.reports.toLocaleString()}</p>
                            </div>
                            <div className="bg-orange-50 rounded-lg p-3">
                              <p className="text-xs text-orange-600 mb-1">Victims</p>
                              <p className="text-lg font-bold text-orange-900">{scam.victims.toLocaleString()}</p>
                            </div>
                            <div className="bg-red-50 rounded-lg p-3">
                              <p className="text-xs text-red-600 mb-1">Losses</p>
                              <p className="text-lg font-bold text-red-900">${(scam.losses / 1000000).toFixed(1)}M</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* News Articles Section */}
        {activeTab === 'news' && (
          <section className="py-12 flex-1">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Fraud Prevention News</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Stay informed with the latest fraud alerts, scam warnings, and protection updates from trusted sources
                </p>
              </div>

              {/* Category Filter */}
              <div className="mb-10">
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-5 py-2.5 rounded-full font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      selectedCategory === 'all'
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                    }`}
                  >
                    All News
                  </button>
                  {categories.slice(1).map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-5 py-2.5 rounded-full font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        selectedCategory === category
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <div
                    key={article.id}
                    className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden hover:shadow-xl hover:border-red-300 transition-all duration-300 group"
                  >
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${getImpactColor(article.impact)}`}>
                          {article.impact}
                        </span>
                        <span className="text-sm text-gray-500 font-medium">{article.date}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {article.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
                        {article.description}
                      </p>

                      {/* Category & Source */}
                      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50">
                            <i className="ri-folder-line text-blue-600"></i>
                          </div>
                          <span className="text-sm font-semibold text-gray-700">{article.category}</span>
                        </div>
                      </div>

                      {/* Affected Groups */}
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-orange-50">
                          <i className="ri-group-line text-orange-600"></i>
                        </div>
                        <span className="text-sm text-gray-600">
                          <span className="font-semibold">Target:</span> {article.affectedGroups}
                        </span>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 flex items-center justify-center rounded-full bg-${getSourceColor(article.source)}-50`}>
                            <i className={`ri-shield-check-line text-${getSourceColor(article.source)}-600`}></i>
                          </div>
                          <span className="text-sm font-bold text-gray-900">{article.source}</span>
                        </div>
                        <a
                          href={article.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm cursor-pointer group-hover:gap-3 transition-all"
                        >
                          <span>Read More</span>
                          <i className="ri-arrow-right-line"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* No Results */}
              {filteredArticles.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-20 h-20 flex items-center justify-center bg-gray-100 rounded-full mx-auto mb-4">
                    <i className="ri-search-line text-4xl text-gray-400"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No articles found</h3>
                  <p className="text-gray-600">Try selecting a different category</p>
                </div>
              )}
            </div>
          </section>
        )}

        {activeTab === 'podcasts' && (
          <section className="py-12 flex-1">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Fraud Prevention Podcasts</h2>
                <p className="text-lg text-gray-600">Listen to expert insights, real victim stories, and learn how to protect yourself from scams</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {podcasts.map(podcast => (
                  <div key={podcast.id} className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden hover:shadow-xl hover:border-red-300 transition-all">
                    <div className="bg-gradient-to-br from-red-500 to-red-600 p-6">
                      <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                        <i className="ri-mic-line text-4xl text-white"></i>
                      </div>
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
                        {podcast.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{podcast.title}</h3>
                      <p className="text-sm text-gray-600 mb-3 flex items-center gap-2">
                        <i className="ri-user-voice-line text-red-600"></i>
                        <span className="font-medium">Hosted by {podcast.host}</span>
                      </p>

                      <p className="text-gray-700 mb-4 leading-relaxed">{podcast.description}</p>

                      <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-200">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <i className="ri-play-list-line text-lg text-red-600"></i>
                          <span className="font-semibold">{podcast.episodes}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <i className="ri-star-fill text-lg text-yellow-500"></i>
                          <span className="font-semibold">{podcast.rating}</span>
                        </div>
                      </div>

                      <a
                        href={podcast.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium whitespace-nowrap cursor-pointer"
                      >
                        <i className="ri-headphone-line text-xl"></i>
                        Listen Now
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'videos' && (
          <section className="py-12 flex-1">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Educational Videos</h2>
                <p className="text-lg text-gray-600">Watch expert videos from government agencies and trusted organizations about fraud prevention</p>
              </div>

              {renderVideos()}
            </div>
          </section>
        )}

        {activeTab === 'guides' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Expert Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-200">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-shield-check-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">FBI IC3</h3>
                <p className="text-gray-700 mb-6">
                  Report internet crime and cybercrime to the FBI's Internet Crime Complaint Center.
                </p>
                <a
                  href="https://www.ic3.gov/Home/FileComplaint"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium whitespace-nowrap"
                >
                  Report
                  <i className="ri-external-link-line"></i>
                </a>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-8 border border-red-200">
                <div className="w-16 h-16 bg-red-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-government-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">FTC</h3>
                <p className="text-gray-700 mb-6">
                  Report fraud, scams, and bad business practices to the Federal Trade Commission.
                </p>
                <a
                  href="https://www.ftc.gov/consumers/report-fraud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium whitespace-nowrap"
                >
                  Report
                  <i className="ri-external-link-line"></i>
                </a>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 border border-purple-200">
                <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-user-heart-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">AARP Fraud Watch</h3>
                <p className="text-gray-700 mb-6">
                  Report scams targeting seniors and get support from AARP's Fraud Watch Network.
                </p>
                <a
                  href="https://www.aarp.org/money/scams-fraud/tracking-map/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium whitespace-nowrap"
                >
                  Get Help
                  <i className="ri-external-link-line"></i>
                </a>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border border-green-200">
                <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-bank-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">CFPB</h3>
                <p className="text-gray-700 mb-6">
                  Submit complaints about financial products and services to the Consumer Financial Protection Bureau.
                </p>
                <a
                  href="https://www.consumerfinance.gov/complaint/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium whitespace-nowrap"
                >
                  Submit
                  <i className="ri-external-link-line"></i>
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
