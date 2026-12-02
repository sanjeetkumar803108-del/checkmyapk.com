export interface AppShowcaseItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: 'live-web' | 'coming-soon';
  playStoreUrl?: string;
  webUrl?: string;
  accent: 'emerald' | 'cyan' | 'violet' | 'amber' | 'rose';
}

export const BRAND_INFO = {
  organizationName: 'HelpYou AI',
  productName: 'CheckMyAPK',
  tagline: 'CheckMyAPK is a product of HelpYou AI',
  copyright: '© 2026 HelpYou AI',
  mission: 'Our mission: build simple, useful and safe apps for users.',
  aboutSummary:
    'HelpYou AI is an independent developer brand based in India. We build AI-powered mobile apps and tools that make everyday tasks easier. CheckMyAPK is one of our products.',
  developerName: 'Sumit Kumar',
  location: 'Rajgir, Nalanda, Bihar - 803116, India',
  email: 'sanjeetkumar803108@gmail.com',
  phone: '+91 8539073872',
  address: 'Thera, Nekpur, Chabbilapur Road, Rajgir, Nalanda, Bihar - 803116, India',
  replyTime: 'We reply within 2-3 working days.',
  privacyLastUpdated: 'December 2, 2026',
} as const;

export const OUR_APPS: AppShowcaseItem[] = [
  {
    id: 'checkmyapk',
    name: 'CheckMyAPK',
    tagline: 'APK Decompiler & Web Security Scanner',
    description:
      'Zero-install OWASP MASVS Android APK auditor and live website vulnerability scanner. Detects leaked API keys, TLS/CORS flaws, and insecure IPC components in seconds.',
    category: 'Developer & Security Tools',
    status: 'live-web',
    webUrl: 'https://checkmyapk.com',
    accent: 'emerald',
  },
  {
    id: 'ap-prep',
    name: 'AI Prep for AP Exams & Notes',
    tagline: 'AI Exam Prep, Unit Notes & 1v1 Quiz Battles',
    description:
      'Ace Advanced Placement exams with AI tutoring, structured unit notes, instant problem scanning, FRQ rubric grading, AP Trap Radar, and live 1v1 quiz battles.',
    category: 'Education · AP Exams',
    status: 'coming-soon',
    accent: 'amber',
  },
  {
    id: 'helpyou-ai',
    name: 'HelpYou AI: Study Assistant',
    tagline: 'Everyday AI Study & Productivity Companion',
    description:
      'Smart AI study assistant built to simplify daily learning, quick research, and task organization. Designed for fast, clean, and privacy-respecting everyday use.',
    category: 'Education & Productivity',
    status: 'coming-soon',
    accent: 'cyan',
  },
  {
    id: 'rankpulse',
    name: 'RankPulse',
    tagline: 'Chapter-Wise PYQ & Mock Test Prep',
    description:
      'Structured 20-year chapter-wise PYQ practice and timed mock test app for competitive exam students. Includes instant score analytics and revision tracking.',
    category: 'Education',
    status: 'coming-soon',
    accent: 'violet',
  },
];

export interface PrivacySectionItem {
  id: string;
  title: string;
  badge: string;
  accent: 'emerald' | 'cyan' | 'violet' | 'amber' | 'rose' | 'sky';
  summary: string;
  points: string[];
}

export const PRIVACY_POLICY_SECTIONS: PrivacySectionItem[] = [
  {
    id: 'data-collected',
    title: '1. Information We Collect',
    badge: 'Data Collection',
    accent: 'emerald',
    summary:
      'HelpYou AI and CheckMyAPK collect only the minimum data needed to operate our web tools and mobile applications safely and reliably:',
    points: [
      'Account Information: Name, email address, and profile avatar when you sign up or log in using Email/Password or Google Sign-In.',
      'Device & Diagnostic Info: Basic device model, OS version, browser type, app version, IP rate-limit metadata, and crash/error diagnostics to keep services stable.',
      'Uploaded Files & Scan Targets: Android .apk/.aab files or website URLs you submit for security analysis on CheckMyAPK.',
      'Support Messages: Name, email, and message details you submit through our Contact page or email.',
    ],
  },
  {
    id: 'why-collected',
    title: '2. How & Why We Use Your Data',
    badge: 'Purpose',
    accent: 'cyan',
    summary: 'Your data is used strictly to deliver core app functionality and protect our platform:',
    points: [
      'To authenticate your account, manage plan quotas, and save your audit score summaries.',
      'To perform requested APK static/bytecode security scans and website vulnerability checks.',
      'To prevent abuse, enforce rate limits, troubleshoot bugs, and respond to your support requests.',
      'We never sell, rent, or trade your personal information or uploaded files to third-party data brokers.',
    ],
  },
  {
    id: 'third-party',
    title: '3. Third-Party Services',
    badge: 'Sub-Processors',
    accent: 'violet',
    summary:
      'Our web platform and Android apps may use trusted third-party infrastructure providers, each governed by their own privacy policies:',
    points: [
      'Google Play Services: Core Android app distribution, integrity checks, and system APIs.',
      'Firebase (Google): Authentication (Google OAuth), app analytics, and crash diagnostics where enabled.',
      'Google AdMob (when applicable in free mobile apps): Serves non-intrusive ads in accordance with Google Play Families & Ads policies.',
      'Google Gemini AI: Evaluates sanitized vulnerability metadata (never raw uploaded APK binaries or passwords) to generate remediation guidance.',
      'Dodo Payments: Processes optional paid subscriptions securely without storing raw card numbers on our servers.',
    ],
  },
  {
    id: 'retention',
    title: '4. Data Retention & Zero-Retention APK Policy',
    badge: 'Retention',
    accent: 'amber',
    summary: 'We minimize storage duration across all HelpYou AI products:',
    points: [
      'Uploaded APK/AAB Files: Processed strictly in volatile server memory (RAM) during the scan and immediately purged once the report is generated — never written to permanent disk.',
      'Authenticated Web Scan Headers: Used only for the live target request and never logged or persisted.',
      'Account & History Data: Retained only while your account remains active, or until you request deletion.',
      'Support Emails & Messages: Retained only as long as necessary to resolve your inquiry and meet legal obligations.',
    ],
  },
  {
    id: 'deletion',
    title: '5. Your Rights & How to Delete Your Data',
    badge: 'User Control',
    accent: 'rose',
    summary: 'You are in full control of your personal information:',
    points: [
      'You can request access, correction, or complete deletion of your account and associated data at any time.',
      'To delete your data, send an email with your registered account email to sanjeetkumar803108@gmail.com with the subject "Data Deletion Request".',
      'Verified deletion requests are processed within 7 working days, and all stored account records are permanently erased.',
    ],
  },
  {
    id: 'contact',
    title: '6. Privacy Contact Information',
    badge: 'Contact',
    accent: 'sky',
    summary:
      'If you have any questions about this Privacy Policy, our data practices across CheckMyAPK, HelpYou AI: Study Assistant, or AI Prep for AP Exams & Notes, contact us directly:',
    points: [
      'Organization: HelpYou AI (Developer: Sumit Kumar)',
      'Privacy & Support Email: sanjeetkumar803108@gmail.com',
      'Response Time: We reply within 2-3 working days.',
    ],
  },
];
