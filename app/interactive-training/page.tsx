'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface Choice {
  text: string;
  isCorrect: boolean;
  feedback: string;
}

interface Scenario {
  id: string;
  type: 'phone' | 'email' | 'text' | 'social' | 'shopping';
  title: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  situation: string;
  question: string;
  choices: Choice[];
  redFlags: string[];
  educationalTip: string;
}

const scenarios: Scenario[] = [
  {
    id: 'phone-irs',
    type: 'phone',
    title: 'IRS Tax Call',
    difficulty: 'beginner',
    situation: 'You receive a phone call from someone claiming to be from the IRS. They say you owe $5,000 in back taxes and must pay immediately via gift cards or face arrest within 24 hours. The caller ID shows "IRS Official" and they have your full name and address.',
    question: 'What should you do?',
    choices: [
      {
        text: 'Pay immediately with gift cards to avoid arrest',
        isCorrect: false,
        feedback: '❌ Never pay with gift cards! The IRS never demands immediate payment via gift cards, wire transfers, or cryptocurrency. This is a classic scam tactic.'
      },
      {
        text: 'Hang up and call the IRS directly using their official number',
        isCorrect: true,
        feedback: '✅ Correct! Always hang up and contact the organization directly using a verified phone number. The IRS will never threaten arrest or demand immediate payment.'
      },
      {
        text: 'Ask for their badge number and call them back',
        isCorrect: false,
        feedback: '❌ Scammers can provide fake badge numbers. Never call back numbers provided by suspicious callers. Always look up official contact information independently.'
      },
      {
        text: 'Provide your Social Security number to verify your identity',
        isCorrect: false,
        feedback: '❌ Never give personal information to unsolicited callers! The IRS already has your information and won\'t ask for it over the phone.'
      }
    ],
    redFlags: [
      'Threats of immediate arrest',
      'Demand for gift card payment',
      'Pressure for immediate action',
      'Unsolicited call about money owed',
      'Caller has some personal information (easily obtained)'
    ],
    educationalTip: 'The IRS will always mail you first before calling. They never demand immediate payment, threaten arrest, or ask for payment via gift cards, wire transfers, or cryptocurrency.'
  },
  {
    id: 'email-bank',
    type: 'email',
    title: 'Bank Security Alert',
    difficulty: 'intermediate',
    situation: 'You receive an email from "security@chase-bank-alert.com" with your bank\'s logo. It says suspicious activity was detected on your account and you must verify your identity by clicking a link and entering your login credentials within 2 hours or your account will be locked.',
    question: 'What\'s the best response?',
    choices: [
      {
        text: 'Click the link and verify your information quickly',
        isCorrect: false,
        feedback: '❌ Never click links in suspicious emails! This is a phishing attempt. The domain "chase-bank-alert.com" is not the official Chase domain.'
      },
      {
        text: 'Reply to the email asking if it\'s legitimate',
        isCorrect: false,
        feedback: '❌ Don\'t reply to suspicious emails. Replying confirms your email is active and may lead to more scam attempts.'
      },
      {
        text: 'Delete the email and log into your bank through the official app or website',
        isCorrect: true,
        feedback: '✅ Perfect! Always access your bank through the official app or by typing the URL directly. Check for any real alerts there. Banks never ask for credentials via email.'
      },
      {
        text: 'Forward the email to friends to warn them',
        isCorrect: false,
        feedback: '❌ While warning others is good, forwarding phishing emails can spread the scam. Instead, report it to your bank and delete it.'
      }
    ],
    redFlags: [
      'Suspicious email domain (not official bank domain)',
      'Urgent time pressure (2 hours)',
      'Request to click link and enter credentials',
      'Threat of account lockout',
      'Generic greeting instead of your name'
    ],
    educationalTip: 'Always check the sender\'s email domain carefully. Banks use official domains and never ask for login credentials via email. When in doubt, contact your bank directly using a verified phone number.'
  },
  {
    id: 'text-package',
    type: 'text',
    title: 'Package Delivery Text',
    difficulty: 'beginner',
    situation: 'You get a text message: "USPS: Your package is waiting. Confirm delivery address and pay $2.99 shipping fee: usps-redelivery.com/track?id=8472" You weren\'t expecting a package, but you did order something online last week.',
    question: 'How should you handle this?',
    choices: [
      {
        text: 'Click the link and pay the small fee to get my package',
        isCorrect: false,
        feedback: '❌ This is a phishing scam! USPS never texts about packages or asks for payment via text links. The domain is fake.'
      },
      {
        text: 'Ignore it completely since I wasn\'t expecting anything',
        isCorrect: false,
        feedback: '⚠️ While ignoring is better than clicking, you should verify your actual orders through official tracking. You mentioned ordering something last week.'
      },
      {
        text: 'Check my orders on the retailer\'s website and track through official USPS site',
        isCorrect: true,
        feedback: '✅ Excellent! Always verify package status through official channels. Go directly to USPS.com or the retailer\'s site to track legitimate shipments.'
      },
      {
        text: 'Reply "STOP" to unsubscribe from these messages',
        isCorrect: false,
        feedback: '❌ Replying to scam texts confirms your number is active and may lead to more scams. Just delete and block the number.'
      }
    ],
    redFlags: [
      'Suspicious URL (not official USPS domain)',
      'Unsolicited text message',
      'Request for payment via text link',
      'Creates urgency about a package',
      'Small fee designed to seem reasonable'
    ],
    educationalTip: 'Legitimate shipping companies don\'t text you asking for payment or personal information. Always track packages through official websites by typing the URL directly into your browser.'
  },
  {
    id: 'social-investment',
    type: 'social',
    title: 'Instagram Investment Opportunity',
    difficulty: 'advanced',
    situation: 'An old high school friend messages you on Instagram showing screenshots of their cryptocurrency profits. They say they\'re working with an "investment expert" who helped them turn $500 into $5,000 in just 2 weeks. They offer to introduce you and say "spots are limited." Their profile looks legitimate with vacation photos and luxury items.',
    question: 'What\'s happening here?',
    choices: [
      {
        text: 'Invest $500 since it\'s a friend and the returns look real',
        isCorrect: false,
        feedback: '❌ This is likely a scam! Your friend\'s account may be hacked, or they may have been scammed themselves and are unknowingly recruiting others. Screenshots can be easily faked.'
      },
      {
        text: 'Ask for more details about the investment strategy',
        isCorrect: false,
        feedback: '❌ Engaging with the scam gives them more opportunity to manipulate you. Scammers have elaborate stories prepared. Don\'t waste time investigating their fake opportunity.'
      },
      {
        text: 'Contact your friend through a different method to verify their account wasn\'t hacked',
        isCorrect: true,
        feedback: '✅ Smart thinking! Call or text your friend directly (not through Instagram) to verify. Their account may be compromised. This is a common "pig butchering" or pyramid scheme scam.'
      },
      {
        text: 'Report the message to Instagram and block the account',
        isCorrect: false,
        feedback: '⚠️ Reporting is good, but first verify if your friend\'s account was hacked by contacting them another way. They may need to know their account is compromised.'
      }
    ],
    redFlags: [
      'Too-good-to-be-true returns (1000% in 2 weeks)',
      'Pressure about "limited spots"',
      'Unsolicited investment advice',
      'Screenshots as "proof" (easily faked)',
      'Friend suddenly promoting investments',
      'Cryptocurrency involvement (common in scams)'
    ],
    educationalTip: 'Social media investment scams are extremely common. Legitimate investments never guarantee high returns quickly. If a friend suddenly promotes investments, their account may be hacked or they may be a victim themselves.'
  },
  {
    id: 'shopping-deal',
    type: 'shopping',
    title: 'Too Good To Be True Sale',
    difficulty: 'intermediate',
    situation: 'You see a Facebook ad for brand new iPhone 15 Pro Max phones for $299 (normally $1,199). The website looks professional with a countdown timer showing "Sale ends in 2 hours!" They only accept payment via Zelle or Venmo. Customer reviews on the site are all 5 stars posted this week.',
    question: 'Should you buy it?',
    choices: [
      {
        text: 'Buy it quickly before the sale ends - it\'s a great deal!',
        isCorrect: false,
        feedback: '❌ This is definitely a scam! The price is impossibly low, payment methods are non-refundable, and the urgency is a pressure tactic. You\'ll lose your money and get nothing.'
      },
      {
        text: 'Check if the website is legitimate by searching for reviews',
        isCorrect: false,
        feedback: '⚠️ Good instinct, but scam sites often create fake reviews. The reviews on their site are fake (all posted this week). External reviews might not exist for new scam sites.'
      },
      {
        text: 'Recognize the red flags and avoid this obvious scam',
        isCorrect: true,
        feedback: '✅ Absolutely right! Multiple red flags: impossibly low price, countdown timer pressure, payment via Zelle/Venmo (non-refundable), and fake reviews. This is a classic scam.'
      },
      {
        text: 'Contact them to ask if they accept credit cards instead',
        isCorrect: false,
        feedback: '❌ Don\'t engage with scammers at all. The entire operation is fraudulent. They want Zelle/Venmo because those payments can\'t be reversed.'
      }
    ],
    redFlags: [
      'Price too good to be true (75% off retail)',
      'Countdown timer creating false urgency',
      'Only accepts Zelle/Venmo (non-refundable payments)',
      'All reviews are recent and 5-star (fake)',
      'Professional-looking site (easily copied)',
      'Found through social media ad (common scam vector)'
    ],
    educationalTip: 'If a deal seems too good to be true, it almost always is. Legitimate retailers don\'t sell new flagship phones for 75% off. Always use credit cards for online purchases (they offer fraud protection) and be wary of countdown timers designed to pressure you.'
  },
  {
    id: 'email-tech',
    type: 'email',
    title: 'Microsoft Security Alert',
    difficulty: 'advanced',
    situation: 'You receive an email from "microsoft-security@outlook-support.com" saying your Microsoft account was accessed from Russia. The email has Microsoft\'s logo and professional formatting. It includes a button saying "Secure My Account Now" and mentions that if you don\'t act within 24 hours, your account will be permanently locked. The email addresses you by your full name.',
    question: 'What\'s the safest action?',
    choices: [
      {
        text: 'Click "Secure My Account Now" to protect my account',
        isCorrect: false,
        feedback: '❌ Never click buttons in suspicious emails! This is a phishing attempt. The domain "outlook-support.com" is not Microsoft\'s official domain (should be microsoft.com).'
      },
      {
        text: 'Check the sender\'s email address carefully and delete if suspicious',
        isCorrect: false,
        feedback: '⚠️ You\'re on the right track noticing the email address, but you should also verify your account security through official channels, not just delete the email.'
      },
      {
        text: 'Go directly to microsoft.com, sign in, and check account security settings',
        isCorrect: true,
        feedback: '✅ Perfect! Always access your accounts directly by typing the official URL. Check your recent activity and security settings there. Microsoft sends real alerts through their official channels.'
      },
      {
        text: 'Call Microsoft support using the number in the email',
        isCorrect: false,
        feedback: '❌ Never use contact information from suspicious emails! Scammers include fake phone numbers. Look up Microsoft\'s official support number independently.'
      }
    ],
    redFlags: [
      'Suspicious email domain (not @microsoft.com)',
      '24-hour deadline creating urgency',
      'Threat of permanent account lockout',
      'Button link (likely leads to fake login page)',
      'Uses your name (easily obtained from data breaches)',
      'Professional appearance (easily copied)'
    ],
    educationalTip: 'Scammers can easily copy logos and professional formatting. Always verify the sender\'s email domain carefully. Microsoft\'s legitimate emails come from @microsoft.com, not third-party domains. When in doubt, go directly to the official website.'
  },
  {
    id: 'phone-grandparent',
    type: 'phone',
    title: 'Grandchild Emergency',
    difficulty: 'advanced',
    situation: 'You receive a frantic call from someone claiming to be your grandson. They say they\'re in jail in Mexico after a car accident and need $3,000 wired immediately for bail. They sound upset and say "Please don\'t tell Mom and Dad, they\'ll be so disappointed." The voice sounds similar but different, which they explain is due to a broken nose from the accident.',
    question: 'How do you respond?',
    choices: [
      {
        text: 'Wire the money immediately - my grandson needs help!',
        isCorrect: false,
        feedback: '❌ This is the "grandparent scam"! Scammers use emotional manipulation and urgency. Never send money without verification, even in emergencies.'
      },
      {
        text: 'Ask them a personal question only your real grandson would know',
        isCorrect: false,
        feedback: '⚠️ Better than sending money, but scammers research victims on social media and may know personal details. This isn\'t foolproof verification.'
      },
      {
        text: 'Hang up and call your grandson\'s known phone number directly',
        isCorrect: true,
        feedback: '✅ Excellent! Always verify emergencies by contacting the person directly through a known number. Your grandson is likely safe at home. This is a common scam targeting seniors.'
      },
      {
        text: 'Ask to speak with the police officer or lawyer handling the case',
        isCorrect: false,
        feedback: '❌ Scammers work in teams and have accomplices ready to play these roles. They\'ll have someone pose as an officer. Always hang up and verify independently.'
      }
    ],
    redFlags: [
      'Urgent request for money',
      'Request to keep it secret from family',
      'Voice sounds different (explained away)',
      'Wire transfer or untraceable payment method',
      'Emotional manipulation and panic',
      'Story involves foreign country or jail',
      'Caller doesn\'t use specific names initially'
    ],
    educationalTip: 'The "grandparent scam" exploits emotions and urgency. Scammers call random numbers hoping to reach seniors, then adapt their story based on responses. Always verify by calling the person directly, even if the caller sounds convincing.'
  },
  {
    id: 'text-job',
    type: 'text',
    title: 'Work From Home Opportunity',
    difficulty: 'intermediate',
    situation: 'You receive a text: "Congratulations! You\'ve been selected for a work-from-home position earning $3,500/week. No experience needed! We found your resume online. Text YES to start immediately." You did post your resume on job sites recently.',
    question: 'What should you do?',
    choices: [
      {
        text: 'Text YES - I need a job and this sounds perfect!',
        isCorrect: false,
        feedback: '❌ This is a job scam! Legitimate employers don\'t recruit via text message or offer high-paying jobs with no experience or interview. You\'ll likely be asked to pay for "training" or "equipment."'
      },
      {
        text: 'Ask for more details about the company and position',
        isCorrect: false,
        feedback: '❌ Engaging with scammers gives them an opportunity to hook you with elaborate fake details. Don\'t waste time - legitimate jobs don\'t work this way.'
      },
      {
        text: 'Ignore and delete - legitimate employers don\'t recruit this way',
        isCorrect: true,
        feedback: '✅ Correct! Real employers contact you through professional channels (email, LinkedIn, phone calls) and always conduct interviews. They never offer jobs via text message.'
      },
      {
        text: 'Google the company name they mention to verify legitimacy',
        isCorrect: false,
        feedback: '⚠️ Scammers often use names of real companies or create fake websites. The recruitment method itself (unsolicited text) is the red flag. Legitimate companies don\'t operate this way.'
      }
    ],
    redFlags: [
      'Unsolicited job offer via text',
      'Extremely high pay for no experience',
      'No interview or application process',
      'Pressure to respond immediately',
      'Vague job description',
      'Claims they "found your resume" (publicly available)'
    ],
    educationalTip: 'Job scams often promise high pay for easy work. Legitimate employers always conduct interviews and never ask you to pay for training, equipment, or background checks. Be especially wary of work-from-home offers that seem too good to be true.'
  },
  {
    id: 'email-paypal',
    type: 'email',
    title: 'PayPal Payment Dispute',
    difficulty: 'beginner',
    situation: 'You receive an email from "service@paypal-resolution.com" stating that someone disputed a $450 charge on your account. The email says you need to click a link to review the dispute and provide documentation within 48 hours or the money will be refunded to the buyer and your account will be restricted.',
    question: 'What should you do?',
    choices: [
      {
        text: 'Click the link to review the dispute immediately',
        isCorrect: false,
        feedback: '❌ This is a phishing scam! The domain "paypal-resolution.com" is not PayPal\'s official domain. Never click links in suspicious emails.'
      },
      {
        text: 'Log into PayPal directly through the official app or website to check for disputes',
        isCorrect: true,
        feedback: '✅ Perfect! Always access your accounts directly through official channels. PayPal will show any real disputes in your account dashboard.'
      },
      {
        text: 'Reply to the email asking for more information',
        isCorrect: false,
        feedback: '❌ Never reply to suspicious emails. This confirms your email is active and may lead to more scam attempts.'
      },
      {
        text: 'Call the phone number provided in the email',
        isCorrect: false,
        feedback: '❌ Scammers include fake phone numbers in phishing emails. Always look up official contact information independently.'
      }
    ],
    redFlags: [
      'Suspicious email domain (not @paypal.com)',
      '48-hour deadline creating urgency',
      'Threat of account restriction',
      'Request to click link',
      'You don\'t recognize the transaction'
    ],
    educationalTip: 'PayPal\'s legitimate emails come from @paypal.com. Always verify payment disputes by logging into your account directly through the official website or app. PayPal will never ask you to click links in emails to resolve issues.'
  },
  {
    id: 'phone-tech-support',
    type: 'phone',
    title: 'Windows Tech Support Call',
    difficulty: 'beginner',
    situation: 'You receive a call from someone with a heavy accent claiming to be from "Windows Technical Support." They say your computer has been sending error messages to their servers and is infected with viruses. They offer to fix it remotely if you give them access to your computer and pay $299 for their service.',
    question: 'What\'s the right response?',
    choices: [
      {
        text: 'Let them access my computer to fix the viruses',
        isCorrect: false,
        feedback: '❌ This is a classic tech support scam! Microsoft/Windows never calls customers unsolicited. They\'ll install malware or steal your information.'
      },
      {
        text: 'Hang up immediately - Microsoft never makes unsolicited calls',
        isCorrect: true,
        feedback: '✅ Absolutely correct! Microsoft, Apple, and other tech companies never call you unsolicited about computer problems. This is always a scam.'
      },
      {
        text: 'Ask them to prove they\'re from Microsoft',
        isCorrect: false,
        feedback: '❌ Scammers have fake credentials ready. Don\'t engage with them at all. Just hang up immediately.'
      },
      {
        text: 'Pay the $299 but don\'t give them computer access',
        isCorrect: false,
        feedback: '❌ Never pay! This is a complete scam. There are no viruses, and they\'re not from Microsoft. You\'ll lose your money.'
      }
    ],
    redFlags: [
      'Unsolicited call about computer problems',
      'Claims to be from Microsoft/Windows',
      'Request for remote computer access',
      'Demand for immediate payment',
      'Creates fear about viruses or security issues'
    ],
    educationalTip: 'Tech support scams are extremely common. Remember: Microsoft, Apple, and other tech companies NEVER call you unsolicited. If you have computer problems, you contact them - not the other way around. Always hang up on these calls.'
  },
  {
    id: 'text-amazon',
    type: 'text',
    title: 'Amazon Account Suspension',
    difficulty: 'intermediate',
    situation: 'You receive a text: "Amazon Alert: Suspicious activity detected. Your account has been temporarily suspended. Verify your identity here: amzn-verify.co/secure?id=7392 or your account will be permanently closed in 24 hours." You do have an Amazon account and made a purchase yesterday.',
    question: 'How should you respond?',
    choices: [
      {
        text: 'Click the link to verify my identity and save my account',
        isCorrect: false,
        feedback: '❌ This is a phishing scam! The domain "amzn-verify.co" is not Amazon\'s official domain. Amazon never sends account suspension texts with links.'
      },
      {
        text: 'Open the Amazon app or website directly to check account status',
        isCorrect: true,
        feedback: '✅ Excellent! Always access your accounts through official apps or by typing the URL directly. Amazon will show any real account issues in your account settings.'
      },
      {
        text: 'Reply to the text asking if it\'s legitimate',
        isCorrect: false,
        feedback: '❌ Never reply to suspicious texts. This confirms your number is active and may lead to more scam attempts.'
      },
      {
        text: 'Call Amazon using the number that sent the text',
        isCorrect: false,
        feedback: '❌ Scammers control that number. Always look up Amazon\'s official customer service number independently if you need to call.'
      }
    ],
    redFlags: [
      'Suspicious shortened URL (not amazon.com)',
      '24-hour deadline creating urgency',
      'Threat of permanent account closure',
      'Unsolicited text about account issues',
      'Request to click link to verify identity'
    ],
    educationalTip: 'Amazon communicates account issues through email and in-app notifications, not text messages with links. Always verify account status by logging in directly through the official Amazon app or website.'
  },
  {
    id: 'social-romance',
    type: 'social',
    title: 'Online Dating Romance Scam',
    difficulty: 'advanced',
    situation: 'You\'ve been chatting with someone on a dating app for 3 weeks. They claim to be a military contractor working overseas. The conversations have been wonderful and they say they\'re falling in love with you. Now they say they need $2,000 to pay for emergency medical treatment and will pay you back when they return home next month. They\'ve never video chatted, always having excuses about poor internet connection.',
    question: 'What\'s really happening?',
    choices: [
      {
        text: 'Send the money - they need help and we have a real connection',
        isCorrect: false,
        feedback: '❌ This is a romance scam! Scammers build emotional connections over weeks/months, then create emergencies requiring money. You\'ll never see them or your money again.'
      },
      {
        text: 'Offer to send less money to test if they\'re real',
        isCorrect: false,
        feedback: '❌ Don\'t send any money! This is still falling for the scam. Legitimate romantic interests never ask for money, especially before meeting in person.'
      },
      {
        text: 'Recognize this as a romance scam and stop all contact',
        isCorrect: true,
        feedback: '✅ Correct! This has all the hallmarks of a romance scam: overseas location, no video chat, quick emotional attachment, and financial emergency. Block and report them.'
      },
      {
        text: 'Demand a video call before sending money',
        isCorrect: false,
        feedback: '⚠️ While video verification is good practice, you shouldn\'t send money to online romantic interests regardless. This is a scam - they\'ll have more excuses to avoid video.'
      }
    ],
    redFlags: [
      'Claims to be overseas (military, contractor, doctor)',
      'Refuses or makes excuses to avoid video calls',
      'Declares love very quickly',
      'Creates financial emergency',
      'Promises to pay you back',
      'Never met in person',
      'Story seems too perfect or dramatic'
    ],
    educationalTip: 'Romance scams cost victims billions annually. Scammers spend weeks building trust before asking for money. Red flags include: overseas location, avoiding video calls, quick declarations of love, and any request for money. Never send money to someone you haven\'t met in person.'
  },
  {
    id: 'email-lottery',
    type: 'email',
    title: 'International Lottery Winner',
    difficulty: 'beginner',
    situation: 'You receive an email congratulating you on winning $2.5 million in the "International Email Lottery." The email says your address was randomly selected from millions of email addresses worldwide. To claim your prize, you need to pay a $500 processing fee via wire transfer and provide your bank account information for the prize deposit.',
    question: 'What should you do?',
    choices: [
      {
        text: 'Pay the $500 fee to claim my $2.5 million prize',
        isCorrect: false,
        feedback: '❌ This is a classic lottery scam! You can\'t win a lottery you didn\'t enter. Legitimate lotteries never require upfront fees and don\'t contact winners via email.'
      },
      {
        text: 'Provide bank information but refuse to pay the fee',
        isCorrect: false,
        feedback: '❌ Never give bank information to unknown contacts! This is a scam designed to steal your money and identity. There is no prize.'
      },
      {
        text: 'Delete the email - you can\'t win a lottery you didn\'t enter',
        isCorrect: true,
        feedback: '✅ Absolutely right! This is a scam. Legitimate lotteries require you to buy a ticket, never ask for fees to claim prizes, and don\'t notify winners via email.'
      },
      {
        text: 'Reply asking for more details about the lottery',
        isCorrect: false,
        feedback: '❌ Don\'t engage with scammers. Replying confirms your email is active and will lead to more scam attempts.'
      }
    ],
    redFlags: [
      'You didn\'t enter any lottery',
      'Request for upfront payment to claim prize',
      'Request for bank account information',
      'Too-good-to-be-true prize amount',
      'Poor grammar and spelling',
      'Generic greeting (not your name)'
    ],
    educationalTip: 'You cannot win a lottery you didn\'t enter. Legitimate lotteries never require upfront fees to claim prizes or ask for bank information via email. Any "lottery win" notification you didn\'t expect is always a scam.'
  },
  {
    id: 'phone-charity',
    type: 'phone',
    title: 'Charity Donation Call',
    difficulty: 'intermediate',
    situation: 'You receive a call from someone claiming to represent a charity for veterans. They mention recent news about veterans\' issues and ask for a donation. They want your credit card information over the phone and say they can send someone to pick up a check today. They\'re very pushy and say "Don\'t you support our veterans?"',
    question: 'How should you handle this?',
    choices: [
      {
        text: 'Give my credit card information to support veterans',
        isCorrect: false,
        feedback: '❌ Never give payment information to unsolicited callers! Scammers exploit emotional causes. Real charities don\'t pressure you or demand immediate payment.'
      },
      {
        text: 'Say no and hang up, then research the charity independently if interested',
        isCorrect: true,
        feedback: '✅ Perfect! Always research charities independently before donating. Use sites like CharityNavigator.org or GuideStar.org to verify legitimacy. Donate on your own terms, not under pressure.'
      },
      {
        text: 'Offer to mail a check instead of giving card information',
        isCorrect: false,
        feedback: '⚠️ Better than giving card info, but you should still verify the charity is legitimate first. Scammers can provide fake mailing addresses. Research before donating.'
      },
      {
        text: 'Ask them to send information by mail',
        isCorrect: false,
        feedback: '⚠️ While this delays the scam, you\'re still engaging with potential scammers. Better to hang up and research the charity independently if you\'re interested in donating.'
      }
    ],
    redFlags: [
      'Unsolicited call requesting donations',
      'Pressure tactics and emotional manipulation',
      'Request for immediate payment',
      'Wants credit card information over phone',
      'Offers to send someone to pick up payment',
      'Uses guilt to pressure you'
    ],
    educationalTip: 'Charity scams exploit your generosity. Legitimate charities don\'t pressure you or demand immediate payment. Always research charities independently using CharityNavigator.org or GuideStar.org before donating. Never give payment information to unsolicited callers.'
  },
  {
    id: 'text-refund',
    type: 'text',
    title: 'Government Refund Text',
    difficulty: 'intermediate',
    situation: 'You receive a text: "IRS Notice: You are eligible for a tax refund of $1,847. Claim your refund here: irs-refund-claim.com/verify?ref=8473. Expires in 72 hours." You did file taxes this year and are expecting a refund.',
    question: 'What should you do?',
    choices: [
      {
        text: 'Click the link to claim my refund quickly',
        isCorrect: false,
        feedback: '❌ This is a phishing scam! The IRS never sends text messages about refunds. The domain "irs-refund-claim.com" is not the official IRS website (irs.gov).'
      },
      {
        text: 'Check my refund status on the official IRS.gov website',
        isCorrect: true,
        feedback: '✅ Excellent! Always check refund status through the official IRS website (irs.gov) or the IRS2Go app. The IRS never sends texts about refunds.'
      },
      {
        text: 'Reply asking if this is legitimate',
        isCorrect: false,
        feedback: '❌ Never reply to suspicious texts. This confirms your number is active and may lead to more scam attempts.'
      },
      {
        text: 'Forward the text to the IRS for verification',
        isCorrect: false,
        feedback: '⚠️ While reporting scams is good (forward to 7726/SPAM), you should also check your actual refund status on IRS.gov. Don\'t wait for a response to verify.'
      }
    ],
    redFlags: [
      'IRS doesn\'t send text messages',
      'Suspicious domain (not irs.gov)',
      '72-hour expiration creating urgency',
      'Unsolicited text about money',
      'Request to click link'
    ],
    educationalTip: 'The IRS never initiates contact via text message, email, or social media. They communicate through official mail. Check refund status only through IRS.gov or the official IRS2Go mobile app.'
  },
  {
    id: 'shopping-rental',
    type: 'shopping',
    title: 'Vacation Rental Scam',
    difficulty: 'advanced',
    situation: 'You find a beautiful beachfront vacation rental on Craigslist for $800/week (similar properties are $2,500/week). The "owner" says they\'re overseas and can\'t show the property but will mail keys after you wire the first week\'s rent plus a security deposit. They provide professional photos and a rental agreement. They want payment via wire transfer or cryptocurrency.',
    question: 'What\'s happening here?',
    choices: [
      {
        text: 'Wire the money - it\'s a great deal and they seem professional',
        isCorrect: false,
        feedback: '❌ This is a rental scam! The property doesn\'t belong to them (photos are stolen). You\'ll lose your money and have nowhere to stay. Never wire money for rentals you haven\'t seen.'
      },
      {
        text: 'Ask to video chat and see inside the property first',
        isCorrect: false,
        feedback: '⚠️ Good instinct, but scammers will make excuses. The bigger red flags are the price, payment method, and inability to meet. Use legitimate rental platforms instead.'
      },
      {
        text: 'Recognize the red flags and find rentals through legitimate platforms',
        isCorrect: true,
        feedback: '✅ Correct! This has multiple red flags: too-low price, owner overseas, can\'t view property, wire transfer payment. Use legitimate platforms like Airbnb or VRBO with payment protection.'
      },
      {
        text: 'Offer to pay with a credit card instead of wire transfer',
        isCorrect: false,
        feedback: '⚠️ While credit cards offer protection, this is still a scam. The property isn\'t theirs to rent. Use legitimate rental platforms that verify properties and owners.'
      }
    ],
    redFlags: [
      'Price too good to be true (70% below market)',
      'Owner claims to be overseas',
      'Can\'t view property in person',
      'Wants wire transfer or cryptocurrency',
      'Pressure to pay quickly',
      'Found on Craigslist (not rental platform)',
      'Professional photos (likely stolen)'
    ],
    educationalTip: 'Vacation rental scams are common. Scammers steal photos from legitimate listings and post fake ads at low prices. Always use legitimate rental platforms (Airbnb, VRBO) with payment protection. Never wire money or pay with cryptocurrency for rentals. Always view properties in person when possible.'
  }
];

