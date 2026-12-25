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
  {
    slug: "owasp-masvs-checklist-simple-guide",
    title: "OWASP MASVS Checklist Explained in Simple Words",
    metaTitle: "OWASP MASVS Checklist in Simple Words | CheckMyAPK",
    metaDescription: "OWASP MASVS is the standard checklist for Android app security. Here are its 8 categories in simple words, with one example flaw and a free way to check each.",
    category: "Android APK",
    owaspRef: "OWASP MASVS v2",
    publishedAt: "2026-12-24",
    readTime: "5 min read",
    keywords: ["owasp masvs checklist", "android app security checklist"],
    excerpt: "OWASP MASVS is the checklist security teams use to judge whether a mobile app is built safely. There are eight categories, and each one maps to a real way apps get hacked.",
    summaryPoints: ["MASVS has eight categories: storage, crypto, auth, network, platform, code, resilience and privacy.", "Each category maps to a real flaw, like plain-text tokens, hardcoded keys or a debuggable release build.", "Scan the exact APK you plan to ship and fix the critical findings first."],
    sections: [
      {
        heading: "The eight MASVS categories in simple words",
        body: ["OWASP MASVS (Mobile Application Security Verification Standard) is the checklist security teams use to judge whether a mobile app is built safely. If a client, employer or investor asks for a \"MASVS audit\", they mean your app should pass these categories. There are eight of them, and each one maps to a real way apps get hacked.", "1. Storage — Sensitive data must not sit in plain text on the phone. Example flaw: login tokens saved in plain SharedPreferences, readable by any app on a rooted device. Use storage backed by the Android Keystore.", "2. Crypto — Encryption must use strong, standard algorithms with keys kept in the Keystore. Example flaw: a hardcoded encryption key inside the APK, which anyone can extract and use to decrypt your data.", "3. Auth — Login and session handling must happen on your server, not only inside the app. Example flaw: the app decides \"this user is premium\" locally, so editing the app unlocks paid features.", "4. Network — All traffic must use HTTPS with proper certificate validation. Example flaw: a TrustAll certificate manager copied from a tutorial, which silently lets anyone on the Wi-Fi read your users' data."],
      },
      {
        heading: "Platform, code, resilience and privacy",
        body: ["5. Platform — Android features must be used safely: exported components, WebViews, deep links and permissions. Example flaw: an exported activity that opens private screens for any other app that asks.", "6. Code — The shipped build must be a clean release build. Example flaw: a debuggable APK on the Play Store, or test server URLs left in the production build.", "7. Resilience — The app should resist tampering and reverse engineering in proportion to its risk. Example flaw: no obfuscation, so your API endpoints and logic are readable in minutes. Banking apps need much more here than a notes app.", "8. Privacy — The app must only collect data it needs, and say so honestly. Example flaw: an analytics SDK collecting location while your Play Data Safety form says no data is collected.", "You do not need to memorise the standard. Scan the exact APK you plan to ship, read the findings category by category, and fix the critical ones first. CheckMyAPK maps its APK and backend checks to OWASP MASVS v2 and gives a copy-paste fix for each finding, so the checklist turns into a to-do list. Your first app or website scan is free."],
      },
    ],
    codeDiff: {
      filename: "TokenStore.kt",
      language: "kotlin",
      before: "prefs.edit().putString(\"token\", token).apply() // plain text",
      after: "// Store tokens in Keystore-backed encrypted storage",
      verifyCommand: "grep -rn \"putString(\\\"token\\\"\" app/src/main",
    },
    faqs: [
      {
        q: "Does passing MASVS mean my app cannot be hacked?",
        a: "No standard can promise that. MASVS is a baseline: it removes the common, known flaws attackers try first.",
      },
      {
        q: "Do I need MASVS for a small indie app?",
        a: "Yes, the basics apply at every size. Leaked keys and open databases hurt small apps the most, because there is no security team to catch them.",
      },
    ],
  },
  {
    slug: "debug-build-vs-release-build-android",
    title: "Debug Build vs Release Build: Why Your Play Store APK Must Not Be Debuggable",
    metaTitle: "Debug vs Release Build: Debuggable APK Risk | CheckMyAPK",
    metaDescription: "A debug build lets anyone inspect and modify your app while it runs. Here is how debug and release builds differ, and how to check your APK before uploading.",
    category: "Play Store Compliance",
    owaspRef: "OWASP MASVS-CODE",
    publishedAt: "2026-12-24",
    readTime: "4 min read",
    keywords: ["android debuggable true", "debug build vs release build"],
    excerpt: "A debug build is made for development: debuggable, signed with a shared debug key, full of logging. A release build is made for users and must never be debuggable.",
    summaryPoints: ["Debuggable builds let anyone attach a debugger and bypass login or payment checks.", "Always ship the release variant, signed with your private release key, with R8 shrinking on.", "Scan the exact file you will upload, not an earlier build."],
    sections: [
      {
        heading: "Why debuggable is dangerous",
        body: ["A debug build is made for development: it is debuggable, signed with a shared debug key, and full of logging. A release build is made for users: it is not debuggable, signed with your private release key, and optimised. Uploading anything close to a debug build to Google Play exposes your app and your users.", "Why debuggable is dangerous: when android:debuggable is true, anyone with the phone and a USB cable — or malware on the device — can attach a debugger, read memory, change values while the app runs, and bypass login or payment checks. It also usually comes with verbose logs that leak tokens and personal data, and test endpoints that were never meant for the public."],
      },
      {
        heading: "How to check your build before uploading",
        body: ["1. Confirm you built the release variant, not debug. In Android Studio that is the Build Variants panel; in Gradle it is assembleRelease or bundleRelease.", "2. Check the manifest of the final file: android:debuggable must be absent or false, and android:usesCleartextTraffic should be false.", "3. Confirm the signing certificate is your release key, the same one as your previous uploads.", "4. Turn on code shrinking and obfuscation (R8) for release, and test the release build itself — some bugs only appear after shrinking.", "5. Remove test server URLs, demo accounts and leftover logging of sensitive data.", "The safest habit is to scan the exact file you will upload, not an earlier build. A free APK security checker flags debuggable builds, cleartext traffic, leaked keys and risky permissions in seconds. CheckMyAPK gives you the fix for each finding, and your first app or website scan is free."],
      },
    ],
    codeDiff: {
      filename: "AndroidManifest.xml",
      language: "xml",
      before: "<application android:debuggable=\"true\">",
      after: "<application android:debuggable=\"false\" android:usesCleartextTraffic=\"false\">",
      verifyCommand: "aapt2 dump xmltree app-release.apk AndroidManifest.xml | grep -i debuggable",
    },
    faqs: [
      {
        q: "Google Play rejected my upload saying the APK is debuggable. What now?",
        a: "Build the release variant (or an Android App Bundle), sign it with your release key, and upload that file instead.",
      },
      {
        q: "Can I keep debuggable true for my own testing on Play?",
        a: "No. Use internal testing tracks with a proper release build; never ship a debuggable build to any track users can install.",
      },
    ],
  },
  {
    slug: "website-security-headers-cors-guide",
    title: "Website Security Headers and CORS: A Simple Guide for Indie SaaS Founders",
    metaTitle: "Website Security Headers & CORS Guide | CheckMyAPK",
    metaDescription: "CSP, HSTS, X-Frame-Options and CORS decide whether browsers protect your users or expose them. A plain-words guide with fix snippets for indie founders.",
    category: "Web & API",
    owaspRef: "OWASP ASVS",
    publishedAt: "2026-12-24",
    readTime: "5 min read",
    keywords: ["website security headers check", "cors security check", "free website vulnerability scanner"],
    excerpt: "Security headers tell the browser how to protect your users. If they are missing, the browser falls back to permissive defaults — and attackers know it.",
    summaryPoints: ["CSP, HSTS, frame protection, nosniff, referrer policy and cookie flags are the headers that matter most.", "Never reflect any CORS origin back with credentials allowed.", "Fix one header at a time and re-check, because a strict CSP can break your own pages."],
    sections: [
      {
        heading: "The headers that matter most",
        body: ["Security headers are instructions your server sends with every page, telling the browser how to protect your users. If they are missing, the browser falls back to permissive defaults — and attackers know it. These are the ones that matter most for an indie SaaS launch.", "Content-Security-Policy (CSP) — Controls which scripts, styles and frames may load on your pages. A strict CSP is your strongest defence against cross-site scripting (XSS), because injected scripts simply will not run.", "Strict-Transport-Security (HSTS) — Forces browsers to use HTTPS for your site, even if a user types the plain HTTP address. It closes the downgrade attack on public Wi-Fi.", "X-Frame-Options / frame-ancestors — Stops other sites from embedding your pages in a frame, which is how clickjacking tricks users into clicking invisible buttons.", "X-Content-Type-Options: nosniff — Stops browsers from guessing file types, so an uploaded image cannot be treated as a script.", "Referrer-Policy — Limits how much of your URL leaks to other sites when users click outgoing links. URLs often contain tokens and IDs.", "Cookie flags — Session cookies should be HttpOnly (JavaScript cannot read them), Secure (HTTPS only) and SameSite=Lax or Strict (limits cross-site sending)."],
      },
      {
        heading: "CORS and a safe starting point",
        body: ["CORS (Cross-Origin Resource Sharing) decides which other websites may call your API from a browser. The dangerous mistake is reflecting any origin back with credentials allowed — effectively telling browsers \"every site may read my users' data\". Allow only your own domains, and never combine Access-Control-Allow-Origin: * with credentials.", "Example starting point (adjust to your stack, then test): Content-Security-Policy: default-src 'self'; Strict-Transport-Security: max-age=31536000; includeSubDomains; X-Frame-Options: DENY; X-Content-Type-Options: nosniff; Referrer-Policy: strict-origin-when-cross-origin.", "Headers are easy to get subtly wrong, and a CSP that is too strict breaks your own pages. Scan your live site, fix one header at a time, and re-check. CheckMyAPK audits your website and backend together — headers, cookies, CORS and exposed secrets — with copy-paste fixes for your framework. Your first app or website scan is free."],
      },
    ],
    codeDiff: {
      filename: "server headers",
      language: "http",
      before: "Access-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true",
      after: "Content-Security-Policy: default-src 'self'\nStrict-Transport-Security: max-age=31536000; includeSubDomains\nX-Frame-Options: DENY\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin",
      verifyCommand: "curl -sI https://your-site.com | grep -iE \"content-security|strict-transport|x-frame\"",
    },
    faqs: [
      {
        q: "My site already uses HTTPS. Do I still need HSTS?",
        a: "Yes. HTTPS protects the connection once it starts; HSTS stops the browser from ever trying the insecure version first.",
      },
      {
        q: "Will a strict CSP break my analytics and chat widgets?",
        a: "It can, until you allow their domains explicitly. That is the point: you list exactly who may run code on your pages.",
      },
    ],
  },
  {
    slug: "mobsf-vs-online-apk-scanner",
    title: "MobSF vs Online APK Scanners: Which Should a Solo Developer Use?",
    metaTitle: "MobSF vs Online APK Scanner Compared | CheckMyAPK",
    metaDescription: "MobSF is powerful but you must install and host it yourself. Online APK scanners need zero setup. An honest comparison for solo and indie developers.",
    category: "Android APK",
    owaspRef: "OWASP MASVS",
    publishedAt: "2026-12-24",
    readTime: "5 min read",
    keywords: ["mobsf alternative", "online apk scanner", "apk analyzer online"],
    excerpt: "MobSF is a respected open-source analysis tool you host yourself. Online APK scanners run the checks for you in the browser. The right choice depends on your time and how much guidance you want.",
    summaryPoints: ["MobSF goes deepest and keeps your APK on your machine, but you install, host and maintain it.", "Online scanners need zero setup and pair findings with copy-paste fixes, including the backend.", "Many developers use both: online scan for every release, MobSF to dig deeper."],
    sections: [
      {
        heading: "Setup, depth and fix guidance",
        body: ["MobSF (Mobile Security Framework) is a respected open-source tool for analysing Android and iOS apps. Online APK scanners run the checks for you in the browser. Both can find leaked keys, debug builds and risky permissions — the right choice depends on your time, your machine and how much guidance you want after the scan.", "Setup. MobSF must be installed and hosted by you, usually with Docker, and kept updated. That is fine if you already run servers, and heavy if you just want one answer before a release. An online scanner needs no install: upload the APK, get the report.", "Depth. MobSF goes deep: static analysis, dynamic analysis on an emulator or device, and detailed component views. Security researchers love it for that. Online scanners focus on the flaws that hurt indie apps most — secrets, build hygiene, exported components, trackers, and the backend behind the app — and explain each one in plain words.", "Fix guidance. MobSF tells you what it found; turning findings into code changes is on you. CheckMyAPK pairs each finding with a copy-paste fix for your framework, and checks your website and API surface in the same report, because most real breaches live in the backend, not the APK."],
      },
      {
        heading: "Privacy, cost and the honest summary",
        body: ["Privacy. With MobSF, your APK never leaves your machine — the strongest privacy story, and the right choice for client work under strict contracts. With an online scanner, you upload the file to a server, so check what the service says about storage and deletion before uploading anything sensitive.", "Cost. MobSF is free and open source; your cost is setup and maintenance time. Online scanners usually offer a free first scan — CheckMyAPK's free tier covers 1 app or website — with paid plans for repeated scans.", "Honest summary: if you are a security professional or must keep files on your own machine, run MobSF. If you are a solo developer who wants a clear, fix-first report before shipping — including the backend your app talks to — an online scanner gets you there in minutes. Many developers use both: online scan for every release, MobSF when they need to dig deeper."],
      },
    ],
    codeDiff: {
      filename: "release checklist",
      language: "bash",
      before: "# Ship first, check security later",
      after: "# Scan the exact release APK + backend before every upload",
      verifyCommand: "ls -lh app-release.apk",
    },
    faqs: [
      {
        q: "Is MobSF free?",
        a: "Yes, it is open source. You pay with your own time and hosting instead of money.",
      },
      {
        q: "Can an online scanner replace a full security audit?",
        a: "No. It catches the common, known flaws fast, which is the right baseline before release — not a guarantee and not a substitute for a professional audit of a high-risk app.",
      },
    ],
  },
];
