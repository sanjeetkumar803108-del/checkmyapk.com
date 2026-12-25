import type { BlogPost } from './blogPostsApk';

// Batch (MedicalEditz) — verified 2026-12-24.
// Kept 5 of 6: API checklist (umbrella intent, distinct from the IDOR/JWT
// deep-dives), CORS error fix (error-troubleshooting intent, distinct from
// the dynamic origin-reflection vulnerability guide and the headers+CORS
// guide), security headers checker (checker/rollout intent, distinct from
// the framework add-headers guide), SSRF, webhook security.
// Dropped as duplicate: hardcoded-api-keys-in-app-leaked — same APK
// find-and-rotate intent as existing leaked-api-keys-in-apk-find-and-fix and
// check-android-apk-for-leaked-api-keys; the "which keys are safe to ship"
// part is already covered by the Firebase-key articles, and hiding keys in
// web apps is Donggu's article in this merge.
// Fixes applied: CORS wildcard+credentials nuance (browsers reject that
// combination; the real danger is reflecting arbitrary origins), HSTS
// first-visit wording (protects after the first HTTPS visit; preload covers
// the first), webhook timingSafeEqual length check, CTAs state the real
// free plan (1 free app/website scan). FAQ stays as page content via
// `faqs` only; do not add a second FAQPage schema for these posts.
export const MEDICALEDITZ_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'api-security-checklist-owasp-top-10',
    title: 'API Security Checklist: OWASP API Top 10 Explained for Developers',
    metaTitle: 'API Security Checklist: OWASP API Top 10 | CheckMyAPK',
    metaDescription:
      'Use this API security checklist based on the OWASP API Security Top 10 to test authorization, authentication, rate limits, SSRF and more before you launch.',
    category: 'Web & API',
    owaspRef: 'OWASP API Security Top 10 (2023)',
    publishedAt: '2026-12-24',
    readTime: '5 min read',
    keywords: [
      'api security checklist',
      'owasp api security top 10',
      'api security best practices',
      'how to secure an api',
    ],
    excerpt:
      'Most APIs are not hacked through exotic bugs — one user opens another user\'s record by changing an ID, a login has no rate limit, or an admin endpoint forgets to check who is calling it. This checklist turns each OWASP API Top 10 risk into a quick test and a fix.',
    summaryPoints: [
      'Broken authorization is the first thing to test: can User A read or change User B\'s data, and can a normal user call admin endpoints?',
      'Only test APIs you own, ideally on staging, with two normal test accounts and one admin account if your app has roles.',
      'Rate limits, exact CORS allowlists, security headers and SSRF checks close most of the remaining Top 10 risks.',
    ],
    sections: [
      {
        heading: 'How to use this checklist',
        body: [
          'Most APIs do not get hacked through exotic bugs. They get hacked because one user can open another user\'s record by changing an ID, a login has no rate limit, or an admin endpoint forgets to check who is calling it. The OWASP API Security Top 10 lists the ten failure types that show up again and again. This checklist turns each into a quick test and a fix. Only test APIs you own, ideally on staging, with two normal test accounts and one admin account if your app has roles.',
        ],
      },
      {
        heading: '1. Broken Object Level Authorization',
        body: [
          'User A changes an order ID in the URL and sees User B\'s order because the server checked login, not ownership. Test with A\'s token against B\'s record. Fix: filter every query by owner and ID together, and return 404 or 403 when it is not theirs.',
        ],
      },
      {
        heading: '2. Broken Authentication',
        body: [
          'Weak passwords, no lockout, long-lived tokens and reset flows that reveal whether an account exists. Test repeated wrong logins and reuse of an old token after logout. Fix: per-account and per-IP login limits, scrypt/bcrypt/argon2 password hashing, short-lived tokens, and session invalidation on password change.',
        ],
      },
      {
        heading: '3. Broken Object Property Level Authorization',
        body: [
          'The API returns fields users should not see, or accepts fields they should not set. Test by adding a role or plan field to a profile update. Fix: allowlist fields in and out; never bind request bodies directly to database records.',
        ],
      },
      {
        heading: '4. Unrestricted Resource Consumption',
        body: [
          'No limits on rate, body size, file size or page size lets one user burn your server or your AI bill. Test huge pages, oversized uploads and bursts of expensive requests. Fix: per-plan rate limits, upload caps checked before buffering, pagination limits and job timeouts.',
        ],
      },
      {
        heading: '5. Broken Function Level Authorization',
        body: [
          'A normal user calls an admin endpoint because the frontend hid the button but the backend never checked the role. Test admin URLs with a normal token. Fix: deny by default and check roles on the server for every endpoint.',
        ],
      },
      {
        heading: '6. Unrestricted Access to Sensitive Business Flows',
        body: [
          'Signup, checkout and coupon flows get automated. Fix with rate limits, email verification, CAPTCHA on abuse signals and per-account limits where abuse pays.',
        ],
      },
      {
        heading: '7. Server-Side Request Forgery',
        body: [
          'Your API fetches a user-supplied URL pointing at localhost or a cloud metadata address. Fix: http/https and standard ports only, resolve and block private IPs, re-check redirects, never forward credentials cross-origin.',
        ],
      },
      {
        heading: '8. Security Misconfiguration',
        body: [
          'Missing headers, permissive CORS and verbose errors. Fix with CSP, HSTS, nosniff, an exact CORS allowlist and generic client errors.',
        ],
      },
      {
        heading: '9. Improper Inventory Management',
        body: [
          'Old versions and staging hosts stay live with old bugs. Retire them or protect them like production, and keep an inventory you review.',
        ],
      },
      {
        heading: '10. Unsafe Consumption of APIs',
        body: [
          'Third-party data is trusted without validation. Validate it like user input, with timeouts and size caps.',
        ],
      },
      {
        heading: 'Where to start',
        body: [
          'Run the two-account authorization test first, then limits, headers and outbound URLs. For a fast outside view of leaked keys, missing headers and CORS problems on your site, run a scan on CheckMyAPK — your first app or website scan is free — and fix what it finds.',
        ],
      },
    ],
    codeDiff: {
      filename: 'routes/orders.js',
      language: 'javascript',
      before: `// Login checked, ownership not checked:
const order = await db.orders.findById(req.params.id);
res.json(order);`,
      after: `// Owner and ID checked together; 404 hides other users' records:
const order = await db.orders.findOne({
  _id: req.params.id,
  ownerId: req.user.id,
});
if (!order) return res.status(404).json({ error: 'Not found' });
res.json(order);`,
      verifyCommand:
        "curl -H \"Authorization: Bearer <user-A-token>\" https://staging.example.com/api/orders/<user-B-order-id>  # expect 404",
    },
    faqs: [
      {
        q: 'What is the OWASP API Security Top 10?',
        a: 'A list by the OWASP Foundation of the ten most critical security risks for APIs, covering authorization, authentication, resource consumption, SSRF, misconfiguration and more.',
      },
      {
        q: 'Which API flaw should I fix first?',
        a: 'Broken authorization. Test whether one logged-in user can read or change another user\'s data, and whether normal users can call admin endpoints.',
      },
      {
        q: 'How do I test my API safely?',
        a: 'Use staging and test accounts you own, never real customer data or APIs you do not have permission to test.',
      },
    ],
  },
  {
    slug: 'how-to-fix-cors-error-safely',
    title: 'How to Fix CORS Errors Without Opening Your API to Everyone',
    metaTitle: 'How to Fix CORS Errors Safely | CheckMyAPK',
    metaDescription:
      'Fix CORS errors the safe way: exact origin allowlists, credentials rules, preflight handling and the wildcard mistakes that expose authenticated APIs.',
    category: 'Web & API',
    owaspRef: 'OWASP API8:2023 Security Misconfiguration',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: [
      'how to fix cors error',
      'cors misconfiguration',
      'access-control-allow-origin',
      'cors policy blocked',
    ],
    excerpt:
      'Your API works in Postman, then the browser blocks it with a CORS error. The fastest copied fix — allow every origin — makes the error disappear and quietly opens your authenticated API to any website. Here is the safe fix.',
    summaryPoints: [
      'CORS is a browser rule, not a server lock: it decides which origins may read a response, while authentication and authorization stop direct attackers.',
      'Reflecting back whatever Origin arrives, with credentials allowed, lets any site read responses using your logged-in user\'s cookies.',
      'The safe fix is an exact server-side allowlist of your real frontend origins, echoed back one at a time with Vary: Origin.',
    ],
    sections: [
      {
        heading: 'What CORS actually is',
        body: [
          'Every frontend developer has seen it: the API works in Postman, then the browser blocks it with a CORS error. The fastest fix people copy from forums is allowing every origin. That makes the error disappear and quietly opens your authenticated API to any website. Here is how to fix CORS properly.',
          'CORS is a browser rule, not a server lock. When JavaScript on one origin calls an API on another, the browser checks whether the API\'s response headers allow that origin to read the result. Tools like Postman and curl ignore CORS, which is why the same request works there. CORS also does not stop attackers calling your API directly; authentication and authorization do that.',
        ],
      },
      {
        heading: 'The error, translated',
        body: [
          '"Access to fetch has been blocked by CORS policy: No Access-Control-Allow-Origin header" means your API did not tell the browser that this origin may read the response. Either the header is missing, the origin is not on your list, or a preflight request failed before the real request was sent.',
        ],
      },
      {
        heading: 'The dangerous quick fix',
        body: [
          'Setting Access-Control-Allow-Origin to a wildcard (*) only works for fully public data: browsers reject the wildcard on credentialed requests, so developers then switch to reflecting back whatever Origin header arrives, with credentials allowed — and that is the real misconfiguration. Any site can then read responses using your logged-in user\'s cookies. If your API returns private data, never reflect arbitrary origins.',
        ],
      },
      {
        heading: 'The safe fix: an exact allowlist',
        body: [
          'Keep a server-side list of your real frontend origins, scheme and port included. If the incoming Origin matches the list exactly, echo that one origin back, set Vary: Origin so caches do not mix responses, and only then allow credentials. Example shape: allowedOrigins = ["https://app.example.com", "https://www.example.com"]. If the request origin is in the list, respond with that origin and Access-Control-Allow-Credentials: true. Otherwise send no CORS headers and let the browser block it.',
        ],
      },
      {
        heading: 'Preflight requests',
        body: [
          'Requests with custom headers, JSON bodies or methods like PUT and DELETE trigger a preflight OPTIONS request first. Your server must answer it with the allowed origin, methods and headers, or the real request never happens. Let preflight pass without auth; it carries no credentials and no body.',
        ],
      },
      {
        heading: 'Common traps',
        body: [],
        bullets: [
          'Localhost ports are different origins, so add your exact dev origin in development only, never in production.',
          'A trailing slash in your allowlist entry will never match a real Origin header.',
          'Wildcard subdomains need careful matching.',
          'Cookies also need Secure, HttpOnly and a SameSite setting that matches your cross-site needs.',
        ],
      },
      {
        heading: 'How to test your fix',
        body: [
          'Send a request with a made-up Origin header and read the response. If your API echoes the fake origin and allows credentials, it trusts any site and needs fixing today. Then test with your real frontend origin to confirm legitimate calls still work.',
          'Want to know what your live site is really sending? Run it through CheckMyAPK\'s website scan — your first app or website scan is free — to check CORS, security headers and cookie flags from the outside, the same way a browser sees them.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/cors.js',
      language: 'javascript',
      before: `// Reflects ANY origin with credentials — every site is trusted:
app.use(cors({ origin: true, credentials: true }));`,
      after: `const allowedOrigins = [
  'https://app.example.com',
  'https://www.example.com',
];
app.use(cors({
  origin(origin, callback) {
    // Exact match only; no Origin (curl/Postman) is not a browser read.
    callback(null, !origin || allowedOrigins.includes(origin));
  },
  credentials: true,
}));`,
      verifyCommand:
        'curl -i -H "Origin: https://evil.example" https://api.example.com/me  # must NOT echo the fake origin',
    },
    faqs: [
      {
        q: 'Why does my API work in Postman but fail in the browser?',
        a: 'Postman and curl do not enforce CORS; browsers do. The API must return CORS headers allowing your frontend origin.',
      },
      {
        q: 'Is Access-Control-Allow-Origin: * safe?',
        a: 'Only for fully public data without credentials. With private data or cookies, use an exact origin allowlist.',
      },
      {
        q: 'What is a CORS preflight request?',
        a: 'An automatic OPTIONS request the browser sends before certain cross-origin requests to check allowed origin, methods and headers.',
      },
    ],
  },
  {
    slug: 'security-headers-checker-csp-hsts',
    title: 'Security Headers Checker: CSP, HSTS and X-Frame-Options Explained and Fixed',
    metaTitle: 'Security Headers Checker: CSP & HSTS | CheckMyAPK',
    metaDescription:
      'Check your security headers and fix what is missing: CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy and cookie flags, with safe rollout steps.',
    category: 'Web & API',
    owaspRef: 'OWASP API8:2023 Security Misconfiguration',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: [
      'security headers checker',
      'content security policy',
      'hsts header',
      'x-frame-options',
      'missing security headers',
    ],
    excerpt:
      'Security headers are plain key-value strings in your HTTP responses, yet one config block closes whole classes of attacks: clickjacking, protocol downgrade, MIME sniffing and much of the damage from cross-site scripting.',
    summaryPoints: [
      'HSTS, CSP, frame-ancestors or X-Frame-Options, X-Content-Type-Options and Referrer-Policy cover the biggest risks.',
      'Roll CSP out in report-only mode first, and raise HSTS max-age in steps, so you do not break your own site.',
      'Audit the real response, not your config — proxies and CDNs can drop or rewrite headers.',
    ],
    sections: [
      {
        heading: 'Why headers are the cheapest protection you will ship',
        body: [
          'Security headers are the cheapest protection you will ever ship. They are plain key-value strings in your HTTP responses, yet one config block closes whole classes of attacks: clickjacking, protocol downgrade, MIME sniffing and much of the damage from cross-site scripting. Here is what each header does, what value to send, and how to roll them out without breaking your site.',
        ],
      },
      {
        heading: 'Content-Security-Policy (CSP)',
        body: [
          'CSP tells the browser which sources may load scripts, styles, images and frames on your pages. A strong starting point is default-src \'self\', object-src \'none\', base-uri \'self\' and frame-ancestors \'none\'. Avoid unsafe-inline and unsafe-eval in script-src; use nonces or hashes for inline scripts you truly need. Roll CSP out in report-only mode first, read the violation reports, fix what breaks, then enforce it.',
        ],
      },
      {
        heading: 'Strict-Transport-Security (HSTS)',
        body: [
          'HSTS forces browsers to use HTTPS for your domain after the first HTTPS visit, stopping downgrade attacks on later visits; only the preload list covers the very first visit. Start with a short max-age while testing, then raise it to 31536000 (one year). Add includeSubDomains only when every subdomain serves valid HTTPS, and preload only when you accept the long-term commitment.',
        ],
      },
      {
        heading: 'X-Frame-Options and frame-ancestors',
        body: [
          'These stop your pages being loaded inside an attacker\'s iframe for clickjacking. Send frame-ancestors \'none\' in CSP, or \'self\' if your own pages frame each other, and keep X-Frame-Options: DENY for older browsers.',
        ],
      },
      {
        heading: 'X-Content-Type-Options',
        body: [
          'One value: nosniff. It stops browsers guessing a file\'s type and running a text upload as JavaScript.',
        ],
      },
      {
        heading: 'Referrer-Policy',
        body: [
          'strict-origin-when-cross-origin sends only your origin to other sites, never full paths or query strings that might contain tokens.',
        ],
      },
      {
        heading: 'Permissions-Policy',
        body: [
          'Turn off browser features you do not use, such as camera, microphone and geolocation, so injected content cannot request them either.',
        ],
      },
      {
        heading: 'Cookie flags',
        body: [
          'Session cookies need Secure, HttpOnly and SameSite=Lax or Strict. HttpOnly keeps JavaScript from reading the session, Secure keeps it on HTTPS, and SameSite blunts cross-site request forgery.',
        ],
      },
      {
        heading: 'A safe rollout order',
        body: [
          'Start with headers that rarely break anything: nosniff, Referrer-Policy and frame-ancestors. Add HSTS in steps. Add CSP last, in report-only mode, because it is the most likely to block something you need. Check headers on both a page route and an API route, since different layers often set them, and audit the real response rather than your config, because proxies and CDNs can drop or rewrite headers.',
        ],
      },
      {
        heading: 'What headers cannot do',
        body: [
          'Headers reduce impact; they do not fix broken authorization, injection flaws or leaked secrets. Treat them as the last line, not the only line.',
          'Not sure what your site sends today? Run it through CheckMyAPK\'s website scan — your first app or website scan is free — to check your CSP, HSTS, CORS and cookie flags from the outside and get fix guidance for whatever is missing.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/headers.js',
      language: 'javascript',
      before: `// No security headers: pages can be framed, MIME-sniffed,
// and downgraded to HTTP.`,
      after: `app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'");
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});`,
      verifyCommand: 'curl -sI https://example.com | grep -iE "content-security|strict-transport|x-frame|x-content|referrer|permissions"',
    },
    faqs: [
      {
        q: 'Which security headers matter most?',
        a: 'HSTS, CSP, frame-ancestors or X-Frame-Options, X-Content-Type-Options and Referrer-Policy cover the biggest risks.',
      },
      {
        q: 'Will CSP break my site?',
        a: 'It can if rolled out blindly. Start with Content-Security-Policy-Report-Only, fix violations, then enforce.',
      },
      {
        q: 'How long should HSTS max-age be?',
        a: 'Build up to 31536000 (one year). Add includeSubDomains only when all subdomains support HTTPS.',
      },
    ],
  },
  {
    slug: 'ssrf-prevention-server-side-request-forgery',
    title: 'SSRF Explained: How Attackers Make Your Server Fetch Internal URLs',
    metaTitle: 'SSRF Prevention: Block Internal URLs | CheckMyAPK',
    metaDescription:
      'SSRF lets attackers use your server as a proxy into internal systems. Learn the redirect and DNS rebinding bypasses and how to prevent SSRF properly.',
    category: 'Web & API',
    owaspRef: 'OWASP API7:2023 Server Side Request Forgery',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: [
      'ssrf prevention',
      'server side request forgery',
      'ssrf attack example',
      'block private ip ssrf',
    ],
    excerpt:
      'Server-Side Request Forgery happens when your server fetches a URL a user supplied and the user points it at localhost admin panels, internal databases, or the cloud metadata service that hands out credentials.',
    summaryPoints: [
      'Blocking the string "localhost" is not SSRF protection: redirects, DNS rebinding and alternate address forms bypass string blocklists.',
      'Validate the resolved IP at connect time and re-validate every redirect hop with the same rules.',
      'Allow only http/https on ports 80/443, reject embedded credentials, and never forward auth headers to a fetched URL.',
    ],
    sections: [
      {
        heading: 'What SSRF is',
        body: [
          'Server-Side Request Forgery happens when your server fetches a URL a user supplied, and the user points it somewhere it should never go: localhost admin panels, internal databases, or the cloud metadata service that hands out credentials. Your server makes the request from inside your network, with your network\'s trust. That is what makes SSRF dangerous.',
        ],
      },
      {
        heading: 'Where SSRF hides',
        body: [
          'Any feature that fetches a user URL: link previews, image import, webhook callbacks, PDF generators, feed readers, website scanners and "test this endpoint" tools. If a user controls the URL, you have an SSRF surface.',
        ],
      },
      {
        heading: 'The obvious attacks',
        body: [
          'Direct internal addresses like localhost, 127.0.0.1, 10.x, 192.168.x and the metadata address 169.254.169.254. Most teams block these strings and think they are done. They are not.',
        ],
      },
      {
        heading: 'Bypass 1: redirects',
        body: [
          'The attacker gives you a public URL that passes your check, then it redirects to an internal address. If your HTTP client follows redirects automatically without re-checking each hop, your check was theatre. Fix: follow redirects manually, validate every hop with the same rules, cap the number of hops, and strip credentials when the origin changes.',
        ],
      },
      {
        heading: 'Bypass 2: DNS rebinding',
        body: [
          'You resolve the hostname, see a public IP, approve it. Then the HTTP client resolves it again at connect time and the attacker\'s DNS now answers with a private IP. Fix: validate the resolved IP at connect time, or pin the validated IP for the connection while keeping TLS hostname verification intact.',
        ],
      },
      {
        heading: 'Bypass 3: address tricks',
        body: [
          'IPv4-mapped IPv6 forms, alternate number encodings, URL credentials that disguise the real host, and non-standard ports that reach internal services. Fix: parse the URL properly, allow only http and https on ports 80 and 443, reject embedded credentials, and check the final resolved address against private, loopback, link-local and reserved ranges, including mapped IPv6.',
        ],
      },
      {
        heading: 'The rest of the defence',
        body: [],
        bullets: [
          'Prefer an allowlist of hosts when your feature only needs known destinations.',
          'Never forward a user\'s auth header or cookie to a fetched URL, and never disable TLS verification to make a fetch succeed.',
          'Cap response size and time so a fetched URL cannot exhaust memory.',
          'Rate-limit fetches per user and per target.',
          'Log the destination host, not full URLs with credentials.',
        ],
      },
      {
        heading: 'A quick self-test',
        body: [
          'On your own staging system, submit internal addresses, a public URL that redirects internally, and a hostname resolving to a private IP to every URL-fetching feature. All three must be rejected, and no internal request should be made.',
          'CheckMyAPK\'s website scan checks how your site and API handle exposed surfaces from the outside — your first app or website scan is free. Then apply the SSRF rules above to every place your server fetches a URL.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/safeFetch.js',
      language: 'javascript',
      before: `// Fetches anything the user sends, redirects included:
const res = await fetch(req.body.url);`,
      after: `async function safeFetch(rawUrl) {
  let url = new URL(rawUrl);
  for (let hop = 0; hop <= 3; hop++) {
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Bad scheme');
    if (url.username || url.password) throw new Error('Credentials in URL');
    if (url.port && !['80', '443'].includes(url.port)) throw new Error('Bad port');
    // Resolve ALL addresses and reject private/loopback/link-local/
    // reserved ranges (incl. IPv4-mapped IPv6) before connecting;
    // validate again at connect time to stop DNS rebinding.
    await assertPublicHost(url.hostname);
    const res = await fetch(url, { redirect: 'manual' });
    if (res.status < 300 || res.status >= 400) return res;
    url = new URL(res.headers.get('location'), url); // re-validate next hop
  }
  throw new Error('Too many redirects');
}`,
      verifyCommand:
        'curl -X POST https://staging.example.com/api/preview -d \'{"url":"http://169.254.169.254/latest/meta-data/"}\'  # expect rejection, no internal request',
    },
    faqs: [
      {
        q: 'What is SSRF in simple words?',
        a: 'An attacker tricks your server into requesting internal URLs it should never reach, using your server as a proxy.',
      },
      {
        q: 'Is blocking localhost enough to prevent SSRF?',
        a: 'No. Redirects, DNS rebinding and alternate address forms bypass string blocklists. Validate resolved IPs and every redirect hop.',
      },
      {
        q: 'Which features are most at risk?',
        a: 'Link previews, URL importers, webhooks, PDF generators and any tool that fetches a user-supplied URL.',
      },
    ],
  },
  {
    slug: 'webhook-security-signature-verification',
    title: 'Webhook Security: Verify Signatures, Stop Replays, and Rate-Limit Safely',
    metaTitle: 'Webhook Signature Verification Guide | CheckMyAPK',
    metaDescription:
      'Secure your webhooks with HMAC signature verification on the raw body, timestamp replay windows, idempotency and rate limits. Payment webhook examples included.',
    category: 'Web & API',
    owaspRef: 'OWASP API2:2023 Broken Authentication',
    publishedAt: '2026-12-24',
    readTime: '4 min read',
    keywords: [
      'webhook signature verification',
      'webhook security best practices',
      'hmac sha256 webhook',
      'webhook replay attack',
    ],
    excerpt:
      'A webhook URL is public, so anyone can POST to it. Without verification, an attacker can send a fake "payment succeeded" event and unlock your paid plan for free.',
    summaryPoints: [
      'Verify the HMAC signature against the raw request body bytes, before JSON parsing, with a constant-time comparison.',
      'Reject events outside a small timestamp window and deduplicate by event ID to stop replays and double-processing.',
      'Decide plan or entitlement from your own server-side product mapping, never from metadata in the payload.',
    ],
    sections: [
      {
        heading: 'Why webhook URLs need proof',
        body: [
          'A webhook is an HTTP callback: a provider like a payment gateway pushes an event to a URL you registered. That URL is public, so anyone can POST to it. Without verification, an attacker can send a fake "payment succeeded" event and unlock your paid plan for free. Webhook security is how you prove an event is genuine, fresh and processed exactly once.',
        ],
      },
      {
        heading: '1. Verify the signature, every time',
        body: [
          'Providers sign deliveries with a shared secret using HMAC-SHA256. You recompute the signature and compare. Two details decide whether this works. First, verify against the raw request body bytes, before your framework parses JSON, because re-serialising changes whitespace and field order and breaks the signature. Second, compare with a constant-time function such as crypto.timingSafeEqual, never plain equality, which leaks how many characters matched. Use the provider\'s own verification library when one exists, and follow its exact signed format; some sign the body only, others sign timestamp plus body. Example flow in Express: register the webhook route with a raw body parser, read the signature header, verify it with your webhook secret, and only then parse the JSON and act.',
        ],
      },
      {
        heading: '2. Stop replay attacks',
        body: [
          'A captured genuine delivery can be resent later. Providers include a timestamp in the signed content; reject events outside a small window, commonly five minutes. Store processed event IDs and treat a repeat as a duplicate, not a new event.',
        ],
      },
      {
        heading: '3. Make processing idempotent',
        body: [
          'Providers retry deliveries, so the same event will arrive more than once in normal operation. Design handlers so processing an event twice has the same result as once: check the event ID first, apply changes transactionally, and decide plan or entitlement from your own server-side product mapping, never from metadata in the payload that a buyer could influence.',
        ],
      },
      {
        heading: '4. Rate-limit and cap size',
        body: [
          'Even with signatures, flood protection matters. Rate-limit the endpoint, cap payload size, answer quickly with 200 and do heavy work asynchronously, and return 429 with Retry-After when limits are hit.',
        ],
      },
      {
        heading: '5. Protect the secret and the endpoint',
        body: [
          'Require HTTPS, keep one signing secret per webhook in a secrets manager or environment variable, never log it, and rotate it immediately if it leaks. Validate the payload structure even after the signature passes; a valid signature proves origin, not that every field is safe to trust blindly.',
        ],
      },
      {
        heading: 'Webhook security checklist',
        body: [
          'Building a paid product on webhooks? Scan your website and API surface with CheckMyAPK — your first app or website scan is free — to catch exposed endpoints, missing headers and leaked keys around your billing flow, then lock the webhooks down with the checklist below.',
        ],
        bullets: [
          'Raw body HMAC verification with timing-safe compare.',
          'Timestamp window.',
          'Event ID deduplication.',
          'Idempotent handlers.',
          'Entitlement from server-side mapping, with subscription expiry checked.',
          'Rate limits and size caps.',
          'HTTPS only, secret stored safely.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/webhooks.js',
      language: 'javascript',
      before: `// Trusts anyone who POSTs "payment succeeded":
app.post('/webhook', express.json(), (req, res) => {
  if (req.body.type === 'payment.succeeded') unlockPlan(req.body.userId);
  res.sendStatus(200);
});`,
      after: `const crypto = require('crypto');
// Raw body first — signature covers the exact bytes received:
app.post('/webhook', express.raw({ type: 'application/json', limit: '256kb' }), (req, res) => {
  const expected = crypto
    .createHmac('sha256', process.env.WEBHOOK_SECRET)
    .update(req.body)
    .digest();
  const given = Buffer.from(req.get('x-signature') || '', 'hex');
  // timingSafeEqual throws on length mismatch — check length first:
  if (given.length !== expected.length ||
      !crypto.timingSafeEqual(given, expected)) {
    return res.sendStatus(400);
  }
  const event = JSON.parse(req.body.toString('utf8'));
  // Then: timestamp window, event-ID dedupe, idempotent handler,
  // entitlement from your own server-side product mapping.
  res.sendStatus(200);
});`,
      verifyCommand:
        'curl -i -X POST https://staging.example.com/webhook -H "x-signature: deadbeef" -d \'{"type":"payment.succeeded"}\'  # expect 400, no plan unlocked',
    },
    faqs: [
      {
        q: 'Why does signature verification fail after JSON parsing?',
        a: 'The signature covers the exact raw bytes. Parsing and re-serialising changes them, so verify the raw body first.',
      },
      {
        q: 'What is a webhook replay attack?',
        a: 'Resending a captured genuine delivery later to trigger the action again. Timestamp windows and event ID deduplication stop it.',
      },
      {
        q: 'Can I trust the plan name in webhook metadata?',
        a: 'No. Decide entitlement from your own server-side product mapping, never buyer-influenced metadata.',
      },
    ],
  },
];
