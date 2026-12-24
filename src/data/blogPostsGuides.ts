import type { BlogPost } from './blogPostsApk';

// Search-focused guides (India + US indie developers). Each article answers
// its target question in the first paragraph for AEO/GEO, and BlogPage adds
// per-article title, meta description, canonical and TechArticle + FAQ
// JSON-LD automatically from this data.
export const GUIDE_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ai-built-android-app-security-flaws',
    title: 'Shipped an Android App with AI? 6 Security Flaws to Fix Before Release',
    metaTitle: 'AI-Built Android App Security: 6 Flaws to Fix | CheckMyAPK',
    metaDescription:
      'AI can build your Android app in a day, but it often leaves leaked API keys, debug builds and open databases behind. Check these 6 flaws before you release.',
    category: 'Android APK',
    owaspRef: 'OWASP MASVS',
    publishedAt: '2026-12-24',
    readTime: '5 min read',
    keywords: ['ai built android app security', 'android app security flaws', 'vibe coding android security'],
    excerpt:
      'AI tools can build a working Android app in hours. What they rarely do is secure it. The same six flaws appear again and again in AI-built apps.',
    summaryPoints: [
      'Anything inside an APK can be read, so hardcoded API keys are public the moment the app ships.',
      'Debug builds, cleartext traffic and open Firebase/Supabase rules are the most common AI-built app mistakes.',
      'Scan the exact release file, fix the critical findings first, then upload to Google Play.',
    ],
    sections: [
      {
        heading: 'The 6 flaws AI-built apps ship with',
        body: [
          'AI tools can now build a working Android app in hours. What they rarely do is secure it. The same six flaws appear again and again in AI-built apps, and every one of them is easy to check before release.',
          '1. Hardcoded API keys. Anything inside an APK can be read, because an APK is just a zip file. If your OpenAI, Stripe, AWS or Google API key is written in the code, anyone who downloads your app can extract it and spend your money. Move secrets to your own backend and rotate any key that has ever shipped.',
          '2. Debug builds. A debuggable release build lets attackers inspect and modify your app while it runs. Always ship the release variant and confirm android:debuggable is false.',
          '3. Cleartext traffic. If your app talks to your server over plain HTTP, anyone on the same Wi-Fi can read and change the data. Use HTTPS everywhere and set usesCleartextTraffic to false.',
        ],
      },
      {
        heading: 'Database rules, exported components and TLS',
        body: [
          '4. Open Firebase or Supabase rules. Many AI-built apps launch with database rules that allow anyone to read and write. Test your rules as an unauthenticated user before launch.',
          '5. Exported components. Activities, services and receivers that other apps can open may expose screens and data you meant to keep private. Export only what must be exported and validate input on the rest.',
          '6. Weak certificate validation. Code that trusts every TLS certificate, often copied from a tutorial, silently removes HTTPS protection. Remove TrustAll managers and hostname verifier bypasses.',
          'You do not need a security team to catch these. Run your APK through a free security checker, fix the red items first, and only then upload to Google Play. CheckMyAPK scans your APK and your backend together and gives copy-paste fixes for each finding.',
        ],
      },
    ],
    codeDiff: {
      filename: 'AndroidManifest.xml',
      language: 'xml',
      before: '<application android:debuggable="true" android:usesCleartextTraffic="true">',
      after: '<application android:debuggable="false" android:usesCleartextTraffic="false">',
      verifyCommand: 'aapt2 dump xmltree app-release.apk AndroidManifest.xml | grep -i debuggable',
    },
    faqs: [
      {
        q: 'Is an AI-built app safe to publish?',
        a: 'It can be, after a security check. The risk is not AI itself, it is shipping without reviewing secrets, build type, traffic and database rules.',
      },
    ],
  },
  {
    slug: 'how-to-check-if-apk-is-safe',
    title: 'How to Check If an APK Is Safe Before You Release It',
    metaTitle: 'How to Check If an APK Is Safe | CheckMyAPK',
    metaDescription:
      'Before you release or install an APK, check the signature, permissions, debug flag, leaked keys and network settings. A simple step-by-step guide.',
    category: 'Android APK',
    owaspRef: 'OWASP MASVS',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: ['how to check if apk is safe', 'apk security checker', 'check apk before release'],
    excerpt:
      'An APK is safe to release when it is signed with your release key, is not debuggable, contains no secret keys, uses HTTPS, and asks only for permissions it needs.',
    summaryPoints: [
      'Check build type, permissions, secrets, exported components and signing certificate.',
      'Scan the exact file you plan to upload, fix critical findings, rebuild, and scan again.',
      'No scanner can guarantee safety; a clean result is the right baseline before release.',
    ],
    sections: [
      {
        heading: 'The five checks that matter',
        body: [
          'An APK is safe to release when it is signed with your release key, is not debuggable, contains no secret keys, uses HTTPS, and asks only for permissions it needs. Here is how to check each point.',
          'First, check the build type. A release APK must not be debuggable and must not allow cleartext traffic or full backups of sensitive data. Second, read the permissions. SMS, accessibility, overlay and install-packages permissions are high risk and need a clear reason. Third, search the app for secrets. API keys, tokens and passwords inside the APK are public the moment the app ships.',
          'Fourth, check exported components, the screens and services other apps can open. Fifth, verify the signing certificate matches your previous releases, so users are really updating your app.',
        ],
      },
      {
        heading: 'Scan the exact file you will upload',
        body: [
          'Doing this by hand means decompiling the APK and reading the manifest and bytecode. A free online APK security checker does the same checks in seconds and explains each finding with a fix.',
          'Scan the exact file you plan to upload, fix critical findings, rebuild, and scan again.',
        ],
      },
    ],
    codeDiff: {
      filename: 'AndroidManifest.xml',
      language: 'xml',
      before: '<uses-permission android:name="android.permission.READ_SMS" /> <!-- unused -->',
      after: '<!-- Remove every permission the app does not truly need -->',
      verifyCommand: 'aapt2 dump permissions app-release.apk',
    },
    faqs: [
      {
        q: 'Does a clean scan guarantee my app is safe?',
        a: 'No scanner can guarantee safety. A clean result means the common, known flaws were not found, which is the right baseline before release.',
      },
    ],
  },
  {
    slug: 'leaked-api-keys-in-apk-find-and-fix',
    title: 'Leaked API Keys in Your APK: How to Find and Fix Them',
    metaTitle: 'Leaked API Keys in Your APK: Find and Fix | CheckMyAPK',
    metaDescription:
      'API keys inside an Android APK are public. Learn how attackers extract them, how to find leaked keys in your app, and how to fix and rotate them.',
    category: 'Android APK',
    owaspRef: 'MASVS-STORAGE',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: ['leaked api key in apk', 'hardcoded api key android', 'find api keys in apk'],
    excerpt:
      'If an API key is inside your APK, it is already public. Attackers routinely scan new apps for OpenAI, Stripe, AWS, Firebase and Google keys.',
    summaryPoints: [
      'An APK is a zip archive; free tools turn its code back into readable form in seconds.',
      'Rotate a leaked key first, then move the secret to your backend.',
      'A Firebase client key identifies your project; it is only safe with strict database rules.',
    ],
    sections: [
      {
        heading: 'Why keys inside an APK are already public',
        body: [
          'If an API key is inside your APK, it is already public. An APK is a zip archive, and free tools turn its code back into readable form in seconds. Attackers routinely scan new apps for OpenAI, Stripe, AWS, Firebase and Google keys, then use them until the owner gets a huge bill or a breach notice.',
          'To find leaked keys, scan your APK with a secret scanner before release, and also search your source code and git history, because keys committed once stay in history.',
          'Not every key is equally dangerous: a Firebase client key identifies your project and is meant to ship, but it is only safe when your database rules are strict. Server keys, secret keys and private keys must never ship in an app.',
        ],
      },
      {
        heading: 'How to fix a leaked key',
        body: [
          'To fix a leak, rotate the key first, because deleting it from the next build does not help while old versions sit on phones and APK mirror sites.',
          'Then move the secret to your backend, let the app call your server, and let your server call the paid API. Add rate limits so a stolen token cannot drain your budget.',
        ],
      },
    ],
    codeDiff: {
      filename: 'ApiClient.kt',
      language: 'kotlin',
      before: 'val apiKey = "sk-live-..." // secret shipped inside the APK',
      after: '// App calls your backend; the secret stays on your server\nval response = api.post("https://api.yourapp.com/v1/ai")',
      verifyCommand: 'unzip -p app-release.apk classes.dex | strings | grep -i "sk-"',
    },
    faqs: [
      {
        q: 'I already shipped the key. What now?',
        a: 'Rotate it today, check the provider dashboard for unknown usage, set billing alerts, and ship a fixed build.',
      },
    ],
  },
  {
    slug: 'firebase-supabase-security-rules-open-database',
    title: 'Firebase and Supabase Security Rules: The Open Database Mistake',
    metaTitle: 'Firebase & Supabase Security Rules Check | CheckMyAPK',
    metaDescription:
      'Many AI-built apps launch with public Firebase or Supabase rules, letting anyone read and write the database. How to check and fix your rules.',
    category: 'Cloud & BaaS',
    owaspRef: 'MASVS-NETWORK',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: ['firebase security rules check', 'supabase rls check', 'public firebase database'],
    excerpt:
      'The most damaging mistake in modern indie apps is not in the app at all. It is in the database rules.',
    summaryPoints: [
      'Starter rules often allow public read and write; if they reach production, anyone can download user data.',
      'Your project URL is not secret — it sits inside your APK and website JavaScript.',
      'Test like an attacker: no login first, then a second test account.',
    ],
    sections: [
      {
        heading: 'Starter rules are not production rules',
        body: [
          'The most damaging mistake in modern indie apps is not in the app at all. It is in the database rules. Firebase and Supabase make development fast, but starter rules often allow public read and write access so the app works during testing. If those rules reach production, anyone who finds your project URL can download your users data or delete it.',
          'Your project URL is not secret. It sits inside your APK and your website JavaScript, where scanners look for it. Security must come from rules, not from hiding the address.',
          'In Firebase, write rules that require authentication and limit each user to their own data. In Supabase, enable Row Level Security on every table and write policies per operation.',
        ],
      },
      {
        heading: 'Test like an attacker',
        body: [
          'Try reading your database with no login, then with a second test account, and confirm you cannot see the first account data.',
          'CheckMyAPK probes discovered Firebase and Supabase endpoints during a scan and flags publicly accessible data.',
        ],
      },
    ],
    codeDiff: {
      filename: 'firestore.rules',
      language: 'javascript',
      before: 'allow read, write: if true; // anyone on the internet',
      after: 'allow read, write: if request.auth != null && request.auth.uid == userId;',
      verifyCommand: 'curl "https://YOUR_PROJECT.firebaseio.com/.json" # must not return data',
    },
    faqs: [
      {
        q: 'Is my Firebase API key a secret?',
        a: 'No, it identifies the project. Your security rules are the lock, so they must be strict.',
      },
    ],
  },
  {
    slug: 'google-play-rejection-checklist',
    title: 'Google Play Rejection Checklist: Permissions, Exported Components and Data Safety',
    metaTitle: 'Google Play Rejection Checklist | CheckMyAPK',
    metaDescription:
      'App rejected by Google Play? Check sensitive permissions, exported components, target SDK and your Data Safety form with this practical checklist.',
    category: 'Play Store Compliance',
    owaspRef: 'MASVS-PLATFORM',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: ['google play app rejected', 'play store rejection reasons', 'android exported component'],
    excerpt:
      'A Play Store rejection email rarely tells you exactly what to fix. These are the checks that solve most rejections.',
    summaryPoints: [
      'Sensitive permissions need a core-feature justification; remove every permission you do not need.',
      'Your Data Safety form must match what your app and its SDKs actually collect.',
      'Scan the exact APK or AAB you will upload and fix every mismatch before resubmitting.',
    ],
    sections: [
      {
        heading: 'The checks that solve most rejections',
        body: [
          'A Play Store rejection email rarely tells you exactly what to fix. These are the checks that solve most rejections.',
          'First, sensitive permissions: SMS, call log, accessibility and overlay permissions need a core-feature justification and often a declaration form. Remove every permission your app does not truly need.',
          'Second, exported components: activities and services other apps can open must validate input, and deep links should use verified app links. Third, target SDK: Google raises the required Android version every year, and old targets are rejected for new apps and updates.',
        ],
      },
      {
        heading: 'Data Safety and release hygiene',
        body: [
          'Fourth, Data Safety: the form must match what your app and its SDKs actually collect, including analytics and crash reporting. A mismatch between the form and the app real behaviour is a common rejection reason.',
          'Fifth, release build hygiene: not debuggable, no test endpoints, no leftover debug signing.',
          'Before resubmitting, scan the exact APK or AAB you will upload, compare its permissions and trackers with your Data Safety answers, and fix every mismatch.',
        ],
      },
    ],
    codeDiff: {
      filename: 'AndroidManifest.xml',
      language: 'xml',
      before: '<activity android:name=".AdminActivity" android:exported="true" />',
      after: '<activity android:name=".AdminActivity" android:exported="false" />',
      verifyCommand: 'aapt2 dump xmltree app-release.apk AndroidManifest.xml | grep exported',
    },
    faqs: [
      {
        q: 'How many times can I resubmit?',
        a: 'There is no fixed limit, but repeated rejections for the same issue can harm your developer account, so fix the root cause first.',
      },
    ],
  },
  {
    slug: 'flutter-react-native-app-security-checklist',
    title: 'Flutter and React Native App Security Checklist',
    metaTitle: 'Flutter & React Native App Security Checklist | CheckMyAPK',
    metaDescription:
      'Flutter and React Native code can be read from your APK. A practical security checklist for cross-platform apps before release.',
    category: 'Android APK',
    owaspRef: 'OWASP MASVS',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: ['flutter app security', 'react native security checklist', 'cross platform app security'],
    excerpt:
      'Cross-platform does not mean hidden. Flutter and React Native apps ship as ordinary APKs, and their assets, strings, endpoints and keys can be extracted.',
    summaryPoints: [
      'Keep API secrets on your backend, never in Dart or JavaScript code or bundled config.',
      'Use secure storage backed by the Android Keystore for tokens.',
      'Scan the final APK, not just the source code.',
    ],
    sections: [
      {
        heading: 'Cross-platform does not mean hidden',
        body: [
          'Cross-platform does not mean hidden. Flutter and React Native apps ship as ordinary APKs, and their assets, strings, endpoints and keys can be extracted the same way as native apps. Work through this checklist before release.',
          'Secrets: keep API secrets on your backend, never in Dart or JavaScript code or in bundled config files. Storage: use secure storage backed by the Android Keystore for tokens, not plain preferences.',
          'Network: enforce HTTPS, reject cleartext, and consider certificate pinning for high-value APIs. WebViews: if your app opens web content, restrict which domains can load and never expose native bridges to untrusted pages.',
        ],
      },
      {
        heading: 'Build, permissions and trackers',
        body: [
          'Build: ship release builds with obfuscation enabled, remove debug flags, and check that no test server URLs remain.',
          'Permissions and trackers: list every SDK in your app, confirm what data each collects, and match it with your Play Data Safety form.',
          'Scan the final APK, not just the source code, because the APK is what attackers and reviewers actually see.',
        ],
      },
    ],
    codeDiff: {
      filename: 'config.dart',
      language: 'dart',
      before: "const apiSecret = 'sk-live-...'; // bundled into the APK",
      after: '// No secrets in the app: call your backend, keep the secret server-side',
      verifyCommand: 'unzip -l app-release.apk | grep -i config',
    },
    faqs: [
      {
        q: 'Is Flutter more secure than React Native?',
        a: 'Neither is secure by default. Security comes from secrets handling, storage, network settings and build hygiene in both frameworks.',
      },
    ],
  },
];
