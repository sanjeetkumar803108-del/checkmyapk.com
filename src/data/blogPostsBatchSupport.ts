import type { BlogPost } from './blogPostsApk';

// Batch 2 (Support) — verified 2026-12-24.
// Kept 6 of 8: cleartext error, network security config, Firebase API key,
// IDOR, VirusTotal false positives, WebView security (restored 2026-12-24
// after both members dropped it assuming the other kept it).
// Dropped as duplicates: .env exposed (existing block-exposed-env guide +
// Bola's exposed .env article), JWT mistakes (existing jwt alg-none /
// expiration best-practices guide). FAQ stays as page content via `faqs`
// only; do not add a second FAQPage schema for these posts.
export const SUPPORT_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'cleartext-http-traffic-not-permitted-android-fix',
    title: 'Fix "Cleartext HTTP Traffic Not Permitted" in Android',
    metaTitle: 'Cleartext HTTP Traffic Not Permitted: Fix | CheckMyAPK',
    metaDescription:
      'Android blocks plain HTTP by default. Here is why you see this error, the safe fix using HTTPS, and the risky shortcut to avoid before release.',
    category: 'Android APK',
    owaspRef: 'MASVS-NETWORK-1',
    publishedAt: '2026-12-24',
    readTime: '3 min read',
    keywords: [
      'cleartext HTTP traffic not permitted',
      'cleartext HTTP traffic not permitted Android fix',
      'Android cleartext error fix',
    ],
    excerpt:
      'Android blocks cleartext (plain HTTP) traffic by default for apps targeting Android 9 (API 28) and above. The correct fix is to move the server to HTTPS, not to switch the protection off.',
    summaryPoints: [
      'The error means your app tried an http:// URL and Android refused it — that refusal is protecting your users.',
      'android:usesCleartextTraffic="true" removes the error but allows unencrypted traffic everywhere, including login and payment calls.',
      'Move every endpoint to HTTPS; allow cleartext only for one legacy domain, temporarily, if you truly must.',
    ],
    sections: [
      {
        heading: 'Why you see this error',
        body: [
          'Android blocks cleartext (plain HTTP) traffic by default for apps targeting Android 9 (API 28) and above, because HTTP sends passwords, tokens and personal data readable by anyone on the network. When your app tries an http:// URL, you get the "Cleartext HTTP traffic not permitted" error. The correct fix is to move the server to HTTPS, not to switch the protection off.',
        ],
      },
      {
        heading: 'The risky shortcut to avoid',
        body: [
          'The risky shortcut is adding android:usesCleartextTraffic="true" to your manifest. That makes the error disappear, but it also tells Android to allow unencrypted traffic everywhere in your app, including login and payment calls. Security scanners flag a blanket cleartext allowance as a flaw, and users on public Wi-Fi are the ones exposed.',
        ],
      },
      {
        heading: 'Do this instead',
        body: [],
        bullets: [
          'Put your API and website behind HTTPS with a valid certificate. Most hosts and CDNs issue free certificates automatically.',
          'Change every http:// URL in the app to https://, including image, analytics and third-party endpoints.',
          'If one legacy domain truly cannot do HTTPS yet, allow cleartext only for that single domain in a network security config, and treat it as temporary technical debt with a removal date.',
          'Test the release build, not only debug, because cleartext rules differ by target SDK and build type.',
        ],
      },
      {
        heading: 'Before you upload',
        body: [
          'Before uploading, scan the exact APK you will ship. CheckMyAPK flags cleartext allowances, debuggable builds and leaked keys, and checks your website and API in the same report. Your first app or website scan is free.',
        ],
      },
    ],
    codeDiff: {
      filename: 'app/src/main/AndroidManifest.xml',
      language: 'xml',
      before: `<application
    android:usesCleartextTraffic="true"
    ... >`,
      after: `<!-- Remove the blanket allowance and use https:// URLs.
     If one legacy domain still needs HTTP, scope it in
     res/xml/network_security_config.xml instead: -->
<application
    android:networkSecurityConfig="@xml/network_security_config"
    ... >`,
      verifyCommand:
        'grep -R "usesCleartextTraffic=\\"true\\"" app/src/main || echo "no blanket cleartext allowance"',
    },
    faqs: [
      {
        q: 'Is usesCleartextTraffic true safe for a small app?',
        a: 'No. App size does not change the risk; one intercepted login is enough. Use HTTPS everywhere.',
      },
      {
        q: 'My local development server is HTTP. Must I change it?',
        a: 'For development you can allow cleartext for localhost (and 10.0.2.2 on the emulator) in a debug-only config. Never ship that allowance in the release build.',
      },
    ],
  },
  {
    slug: 'android-network-security-config-certificate-pinning',
    title: 'Android Network Security Config and Certificate Pinning, Simple Guide',
    metaTitle: 'Android Network Security Config Guide | CheckMyAPK',
    metaDescription:
      'A network security config controls cleartext, trust anchors and certificate pinning in your Android app. A plain-words guide with the mistakes to avoid.',
    category: 'Android APK',
    owaspRef: 'MASVS-NETWORK-1 / NETWORK-2',
    publishedAt: '2026-12-24',
    readTime: '3 min read',
    keywords: [
      'android network security config',
      'network_security_config.xml',
      'certificate pinning network security config',
    ],
    excerpt:
      'A network security config is an XML file that tells Android how your app may talk to servers: cleartext, trust anchors, and optionally which certificates to pin.',
    summaryPoints: [
      'It is the safe, narrow alternative to blanket manifest flags: rules can be set per domain.',
      'Keep user-installed certificate trust debug-only; in release it lets a proxy certificate read your traffic.',
      'Pin public keys (SPKI) with a backup pin and a pin-set expiry, or a certificate renewal can lock users out.',
    ],
    sections: [
      {
        heading: 'What a network security config is',
        body: [
          'A network security config is an XML file that tells Android how your app may talk to servers: whether cleartext HTTP is allowed, which certificate authorities to trust, and optionally which exact certificates to pin. It is the safe, narrow alternative to blanket manifest flags. Reference it from the manifest with android:networkSecurityConfig="@xml/network_security_config".',
        ],
      },
      {
        heading: 'What it controls',
        body: [],
        bullets: [
          'Cleartext — Allow or block plain HTTP, per domain instead of for the whole app.',
          'Trust anchors — By default Android trusts system certificate authorities. Adding user-installed certificates in a release build lets anyone with a proxy certificate read your traffic, so keep that debug-only.',
          'Certificate pinning — Your app accepts only specific certificates or public keys for your domain. Even if a rogue or compromised authority issues a fake certificate, the connection fails.',
        ],
      },
      {
        heading: 'Pinning mistakes that lock users out',
        body: [
          'Pinning mistakes that lock users out: pinning a single leaf certificate that expires, forgetting a backup pin, and shipping pins without testing certificate rotation. Pin the public key, include at least one backup pin, and set an expiry date for the pin set so a mistake does not brick the app forever.',
          'Do you need pinning? Banking, health and payment apps usually should. A small content app gains less and risks outages. Either way, HTTPS with proper validation is the non-negotiable baseline, and a TrustAll certificate manager copied from a tutorial silently removes it.',
        ],
      },
      {
        heading: 'Before you upload',
        body: [
          'Scan your release APK to catch cleartext allowances, weak trust settings and leaked keys before users do. CheckMyAPK maps findings to OWASP MASVS v2 with a copy-paste fix for each, and your first app or website scan is free.',
        ],
      },
    ],
    codeDiff: {
      filename: 'app/src/main/res/xml/network_security_config.xml',
      language: 'xml',
      before: `<!-- No config file; manifest instead has: -->
<!-- android:usesCleartextTraffic="true" -->`,
      after: `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <base-config cleartextTrafficPermitted="false" />
    <domain-config cleartextTrafficPermitted="false">
        <domain includeSubdomains="true">api.example.com</domain>
        <pin-set expiration="2027-12-24">
            <!-- Base64 SHA-256 of the public key (SPKI), plus a backup pin -->
            <pin digest="SHA-256">REPLACE_WITH_PRIMARY_SPKI_PIN</pin>
            <pin digest="SHA-256">REPLACE_WITH_BACKUP_SPKI_PIN</pin>
        </pin-set>
    </domain-config>
</network-security-config>`,
      verifyCommand:
        'grep -R "networkSecurityConfig" app/src/main/AndroidManifest.xml && grep -R "cleartextTrafficPermitted" app/src/main/res/xml/network_security_config.xml',
    },
    faqs: [
      {
        q: 'Does certificate pinning stop all man-in-the-middle attacks?',
        a: 'It stops fake-certificate attacks against your domain. It does not fix a compromised device or a vulnerable server.',
      },
      {
        q: 'Can pinning break my app when the certificate renews?',
        a: 'Yes, if you pin the expiring certificate itself. Pin public keys with a backup pin and test rotation before release.',
      },
    ],
  },
  {
    slug: 'firebase-api-key-in-apk-is-it-secret',
    title: 'Is a Firebase API Key in Your APK a Secret? What Actually Protects Your Data',
    metaTitle: 'Is a Firebase API Key in Your APK Secret? | CheckMyAPK',
    metaDescription:
      'A Firebase API key in your APK is an identifier, not a password. What actually protects your data is security rules, App Check and key restrictions.',
    category: 'Cloud & BaaS',
    owaspRef: 'OWASP MASVS v2 — Auth & Storage',
    publishedAt: '2026-12-24',
    readTime: '3 min read',
    keywords: [
      'firebase api key safe to expose',
      'is firebase api key secret',
      'firebase api key in apk',
      'firebase security rules',
    ],
    excerpt:
      'A Firebase API key inside your APK is not, by itself, a secret. It identifies your project; what protects your data is your security rules.',
    summaryPoints: [
      'Anyone can extract the key from the APK in minutes, so security must never depend on hiding it.',
      'Open Firestore or Realtime Database rules are the real danger: key plus project ID is enough to read or delete data.',
      'Require authentication and ownership in rules, add App Check, and restrict the key in Google Cloud console.',
    ],
    sections: [
      {
        heading: 'An identifier, not a password',
        body: [
          'A Firebase API key inside your APK is not, by itself, a secret. It identifies your Firebase project to Google\'s servers, and every installed copy of your app carries it. Anyone can extract it from the APK in minutes, so your security must never depend on hiding it. What protects your data is your security rules.',
          'That does not mean the key needs no care: an unrestricted key can be abused against other Google APIs enabled on the same project, using your quota. Restricting the key (below) still matters.',
        ],
      },
      {
        heading: 'The real danger: open rules',
        body: [
          'The real danger is open rules. If your Firestore or Realtime Database rules allow public read or write, the extracted key plus your project ID is all an attacker needs to download or delete your users\' data. This is one of the most common indie-app breaches, and it needs no hacking skill, just a browser.',
        ],
      },
      {
        heading: 'Protect your project properly',
        body: [],
        bullets: [
          'Write security rules that require authentication and check ownership, for example a user can read only documents where the owner ID matches their auth UID.',
          'Test rules in the Firebase console simulator with both signed-in and signed-out requests before release.',
          'Turn on App Check so only your genuine app can call your backend services. App Check supports your rules; it does not replace authentication or rules.',
          'Restrict the API key in Google Cloud console to the APIs and app signatures that need it.',
          'Never put true secrets, such as service-account keys or payment secret keys, in the app at all. Those belong on your server.',
        ],
      },
      {
        heading: 'The Supabase parallel, and before you upload',
        body: [
          'The same logic applies to Supabase anon keys: the key is public by design, and row level security is the actual lock. Scan your APK before release for true leaked secrets, and check your rules and backend configuration separately — a scanner seeing the Firebase key alone cannot tell whether your rules are open. Your first app or website scan on CheckMyAPK is free.',
        ],
      },
    ],
    codeDiff: {
      filename: 'firestore.rules',
      language: 'javascript',
      before: `match /documents/{docId} {
  allow read, write: if true;
}`,
      after: `match /documents/{docId} {
  allow read, update, delete:
    if request.auth != null
    && resource.data.ownerId == request.auth.uid;
  allow create:
    if request.auth != null
    && request.resource.data.ownerId == request.auth.uid;
}`,
      verifyCommand:
        'firebase emulators:exec --only firestore "echo rules loaded" # then test signed-in vs signed-out in the Rules Playground',
    },
    faqs: [
      {
        q: 'Should I rotate my Firebase API key if it leaked?',
        a: 'The key alone is not a credential, so rotation matters less than fixing open rules and adding restrictions. Rotate if it was paired with real secrets, or if an unrestricted key is being abused against other Google APIs.',
      },
      {
        q: 'Is a Supabase anon key safe in the app?',
        a: 'Yes, when row level security is enabled and policies are correct. Without RLS, it is an open door.',
      },
    ],
  },
  {
    slug: 'idor-broken-access-control-api',
    title: "IDOR and Broken Access Control: The API Bug That Leaks Other Users' Data",
    metaTitle: 'IDOR & Broken Access Control in APIs | CheckMyAPK',
    metaDescription:
      "IDOR lets a logged-in user read other users' data by changing an ID in the URL. Why it happens in indie APIs and how to fix it on the server.",
    category: 'Web & API',
    owaspRef: 'OWASP API1:2023 Broken Object Level Authorization',
    publishedAt: '2026-12-24',
    readTime: '3 min read',
    keywords: [
      'idor vulnerability',
      'broken access control api',
      'broken object level authorization',
    ],
    excerpt:
      'If GET /api/orders/1001 returns your order and changing it to 1002 returns a stranger\'s, your API has broken access control — and the leak is silent.',
    summaryPoints: [
      'Authentication (who are you?) is checked, but authorisation (is this yours?) is not.',
      'Fix it on the server for every endpoint that takes an ID, including downloads, exports and admin actions.',
      'Test with two accounts you own: data created as user A must be unreachable as user B.',
    ],
    sections: [
      {
        heading: 'What IDOR looks like',
        body: [
          'IDOR (Insecure Direct Object Reference) is what happens when your API trusts the ID in the request without checking who is asking. If GET /api/orders/1001 returns your order, and changing it to 1002 returns a stranger\'s order, your API has broken access control. The user is logged in, the request looks normal, and the data leak is silent.',
          'It happens because authentication (who are you?) is checked, but authorisation (is this yours?) is not. AI-generated CRUD code makes this mistake constantly: it fetches by ID because that is the shortest path to a working demo, and the ownership check never gets written.',
        ],
      },
      {
        heading: 'Fix it on the server, every time',
        body: [],
        bullets: [
          'For every endpoint that takes an ID, verify the object belongs to the authenticated user, or that the user has a role allowed to see it.',
          'Derive the user from the session or token, never from a user ID sent by the client.',
          'Return 404 instead of 403 for objects the user cannot access, so attackers cannot even confirm the object exists.',
          'Test with two accounts: create data as user A, then try to read, edit and delete it as user B. Every attempt must fail.',
          'Apply the same check to file downloads, exports, admin actions and WebSocket messages, not only the main API routes.',
        ],
      },
      {
        heading: 'What a scanner can and cannot prove',
        body: [
          'Hiding buttons in the app is not a fix; attackers call the API directly. Be honest about tooling, too: IDOR lives behind login, so an outside scan of your website or APK cannot prove it is absent — only the two-account test on your own accounts can. CheckMyAPK checks your exposed website, API surface and APK in one report so other backend flaws are caught alongside; your first app or website scan is free.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/routes/orders.js',
      language: 'javascript',
      before: `app.get('/api/orders/:id', requireAuth, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
});`,
      after: `app.get('/api/orders/:id', requireAuth, async (req, res) => {
  const order = await Order.findOne({
    _id: req.params.id,
    ownerId: req.user.id, // user from the verified token, not the client
  });
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
});`,
      verifyCommand:
        'curl -s -o /dev/null -w "%{http_code}\\n" -H "Authorization: Bearer $USER_B_TOKEN" https://your-api.example/api/orders/USER_A_ORDER_ID # expect 404, using your own two test accounts',
    },
    faqs: [
      {
        q: 'Are random UUIDs enough to prevent IDOR?',
        a: 'They make guessing harder, but IDs leak through links, logs and other endpoints. Ownership checks are still required.',
      },
      {
        q: 'Does IDOR affect mobile apps too?',
        a: 'Yes. The app is just an API client; if the API does not check ownership, any modified client can read other users\' data.',
      },
    ],
  },
  {
    slug: 'why-virustotal-flags-your-apk',
    title: 'Why VirusTotal Flags Your APK: False Positives and What to Fix Before Release',
    metaTitle: 'Why VirusTotal Flags Your APK | CheckMyAPK',
    metaDescription:
      'A few antivirus engines flagging your APK is often a false positive, but sometimes it points at real problems. How to tell the difference and fix both.',
    category: 'Android APK',
    owaspRef: 'OWASP MASVS v2 — Code Quality',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: [
      'virustotal flags my app',
      'apk false positive',
      'virustotal android false positive',
    ],
    excerpt:
      'A small number of flags from obscure engines is commonly a false positive, especially for new, debug-signed or heavily obfuscated apps.',
    summaryPoints: [
      'Generic "Riskware" or "PUA" names from a few engines differ from specific malware family names from major engines.',
      'Check the obvious causes first: debuggable build, debug signing key, leftover test code, excess permissions and SDKs.',
      'Never add evasion tricks to clear detections — that turns a false positive into genuinely suspicious behaviour.',
    ],
    sections: [
      {
        heading: 'Why new apps get flagged',
        body: [
          'Uploading your APK to VirusTotal and seeing detections is alarming, but a small number of flags from obscure engines is commonly a false positive, especially for new, debug-signed, low-reputation or heavily obfuscated apps. Engines use heuristics, and behaviours like dynamic code loading, accessibility services, SMS permissions or packed code look similar to malware techniques.',
        ],
      },
      {
        heading: 'Work through it calmly',
        body: [],
        bullets: [
          'Look at which engines flag it and what they call it. Generic names like "Riskware" or "PUA" from a few engines differ from specific malware family names from major engines.',
          'Check the obvious causes: a debuggable build, a debug signing key, leftover test code, aggressive ad or analytics SDKs, and permissions your app does not need.',
          'Remove unused permissions and SDKs. Every permission is both a Play review question and a heuristic signal.',
          'Sign the release build with your proper release key and keep the same key across updates; reputation builds with consistent signing.',
          'If it is a false positive, submit the file to the flagging vendor\'s false-positive portal with your package name and signing details.',
          'Never "fix" detections by adding evasion tricks. That converts a false positive into genuinely suspicious behaviour.',
        ],
      },
      {
        heading: 'What VirusTotal does not tell you',
        body: [
          'Remember what VirusTotal is: a reputation check across many engines, not a developer audit. It will not tell you about leaked API keys, open databases or cleartext traffic. For that, scan the APK and its backend together. CheckMyAPK explains each finding in plain words with a copy-paste fix, and your first app or website scan is free.',
        ],
      },
    ],
    codeDiff: {
      filename: 'app/src/main/AndroidManifest.xml',
      language: 'xml',
      before: `<application android:debuggable="true" ... >
    <!-- leftover permissions the app no longer uses -->
    <uses-permission android:name="android.permission.READ_SMS" />
    <uses-permission android:name="android.permission.RECEIVE_SMS" />`,
      after: `<!-- Release build: no debuggable flag (defaults to false),
     signed with your release key, only permissions you use -->
<application ... >`,
      verifyCommand:
        'apksigner verify --print-certs app-release.apk && aapt2 dump permissions app-release.apk',
    },
    faqs: [
      {
        q: 'How many VirusTotal detections should worry me?',
        a: 'Any detection from a major engine with a specific malware name deserves investigation. A couple of generic heuristic flags on a new app are usually false positives, but verify the causes above.',
      },
      {
        q: 'Will Play Protect block my app if VirusTotal flags it?',
        a: "Not automatically; Play Protect uses Google's own signals. Still, fix real issues like debug builds and excess permissions before release.",
      },
    ],
  },
  {
    slug: 'android-webview-security-guide',
    title: 'Android WebView Security: JavaScript Interfaces, Deep Links and File Access',
    metaTitle: 'Android WebView Security Guide | CheckMyAPK',
    metaDescription:
      "A WebView with a JavaScript bridge and unvalidated URLs can hand your app's powers to any website. The settings and checks that keep it safe.",
    category: 'Android APK',
    owaspRef: 'MASVS-PLATFORM-2',
    publishedAt: '2026-12-24',
    readTime: '3 min read',
    keywords: [
      'android webview security',
      'webview javascript interface',
      'addJavascriptInterface security',
      'webview setAllowFileAccess',
    ],
    excerpt:
      'A WebView embeds web content inside your app, and a JavaScript interface lets that web content call native Android code. If an attacker-controlled page loads, it may gain whatever your bridge exposes.',
    summaryPoints: [
      'Only load URLs you control: validate the exact HTTPS host before loading, including URLs from deep links, notifications and QR codes.',
      'Every bridge method is callable by any script in the page, including injected ads and compromised third-party content — expose the smallest interface possible.',
      'Turn JavaScript off if the content does not need it, and disable file and content access unless you truly need them.',
    ],
    sections: [
      {
        heading: 'Why a WebView bridge is dangerous',
        body: [
          "A WebView embeds web content inside your app, and a JavaScript interface lets that web content call native Android code. Together they are powerful and dangerous: if an attacker-controlled page loads in your WebView, it may gain access to whatever your bridge exposes, from tokens to file access.",
        ],
      },
      {
        heading: 'Keep WebViews safe',
        body: [],
        bullets: [
          'Only load URLs you control. Validate every URL before loading — scheme must be https and the host must exactly match your allowlist — and never load arbitrary URLs from deep links, notifications or QR codes without checking. Check redirects too, not only the first URL.',
          'Expose the smallest possible JavaScript interface. Every method you add is callable by any script in the page, including injected ads and compromised third-party content. Only methods annotated with @JavascriptInterface are exposed on modern Android, so annotate deliberately, never expose tokens or file access through the bridge, and remove the bridge (removeJavascriptInterface) before loading any page you do not fully control.',
          'Disable file access unless you truly need it: setAllowFileAccess(false) and setAllowContentAccess(false) stop web content from reading local files and content providers. Keep setAllowFileAccessFromFileURLs(false) and setAllowUniversalAccessFromFileURLs(false) as well — they are deprecated and default to false on newer Android, but setting them explicitly protects older versions and makes the intent clear to scanners.',
          'Turn JavaScript off entirely if the content does not need it: setJavaScriptEnabled(false) is the default, so only enable it for pages that genuinely require it, and block mixed content so an HTTPS page cannot pull in plain-HTTP scripts.',
          'Validate deep links. An exported activity that opens a WebView with a URL from the intent lets other apps and websites drive your WebView. Keep the activity non-exported if possible, and if it must accept links, apply the same HTTPS host allowlist before loading.',
          'Keep WebView updated through the system component, and test on older Android versions your users still run, where defaults and bridge behaviour differ.',
        ],
      },
      {
        heading: 'Before you upload',
        body: [
          'Hybrid apps built with AI tools often enable every WebView setting to make things work, then ship that way. Scan your release APK for exported components, risky WebView settings and leaked keys before publishing. CheckMyAPK gives a plain-words fix for each finding, and your first app or website scan is free.',
        ],
      },
    ],
    codeDiff: {
      filename: 'app/src/main/java/com/example/WebViewActivity.kt',
      language: 'kotlin',
      before: `webView.settings.javaScriptEnabled = true
webView.settings.allowFileAccess = true
webView.settings.allowUniversalAccessFromFileURLs = true
webView.addJavascriptInterface(AppBridge(), "Android")
// Any app or website can drive this WebView via a deep link:
webView.loadUrl(intent.dataString ?: "https://example.com")`,
      after: `// 1) Only ever load your own HTTPS hosts — deep link or not.
val allowedHosts = setOf("example.com", "www.example.com")
fun isAllowed(url: String): Boolean {
    val uri = Uri.parse(url)
    return uri.scheme == "https" && uri.userInfo == null &&
        uri.host in allowedHosts
}

// 2) JavaScript only if the page truly needs it; no file/content access.
webView.settings.apply {
    javaScriptEnabled = true // set false (the default) for static content
    allowFileAccess = false
    allowContentAccess = false
    @Suppress("DEPRECATION")
    allowFileAccessFromFileURLs = false
    @Suppress("DEPRECATION")
    allowUniversalAccessFromFileURLs = false
    mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
}

// 3) Smallest bridge possible: only @JavascriptInterface methods are
//    callable from the page, so never expose tokens or file access.
//    Remove it before loading anything you do not fully control:
//    webView.removeJavascriptInterface("Android")
webView.addJavascriptInterface(AppBridge(), "Android")

// 4) Validate the deep-link URL, and every navigation/redirect.
webView.webViewClient = object : WebViewClient() {
    override fun shouldOverrideUrlLoading(
        view: WebView, request: WebResourceRequest
    ): Boolean = !isAllowed(request.url.toString()) // true = block
}
val startUrl = intent.dataString ?: "https://example.com"
if (isAllowed(startUrl)) webView.loadUrl(startUrl)`,
      verifyCommand:
        'grep -Rn "allowFileAccess = true\\|allowUniversalAccessFromFileURLs = true\\|setAllowFileAccess(true)" app/src/main || echo "no risky WebView file access"; grep -Rn "addJavascriptInterface" app/src/main',
    },
    faqs: [
      {
        q: 'Is loading my own website in a WebView safe?',
        a: 'Safer, but still validate URLs and redirects, because an open redirect or compromised page can take the WebView elsewhere.',
      },
      {
        q: 'Should I use Chrome Custom Tabs instead?',
        a: "For external links, yes. Custom Tabs keep web content in the browser's security boundary instead of inside your app.",
      },
    ],
  },
];