export default function InteractiveTrainingPage() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return;

    setSelectedAnswer(index);
    setShowFeedback(true);
  };

  const handleNextScenario = () => {
    setSelectedScenario(null);
    setSelectedAnswer(null);
    setShowFeedback(false);
  };

  const filteredScenarios = scenarios.filter(scenario => {
    const typeMatch = filterType === 'all' || scenario.type === filterType;
    const difficultyMatch = filterDifficulty === 'all' || scenario.difficulty === filterDifficulty;
    return typeMatch && difficultyMatch;
  });

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'phone': return 'ri-phone-line';
      case 'email': return 'ri-mail-line';
      case 'text': return 'ri-message-3-line';
      case 'social': return 'ri-instagram-line';
      case 'shopping': return 'ri-shopping-cart-line';
      default: return 'ri-alert-line';
    }
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'phone': return 'from-blue-500 to-blue-600';
      case 'email': return 'from-purple-500 to-purple-600';
      case 'text': return 'from-green-500 to-green-600';
      case 'social': return 'from-pink-500 to-pink-600';
      case 'shopping': return 'from-orange-500 to-orange-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Header />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl mb-8 shadow-lg">
              <i className="ri-gamepad-line text-5xl text-white"></i>
            </div>
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Interactive Scam Training
            </h1>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Practice identifying scams in a safe environment. Make decisions, learn from feedback, and build your fraud detection skills through realistic scenarios.
            </p>
          </div>

          {!selectedScenario ? (
            <>
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-10 border border-gray-200">
                <div className="flex flex-wrap gap-6 items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg">
                      <i className="ri-filter-3-line text-2xl text-blue-600"></i>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900">Filter Scenarios</h3>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <select
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="px-6 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-lg font-semibold pr-10"
                    >
                      <option value="all">All Types</option>
                      <option value="phone">Phone Calls</option>
                      <option value="email">Emails</option>
                      <option value="text">Text Messages</option>
                      <option value="social">Social Media</option>
                      <option value="shopping">Online Shopping</option>
                    </select>

                    <select
                      value={filterDifficulty}
                      onChange={(e) => setFilterDifficulty(e.target.value)}
                      className="px-6 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-lg font-semibold pr-10"
                    >
                      <option value="all">All Levels</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredScenarios.map((scenario) => (
                  <div
                    key={scenario.id}
                    onClick={() => setSelectedScenario(scenario)}
                    className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-200 cursor-pointer group"
                  >
                    <div className={`h-3 bg-gradient-to-r ${getTypeColor(scenario.type)}`}></div>

                    <div className="p-8">
                      <div className="flex items-start justify-between mb-6">
                        <div className={`w-16 h-16 flex items-center justify-center bg-gradient-to-br ${getTypeColor(scenario.type)} rounded-xl shadow-md group-hover:scale-110 transition-transform`}>
                          <i className={`${getTypeIcon(scenario.type)} text-3xl text-white`}></i>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${getDifficultyColor(scenario.difficulty)}`}>
                          {scenario.difficulty}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors">
                        {scenario.title}
                      </h3>

                      <p className="text-base text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                        {scenario.situation}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 capitalize font-semibold">
                          {scenario.type} Scam
                        </span>
                        <div className="flex items-center gap-2 text-red-600 font-bold text-base group-hover:gap-3 transition-all">
                          <span>Start Training</span>
                          <i className="ri-arrow-right-line text-xl"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredScenarios.length === 0 && (
                <div className="text-center py-20">
                  <div className="w-24 h-24 flex items-center justify-center bg-gray-100 rounded-full mx-auto mb-6">
                    <i className="ri-search-line text-5xl text-gray-400"></i>
                  </div>
                  <h3 className="text-3xl font-semibold text-gray-900 mb-4">No scenarios found</h3>
                  <p className="text-xl text-gray-600">Try adjusting your filters to see more scenarios</p>
                </div>
              )}
            </>
          ) : (
            <div className="max-w-4xl mx-auto">
              <button
                onClick={handleNextScenario}
                className="flex items-center gap-3 text-gray-600 hover:text-gray-900 mb-8 transition-colors text-xl font-semibold"
              >
                <i className="ri-arrow-left-line text-2xl"></i>
                <span>Back to Scenarios</span>
              </button>

              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-gray-200">
                <div className={`bg-gradient-to-r ${getTypeColor(selectedScenario.type)} p-8 text-white`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-xl">
                        <i className={`${getTypeIcon(selectedScenario.type)} text-3xl`}></i>
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold">{selectedScenario.title}</h2>
                        <p className="text-lg opacity-90 capitalize">{selectedScenario.type} Scam Scenario</p>
                      </div>
                    </div>
                    <span className={`px-5 py-2 rounded-full text-base font-bold ${getDifficultyColor(selectedScenario.difficulty)} bg-white`}>
                      {selectedScenario.difficulty}
                    </span>
                  </div>
                </div>

                <div className="p-10">
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 mb-10 border-2 border-gray-200">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 flex items-center justify-center bg-blue-500 rounded-lg flex-shrink-0">
                        <i className="ri-information-line text-xl text-white"></i>
                      </div>
                      <h3 className="text-2xl font-semibold text-gray-900">Scenario</h3>
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed pl-14">
                      {selectedScenario.situation}
                    </p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <i className="ri-question-line text-red-600 text-3xl"></i>
                      {selectedScenario.question}
                    </h3>
                  </div>

                  <div className="space-y-4 mb-10">
                    {selectedScenario.choices.map((choice, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={showFeedback}
                        className={`w-full text-left p-6 rounded-xl border-2 transition-all ${
                          showFeedback
                            ? selectedAnswer === index
                              ? choice.isCorrect
                                ? 'border-green-500 bg-green-50'
                                : 'border-red-500 bg-red-50'
                              : 'border-gray-200 bg-gray-50 opacity-50'
                            : 'border-gray-200 hover:border-red-500 hover:bg-red-50 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0 ${
                            showFeedback && selectedAnswer === index
                              ? choice.isCorrect
                                ? 'bg-green-500'
                                : 'bg-red-500'
                              : 'bg-gray-200'
                          }`}>
                            {showFeedback && selectedAnswer === index ? (
                              <i className={`${choice.isCorrect ? 'ri-check-line' : 'ri-close-line'} text-white text-xl`}></i>
                            ) : (
                              <span className="text-gray-600 font-bold text-lg">{String.fromCharCode(65 + index)}</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-900 font-medium text-lg leading-relaxed">{choice.text}</p>
                            {showFeedback && selectedAnswer === index && (
                              <p className={`mt-3 text-base ${choice.isCorrect ? 'text-green-700' : 'text-red-700'} leading-relaxed`}>
                                {choice.feedback}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {showFeedback && (
                    <div className="space-y-8">
                      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 border-2 border-red-200">
                        <div className="flex items-start gap-4 mb-5">
                          <div className="w-10 h-10 flex items-center justify-center bg-red-500 rounded-lg flex-shrink-0">
                            <i className="ri-flag-line text-xl text-white"></i>
                          </div>
                          <h4 className="text-2xl font-bold text-gray-900">Red Flags in This Scenario</h4>
                        </div>
                        <ul className="space-y-3 pl-14">
                          {selectedScenario.redFlags.map((flag, index) => (
                            <li key={index} className="flex items-start gap-3 text-gray-700 text-lg">
                              <i className="ri-alert-line text-red-600 mt-1 flex-shrink-0 text-xl"></i>
                              <span>{flag}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border-2 border-blue-200">
                        <div className="flex items-start gap-4 mb-5">
                          <div className="w-10 h-10 flex items-center justify-center bg-blue-500 rounded-lg flex-shrink-0">
                            <i className="ri-lightbulb-line text-xl text-white"></i>
                          </div>
                          <h4 className="text-2xl font-bold text-gray-900">Educational Tip</h4>
                        </div>
                        <p className="text-gray-700 leading-relaxed pl-14 text-lg">
                          {selectedScenario.educationalTip}
                        </p>
                      </div>

                      <div className="flex gap-4">
                        <button
                          onClick={handleNextScenario}
                          className="flex-1 px-8 py-5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all font-bold text-xl flex items-center justify-center gap-3 whitespace-nowrap shadow-lg"
                        >
                          <span>Try Another Scenario</span>
                          <i className="ri-arrow-right-line text-2xl"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
