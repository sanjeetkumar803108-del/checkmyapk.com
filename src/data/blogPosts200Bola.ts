import type { BlogPost } from './blogPostsApk';

export const BOLA200_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "website-vulnerability-scanner-how-it-works",
    "title": "Website Vulnerability Scanner: How It Works and What It Finds",
    "metaTitle": "Website Vulnerability Scanner: How It Works | CheckMyAPK",
    "metaDescription": "Learn how a website vulnerability scanner crawls your site, checks headers, TLS, exposed files and common flaws, and how to fix what it reports first.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "website vulnerability scanner"
    ],
    "excerpt": "A website vulnerability scanner does not hack your site. It crawls public pages, reads response headers, checks TLS and exposed files, and reports fixable weaknesses in priority order.",
    "summaryPoints": [
      "A scanner crawls your public pages and checks responses, headers, TLS and exposed paths without needing your source code.",
      "Most findings are configuration problems — missing security headers, weak TLS, exposed backup or config files — that are quick to fix.",
      "A clean scan is a good baseline, not a guarantee; logic flaws behind login still need authenticated testing and code review."
    ],
    "sections": [
      {
        "heading": "What a website vulnerability scanner actually does",
        "body": [
          "A website vulnerability scanner is an automated tool that visits your website the way a browser would, then checks what the server reveals. It does not need your source code and it does not break in. Instead, it looks for known weakness patterns: missing security headers, outdated software fingerprints, exposed files that should never be public, weak TLS settings, and forms or endpoints that behave unsafely.",
          "Think of it as a health checkup rather than surgery. It finds the common, measurable problems quickly and consistently, so you can fix them before someone less friendly finds them. It cannot understand your business logic — for example, whether user A should be allowed to see user B's invoice — because that rule lives in your application, not in a header."
        ]
      },
      {
        "heading": "Step 1: Crawling and fingerprinting",
        "body": [
          "The scanner starts from the URL you give it and follows links, scripts, stylesheets and forms to build a map of your public site. From response headers, cookie names, page markup and file paths it fingerprints the technology stack: the web server, framework, CMS and sometimes plugin versions. Version fingerprints matter because a known vulnerability in an old version is one of the most reliable findings a scanner can report. If your site announces an old WordPress, jQuery or server version, the scanner can match it against public vulnerability records."
        ]
      },
      {
        "heading": "Step 2: Checking transport security (TLS)",
        "body": [
          "Next it inspects the HTTPS setup: whether HTTP redirects to HTTPS, whether the certificate is valid and matches the hostname, which TLS versions and cipher suites are offered, and whether HSTS is present. TLS 1.0 and 1.1 are deprecated and should be disabled; TLS 1.2 and 1.3 are the current baseline. A missing redirect means users who type your domain without https:// may send cookies or form data over plain HTTP first."
        ]
      },
      {
        "heading": "Step 3: Security headers and cookies",
        "body": [
          "Response headers tell the browser how to protect your pages. A scanner checks for the ones that matter most:",
          "It also checks cookie flags. Session cookies should carry Secure (HTTPS only), HttpOnly (not readable by JavaScript) and SameSite=Lax or Strict (limits cross-site sending). A session cookie without these flags is a common, easy-to-fix finding."
        ]
      },
      {
        "heading": "Step 4: Exposed files and paths",
        "body": [
          "Scanners request a list of paths that should never be public: /.env, /.git/config, /backup.zip, /wp-config.php.bak, database dumps, debug pages and directory listings. A correct server returns 404 or 403 for these. A dangerous server returns the file itself — and a single exposed .env can hand over database passwords and API keys. Note the subtle case: some single-page apps return the homepage with status 200 for every unknown path, including /.env. That is not a leak, but a good scanner should verify the content, not just the status code, before calling it critical."
        ]
      },
      {
        "heading": "Step 5: Forms, inputs and common injection signals",
        "body": [
          "Where the scanner finds forms and query parameters, it may send harmless test inputs to see how the site reacts — for example, whether reflected input is encoded before being shown back (a cross-site scripting signal), or whether error messages leak database details. Responsible scanners keep these probes non-destructive. They will not delete data or extract your database; they look for evidence that a deeper, authorised test is worthwhile."
        ]
      },
      {
        "heading": "How to read the report and fix in the right order",
        "body": [
          "Reports usually group findings by severity. Fix in this order: exposed secrets or config files first (rotate any leaked keys, do not just delete the file), then known-vulnerable software versions (update), then TLS and redirect problems, then headers and cookie flags. Re-scan after fixing to confirm each finding is actually gone. Keep a scan in your release routine: after every deployment that changes headers, dependencies or server config, run one again. Small config changes are exactly how fixed headers silently disappear."
        ]
      },
      {
        "heading": "What a scanner cannot do",
        "body": [
          "A public scanner sees only what a logged-out visitor sees. It cannot test your admin panel, your payment flow logic, or whether one customer can access another customer's data by changing an ID in the URL. Those need authenticated testing, code review, or a penetration test with permission. Treat a clean scan as a strong baseline — the front door, windows and locks checked — not as proof that nothing inside can go wrong."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "http",
      "before": "// Before: apply the checks described in this guide",
      "after": "Strict-Transport-Security: max-age=31536000; includeSubDomains\nContent-Security-Policy: default-src 'self'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Will a vulnerability scanner break or slow down my website?",
        "a": "A normal scan sends requests similar to a browser visit plus checks for known paths. It should not break anything, but scan during a quiet period if your hosting is very small, and only scan sites you own or have permission to test."
      },
      {
        "q": "How often should I scan my website?",
        "a": "After every significant change — new plugins, server moves, header or TLS changes — and on a regular schedule in between, for example monthly. New vulnerabilities in your stack can be published at any time."
      },
      {
        "q": "My scan is clean. Is my website secure?",
        "a": "A clean scan means no common, publicly visible weaknesses were found. It does not test logged-in logic or your code itself, so keep software updated, use strong passwords with two-factor authentication, and consider deeper testing if you handle payments or sensitive data. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) and get a plain-language report with fixes you can apply step by step. ---"
      }
    ]
  },
  {
    "slug": "apk-security-scanner-vs-antivirus",
    "title": "APK Security Scanner vs Antivirus: What Is the Difference?",
    "metaTitle": "APK Security Scanner vs Antivirus: Key Differences | CheckMyAPK",
    "metaDescription": "An APK security scanner checks how an app is built; antivirus checks if it is known malware. Learn when you need each one and how they work together.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "apk scanner vs antivirus"
    ],
    "excerpt": "Antivirus asks, \"Is this file known to be bad?\" An APK security scanner asks, \"Is this app built safely?\" Developers and careful users need both answers.",
    "summaryPoints": [
      "Antivirus matches files and behaviour against known malware; an APK scanner audits permissions, components, code settings and embedded secrets.",
      "A scanner helps developers fix weaknesses before release; antivirus helps users block known threats on a device.",
      "Neither replaces the other, and neither can promise an app is completely safe."
    ],
    "sections": [
      {
        "heading": "Two different questions",
        "body": [
          "People often treat \"scan the APK\" as one job, but there are two very different questions behind it. Antivirus software asks: *is this app known to be malicious?* An APK security scanner asks: *is this app built in a safe way?* The first question is about reputation and known threats. The second is about construction quality — permissions, exposed components, insecure settings and secrets left inside the package. Confusing the two leads to false confidence in both directions: a well-built app can still be flagged by mistake, and a dangerously built app can pass antivirus simply because nobody has reported it yet."
        ]
      },
      {
        "heading": "How antivirus checks an APK",
        "body": [
          "Antivirus engines compare the file's hash and code patterns against databases of known malware, then watch behaviour: does the app try to send premium SMS, overlay other apps, abuse accessibility services, or contact known malicious servers? Modern engines also use heuristics and reputation — a brand-new file from an unknown source that requests SMS and accessibility access looks suspicious even without an exact match. Antivirus runs on the user's device, continuously, and its job is protection at install time and run time. It is not designed to tell a developer *why* their app is risky or how to fix the manifest."
        ]
      },
      {
        "heading": "How an APK security scanner checks an APK",
        "body": [
          "An APK security scanner performs static analysis on the package itself. It reads AndroidManifest.xml and reports dangerous permissions, exported activities, services and receivers that other apps can call, whether the app allows cleartext (unencrypted HTTP) traffic, whether it is debuggable, whether backups are allowed, and which target SDK it uses. It also looks inside the package for hard-coded API keys, tokens, private keys and test endpoints, and checks signing and common misconfigurations. The output is a developer report: each finding with severity, evidence and a fix. For example, a debuggable release build is a one-line fix:"
        ]
      },
      {
        "heading": "Side by side",
        "body": [
          "| Aspect | Antivirus | APK security scanner | |---|---|---| | Main question | Is it known malware? | Is it built safely? | | Who uses it | End users, IT teams | Developers, QA, security reviewers | | When it runs | On device, continuously | Before release, on each build | | Typical findings | Trojan, spyware, adware signatures | Exported components, cleartext traffic, embedded secrets, excess permissions | | Output | Block / allow / quarantine | Report with fixes |"
        ]
      },
      {
        "heading": "When you need each one",
        "body": [
          "If you are a user installing an APK from outside an app store, antivirus plus common sense is your protection: check the source, review permissions, and be suspicious of apps asking for accessibility or SMS access without a clear reason. If you are a developer about to publish, you need the scanner *before* release, because the weaknesses it finds — an exported provider leaking data, a secret key anyone can extract, cleartext traffic a network attacker can read — are exactly the things that get apps rejected, exploited or copied. Teams shipping regularly should scan every release build, not just the first one, because a single dependency update can add permissions or exported components silently."
        ]
      },
      {
        "heading": "How they work together",
        "body": [
          "The two tools complement each other. A developer scans and fixes construction flaws, so the app that reaches users gives antivirus nothing to complain about and gives attackers fewer openings. Users keep antivirus on, catching known-bad files that no build-time audit could predict. What neither tool can do is guarantee safety: antivirus cannot know tomorrow's malware, and a scanner cannot prove your server-side logic is correct. Use both, keep the app updated, and treat any single \"100% safe\" claim — from any tool — with suspicion."
        ]
      },
      {
        "heading": "A quick decision guide",
        "body": [
          "Ask who is holding the file and why. A user deciding whether to install an unknown APK needs antivirus and a trustworthy source. A developer deciding whether to ship needs a security scanner report and fixes in the codebase. A business buying or commissioning an app should ask for both: a clean scan report for the exact release build, and confirmation that the distributed file is not flagged as malware. If someone offers only one of the two as proof of safety, ask what the other check would say. The honest answer is always that they measure different risks, and a mature release process records both results for every version you publish."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<!-- AndroidManifest.xml — release builds must not be debuggable -->\n<application\n    android:debuggable=\"false\"\n    android:allowBackup=\"false\"\n    android:usesCleartextTraffic=\"false\">",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "If antivirus says my APK is clean, is it safe to publish?",
        "a": "Not necessarily. Antivirus mainly checks for known malware. Your app could still expose components, leak data over HTTP or contain extractable secret keys. Run a security scan of the build before publishing."
      },
      {
        "q": "Can an APK scanner detect malware?",
        "a": "It can flag suspicious permissions, obfuscation, embedded payloads and risky behaviour patterns, but it is not a replacement for antivirus signature and behaviour detection on a device."
      },
      {
        "q": "I am a developer. Which should I run first?",
        "a": "Scan your release APK with a security scanner and fix critical findings first. Then, if you distribute outside an app store, also check that common antivirus engines do not flag your file, so users are not scared off by a false positive. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) and see your APK's permissions, exposed components and embedded-secret risks in plain language. ---"
      }
    ]
  },
  {
    "slug": "static-vs-dynamic-application-security-testing-sast-dast",
    "title": "SAST vs DAST: Static and Dynamic Application Security Testing Explained",
    "metaTitle": "SAST vs DAST: Which Security Testing Do You Need? | CheckMyAPK",
    "metaDescription": "SAST reads your source code; DAST attacks your running app like an outsider. Compare sast vs dast, their strengths, blind spots and how to combine both.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "sast vs dast"
    ],
    "excerpt": "SAST finds flaws in code before it runs; DAST finds flaws in the running app from outside. They catch different bugs, so mature teams use both.",
    "summaryPoints": [
      "SAST analyses source code or binaries early and points to the exact line; DAST probes the live app and shows what an attacker can reach.",
      "SAST misses runtime and configuration issues; DAST misses code paths it cannot reach and cannot see the source.",
      "Use SAST in your build pipeline, DAST against staging or production-like environments, and fix by severity, not by tool."
    ],
    "sections": [
      {
        "heading": "The short answer",
        "body": [
          "SAST (Static Application Security Testing) examines your code without running it. DAST (Dynamic Application Security Testing) examines your running application from the outside, sending real requests and watching responses. If SAST is reviewing the blueprint and materials of a house, DAST is walking around the finished house trying the doors and windows. Both find real problems; they simply find different ones."
        ]
      },
      {
        "heading": "How SAST works",
        "body": [
          "A SAST tool parses source code (or decompiles a binary such as an APK) and tracks how data flows through it. It looks for patterns like user input reaching a SQL query without parameterisation, output rendered without encoding, hard-coded passwords, weak cryptography, or — in Android — exported components and insecure storage. Because it sees the code, it can point to the exact file and line, which makes fixes fast. It also runs early: in the editor, on every pull request, or in CI before anything is deployed.",
          "The weaknesses of SAST are noise and blindness to context. It can flag code that is actually safe because a check happens somewhere it cannot follow, producing false positives developers learn to ignore. And it cannot see runtime reality: server headers, TLS settings, a debug endpoint enabled only in production, or a third-party service misconfigured outside the codebase."
        ]
      },
      {
        "heading": "How DAST works",
        "body": [
          "A DAST tool needs a running app and a URL. It crawls pages and APIs, then sends crafted inputs — quotes, script tags, oversized values, tampered IDs — and observes whether the app reflects input unsafely, leaks errors, or allows access it should deny. For websites this includes headers, cookies and TLS; for APIs it includes authentication and authorisation behaviour. Its findings are concrete: if DAST demonstrates a flaw, it is usually real and reachable by an attacker, which makes prioritisation easy.",
          "DAST's blind spots are coverage and depth. It can only test what it can reach: pages behind complex login flows, multi-step checkouts and rarely used admin functions may never be exercised. It also cannot tell you *where* in the code the bug lives, only which request triggered it, so fixes take more investigation. And because it attacks a live system, you run it against staging or carefully against production with permission."
        ]
      },
      {
        "heading": "SAST vs DAST side by side",
        "body": [
          "| Aspect | SAST | DAST | |---|---|---| | Tests | Source code / binary | Running application | | Stage | Early: IDE, pull request, CI | Later: staging, pre-release, production checks | | Finds | Injection sinks, hard-coded secrets, unsafe APIs | Missing headers, auth flaws, reflected XSS, config errors | | Location of bug | Exact file and line | URL and request | | False positives | More common | Less common | | Needs | Code access | Running app and permission |"
        ]
      },
      {
        "heading": "Which one do you need?",
        "body": [
          "If you write the code, start with SAST in your pipeline — it is the cheapest place to catch injection, secret and permission mistakes, while the developer still remembers the change. If you operate a website or API you did not write, or you want an attacker's view before launch, DAST-style scanning is your starting point. Most real incidents come from a mix: a code flaw that only matters because of a production configuration, or a configuration flaw hiding a code flaw. That is why the honest answer for any serious product is both, sequenced: SAST on every build, DAST on every release candidate, and a re-scan after fixes to prove they worked.",
          "For mobile apps the same split applies. Static analysis of the APK finds exported components, cleartext settings and embedded keys before release. Dynamic testing on a device checks what the app actually sends over the network, how it stores tokens, and whether certificate validation can be bypassed. One without the other leaves half the picture dark."
        ]
      },
      {
        "heading": "Making the combination practical",
        "body": [
          "Keep findings from both tools in one tracker, deduplicate overlaps, and assign each item an owner and a severity based on exploitability and data impact, not on which tool shouted loudest. Re-run the same test that found the issue after the fix, and add a regression check where possible so the flaw cannot quietly return in a later release. Over time, track repeat categories: if injection or authorisation flaws keep appearing, the fix is training and safer shared libraries, not just more scanning."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "java",
      "before": "// Before: apply the checks described in this guide",
      "after": "// SAST flags this: user input concatenated into SQL\nString q = \"SELECT * FROM users WHERE id = \" + userId;\n\n// Safe version: parameterised query\nPreparedStatement ps = conn.prepareStatement(\n    \"SELECT * FROM users WHERE id = ?\");\nps.setString(1, userId);",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is SAST or DAST better for a small team?",
        "a": "Start with whichever matches what you have. If you own the code, add SAST to your build first. If you run a live site, start with a DAST-style scan. Add the second as soon as you can; they are complements, not rivals."
      },
      {
        "q": "Can DAST replace a penetration test?",
        "a": "No. DAST is automated and pattern-based. A penetration tester chains flaws, abuses business logic and thinks like a specific attacker. DAST is excellent continuous coverage; a pen test is periodic depth."
      },
      {
        "q": "Why does SAST report problems my team says are not real?",
        "a": "SAST cannot always follow validation done elsewhere, so some findings are false positives. Triage them once, mark verified-safe patterns, and tune rules — do not switch the tool off, because the true positives matter. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) to get a DAST-style outside view of your site or a static audit of your APK. ---"
      }
    ]
  },
  {
    "slug": "penetration-testing-vs-vulnerability-scanning",
    "title": "Penetration Testing vs Vulnerability Scanning: Which Do You Need?",
    "metaTitle": "Penetration Testing vs Vulnerability Scanning Explained | CheckMyAPK",
    "metaDescription": "Vulnerability scanning finds known weaknesses automatically; penetration testing proves what an attacker can do. Compare cost, depth and when to use each.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "penetration testing vs vulnerability scanning"
    ],
    "excerpt": "A vulnerability scan is an automated checklist of known weaknesses. A penetration test is a skilled human trying to break in. You need scanning often and pen testing at key moments.",
    "summaryPoints": [
      "Scanning is automated, frequent and broad; penetration testing is manual, periodic and deep.",
      "Scans find known issues and misconfigurations; pen tests chain flaws and abuse business logic to show real impact.",
      "Scan continuously, pen test before major launches and after big changes, and always with written permission."
    ],
    "sections": [
      {
        "heading": "The core difference",
        "body": [
          "Vulnerability scanning and penetration testing are often sold as if they were the same thing. They are not. A vulnerability scan is an automated tool checking your website, server or app against a large list of known weaknesses: outdated software, missing security headers, exposed files, weak TLS, dangerous permissions. A penetration test (pen test) is a security professional, with your written permission, actively trying to exploit weaknesses — including ones no scanner knows — to see how far an attacker could get and what damage they could do.",
          "An analogy: scanning is a smoke detector and a checklist inspection of every door lock. A pen test is hiring a locksmith to actually try to get into your building and reach the safe."
        ]
      },
      {
        "heading": "What vulnerability scanning gives you",
        "body": [
          "Scanning is fast, repeatable and affordable enough to run often — after every release, every week, or continuously. It gives consistent coverage of the basics, which is where most real breaches begin: an unpatched plugin, a public .env file, a debuggable APK, a session cookie without flags. Reports are structured by severity, so a small team can fix the critical items first and re-scan to verify. Its limits are equally clear: it only finds what it has patterns for, it cannot judge business logic, and it does not chain three medium flaws into one critical attack path."
        ]
      },
      {
        "heading": "What penetration testing gives you",
        "body": [
          "A pen tester thinks. They create accounts, tamper with IDs to reach other users' data, abuse password-reset flows, chain a minor information leak into account takeover, and test whether your team notices. The report shows demonstrated impact — \"we accessed another customer's invoices\" — which settles arguments about priority instantly. The trade-offs are cost, time and scope: a pen test is a snapshot of the tested scope on those dates, arranged in advance, and it is wasted if basic scanning findings are still unfixed, because the tester will spend paid days rediscovering what a free scan would have shown."
        ]
      },
      {
        "heading": "Side by side",
        "body": [
          "| Aspect | Vulnerability scanning | Penetration testing | |---|---|---| | Who/what | Automated tool | Human expert(s) | | Frequency | Often: weekly, per release | Periodic: yearly, pre-launch, after major change | | Finds | Known flaws, misconfigurations | Chained exploits, logic abuse, novel paths | | Proof | Evidence of weakness | Demonstrated impact | | Cost | Low | Higher | | Permission | Still required for systems you do not own | Written authorisation essential |"
        ]
      },
      {
        "heading": "A sensible order of operations",
        "body": [
          "For most small products the sequence is: scan first, fix critical and high findings, re-scan to confirm, then book a pen test when you are about to launch something significant, handle payments or sensitive data, or need assurance for enterprise customers. After the pen test, fix, get the fixes retested, and keep scanning between pen tests so new flaws do not accumulate for a year. If a customer or auditor asks for a pen test report, that is a pen test — a scan report will not satisfy them, and presenting one as the other damages trust.",
          "One rule covers both: only test systems you own or have explicit permission to test. Scanning or probing someone else's site without authorisation can be illegal, however good your intentions."
        ]
      },
      {
        "heading": "What a good report and scope look like",
        "body": [
          "Before testing starts, agree the scope in writing: which domains, apps and APIs are in, which are out, what test accounts and roles are provided, whether social engineering or denial-of-service testing is excluded, and how findings are communicated during the test if something critical appears. A useful report then gives each finding a clear title, severity with reasoning, the exact steps or request that demonstrates it, the business impact, and a concrete remediation recommendation. It should also state limitations honestly — areas not tested, accounts not provided, time constraints — so you do not mistake a narrow test for full assurance.",
          "After remediation, ask for a retest of the reported findings and keep the original and retest reports together; enterprise customers and auditors often ask for both. Internally, turn repeat findings into engineering standards: if testers keep finding missing authorisation checks, add a shared authorisation helper and tests for it. That is how a periodic pen test improves everyday development instead of becoming an annual scramble. Finally, schedule the next scan immediately after fixes ship, because changes made under pressure are exactly where new misconfigurations slip in."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can a vulnerability scan replace a penetration test?",
        "a": "No. A scan checks known weakness patterns automatically. A pen test adds human creativity, logic abuse and exploit chaining. They answer different questions."
      },
      {
        "q": "How often should each be done?",
        "a": "Scan frequently — after changes and on a regular schedule. Pen test periodically, commonly before major launches, after large architecture changes, and at least annually for products handling sensitive data."
      },
      {
        "q": "We are a small startup. Where do we start?",
        "a": "Start with scanning and fixing the basics; it removes the easiest attack paths cheaply. Budget for a pen test when you launch payments, sign enterprise customers, or face a compliance requirement. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) to clear the basics before you invest in a full penetration test. ---"
      }
    ]
  },
  {
    "slug": "mobile-app-penetration-testing-guide",
    "title": "Mobile App Penetration Testing: A Practical Guide for App Owners",
    "metaTitle": "Mobile App Penetration Testing Guide for App Owners | CheckMyAPK",
    "metaDescription": "What mobile app penetration testing covers: static APK analysis, network traffic, storage, APIs and auth. A practical guide to scope, process and fixes.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "mobile app penetration testing"
    ],
    "excerpt": "Mobile app penetration testing combines APK or IPA analysis, device testing and API abuse. Here is what a good test covers and how to prepare for one.",
    "summaryPoints": [
      "A mobile pen test audits the app package, its on-device storage, its network traffic and the backend APIs behind it."
    ],
    "sections": [
      {
        "heading": "What mobile app penetration testing is",
        "body": [
          "Mobile app penetration testing is an authorised, hands-on security assessment of your Android or iOS app, the device behaviour around it, and — critically — the backend APIs it talks to. Unlike an automated scan, a tester installs your app, inspects its package, intercepts its traffic, tampers with requests and tries to reach data or functions they should not. The goal is demonstrated impact: what could a malicious user, a thief with the phone, or an attacker on the same Wi-Fi actually do?",
          "The OWASP Mobile Application Security Testing Guide (MASTG) is the public reference most testers structure their work around, organised into storage, cryptography, authentication, network communication, platform interaction, code quality and resilience."
        ]
      },
      {
        "heading": "Phase 1: Static analysis of the package",
        "body": [
          "Testing starts with the APK or IPA itself. For Android, the tester reads the manifest for dangerous permissions, exported activities, services, broadcast receivers and content providers, debuggable flags, backup settings and cleartext traffic rules. They decompile the code looking for hard-coded API keys, tokens, test endpoints and weak cryptography. Anything shipped inside the package must be treated as public, because anyone can download and unpack it. A secret key found here is not a minor note; it must be rotated and moved server-side."
        ]
      },
      {
        "heading": "Phase 2: On-device storage and platform interaction",
        "body": [
          "Next, the tester uses the app, then inspects what it left behind: tokens or personal data in plain-text preferences or databases, sensitive data in logs, screenshots cached by the OS, clipboard leakage, and data shared with other apps through intents or providers. On Android, an exported content provider without permission checks can let any installed app read your database. The fix is usually to keep components non-exported unless sharing is a real feature:"
        ]
      },
      {
        "heading": "Phase 3: Network traffic and APIs",
        "body": [
          "With a proxy, the tester watches every request. Checks include: Is all traffic HTTPS with proper certificate validation? Does the app accept a self-signed certificate (a man-in-the-middle hole)? Are tokens sent securely and refreshed safely? Then comes the most important part — abusing the API directly. Testers change user IDs in requests to see if they can read other users' data (broken object-level authorisation), replay tokens after logout, skip payment steps by editing amounts, and call admin endpoints with a normal account. In practice, the backend is where the serious findings live, because the app is only a window; the data is behind the API."
        ]
      },
      {
        "heading": "Phase 4: Authentication, session and resilience",
        "body": [
          "Testers probe login rate limiting, OTP attempts, password reset flows, biometric bypass, and whether sessions truly end on logout and password change. Resilience checks — root/jailbreak detection, tamper detection, obfuscation — matter most for banking, payment and DRM apps. Be honest about their value: they raise the bar for casual attackers but do not stop a determined one, so they must never substitute for server-side checks."
        ]
      },
      {
        "heading": "How to prepare and what to do with results",
        "body": [
          "Provide: the release build (not a debug build, unless you want both tested), two or more test accounts at different privilege levels, a staging backend that mirrors production, and written scope covering the APIs. Agree rules for data handling and testing windows. When the report arrives, fix by demonstrated impact first — account takeover and cross-user data access before cosmetic header issues — then ask for a retest of the fixes. Re-run an automated scan on every build between pen tests so fixed classes of bugs do not creep back."
        ]
      },
      {
        "heading": "Reading severity without panic",
        "body": [
          "Judge findings by demonstrated impact and the data involved. A hard-coded key that only identifies the app to a public API, with server-side restrictions, is very different from a hard-coded admin token. An exported component that shows a public help screen is different from one that returns account data. Ask testers to show evidence for critical claims, and ask your developers to confirm whether the same flaw pattern exists in other screens or endpoints before closing the ticket. Fix the class, not just the instance.",
          "Also plan for the operational side: rotate any exposed secret immediately, force session invalidation if tokens may have leaked, and check server logs for signs the flaw was already used. If personal data may have been exposed, involve your privacy and legal advisers early rather than after the technical fix. A calm, documented response — what was found, what was fixed, what was checked — protects users and demonstrates diligence to app stores, partners and enterprise customers who review your security posture."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<provider\n    android:name=\".data.AppProvider\"\n    android:authorities=\"com.example.app.provider\"\n    android:exported=\"false\" />",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How is mobile pen testing different from an APK scan?",
        "a": "A scan statically audits the package for known weakness patterns. A pen test adds a human using the app, intercepting traffic and abusing APIs to prove real impact, including logic flaws no scanner can see."
      },
      {
        "q": "Do I need to test iOS and Android separately?",
        "a": "The backend findings usually apply to both, but storage, permissions and platform flaws differ per OS. Test the shared API once, thoroughly, and each client for its platform-specific issues."
      },
      {
        "q": "When should a small app get a pen test?",
        "a": "Before handling payments or sensitive personal data at scale, before enterprise sales, and after major auth or API changes. Until then, scan every build and fix critical findings. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) to clear package-level flaws before booking a full mobile penetration test. ---"
      }
    ]
  },
  {
    "slug": "ios-app-security-checklist",
    "title": "iOS App Security Checklist: 12 Checks Before You Ship",
    "metaTitle": "iOS App Security Checklist: 12 Checks Before Release | CheckMyAPK",
    "metaDescription": "Use this ios app security checklist before release: Keychain storage, App Transport Security, certificate pinning, data protection, privacy manifest and APIs.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "ios app security checklist"
    ],
    "excerpt": "iOS gives you strong platform security, but apps still leak tokens, weaken TLS and trust the client. Run this checklist before every App Store release.",
    "summaryPoints": [
      "Store secrets in the Keychain, keep App Transport Security strict, and never ship API secrets inside the app bundle.",
      "Protect data at rest with iOS Data Protection classes and minimise what you collect and log.",
      "Most critical iOS findings are backend authorisation flaws, so test your APIs as hard as your app."
    ],
    "sections": [
      {
        "heading": "Why iOS apps still fail security reviews",
        "body": [
          "Apple's sandbox, code signing and App Store review remove whole classes of problems, which creates a dangerous feeling that iOS apps are automatically safe. They are not. Review checks policy and obvious behaviour; it does not audit your API authorisation, your token storage, or whether your app accepts any TLS certificate. The checklist below covers the failures that actually appear in iOS assessments."
        ]
      },
      {
        "heading": "1. Store tokens and secrets in the Keychain",
        "body": [
          "Never keep access tokens, refresh tokens or passwords in UserDefaults or plain files — they are stored unencrypted in the app container and end up in backups. Use the Keychain with an accessibility level that matches your need, typically kSecAttrAccessibleWhenUnlockedThisDeviceOnly for session tokens, so they are unavailable while the device is locked and never migrate to another device through backup."
        ]
      },
      {
        "heading": "2. Keep App Transport Security strict",
        "body": [
          "ATS requires HTTPS with modern TLS by default. Every NSAllowsArbitraryLoads exception you add reopens plain-HTTP or weak-TLS holes. Remove global exceptions, scope any unavoidable exception to a single domain with a documented reason, and fix the server instead of weakening the app."
        ]
      },
      {
        "heading": "3. Validate certificates properly — and consider pinning",
        "body": [
          "Never implement a URLSession delegate that accepts any certificate; that single shortcut enables man-in-the-middle attacks on any network. Default validation is the baseline. For banking, health or high-value apps, add certificate or public-key pinning with a backup pin and a rotation plan, so a pin change does not lock out every user."
        ]
      },
      {
        "heading": "4. Ship no secrets in the bundle",
        "body": [
          "Anything in the IPA can be extracted: API keys, signing secrets, admin endpoints. Public identifiers (for example a Firebase API key with proper server-side restrictions) are a different category from true secrets. If a key grants privileged access, it belongs on your server, and the app should call your server instead."
        ]
      },
      {
        "heading": "5. Use Data Protection classes for files",
        "body": [
          "iOS encrypts files with keys tied to the device passcode, but the protection class decides when data is readable. Sensitive files should use .completeFileProtection or .completeUnlessOpen rather than the weaker default where appropriate:"
        ]
      },
      {
        "heading": "6. Minimise data, logs and caches",
        "body": [
          "Collect only what the feature needs. Keep personal data out of logs and analytics events. Be careful with cached API responses, image caches and the snapshot iOS takes when your app backgrounds — a banking balance in the app-switcher snapshot is a classic leak. Blur or cover sensitive screens on resign-active."
        ]
      },
      {
        "heading": "7. Handle URL schemes and universal links safely",
        "body": [
          "Custom URL schemes can be claimed by other apps, so never put tokens or sensitive actions in them, and validate every incoming deep link as untrusted input. Prefer universal links with a correctly configured associated-domains file, and require authentication before acting on a link that changes state."
        ]
      },
      {
        "heading": "8. Biometrics done right",
        "body": [
          "Face ID and Touch ID should unlock a Keychain item or a locally stored key — they are not a server authentication by themselves. Use LAContext with device-owner authentication policies carefully, handle fallback to passcode deliberately, and never store a simple isBiometricEnabled = true flag that an attacker can flip."
        ]
      },
      {
        "heading": "9. Privacy manifest and permission honesty",
        "body": [
          "Declare required-reason APIs and data collection accurately in your privacy manifest and App Store privacy labels, request permissions only when the feature is used, and explain why in the purpose string. Inaccurate declarations risk rejection and, worse, user distrust."
        ]
      },
      {
        "heading": "10. Third-party SDKs are your code",
        "body": [
          "Every analytics, ads or crash SDK runs with your app's privileges and network access. Keep them updated, review what they collect, and remove SDKs you no longer use. A vulnerable or over-collecting SDK is your finding, not theirs."
        ]
      },
      {
        "heading": "11. Test the backend like an attacker",
        "body": [
          "Create two accounts and try to access each other's data by changing IDs. Replay tokens after logout. Call premium or admin endpoints with a free account. iOS client hardening cannot compensate for an API that trusts the client."
        ]
      },
      {
        "heading": "12. Release hygiene",
        "body": [
          "Strip debug logging and test endpoints from release builds, disable any debug menus, verify the archive is signed correctly, and scan the final build and your website before submission — not the build from three weeks ago."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "swift",
      "before": "// Before: apply the checks described in this guide",
      "after": "try data.write(to: fileURL, options: [.atomic, .completeFileProtection])",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does App Store review check my app's security?",
        "a": "Review checks guidelines, privacy declarations and obvious behaviour. It is not a penetration test and does not audit your API authorisation or token storage."
      },
      {
        "q": "Is certificate pinning always a good idea?",
        "a": "It strengthens protection for high-value apps but adds operational risk if pins rotate badly. If you pin, include a backup pin and test rotation before release."
      },
      {
        "q": "Where should I store a refresh token on iOS?",
        "a": "In the Keychain, with an accessibility such as WhenUnlockedThisDeviceOnly, never in UserDefaults or a plain file. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) to check your website and Android build while you work through this iOS checklist. ---"
      }
    ]
  },
  {
    "slug": "ios-app-transport-security-ats-guide",
    "title": "App Transport Security (ATS) on iOS: A Practical Guide",
    "metaTitle": "App Transport Security iOS: ATS Guide and Exceptions | CheckMyAPK",
    "metaDescription": "App Transport Security on iOS forces HTTPS and modern TLS. Learn ATS requirements, safe exceptions, Info.plist keys and how to fix blocked connections.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "app transport security ios"
    ],
    "excerpt": "ATS blocks insecure network connections in iOS apps by default. Here is what it requires, when exceptions are justified, and how to fix failures properly.",
    "summaryPoints": [
      "ATS requires HTTPS, TLS 1.2 or newer, strong ciphers and valid certificates for your app's network connections.",
      "Global exceptions like NSAllowsArbitraryLoads weaken every connection; scope exceptions to one domain with a real reason.",
      "Most ATS failures are server problems — old TLS, incomplete certificate chains, mixed content — and should be fixed on the server."
    ],
    "sections": [
      {
        "heading": "What App Transport Security does",
        "body": [
          "App Transport Security, introduced in iOS 9, is Apple's default network security policy for apps. With ATS on, your app's connections using URLSession and related APIs must use HTTPS, negotiate TLS 1.2 or newer with forward-secret cipher suites, and present a certificate that is valid, trusted and issued with modern key sizes and signature algorithms. Plain HTTP requests are blocked, and weak TLS configurations fail. The intent is simple: data between your app and your server should be encrypted and authenticated by default, and weakening that should require a deliberate, reviewable exception."
        ]
      },
      {
        "heading": "What ATS requires, precisely",
        "body": [
          "For a connection to pass ATS by default, the server must support TLS 1.2+, offer cipher suites that provide forward secrecy (ECDHE-based), and serve a certificate chain signed with SHA-2 or better, with RSA keys of at least 2048 bits or elliptic-curve keys of at least 256 bits. The certificate must match the hostname and be currently valid. Redirects from HTTPS to HTTP are also blocked, which catches a common misconfiguration where a secure page bounces users to an insecure one."
        ]
      },
      {
        "heading": "The Info.plist keys you will meet",
        "body": [
          "ATS is configured under NSAppTransportSecurity in Info.plist. The keys that matter:",
          "NSAllowsArbitraryLoads turns ATS off globally. NSExceptionDomains scopes a relaxation to named domains. Within an exception you can allow insecure HTTP loads, lower the minimum TLS version (NSExceptionMinimumTLSVersion), or relax forward secrecy (NSExceptionRequiresForwardSecrecy). There are also separate keys for web content (NSAllowsArbitraryLoadsInWebContent) and local networking (NSAllowsLocalNetworking), which let you keep your own API strict while a web view loads third-party pages."
        ]
      },
      {
        "heading": "When an exception is justified — and when it is not",
        "body": [
          "Justified cases are narrow: a third-party service you do not control that genuinely cannot do modern TLS yet, media streams from legacy infrastructure, or local-network devices (printers, IoT hardware) that cannot present public certificates. Even then, scope the exception to that domain only and document why.",
          "Unjustified cases are the common ones: your own server has an expired or incomplete certificate chain, your staging server uses a self-signed certificate, or a tutorial told you to add NSAllowsArbitraryLoads to make an error go away. Each of these is a server fix. Apple also expects justification during App Review for broad exceptions, and \"our server is not configured yet\" is a weak answer that can delay approval."
        ]
      },
      {
        "heading": "Debugging ATS failures",
        "body": [
          "ATS failures surface as NSURLErrorDomain errors, commonly -1022 (\"The resource could not be loaded because the App Transport Security policy requires the use of a secure connection\") or TLS errors in the -1200 range. Work through this order: open the exact URL in a browser and check the padlock and certificate chain; test the server's TLS versions and ciphers with an online TLS checker; confirm intermediate certificates are served, not just the leaf; check for HTTP redirects and mixed content; and verify the hostname matches the certificate. The nscurl tool on macOS can test a URL against ATS policy directly:",
          "Example:\nnscurl --ats-diagnostics https://api.example.com"
        ]
      },
      {
        "heading": "ATS is a floor, not a ceiling",
        "body": [
          "ATS ensures encrypted, authenticated transport. It does not stop a compromised or malicious server, does not authenticate your users, and does not protect data once it arrives. High-value apps add certificate pinning on top, enforce authorisation on every API call, and keep tokens in the Keychain. Treat ATS exceptions as technical debt with an owner and an expiry date: review them at every release and delete them as soon as the server is fixed."
        ]
      },
      {
        "heading": "ATS and third-party SDKs",
        "body": [
          "Remember that ATS applies to connections made by SDKs inside your app too. An analytics or ads SDK calling an insecure endpoint can cause failures, review questions, or silent data exposure that looks like your app's behaviour. Keep SDKs updated, check their network requirements before integration, and prefer vendors that support modern TLS everywhere. If an SDK demands a broad ATS exception, treat that as a selection criterion against it, especially for apps handling accounts, payments or health data. Your privacy disclosures should also reflect what those SDKs send and where.",
          "When you inherit an older app, audit the existing Info.plist before anything else. Broad exceptions added years ago for a server that has since been fixed are common, and removing them is a quick, visible security improvement. Test thoroughly after removal — logins, media playback, web views and deep links — then keep the stricter configuration under version control so it cannot regress unnoticed."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<key>NSAppTransportSecurity</key>\n<dict>\n    <!-- AVOID: disables ATS for all domains -->\n    <!-- <key>NSAllowsArbitraryLoads</key><true/> -->\n\n    <key>NSExceptionDomains</key>\n    <dict>\n        <key>legacy.example.com</key>\n        <dict>\n            <key>NSExceptionAllowsInsecureHTTPLoads</key>\n            <true/>\n            <key>NSIncludesSubdomains</key>\n            <true/>\n        </dict>\n    </dict>\n</dict>",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I just enable NSAllowsArbitraryLoads to ship faster?",
        "a": "Technically yes, but it disables ATS protection for every connection, may require justification in App Review, and leaves user data exposed on hostile networks. Fix the server or scope a single-domain exception instead."
      },
      {
        "q": "My API works in the browser but fails in the app. Why?",
        "a": "Common causes are an incomplete certificate chain, TLS versions below 1.2, non-forward-secret ciphers, or an HTTPS-to-HTTP redirect. Browsers are more forgiving than ATS. Run nscurl --ats-diagnostics to see the exact failure."
      },
      {
        "q": "Does ATS apply to web views?",
        "a": "Yes, by default. If your app must load arbitrary third-party web content, NSAllowsArbitraryLoadsInWebContent relaxes ATS for web views while keeping your own API connections strict. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) to check your server's TLS and headers before your iOS app hits ATS errors. ---"
      }
    ]
  },
  {
    "slug": "wordpress-security-checklist-hacked-site-fix",
    "title": "WordPress Security Checklist: Secure Your Site and Fix a Hacked One",
    "metaTitle": "WordPress Security Checklist and Hacked Site Fix Guide | CheckMyAPK",
    "metaDescription": "A practical wordpress security checklist: updates, strong logins, least-privilege users, backups, file permissions, plus steps to clean a hacked site.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "wordpress security checklist"
    ],
    "excerpt": "Most WordPress hacks exploit outdated plugins, weak passwords and excess admin accounts. This checklist prevents them — and explains cleanup if you are already hacked.",
    "summaryPoints": [
      "Updates, strong unique passwords with two-factor authentication, and few admin accounts prevent most WordPress compromises.",
      "Backups you have actually tested, correct file permissions and disabled file editing limit the damage when something slips through."
    ],
    "sections": [
      {
        "heading": "Why WordPress sites get hacked",
        "body": [
          "WordPress itself, kept updated, is reasonably secure. Sites fall because of everything around it: plugins and themes that have not been updated in months, passwords reused from a breached service, five forgotten admin accounts, and hosting with no backups. Attackers automate this at scale — bots probe millions of sites for known plugin vulnerabilities and weak wp-login.php credentials. Your defence is therefore mostly discipline, applied consistently."
        ]
      },
      {
        "heading": "The prevention checklist",
        "body": [
          "1. Update everything, promptly. WordPress core, plugins and themes. Enable auto-updates for minor releases and trusted plugins, delete plugins and themes you do not use (inactive code can still be exploited), and never install nulled or pirated plugins — they are a classic malware delivery channel.",
          "2. Strong logins. Unique, long passwords for every account, two-factor authentication for admins and editors, and limit login attempts. Rename or remove the default admin username if it exists. A password manager makes this painless.",
          "3. Least-privilege users. Most people do not need Administrator. Give editors the Editor role, shop staff the Shop Manager role, and review the user list quarterly. Every admin account is a master key; keep the count as low as possible.",
          "4. Backups you have tested. Automated off-site backups of files and database, with retention beyond a few days, and a restore you have actually rehearsed on a staging copy. An untested backup is a hope, not a backup.",
          "5. File permissions and config hardening. Directories 755, files 644, wp-config.php 600 where your host allows. Disable the built-in file editor so a compromised admin account cannot edit code from the dashboard:",
          "Move wp-config.php one level above the web root if your setup supports it, keep it out of public access, and use unique security keys and salts.",
          "6. HTTPS everywhere. A valid certificate, HTTP-to-HTTPS redirects, and HSTS once you are sure HTTPS works. Mixed content warnings mean some assets still load over HTTP — fix them.",
          "7. Protect the login and XML-RPC. Rate-limit or challenge repeated login attempts, consider restricting wp-admin by IP if your team has fixed addresses, and disable XML-RPC if nothing uses it, since it is abused for credential stuffing and pingback attacks.",
          "8. Scan and monitor. Run a vulnerability scan after updates and on a schedule, enable file-integrity monitoring, and watch for unexpected admin users, scheduled posts or redirects. Early detection turns a disaster into a cleanup."
        ]
      },
      {
        "heading": "If your site is already hacked",
        "body": [
          "Do not just delete the visible spam and move on; backdoors survive that. Work in order:",
          "If the site handles payments or customer data, or you cannot find the entry point, bring in a professional cleanup service — a missed backdoor costs more than the cleanup."
        ],
        "bullets": [
          "Take the site offline or put up a maintenance page, and take a full copy of files and database as evidence before changing anything.",
          "Change every password — WordPress admins, hosting, FTP/SSH, database — from a clean device, and enable two-factor authentication.",
          "Identify the entry point if you can: outdated plugin, weak password, compromised host account. Cleaning without closing the hole means reinfection.",
          "Clean by rebuilding where possible. Reinstall core, plugins and themes from wordpress.org sources; audit wp-content/uploads for PHP files (uploads should not execute code — block PHP execution there at server level); remove unknown users, cron jobs and files; check .htaccess and wp-config.php for injected code.",
          "Rotate secrets: regenerate WordPress salts, which logs out all sessions, and rotate API keys stored in the site.",
          "Restore carefully if you use a backup: use one from before the compromise, then update everything before going live, or you restore the vulnerability too.",
          "Request review if search engines flagged your site, then monitor closely for a few weeks."
        ]
      },
      {
        "heading": "Ongoing habits that keep the checklist alive",
        "body": [
          "Put updates, backup checks and user reviews on a calendar with a named owner; security tasks without an owner quietly stop happening. Keep a simple log of plugin installs, removals and admin account changes so unexpected entries stand out. Test your restore process at least twice a year, because the worst day to discover a broken backup is during an incident. And when you add a new plugin, ask the same questions every time: who maintains it, when was it last updated, how many active installs does it have, and do you truly need it? Fewer, well-maintained plugins beat a long list of forgotten ones every time."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "php",
      "before": "// Before: apply the checks described in this guide",
      "after": "// wp-config.php\ndefine('DISALLOW_FILE_EDIT', true);\ndefine('FORCE_SSL_ADMIN', true);",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Do security plugins make WordPress safe by themselves?",
        "a": "They help with login limiting, monitoring and firewall rules, but they cannot compensate for outdated plugins or weak passwords. Treat them as one layer, not the foundation."
      },
      {
        "q": "How often should I update plugins?",
        "a": "As soon as updates are available, after a backup. Security releases in particular should not wait for a monthly maintenance window, because exploitation often starts within days of disclosure."
      },
      {
        "q": "My site was hacked but looks normal now. Am I done?",
        "a": "Not necessarily. Attackers leave backdoors, hidden admin users and scheduled tasks that survive surface cleaning. Follow the full cleanup steps and monitor before trusting the site again. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) to check your WordPress site's headers, TLS and exposed files from an attacker's viewpoint. ---"
      }
    ]
  },
  {
    "slug": "shopify-store-security-checklist",
    "title": "Shopify Store Security Checklist: Protect Your Store, Staff and Customers",
    "metaTitle": "Shopify Store Security Checklist for Store Owners | CheckMyAPK",
    "metaDescription": "A practical shopify security checklist: staff accounts, two-factor login, app permissions, domain and DNS safety, checkout trust and customer data care.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "shopify security checklist"
    ],
    "excerpt": "Shopify secures the platform; you secure the accounts, apps, domain and settings around it. This checklist covers the parts that are actually in your control.",
    "summaryPoints": [
      "Most Shopify compromises start with a stolen staff password or an over-privileged app, not a platform flaw.",
      "Use unique accounts with two-factor authentication, least-privilege roles, and review installed apps regularly.",
      "Protect your domain registrar and DNS, keep checkout on Shopify's secure flow, and handle customer data exports carefully."
    ],
    "sections": [
      {
        "heading": "What Shopify secures — and what remains yours",
        "body": [
          "Shopify hosts your store, patches the platform, handles PCI compliance for payments through Shopify Payments and major gateways, and provides HTTPS for your storefront. That removes the server-hardening burden entirely. What remains yours is everything an attacker can reach with your credentials: staff accounts, installed apps, theme code, domain and DNS, discount and gift-card settings, and exported customer data. Nearly every real store takeover follows that path, so this checklist focuses there."
        ]
      },
      {
        "heading": "1. Staff accounts: unique, least-privilege, two-factor",
        "body": [
          "Never share one login among your team. Give each person their own staff account with only the permissions their job needs — a support agent does not need settings, billing or app installation rights. Require two-factor authentication for every account, especially the store owner account, and remove access the day someone leaves. Review the staff list monthly; forgotten accounts from old agencies and freelancers are a standing invitation. Use a password manager so passwords are long, unique and never reused from another service."
        ]
      },
      {
        "heading": "2. Installed apps are trusted code",
        "body": [
          "Every app you install can access the data its permissions allow — orders, customers, products, sometimes full store control through API scopes. Before installing, check the developer, reviews, and exactly which permissions are requested; an inventory app rarely needs customer data. Quarterly, list your installed apps, remove anything unused, and re-check permissions after major app updates. Uninstalling also matters for performance and for reducing the number of third parties holding your customer data."
        ]
      },
      {
        "heading": "3. Custom apps and API tokens",
        "body": [
          "If you or a developer created custom apps or API credentials, treat those tokens like passwords: store them in a secrets manager, never in theme code, spreadsheets or chat messages, scope them to the minimum needed, and rotate them when staff or agencies change. A leaked Admin API token can read orders and customer data without ever touching your login page. Audit where tokens exist; if nobody can explain one, revoke it."
        ]
      },
      {
        "heading": "4. Domain, DNS and email authentication",
        "body": [
          "Your domain registrar account controls where your store and email point. Protect it with a unique password and two-factor authentication, enable registrar lock, and keep renewal on auto-pay so the domain cannot lapse and be re-registered by someone else. In DNS, publish SPF, DKIM and DMARC records for your sending domain so attackers cannot easily spoof your order and shipping emails — phishing from your own brand damages trust fast. Review DNS records when you change email or marketing providers and remove stale verification records."
        ]
      },
      {
        "heading": "5. Theme code and checkout integrity",
        "body": [
          "Only install themes from trusted sources, and be careful with \"free premium theme\" downloads, which frequently contain injected code. Keep a clean backup of your theme before edits, review changes made by freelancers, and watch for unknown scripts in theme files. Keep checkout on Shopify's secure hosted flow; never collect card details on your own pages or through forms, chat or email. If customers report strange redirects or pop-ups at checkout, treat it as an incident and investigate immediately."
        ]
      },
      {
        "heading": "6. Discounts, gift cards and fraud settings",
        "body": [
          "Abused discount codes and gift cards are direct money loss. Use specific, non-guessable codes, set usage limits and expiry dates, and review high-value gift card balances. Enable available fraud analysis and order-risk checks, hold suspicious high-value orders for review, and be wary of address or payment changes requested by email after an order — a common social-engineering pattern against support staff. Train anyone with order access to verify such requests through the contact details on the order itself."
        ]
      },
      {
        "heading": "7. Customer data handling",
        "body": [
          "Exports of customer lists and orders are sensitive files. Limit who can export, store exports encrypted with restricted access, delete them when the job is done, and never send them over personal email or chat. Know which apps and processors receive customer data, keep your privacy policy accurate about it, and have a simple plan for customer data requests and deletion where the law requires it. This is general guidance, not legal advice; obligations vary by country and state."
        ]
      },
      {
        "heading": "8. Monitoring and response",
        "body": [
          "Turn on login and security notifications where available, review store activity and timeline events for changes you do not recognise, and keep an up-to-date list of who to contact — Shopify Support, your domain registrar, your payment provider — before you need it. If you suspect compromise: change the owner password, revoke sessions and tokens, remove unknown staff and apps, check domain DNS and theme code, and contact Shopify Support promptly."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is Shopify secure enough for taking card payments?",
        "a": "Shopify's platform and Shopify Payments are built for PCI-compliant payment handling, so card data does not touch your store. Your job is protecting accounts, apps and tokens around it."
      },
      {
        "q": "What is the most common way Shopify stores get compromised?",
        "a": "Stolen or reused staff passwords without two-factor authentication, followed by over-privileged or abandoned apps and leaked API tokens."
      },
      {
        "q": "How often should I review apps and staff access?",
        "a": "Monthly for staff, quarterly for apps and tokens — and immediately whenever someone leaves or an agency engagement ends. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) to check your storefront's public headers, TLS and exposed paths from outside. ---"
      }
    ]
  },
  {
    "slug": "gdpr-compliance-mobile-app-checklist",
    "title": "GDPR Compliance for Mobile Apps: A Practical Checklist",
    "metaTitle": "GDPR Compliance Mobile App Checklist for Developers | CheckMyAPK",
    "metaDescription": "A practical gdpr compliance mobile app checklist: lawful basis, consent, privacy notice, data rights, SDKs, retention, security and breach readiness.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "gdpr compliance mobile app"
    ],
    "excerpt": "GDPR applies to mobile apps that offer services to people in the EU/EEA or monitor their behaviour. This checklist turns the obligations into build tasks. General guidance only, not legal advice.",
    "summaryPoints": [
      "Know exactly what personal data your app collects, why, and which SDKs receive it — that inventory drives everything else.",
      "Get valid consent where required, honour access and deletion rights in the app, and minimise data by default.",
      "Security, retention limits and breach readiness are GDPR obligations too, not optional extras. This is general guidance, not legal advice."
    ],
    "sections": [
      {
        "heading": "First, does GDPR apply to your app?",
        "body": [
          "The EU General Data Protection Regulation applies if your organisation is established in the EU/EEA, or if you offer goods or services to people there, or monitor their behaviour there — for example through analytics, advertising identifiers or location tracking. A free app with EU users and an ads SDK can be in scope even if your company is elsewhere. This article is general guidance to help developers structure the work; it is not legal advice, and significant products should get qualified legal review."
        ]
      },
      {
        "heading": "1. Build a data inventory",
        "body": [
          "List every category of personal data your app touches: account details, device identifiers, advertising ID, location, contacts, photos, health or payment data, crash logs, analytics events. For each, record why you collect it, where it is stored, who receives it (including every SDK), and how long you keep it. Most GDPR failures start here — teams cannot honour rights over data they did not know an SDK was collecting."
        ]
      },
      {
        "heading": "2. Choose a lawful basis for each purpose",
        "body": [
          "Every processing purpose needs a lawful basis: contract (data needed to provide the service), consent (marketing, non-essential tracking), legitimate interests (some security and fraud prevention, balanced against user rights), legal obligation, and others. Consent, where you rely on it, must be freely given, specific, informed and unambiguous — a pre-ticked box or consent bundled into general terms does not qualify, and withdrawing must be as easy as giving."
        ]
      },
      {
        "heading": "3. Ask permission at the right moment",
        "body": [
          "Request OS permissions (location, notifications, contacts, camera) when the feature is used, with a clear explanation, not all at first launch. In the EEA, advertising and cross-app tracking require consent before identifiers are accessed for those purposes; design the first-run flow so tracking SDKs stay off until the user chooses. Respect the choice everywhere, including server-side sharing."
        ]
      },
      {
        "heading": "4. Write a privacy notice people can actually use",
        "body": [
          "Your privacy policy and in-app disclosures should say, in plain language: who you are, what you collect, why, the lawful basis, who receives it, international transfers, retention periods, and user rights with a contact method. Keep store privacy labels (App Store) and Data Safety sections (Google Play) consistent with the policy and with reality — inconsistencies are an easy enforcement and rejection trigger."
        ]
      },
      {
        "heading": "5. Honour data subject rights in the product",
        "body": [
          "Users can request access to their data, correction, deletion, restriction, portability and objection to certain processing, generally to be answered within one month. Build the flows before you need them: in-app account deletion that actually deletes or anonymises server data (also a store requirement), a data export path, and an internal process for identity verification and tracking deadlines. Deletion must propagate to processors and SDK partners where required."
        ]
      },
      {
        "heading": "6. Minimise, and set retention limits",
        "body": [
          "Collect the least data that makes the feature work, prefer on-device processing where feasible, and avoid precise location when approximate will do. Define retention periods per data category, automate deletion or anonymisation, and clear logs and backups on a schedule. Indefinite retention \"just in case\" is difficult to justify."
        ]
      },
      {
        "heading": "7. Manage processors and SDKs contractually",
        "body": [
          "Analytics, crash reporting, ads, support and cloud providers that process personal data for you are processors: you need appropriate contracts (data processing agreements), a sub-processor list, and checks on international transfers and safeguards. Audit SDKs regularly; remove those you do not use, and configure the rest to collect the minimum, with IP anonymisation and data-sharing controls where offered."
        ]
      },
      {
        "heading": "8. Security is a GDPR obligation",
        "body": [
          "Article 32 requires appropriate technical and organisational measures: encryption in transit (strict TLS, no cleartext), secure token storage (Keychain on iOS, Keystore-backed storage on Android), access control and least privilege for staff, tested backups, vulnerability scanning of your app and APIs, and prompt patching. A breach caused by a known, unpatched flaw or an exposed secret key is hard to defend."
        ]
      },
      {
        "heading": "9. Privacy by design and DPIAs",
        "body": [
          "Build privacy into defaults: tracking off until consent, private profiles by default, minimal permissions. If your app does large-scale monitoring, processes sensitive categories (health, biometrics, precise location at scale) or profiles users systematically, a Data Protection Impact Assessment may be required before launch. Document decisions either way."
        ]
      },
      {
        "heading": "10. Breach readiness",
        "body": [
          "Have an incident plan before an incident: how you detect, who decides, how you assess risk to individuals, and how you meet the general 72-hour notification duty to the supervisory authority where a breach is likely to risk people's rights, plus user notification where risk is high. Keep records of processing and of incidents, even ones you decide not to notify, with your reasoning."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does GDPR apply if my company is outside the EU?",
        "a": "It can. Offering services to people in the EU/EEA or monitoring their behaviour there brings you into scope regardless of where your company sits. Get legal advice for your situation."
      },
      {
        "q": "Is a cookie-style consent banner enough for a mobile app?",
        "a": "No. Consent must cover the actual purposes, such as advertising identifiers and analytics, be granular and withdrawable, and tracking must not start before consent where consent is the basis."
      },
      {
        "q": "What is the fastest way to reduce GDPR risk in an existing app?",
        "a": "Complete the data and SDK inventory, remove unused SDKs and data collection, fix consent and account-deletion flows, and close security basics like cleartext traffic and exposed keys. Free scan: Scan 1 app or website free on CheckMyAPK (Free = 1 app or website) to find cleartext traffic, excess permissions and exposed secrets that undermine your privacy promises. --- # CheckMyAPK Blog Articles — Bola Part 2 (10 Articles)"
      }
    ]
  },
  {
    "slug": "pci-dss-compliance-payment-app-guide",
    "title": "PCI DSS Compliance for Payment Apps: A Practical Guide",
    "metaTitle": "PCI DSS Compliance App Guide | Payment App Security Basics | CheckMyAPK",
    "metaDescription": "Learn PCI DSS compliance app basics: reduce card data scope, use hosted payments, encrypt data, log access, and prepare evidence for assessment.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "6 min read",
    "keywords": [
      "pci dss compliance app"
    ],
    "excerpt": "If your app takes card payments, PCI DSS shapes how you handle card data. This guide explains scope, safer payment flows, and practical controls.",
    "summaryPoints": [
      "The safest design is to avoid storing card numbers in your own app and servers.",
      "PCI DSS controls cover network security, access control, encryption, logging, testing, and policies.",
      "This is general guidance only, not legal or assessor advice; confirm your level with your acquirer or a qualified assessor."
    ],
    "sections": [
      {
        "heading": "What PCI DSS Is and Why It Matters for an App",
        "body": [
          "PCI DSS, the Payment Card Industry Data Security Standard, is a set of security requirements for organisations that store, process, or transmit payment card data. It applies whether card data touches a mobile app, a website checkout, a backend API, a database, a support tool, or a log file. Many small teams first meet PCI DSS when a payment provider, bank, app store partner, or enterprise customer asks how card data is protected. The standard is not a product you install. It is a way of designing systems so that cardholder data is exposed to as few people, services, and networks as possible, and so that the remaining exposure is monitored and tested.",
          "A common misunderstanding is that using a well-known payment gateway removes every responsibility. A gateway can greatly reduce your scope, especially with hosted payment pages, hosted fields, or mobile SDKs that send card data directly to the provider. You still remain responsible for your own app, website, accounts, scripts, redirects, webhooks, and the security of the environment that calls the provider. If an attacker compromises your checkout page and changes where users are sent, the fact that the real gateway is secure does not protect those users. That is why PCI DSS also cares about patching, access control, logging, file integrity, and incident response around the payment flow.",
          "This article is general guidance to help you plan better questions and safer architecture. It is not legal advice and it does not replace your acquiring bank, payment provider, or a Qualified Security Assessor. Your validation type and questionnaire depend on how you accept payments and on transaction volume, and those details must be confirmed for your business."
        ]
      },
      {
        "heading": "Start With Scope: Keep Card Data Out of Your App",
        "body": [
          "The most effective PCI DSS decision is scope reduction. Cardholder data includes the primary account number, and sensitive authentication data such as full track data, card verification codes, and PINs must not be stored after authorisation. A small app should almost never collect raw card numbers into its own form fields and send them to its own server. That design pulls the app, API, servers, databases, backups, logs, and staff access into a much heavier compliance burden. It also creates a high-value target.",
          "Prefer a provider-hosted flow. Options include redirecting to a hosted payment page, using hosted fields that are served by the provider inside your page, or using the provider's mobile SDK with tokenisation. In these flows, your system receives a token, a payment status, and limited metadata such as brand and last four digits. You can use the token for refunds or repeat payments according to the provider's rules, without holding the full card number. Confirm with the provider which integration method keeps you in the smallest scope and what evidence they can give you, such as their Attestation of Compliance.",
          "Also map every place data could leak. Check analytics events, crash reports, error messages, support tickets, screenshots, and server logs. A single debug log that prints a request body can turn a clean design into stored card data. Mask or drop payment fields before logging, and test with provider test cards only, never real cards in development systems."
        ]
      },
      {
        "heading": "Core Controls You Should Expect",
        "body": [
          "PCI DSS requirements group into familiar security themes. Protect the network with firewalls and segmentation so payment-related systems are not reachable from unrelated services. Do not use vendor default passwords. Protect stored account data with strong cryptography and strict key management if you have any in scope, and encrypt transmission over public networks with modern TLS. Restrict access by business need to know, give each person a unique account, require multi-factor authentication for administrative and remote access, and remove access promptly when people leave.",
          "Keep systems patched and hardened. Maintain an inventory of software, remove unnecessary services, and apply security updates based on risk. Use anti-malware where applicable, and protect against common web attacks such as injection and cross-site scripting through secure coding, input validation, output encoding, and dependency updates. For a checkout page, control third-party scripts: know what each script does, load only what is needed, and monitor for unauthorised changes. Script integrity and change detection matter because payment-page skimming often starts with a compromised tag or plugin.",
          "Logging and monitoring are not optional extras. Record who accessed systems, when, and what changed, and protect logs from tampering. Review logs and alerts on a defined schedule, synchronise clocks, and retain logs according to your requirements. Test security regularly with vulnerability scans, penetration testing where required, and remediation tracking. Finally, maintain policies, train staff who handle payment processes, and keep an incident response plan that names who contacts the provider, bank, and customers if something goes wrong."
        ]
      },
      {
        "heading": "Mobile App Specific Points",
        "body": [
          "For Android and iOS apps, use the provider's current SDK, keep it updated, and do not embed secret API keys in the app package. Anything shipped in an APK or IPA can be extracted. Use publishable keys only where the provider designs them for client use, and keep secret keys on your server. Validate payment results on the server through webhooks or API checks; do not trust a success screen shown by the client alone. Protect webhook endpoints with signature verification, replay protection, and idempotency keys so duplicate events do not create duplicate orders.",
          "Store tokens and session data in platform secure storage, use TLS with proper certificate validation, and avoid putting payment details in local storage, clipboard, notifications, or deep links. Test the app package for exposed secrets, debug flags, cleartext traffic, and overly broad permissions before release. A scanner can help you spot common mobile issues, but it does not by itself make you PCI DSS compliant.",
          "Example:\nPOST /webhooks/payment HTTP/1.1\nContent-Type: application/json\nPayment-Signature: <provider signature>\n\nServer checks:\n1. Verify signature with the webhook secret stored server-side\n2. Check event id has not been processed before\n3. Fetch payment status from provider API\n4. Update order once, then return 200"
        ]
      },
      {
        "heading": "Preparing Evidence Without Panic",
        "body": [
          "Assessors and providers usually ask for evidence, not just promises. Keep a simple evidence folder from the start: network diagram, data-flow diagram, asset inventory, provider Attestation of Compliance, access review records, patch records, scan reports, log review notes, training records, and incident response plan. Write down who owns each control. Small teams often fail on consistency rather than technology, for example MFA is enabled but former contractor accounts remain active, or logs exist but nobody reviews them.",
          "Plan remediation in order of risk. Remove stored card data first, then fix internet-facing vulnerabilities, weak access control, and missing encryption. Re-test after changes. If you are unsure which Self-Assessment Questionnaire applies, ask your acquirer or provider before filling anything in. Choosing the wrong questionnaire can create a false sense of completion."
        ]
      },
      {
        "heading": "Common Mistakes to Avoid",
        "body": [
          "Do not store CVV to make repeat payments easier. Do not email card details or accept them in chat and support tickets. Do not copy production payment data into staging for testing. Do not let a marketing tag manager add unknown scripts to the payment page without review. Do not share one admin account across the team. Each of these mistakes expands scope or weakens accountability, and each is preventable with process as much as code.",
          "PCI DSS work is easier when payment design starts clean. Keep card data with a specialist provider, secure everything around that flow, log and test what remains, and keep evidence as you go. That approach protects customers and makes conversations with banks and partners far simpler."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Safer flow:\nApp / Website -> Provider hosted fields or SDK -> Provider vault\nApp / Website <- Token + payment status (no full card number)\nYour server -> Provider API with token -> Charge / refund\nYour database stores: order id, token reference, status, last4, brand\nYour database never stores: full card number, CVV, track data, PIN",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "If I use a payment gateway, am I automatically PCI DSS compliant?",
        "a": "No. A gateway can reduce your scope, but you still secure your app, website, accounts, scripts, and integrations, and you may still need to validate compliance."
      },
      {
        "q": "Can my app store card numbers for faster checkout?",
        "a": "Storing full card numbers creates heavy obligations and risk. Use provider tokenisation instead, and never store CVV, track data, or PINs after authorisation."
      },
      {
        "q": "Who decides which PCI DSS questionnaire I must complete?",
        "a": "Your acquiring bank or payment provider, based on how you accept payments. Confirm with them or a qualified assessor; this guide is general guidance only. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "hipaa-compliance-health-app-basics",
    "title": "HIPAA Compliance for Health Apps: The Basics Developers Should Know",
    "metaTitle": "HIPAA Compliance App Basics | Health App Security Guide | CheckMyAPK",
    "metaDescription": "HIPAA compliance app basics for developers: protect PHI, control access, encrypt data, sign BAAs, log activity, and plan breach response carefully.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "6 min read",
    "keywords": [
      "hipaa compliance app"
    ],
    "excerpt": "Health apps handle sensitive personal data. Learn what HIPAA covers, when it may apply, and the safeguards developers should plan from day one.",
    "summaryPoints": [
      "HIPAA mainly applies to covered entities and their business associates handling protected health information in the United States.",
      "Administrative, physical, and technical safeguards work together; encryption alone is not enough.",
      "This is general guidance, not legal advice; get qualified counsel for your specific product and contracts."
    ],
    "sections": [
      {
        "heading": "What HIPAA Covers",
        "body": [
          "HIPAA, the Health Insurance Portability and Accountability Act, is a United States law that sets privacy and security rules for protected health information, often called PHI. PHI is health information that can identify a person, such as a name combined with a diagnosis, treatment record, appointment, lab result, or payment for care. The HIPAA Privacy Rule governs how PHI may be used and disclosed. The Security Rule requires safeguards for electronic PHI. The Breach Notification Rule sets duties after certain breaches.",
          "HIPAA duties generally fall on covered entities, such as health plans, health care clearinghouses, and health care providers that transmit health information electronically, and on their business associates. A business associate is a vendor that creates, receives, maintains, or transmits PHI for a covered entity, for example a cloud host, analytics provider, messaging service, or app developer building a patient portal for a clinic. If you sell directly to consumers and no covered entity is involved, HIPAA may not apply in the same way, but other privacy, consumer protection, state, and platform rules still can. Do not assume either way from a blog post. This article is general guidance, not legal advice, and health products deserve qualified legal review before launch.",
          "Even when HIPAA does not directly apply, its safeguards are a useful baseline for any health app. Users trust health apps with information they would not post publicly. A breach can harm users, destroy trust, and trigger duties under other laws. Designing to a clear standard helps you answer partner security questionnaires and make better engineering choices."
        ]
      },
      {
        "heading": "Know Your Data: Map PHI Before You Build",
        "body": [
          "Start with a data map. List every field you collect, why you need it, where it is stored, who can access it, how long you keep it, and which vendors process it. Include free-text notes, uploaded documents, photos, device identifiers, IP addresses, support messages, backups, logs, and analytics events. Health data often leaks through side channels: a crash report containing a screen title, a push notification showing a result, or an analytics event named after a condition.",
          "Apply minimum necessary thinking. If a feature needs a step count, it may not need a diagnosis. If support needs an account email, it may not need clinical notes. Separate identifiers from health records where possible, use pseudonymous IDs in analytics, and avoid sending PHI to tools that do not need it. Every vendor that handles PHI for a covered entity generally needs a Business Associate Agreement, or BAA, before PHI flows to them. Check that the specific service and configuration are covered, because a vendor may offer a BAA for one product and not another, and some features, such as certain support or AI tools, may be excluded."
        ]
      },
      {
        "heading": "Administrative Safeguards",
        "body": [
          "Administrative safeguards are the management side of security. Conduct a risk analysis that identifies threats to electronic PHI, current controls, and gaps, then manage those risks with owners and dates. Write policies for access approval, workforce training, sanctions for misuse, contingency planning, backup and recovery, and periodic evaluation. Train staff on phishing, handling PHI, and reporting incidents quickly. A small team can keep this lightweight, but it should be written, dated, and actually followed.",
          "Access management deserves special attention. Give each person a unique account, use role-based access, require multi-factor authentication for staff and administrators, and review access when roles change or people leave. Shared logins make audit trails meaningless. For patient accounts, offer strong authentication, protect password reset flows, and consider session timeouts for sensitive screens. Balance security with usability so patients are not pushed into unsafe workarounds.",
          "Contracts matter. Keep BAAs, vendor security documents, and subcontractor lists organised. Ask vendors how they encrypt data, where data resides, how they log access, how they notify you of incidents, and how data is returned or deleted at the end of the contract. If a vendor will not sign a BAA and will receive PHI in a HIPAA-covered relationship, that is a stop sign, not a detail to fix later."
        ]
      },
      {
        "heading": "Technical and Physical Safeguards",
        "body": [
          "Technical safeguards include access control, audit controls, integrity protection, person or entity authentication, and transmission security. In practice: encrypt data in transit with modern TLS, encrypt data at rest, manage keys carefully, and never embed secrets in a mobile app package. Store tokens in platform secure storage. Validate input, encode output, patch dependencies, and test for common web and mobile vulnerabilities. Protect APIs with authentication, authorisation checks on every object, rate limiting, and careful error messages that do not reveal whether a record exists.",
          "Audit logging should record access to PHI, changes, exports, and administrative actions, with user, time, and record identifiers, while avoiding logging the PHI itself where possible. Protect logs from alteration and review them for unusual behaviour, such as bulk exports or access outside normal hours. Backups must be encrypted, tested, and protected with the same access rules as production. A backup that anyone can download is simply another copy of the database.",
          "Physical safeguards still matter in a cloud world. Control who can access offices, laptops, and devices; use disk encryption, screen locks, remote wipe for lost devices, and secure disposal of media. For cloud services, document the provider's physical controls and your own configuration responsibilities. Keep production access limited, use separate environments, and do not copy real PHI into development or test systems. Use synthetic test data that resembles the shape of real records without belonging to real people.",
          "Example:\n{\n  \"push_notification\": {\n    \"title\": \"You have a new message\",\n    \"body\": \"Open the app to view it securely\",\n    \"data\": { \"type\": \"message\", \"id\": \"msg_123\" }\n  }\n}",
          "The example above keeps health details out of the notification payload. The app fetches content after authentication instead of displaying sensitive text on a lock screen."
        ]
      },
      {
        "heading": "Privacy Features Users Can See",
        "body": [
          "Security controls are invisible to most users, so privacy features carry trust. Explain in plain language what you collect and why. Provide account deletion and data export flows where required or promised, and make sure deletion reaches backups and vendors according to your policy. Let users control notifications and sharing. If family members or caregivers can access an account, design explicit permissions and revocation rather than shared passwords.",
          "Be careful with marketing and analytics. Do not use PHI for advertising, and do not send condition names, medication names, or record identifiers to analytics or ad SDKs. Review every SDK in a health app as if it were a vendor receiving data, because technically it is. Remove SDKs you cannot explain."
        ]
      },
      {
        "heading": "Incident and Breach Readiness",
        "body": [
          "Prepare before an incident. Your plan should name who investigates, who decides whether notification duties apply, how evidence is preserved, and how users and partners are informed. Keep contact details for hosting, legal counsel, and key vendors offline as well as online. Practise with a tabletop exercise: a lost laptop, a misdirected email, a compromised staff account. Speed and accuracy matter, and guessing under pressure leads to mistakes.",
          "HIPAA readiness is not a badge you buy or a single scan result. It is a combination of contracts, risk analysis, access control, encryption, logging, training, and honest data minimisation. Build those habits early, keep evidence, and get qualified advice for your exact situation."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Data map example:\nField: appointment time + clinic name\nPurpose: reminders\nStored: encrypted database, region documented\nAccess: patient, assigned care team, limited support role\nVendors: hosting (BAA), push service (no PHI in payload)\nRetention: per policy, deleted on account closure workflow",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does HIPAA apply to every health app?",
        "a": "Not always. It generally applies to covered entities and their business associates. Consumer apps may face other laws instead. Get legal advice for your model."
      },
      {
        "q": "Is encryption enough for HIPAA compliance?",
        "a": "No. Encryption is important, but HIPAA also expects risk analysis, access control, audit logs, training, policies, BAAs where required, and breach readiness."
      },
      {
        "q": "Can I use analytics tools in a health app?",
        "a": "Only with great care. Avoid sending PHI to analytics, check whether a BAA is required and available, and remove SDKs that collect data you cannot justify. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "soc-2-compliance-startup-guide",
    "title": "SOC 2 Compliance for Startups: A Practical Starting Guide",
    "metaTitle": "SOC 2 Compliance Startup Guide | Trust Services Criteria | CheckMyAPK",
    "metaDescription": "SOC 2 compliance startup guide: understand Type I and Type II, Security criteria, evidence, access reviews, vendor risk, and audit readiness steps.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "soc 2 compliance startup"
    ],
    "excerpt": "Enterprise customers often ask startups for SOC 2. This guide explains the criteria, report types, and the controls to build before an audit.",
    "summaryPoints": [
      "SOC 2 reports on controls against Trust Services Criteria, most commonly Security.",
      "Type I checks design at a point in time; Type II checks operating effectiveness over a period.",
      "Start with access control, change management, logging, backups, and vendor reviews, then keep evidence continuously."
    ],
    "sections": [
      {
        "heading": "What SOC 2 Is, and What It Is Not",
        "body": [
          "SOC 2 is an auditing framework developed by the AICPA for service organisations. An independent CPA firm evaluates controls relevant to one or more Trust Services Criteria: Security, Availability, Processing Integrity, Confidentiality, and Privacy. Most startups begin with Security, sometimes adding Availability or Confidentiality when customers require them. The output is a report describing the system, controls, tests, and any exceptions. It is not a certificate that a product can never be breached, and it should never be marketed as a guarantee. Customers read SOC 2 reports to judge whether a vendor manages risk in a disciplined way.",
          "Startups usually pursue SOC 2 because a customer security review asks for it. A large customer may accept a roadmap and other evidence for a pilot, then require a report before production data flows. Planning early is cheaper than rushing. Controls need time to operate, especially for Type II, and evidence created the week before an audit rarely tells a convincing story. This article is general guidance, not audit or legal advice. Choose criteria and timing with your auditor and customer requirements in mind.",
          "A useful mindset is to treat SOC 2 as proof of habits you should already have: knowing who has access, reviewing changes before release, monitoring systems, backing up data, responding to incidents, and managing vendors. If those habits exist, the audit documents them. If they do not, the audit exposes the gap."
        ]
      },
      {
        "heading": "Type I vs Type II",
        "body": [
          "A Type I report evaluates whether controls are suitably designed at a specific date. It can be a useful first milestone when customers need something quickly and the company is still maturing. A Type II report evaluates design and operating effectiveness over an observation period, commonly several months. Auditors sample evidence across that period: access reviews, change approvals, incident tickets, backup tests, and log reviews. Type II generally carries more weight with enterprise buyers because it shows controls worked repeatedly, not only on paper.",
          "Decide based on customer deadlines and readiness. Some startups complete Type I, then begin a Type II observation window immediately. Others go straight to Type II if controls are already operating. Either way, define the system boundary carefully. Include the product, infrastructure, support tools, and subprocessors that affect customer data. Excluding a messy system that actually touches production data creates credibility problems."
        ]
      },
      {
        "heading": "The Controls Auditors Expect to See",
        "body": [
          "Access control is foundational. Use single sign-on where possible, require multi-factor authentication, enforce least privilege, and separate production access from everyday accounts. Joiner, mover, and leaver processes should grant, change, and remove access promptly. Quarterly or otherwise periodic access reviews should be documented, with reviewers confirming each person's access is still needed. Shared accounts and long-lived personal API keys undermine accountability; replace them with named accounts, scoped tokens, and rotation.",
          "Change management shows that production changes are authorised and tested. Use version control, pull requests, code review, automated tests, and deployment records that link a change to an approver and a release. Emergency changes need a defined path with after-the-fact review. Protect main branches, require reviews for sensitive code, and keep secrets out of repositories. Infrastructure as code helps because changes become reviewable and repeatable.",
          "System operations cover monitoring, logging, backups, and incident response. Centralise logs, alert on important failures and security events, and document who responds. Backups should be encrypted, access-controlled, and restore-tested; an untested backup is a hope, not a control. Maintain an incident response plan, a communication plan, and post-incident reviews. Vulnerability management should include scanning, dependency updates, penetration testing proportionate to risk, and tracked remediation with due dates.",
          "Risk assessment and vendor management complete the picture. Maintain a risk register, review it periodically, and record treatment decisions. Inventory vendors that store or process customer data, review their security posture, sign appropriate agreements, and monitor changes. Policies should be approved, versioned, communicated, and reviewed. Employee onboarding should include security training and confidentiality obligations, and background checks should follow applicable law and company policy."
        ]
      },
      {
        "heading": "Evidence: The Part Startups Underestimate",
        "body": [
          "Auditors test evidence. A policy saying access is reviewed quarterly needs dated review records. A claim that backups run daily needs job logs and restore test results. A statement that incidents are tracked needs tickets with timelines and resolutions. Compliance automation tools can collect evidence from cloud providers, identity systems, and code repositories, and they can flag gaps early. Tools help, but they do not create good controls by themselves. Someone must own each control, fix failures, and explain exceptions honestly.",
          "Keep evidence where it is generated, with timestamps and owners. Avoid screenshots without dates or context when a system export is available. If a control failed during the period, document detection, impact, and remediation. Auditors and customers generally respond better to a handled exception than to a suspiciously perfect story.",
          "Security awareness also produces evidence: training completion, phishing simulation results where used, and policy acknowledgements. Keep personal data in evidence minimal. Auditors need to test controls, not collect unnecessary employee information."
        ]
      },
      {
        "heading": "A Realistic Startup Roadmap",
        "body": [
          "First, confirm which criteria customers need and whether Type I or Type II is expected. Second, define scope and inventory systems, data, vendors, and access. Third, run a gap assessment against the criteria and prioritise fixes: MFA, access reviews, production access limits, change approvals, logging, backups, incident plan, vendor reviews, and policies. Fourth, operate controls for a period while collecting evidence. Fifth, complete a readiness review or pre-audit, fix gaps, then begin the formal audit window.",
          "Assign an owner, often an operations, engineering, or security lead, and give them authority to chase evidence. Founders should be visibly involved because customer trust and risk decisions sit with leadership. Budget for auditor fees, possible tooling, penetration testing, and engineering time. Costs vary widely by scope and company size, so obtain quotes rather than relying on generic figures."
        ]
      },
      {
        "heading": "Mistakes That Slow Audits Down",
        "body": [
          "Common delays include unclear scope, former employees with active accounts, production changes without review, backups never restored, vendors missing from the inventory, and policies copied from templates that do not match reality. Another mistake is promising customers a report date before controls have operated long enough. Be honest about stage: readiness in progress, Type I complete, or Type II observation underway, with dates you can support.",
          "SOC 2 success is mostly operational discipline made visible. Build controls that genuinely reduce risk, run them consistently, and keep evidence as a by-product. That serves customers, auditors, and your own team when something goes wrong."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "yaml",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Example change-control evidence checklist\nchange:\n  pull_request: \"PR link with reviewer approval\"\n  tests: \"CI run link, all required checks passed\"\n  risk: \"low | medium | high, with rollback note\"\n  deployment: \"timestamp, version, deployer\"\n  production_access: \"named account, MFA verified\"",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Which SOC 2 criteria should a startup choose first?",
        "a": "Most start with Security. Add Availability, Confidentiality, Processing Integrity, or Privacy when customer contracts or product risks require them."
      },
      {
        "q": "How long does SOC 2 Type II take?",
        "a": "It depends on readiness and the observation period. Controls must operate over time, so start gap fixes early and confirm timing with your auditor."
      },
      {
        "q": "Does SOC 2 mean our product is secure?",
        "a": "No. It reports on controls against criteria over a scope and period. It supports trust but is not a guarantee against incidents. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "iso-27001-small-company-guide",
    "title": "ISO 27001 for Small Companies: A Plain-Language Guide",
    "metaTitle": "ISO 27001 Small Company Guide | ISMS Basics Explained | CheckMyAPK",
    "metaDescription": "ISO 27001 small company guide: build an ISMS, assess risk, choose Annex A controls, keep evidence, and prepare for certification audit stages.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "iso 27001 small company"
    ],
    "excerpt": "ISO 27001 helps small companies manage information security systematically. Learn the ISMS cycle, risk assessment, controls, and audit process.",
    "summaryPoints": [
      "ISO 27001 certifies an information security management system, not a single product feature.",
      "Risk assessment drives which controls you select and how you justify exclusions.",
      "Small companies succeed with clear scope, named owners, and evidence kept as part of normal work."
    ],
    "sections": [
      {
        "heading": "What ISO 27001 Means for a Small Company",
        "body": [
          "ISO/IEC 27001 is an international standard for an information security management system, or ISMS. Instead of prescribing one tool, it requires an organisation to understand its context, assess information security risks, select controls, operate them, check whether they work, and improve. Certification is granted by an accredited certification body after audit, and it applies to a defined scope, such as a product, office, or whole company. Customers value it because it shows security is managed as a system rather than as occasional projects.",
          "For a small company, the challenge is not understanding that security matters. It is time. The same people sell, build, support, and fix. ISO 27001 can still fit if scope is honest and documentation is proportionate. A short policy that people follow beats a long manual nobody reads. This article is general guidance, not legal or certification advice. Confirm requirements with the current standard, your certification body, and qualified advisers where needed.",
          "Think of the ISMS as a loop. Plan by defining scope, assets, risks, and objectives. Do by implementing controls and training. Check through monitoring, internal audit, and management review. Act by correcting problems and improving. Auditors look for that loop operating over time, with leadership involvement."
        ]
      },
      {
        "heading": "Define Scope and Understand Your Assets",
        "body": [
          "Scope defines what the ISMS covers: locations, teams, products, systems, and data. A narrow scope can be legitimate, for example one SaaS product and its supporting operations, but it must not mislead customers. If sales, support, and engineering all touch customer data, excluding them because they are messy will not convince an auditor.",
          "Inventory information assets: customer data, source code, credentials, laptops, cloud services, databases, backups, contracts, and paper records if any. For each asset, note owner, classification, where it lives, and who can access it. Classification can be simple, such as public, internal, confidential, and restricted, with handling rules for each. The inventory supports risk assessment and helps you notice shadow tools that hold company data without oversight.",
          "Understand interested parties and obligations: customers, regulators, contracts, privacy law, payment rules, and platform requirements. A small company may face several overlapping duties. Mapping them once prevents duplicate controls and conflicting promises."
        ]
      },
      {
        "heading": "Risk Assessment Without Theatre",
        "body": [
          "Risk assessment identifies threats and vulnerabilities affecting confidentiality, integrity, and availability, then evaluates likelihood and impact. Examples include phishing leading to account takeover, a lost laptop exposing customer data, ransomware encrypting file storage, a cloud bucket misconfiguration, or a single administrator leaving with undocumented knowledge. Use a consistent scoring method, record existing controls, and decide whether to treat, tolerate, transfer, or avoid each risk. Leadership should approve risk acceptance criteria and significant residual risks.",
          "The Statement of Applicability lists Annex A controls, whether each applies, why, and whether it is implemented. Annex A in the current version groups controls into organisational, people, physical, and technological themes. You may add controls beyond Annex A when risk requires them. Exclusions need justification based on risk and obligations, not convenience. For example, a fully remote company still needs controls for remote working, device security, and information handling, even if office entry controls look different."
        ]
      },
      {
        "heading": "Controls Small Teams Should Prioritise",
        "body": [
          "Identity and access come first. Use unique accounts, multi-factor authentication, least privilege, prompt removal for leavers, and periodic access reviews. Protect administrator accounts separately and limit standing production access. Manage passwords with a password manager and prohibit sharing credentials in chat or documents.",
          "Protect endpoints and cloud services. Encrypt laptops, enable automatic updates, use reputable anti-malware or endpoint protection, and configure cloud storage to private by default. Back up important data, encrypt backups, and test restoration. Segment networks where practical, secure Wi-Fi, and control remote access. Patch operating systems, browsers, dependencies, and internet-facing services based on risk, and track overdue items.",
          "Secure development matters if you build software. Use code review, dependency scanning, secret scanning, protected branches, separate environments, and vulnerability testing. Keep production data out of development. Log security-relevant events, protect logs, and review alerts. Maintain an incident response plan with roles, contact details, evidence preservation, and customer communication steps. Practise it with a simple scenario.",
          "People controls include screening proportionate to role and law, confidentiality terms, security training, and clear reporting routes for phishing or mistakes. Supplier controls include due diligence, contract clauses, access limits, and periodic review for important vendors. Physical controls cover office access, clean desk habits, secure disposal, and protection of equipment outside the office."
        ]
      },
      {
        "heading": "Documentation and Evidence",
        "body": [
          "ISO 27001 requires certain documented information, but it does not require bureaucracy for its own sake. Keep an information security policy, scope, risk methodology and register, Statement of Applicability, objectives, roles, and records showing controls operate. Records include access reviews, training completion, internal audit results, management review minutes, incident tickets, backup tests, and corrective actions.",
          "Version control documents, assign owners, and review dates. If a policy says access is reviewed quarterly, calendar the review and file the result. Auditors sample records and interview staff. Employees should be able to explain, in their own words, how they report incidents, handle confidential data, and use approved tools. Training that only produces a signature is weak.",
          "Internal audit checks whether the ISMS conforms to the standard and your own requirements. It should be planned, objective, and followed by corrective action. Management review then looks at audit results, incidents, risks, objectives, resources, and improvement opportunities. These two activities prove the check and act parts of the loop."
        ]
      },
      {
        "heading": "Certification Audit Stages",
        "body": [
          "Certification usually involves a Stage 1 audit reviewing documentation and readiness, followed by Stage 2 evaluating implementation and effectiveness. Findings may be major or minor nonconformities, or opportunities for improvement. Major issues must be addressed within the certification body's process before certification. After certification, surveillance audits occur periodically, with recertification on a cycle. Maintaining the ISMS is therefore ongoing work, not a one-time project.",
          "Choose a certification body that is accredited for ISO 27001 and experienced with companies like yours. Be wary of anyone promising certification without proper audit. Prepare staff honestly, fix known gaps, and do not hide incidents or exceptions. Auditors expect a functioning system, not perfection.",
          "For a small company, ISO 27001 works best when it simplifies decisions: which data matters, who owns it, what could go wrong, which controls reduce risk, and how you know they work. Keep that loop visible and current, and customer security reviews become far easier."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Risk register row:\nAsset: Customer database\nThreat: Compromised admin account\nImpact: High | Likelihood: Medium\nExisting controls: MFA, least privilege, audit logs\nTreatment: Quarterly access review, alert on bulk export\nOwner: Engineering lead | Review date: set and tracked",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can a very small company get ISO 27001 certified?",
        "a": "Yes, if scope is clear and controls are proportionate. Small size changes documentation volume, not the need for risk management and evidence."
      },
      {
        "q": "How is ISO 27001 different from SOC 2?",
        "a": "ISO 27001 certifies a management system against an international standard. SOC 2 is an auditor's report on controls against Trust Services Criteria. Customers may ask for either or both."
      },
      {
        "q": "Do we need every Annex A control?",
        "a": "Controls are selected based on risk and obligations, with applicability justified in the Statement of Applicability. Exclusions must be defensible, not merely convenient. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "aws-security-checklist-s3-bucket",
    "title": "AWS Security Checklist: S3 Buckets, IAM, and Core Account Safety",
    "metaTitle": "AWS Security Checklist | S3 Bucket and IAM Safety Guide | CheckMyAPK",
    "metaDescription": "AWS security checklist for S3 buckets, IAM, MFA, CloudTrail, encryption, public access blocks, logging, backups, and cost alerts for small teams.",
    "category": "Cloud & BaaS",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "aws security checklist"
    ],
    "excerpt": "Most AWS incidents start with exposed storage, weak identities, or missing logs. Use this checklist to secure S3, IAM, and your AWS account.",
    "summaryPoints": [
      "Block public access on S3, encrypt data, enable versioning, and review bucket policies carefully.",
      "Use IAM least privilege, MFA, short-lived credentials, and remove unused access keys.",
      "Turn on CloudTrail, GuardDuty where suitable, billing alerts, and tested backups."
    ],
    "sections": [
      {
        "heading": "Start With the AWS Account Itself",
        "body": [
          "An AWS security checklist should begin at account level, because one compromised root account or administrator can undo every other control. Protect the root user with a strong unique password and multi-factor authentication, and do not use root for daily work. Store root credentials securely, limit who knows them, and review root usage alerts. Create named identities for people, require MFA, and use AWS IAM Identity Center or your identity provider where possible so access can be removed centrally when someone leaves.",
          "Separate workloads by account when the organisation grows. Production, development, and sandbox activity in separate AWS accounts limit blast radius and make billing and permissions clearer. Use AWS Organizations and service control policies for guardrails in larger setups, such as denying disabling CloudTrail or leaving the organisation. For a single small account, discipline matters even more: name resources clearly, tag owners, and review who can do what.",
          "Enable billing alerts and budgets. A security incident often shows up as a cost spike when attackers mine cryptocurrency or exfiltrate data. Billing alerts are not a security control by themselves, but they are a useful tripwire. Also set up alternate contacts so security and billing notices reach more than one person."
        ]
      },
      {
        "heading": "IAM: Least Privilege in Practice",
        "body": [
          "IAM mistakes are common because broad permissions are convenient during development and then forgotten. Grant only the actions and resources a role needs. Prefer roles over long-lived access keys, especially for applications running on AWS compute, where instance roles or task roles provide temporary credentials. For human access, use federated sign-in and temporary credentials. If access keys are unavoidable, scope them tightly, rotate them, store them in a secrets manager, and delete unused keys.",
          "Review policies for wildcards. A policy allowing s3:* on * may be far broader than intended. Use IAM Access Analyzer to find external access and unused permissions, and review findings regularly. Require MFA for sensitive actions through policy conditions where appropriate. Protect permission boundaries and avoid letting developers create policies that grant themselves administrator access.",
          "The example grants read access to one bucket prefix, not every bucket in the account. Adapt resource names and actions to your application, and test with a non-production identity before applying changes broadly."
        ]
      },
      {
        "heading": "S3 Bucket Security Checklist",
        "body": [
          "S3 buckets have caused many public data exposures because storage is easy to create and policies are easy to misunderstand. Turn on S3 Block Public Access at account level unless you have a deliberate public website use case, and keep bucket-level blocks enabled for private buckets. Review bucket policies and ACLs, disable ACLs through Bucket Owner Enforced where suitable, and confirm that no policy grants public read or write. Use IAM Access Analyzer for S3 to identify buckets shared externally.",
          "Encrypt data at rest. Use server-side encryption with AWS KMS where you need key control, audit trails, and separation of duties, and ensure bucket policies require encrypted transport. Deny requests that do not use TLS. Enable versioning for important buckets to recover from accidental deletion or overwrite, and consider MFA Delete or S3 Object Lock for critical records with careful planning, because retention settings can affect cost and deletion workflows.",
          "Turn on S3 server access logging or CloudTrail data events for sensitive buckets, understanding cost and volume. Use lifecycle rules to move old objects to cheaper storage or delete temporary uploads. Pre-signed URLs should expire quickly and grant only the needed action on one object. For user uploads, validate file type and size, scan where risk requires it, store uploads separately from application code, and never execute uploaded content.",
          "Example:\n{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"DenyInsecureTransport\",\n      \"Effect\": \"Deny\",\n      \"Principal\": \"*\",\n      \"Action\": \"s3:*\",\n      \"Resource\": [\n        \"arn:aws:s3:::example-private-bucket\",\n        \"arn:aws:s3:::example-private-bucket/*\"\n      ],\n      \"Condition\": {\n        \"Bool\": { \"aws:SecureTransport\": \"false\" }\n      }\n    }\n  ]\n}"
        ]
      },
      {
        "heading": "Network, Compute, and Database Basics",
        "body": [
          "Security groups should allow only required ports from required sources. Administrative ports such as SSH and RDP should not be open to the whole internet. Use AWS Systems Manager Session Manager, a bastion with MFA, or VPN access instead. Place databases in private subnets, restrict database security groups to application servers, and do not make database snapshots public. Encrypt EBS volumes, RDS storage, and snapshots, and test restoring from backups.",
          "Keep machine images and containers patched. Remove unused EC2 instances, load balancers, and test environments that still hold data. Use AWS WAF where a public web application needs protection against common attacks and rate-based rules, while remembering that a WAF does not fix vulnerable code. Protect APIs with authentication, authorisation, throttling, and input validation.",
          "Secrets belong in AWS Secrets Manager or Systems Manager Parameter Store with encryption and tight IAM policies, not in code, environment files committed to Git, or user data scripts visible to broad audiences. Rotate database passwords and API keys, and scan repositories for leaked credentials."
        ]
      },
      {
        "heading": "Logging, Detection, and Response",
        "body": [
          "Enable CloudTrail in all regions, deliver logs to a protected S3 bucket, and consider log file validation and organisation trails. CloudTrail records management events; data events for S3 and Lambda can add visibility for sensitive workloads at additional cost. Centralise logs, restrict who can delete them, and alert on root login, policy changes, security group changes, and CloudTrail modification.",
          "Consider Amazon GuardDuty for threat detection, AWS Security Hub for findings aggregation, and AWS Config rules to detect non-compliant resources such as unencrypted volumes or public buckets. Tools generate findings; people must triage them. Assign owners, set response expectations, and close the loop after remediation.",
          "Prepare an incident runbook. Know how to disable a compromised access key, isolate an instance, snapshot evidence, rotate secrets, and contact AWS Support. Keep contact details and account identifiers available to responders. Practise restoring a backup and revoking credentials before a real incident forces you to learn under pressure."
        ]
      },
      {
        "heading": "A Monthly Review Routine",
        "body": [
          "Once a month, review IAM users, roles, access keys, and external access findings. Check S3 public access settings and bucket policies. Review CloudTrail and GuardDuty findings, patch status, backup success, and billing anomalies. Remove unused resources and permissions. Small, regular reviews catch drift before an attacker or customer audit does.",
          "AWS provides strong security building blocks, but configuration decides whether they protect you. Lock down identity, keep S3 private and encrypted, log activity, and review regularly. Those habits prevent the most common and most damaging mistakes."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "json",
      "before": "// Before: apply the checks described in this guide",
      "after": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"ReadOnlyOneBucketPrefix\",\n      \"Effect\": \"Allow\",\n      \"Action\": [\"s3:GetObject\", \"s3:ListBucket\"],\n      \"Resource\": [\n        \"arn:aws:s3:::example-app-uploads\",\n        \"arn:aws:s3:::example-app-uploads/public/*\"\n      ]\n    }\n  ]\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should every S3 bucket block public access?",
        "a": "Private buckets should. Public website buckets are a deliberate exception and should contain only public assets, with policies reviewed carefully."
      },
      {
        "q": "Are IAM access keys safe for applications?",
        "a": "Roles with temporary credentials are preferred on AWS. If keys are unavoidable, scope, rotate, monitor, and store them in a secrets manager."
      },
      {
        "q": "Which AWS logs should I enable first?",
        "a": "CloudTrail across regions is the starting point. Add data events, VPC flow logs, and service logs based on sensitivity, cost, and investigation needs. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "google-cloud-security-checklist",
    "title": "Google Cloud Security Checklist for Small Teams",
    "metaTitle": "Google Cloud Security Checklist | IAM, Storage, Logging | CheckMyAPK",
    "metaDescription": "Google Cloud security checklist covering IAM, service accounts, Cloud Storage, VPC firewall rules, audit logs, encryption, secrets, and backups.",
    "category": "Cloud & BaaS",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "google cloud security checklist"
    ],
    "excerpt": "Secure Google Cloud projects with least-privilege IAM, private storage, audit logging, protected service accounts, and regular configuration reviews.",
    "summaryPoints": [
      "Organise projects by environment and grant IAM roles at the narrowest useful level.",
      "Protect service account keys, prefer workload identity, and review external sharing.",
      "Enable audit logs, alerts, encryption, backups, and Security Command Center where suitable."
    ],
    "sections": [
      {
        "heading": "Organise Projects and Ownership",
        "body": [
          "Google Cloud security starts with structure. Use folders and projects to separate production, staging, and experiments, so a test project cannot reach production data and permissions can differ by environment. Name projects clearly, assign owners, apply labels for cost and responsibility, and remove projects that are no longer used. A forgotten project with old service accounts and public storage is still part of your attack surface.",
          "Protect the Google Workspace or Cloud Identity accounts that administer cloud resources. Require strong passwords and two-step verification, preferably security keys for administrators. Limit super administrator access, review admin roles, and ensure more than one trusted person can recover access in an emergency. Cloud security fails quickly if one personal email account controls everything and is compromised or lost.",
          "Set budgets and billing alerts. Unexpected cost can signal cryptomining, data exfiltration, or a misconfigured service. Alerts should go to people who can act, not an unmonitored inbox."
        ]
      },
      {
        "heading": "IAM and Service Accounts",
        "body": [
          "Grant IAM roles at the narrowest level that works: a specific bucket, dataset, or project rather than the whole organisation. Prefer predefined roles over primitive Owner and Editor roles, and create custom roles when predefined roles are too broad. Review members regularly, remove former staff and contractors, and use groups so access changes follow team membership. Conditions can limit access by resource, time, or request attributes in suitable cases.",
          "Service accounts deserve special care. Each workload should have its own service account with only the permissions it needs. Avoid downloading service account keys; keys are long-lived credentials that leak through repositories, laptops, and build logs. Prefer attached service accounts on Compute Engine, workload identity on GKE, and short-lived credentials or service account impersonation for automation. If a key is unavoidable, restrict its use, store it in Secret Manager, rotate it, and monitor for use from unusual locations.",
          "Replace the placeholders with your own project and service account values. Run read-only review commands first, understand current access, and make changes in a controlled way so production workloads do not break unexpectedly."
        ]
      },
      {
        "heading": "Cloud Storage and Data Protection",
        "body": [
          "Cloud Storage buckets should be private by default. Avoid granting allUsers or allAuthenticatedUsers unless content is intentionally public. Use uniform bucket-level access to simplify permissions, enable public access prevention where suitable, and review bucket IAM policies for external domains or personal accounts. For public assets, use a separate bucket containing only public files, ideally behind a CDN with careful cache rules.",
          "Encrypt data at rest, which Google Cloud does by default for many services, and consider customer-managed encryption keys in Cloud KMS when you need control over key rotation, access, and audit. Require TLS for data in transit and protect database connections. Classify data so teams know which datasets need stricter handling, shorter retention, or regional limits.",
          "Enable versioning or retention policies for important buckets after considering cost and deletion duties. Use lifecycle rules for temporary files. Signed URLs should be short-lived and limited to one object and action. Validate user uploads, limit size and type, store them separately from code, and scan files when the product risk requires it. Back up databases and critical storage, encrypt backups, restrict restore permissions, and test restoration."
        ]
      },
      {
        "heading": "Network and Workload Security",
        "body": [
          "VPC firewall rules should follow least privilege. Do not open SSH or RDP to the whole internet. Use Identity-Aware Proxy for administrative access, OS Login for Compute Engine, and private Google access or Private Service Connect where appropriate. Keep databases on private IP addresses and allow connections only from application services.",
          "Patch virtual machines, container images, and dependencies. Use managed services where they reduce operational burden, but understand the shared responsibility model: Google secures the underlying platform, while you configure identity, data, network rules, and application code. For GKE, use private clusters where suitable, workload identity, network policies, image scanning, and admission controls. For Cloud Run and Cloud Functions, set ingress and invoker permissions deliberately; a function that should be internal must not allow unauthenticated invocation.",
          "Secrets belong in Secret Manager with IAM controls and audit logging, not in source code, container images, or plain environment files shared across teams. Rotate secrets, scan repositories for credentials, and separate secrets by environment so a staging leak does not expose production.",
          "Example:\n# Describe a bucket and check its IAM policy\ngcloud storage buckets describe gs://BUCKET_NAME\ngcloud storage buckets get-iam-policy gs://BUCKET_NAME\n\n# Review firewall rules in a project\ngcloud compute firewall-rules list --project=PROJECT_ID"
        ]
      },
      {
        "heading": "Logging, Monitoring, and Detection",
        "body": [
          "Cloud Audit Logs record administrative activity and, depending on configuration, data access. Ensure admin activity logs are retained and exported to a protected destination for important projects. Data access logs can be high volume and costly, so enable them thoughtfully for sensitive services. Protect log buckets and BigQuery datasets from deletion or alteration by the same administrators being monitored.",
          "Create alerts for IAM policy changes, service account key creation, firewall changes, bucket permission changes, and unusual billing. Security Command Center can surface vulnerabilities, misconfigurations, and threats, with features depending on tier. Treat findings as work items with owners and due dates. A dashboard full of ignored critical findings provides little protection.",
          "Maintain an incident response plan. Know how to disable a compromised account, revoke keys, isolate a virtual machine, preserve logs and snapshots, rotate secrets, and communicate with customers. Keep runbooks accessible if the primary cloud account is unavailable."
        ]
      },
      {
        "heading": "Regular Review Checklist",
        "body": [
          "Monthly, review project owners, IAM members, service accounts and keys, public buckets, firewall rules, unused resources, backup status, and security findings. Quarterly, review vendor access, data retention, restore tests, and incident contacts. After staff changes, remove access the same day and rotate shared secrets that person knew.",
          "Google Cloud gives small teams strong identity, logging, and encryption tools. The work is using them consistently: narrow permissions, private data, protected service accounts, monitored changes, and tested recovery. That combination prevents common breaches and makes customer security reviews much smoother."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Review who has access to a project\ngcloud projects get-iam-policy PROJECT_ID\n\n# List service accounts in a project\ngcloud iam service-accounts list --project=PROJECT_ID\n\n# Check for user-managed keys on one service account\ngcloud iam service-accounts keys list \\\n  --iam-account=SERVICE_ACCOUNT_EMAIL --project=PROJECT_ID",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should we download service account keys for our app?",
        "a": "Avoid keys where possible. Use attached service accounts, workload identity, impersonation, or short-lived credentials, and protect any unavoidable key carefully."
      },
      {
        "q": "How do we stop public Cloud Storage buckets?",
        "a": "Use public access prevention, uniform bucket-level access, organisation policies where suitable, and regular IAM reviews for external or public members."
      },
      {
        "q": "What should we log first in Google Cloud?",
        "a": "Start with admin activity audit logs and alerts on IAM, firewall, and storage changes. Add data access logs for sensitive services after weighing volume and cost. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "azure-security-basics-checklist",
    "title": "Azure Security Basics: A Checklist for Small Teams",
    "metaTitle": "Azure Security Checklist | Entra ID, Storage, Network Guide | CheckMyAPK",
    "metaDescription": "Azure security checklist for Entra ID, RBAC, MFA, storage accounts, network security groups, Key Vault, Defender, logging, encryption, and backups.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "azure security checklist"
    ],
    "excerpt": "Secure Azure subscriptions with strong identity, least-privilege RBAC, private storage, network controls, central logging, and regular reviews.",
    "summaryPoints": [
      "Protect Microsoft Entra ID accounts with MFA, Conditional Access, and privileged access controls.",
      "Keep storage accounts private, encrypt data, and put secrets in Azure Key Vault.",
      "Use activity logs, Microsoft Defender tools where suitable, backups, and cost alerts."
    ],
    "sections": [
      {
        "heading": "Start With Identity: Microsoft Entra ID",
        "body": [
          "Azure security depends heavily on Microsoft Entra ID, formerly Azure Active Directory. Every administrator and user with cloud access should use a named account with multi-factor authentication. Shared admin accounts destroy accountability and make removal difficult when someone leaves. Use Conditional Access policies to require MFA, block legacy authentication where possible, and apply stricter rules for administrators, risky sign-ins, and sensitive applications. Review guest users regularly; external collaborators often retain access long after a project ends.",
          "Use Privileged Identity Management where licensing allows so administrator roles are eligible rather than permanently active, requiring activation with justification and approval. At minimum, keep the number of subscription Owners and Global Administrators small, review them often, and protect break-glass emergency accounts with strong credentials, monitoring, and documented use. Emergency accounts should be excluded from some policies only with careful design and alerting, because they are powerful targets.",
          "Separate environments by subscription or resource group with clear ownership. Production, development, and test resources should not share the same permissions or data. Management groups and Azure Policy can enforce guardrails across subscriptions, such as allowed regions, required tags, or denying public storage. Start with audit mode to understand impact, then enforce policies that prevent known dangerous configurations."
        ]
      },
      {
        "heading": "RBAC and Least Privilege",
        "body": [
          "Azure role-based access control should grant the narrowest role at the narrowest scope. Reader on one resource group is very different from Owner on a subscription. Prefer built-in roles that match the job, create custom roles when needed, and assign access to groups rather than individuals where possible. Review role assignments, including inherited assignments from management groups and subscriptions, because access often accumulates through layers nobody remembers.",
          "Managed identities are preferred for Azure workloads that need to call other Azure services. They remove stored credentials from code and configuration. For applications outside Azure, use federated credentials or tightly controlled service principals, rotate secrets or certificates, and monitor sign-ins. Never commit connection strings, storage keys, or service principal secrets to Git. Scan repositories and build logs for leaked credentials.",
          "Replace placeholders with your own values. Review output before changing production settings, and test permission changes with a non-production account where possible."
        ]
      },
      {
        "heading": "Storage Accounts and Data Protection",
        "body": [
          "Storage account misconfiguration is a common Azure risk. Disable anonymous public access to blobs unless content is intentionally public, and keep public assets in a separate storage account. Restrict network access with firewall rules, virtual network rules, or private endpoints for sensitive data. Require secure transfer, set a modern minimum TLS version, and review shared access signatures: they should be short-lived, limited to one resource and permission set, and preferably tied to stored access policies or user delegation where suitable.",
          "Enable encryption at rest, which Azure provides for storage, and consider customer-managed keys in Key Vault when compliance or control requirements justify the extra management. Turn on soft delete and versioning for important blob data after considering cost and retention. Protect backups with separate permissions and test restoration. Azure Backup and site recovery features help only if recovery points are protected from the same compromised administrator who can delete production.",
          "Databases should use private networking where possible, firewall rules limited to application resources, Microsoft Entra authentication where supported, encrypted connections, and regular patching through managed services. Do not copy production data into development databases. Mask or generate test data instead."
        ]
      },
      {
        "heading": "Network Security Groups and Public Exposure",
        "body": [
          "Network security groups should allow only required traffic. Administrative ports such as RDP and SSH must not be open to the entire internet. Use Azure Bastion, VPN, or just-in-time VM access where suitable. Review public IP addresses, load balancers, application gateways, and Azure Firewall rules. Every public endpoint should have an owner and a reason.",
          "Use Azure Web Application Firewall for public web applications where appropriate, with rules tuned to reduce false positives. A WAF complements secure code; it does not replace input validation, authentication, authorisation, and dependency patching. Protect APIs with authentication, rate limiting, and careful error handling. Enable DDoS protection options based on risk and architecture, and understand which tier applies to your resources.",
          "Virtual machines need patching, endpoint protection, disk encryption, and limited local administrator access. Prefer managed platform services when they reduce maintenance, but configure identity, networking, and logging correctly. Remove unused VMs, disks, snapshots, and test resources that may contain data."
        ]
      },
      {
        "heading": "Key Vault, Secrets, and Certificates",
        "body": [
          "Azure Key Vault should hold secrets, keys, and certificates with RBAC or access policies limited by need. Enable soft delete and purge protection for important vaults, restrict network access, and log vault operations. Separate vaults by environment and application so a development compromise does not expose production secrets. Rotate secrets and certificates before expiry, automate renewal where possible, and alert on near-expiry or unusual access.",
          "Applications should retrieve secrets at runtime through managed identity rather than storing them in configuration files. If a secret appears in a repository, ticket, screenshot, or chat, treat it as exposed and rotate it. Deleting the message is not enough.",
          "Example:\n# List Key Vaults and check purge protection setting\naz keyvault list --output table\naz keyvault show --name KEY_VAULT_NAME \\\n  --query \"{softDelete:properties.enableSoftDelete, purgeProtection:properties.enablePurgeProtection}\""
        ]
      },
      {
        "heading": "Logging, Defender, and Incident Readiness",
        "body": [
          "Enable Azure Activity Log export and diagnostic settings for important resources into Log Analytics, storage, or a SIEM, with retention matched to investigation and compliance needs. Alert on role assignment changes, policy changes, Key Vault access anomalies, storage public access changes, and sign-in risk. Microsoft Defender for Cloud can assess posture and surface recommendations; Defender plans for servers, storage, databases, and containers add threat detection depending on configuration and licensing. Assign owners to recommendations and track remediation rather than chasing a score alone.",
          "Set budgets and cost alerts. A sudden spend increase can indicate compromised resources. Prepare an incident runbook covering account disablement, session revocation, key rotation, resource isolation, evidence preservation, and customer communication. Keep emergency contacts and subscription identifiers available to responders.",
          "Review monthly: administrators, guest users, role assignments, public storage, network rules, Key Vault access, backup success, patch status, Defender recommendations, and unused resources. Azure security improves through steady review, because permissions and public endpoints drift as projects move quickly."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "# List role assignments for a resource group\naz role assignment list --resource-group RESOURCE_GROUP --output table\n\n# Show storage account network and public access settings\naz storage account show --name STORAGE_ACCOUNT \\\n  --resource-group RESOURCE_GROUP \\\n  --query \"{publicNetworkAccess:publicNetworkAccess, allowBlobPublicAccess:allowBlobPublicAccess}\"",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the first Azure security step for a small team?",
        "a": "Secure Entra ID with MFA and Conditional Access, reduce permanent administrators, and review who has Owner access to subscriptions."
      },
      {
        "q": "Should storage accounts allow public blob access?",
        "a": "Only for intentionally public content in a separate account. Private data should disable anonymous access and use network restrictions or private endpoints."
      },
      {
        "q": "Where should Azure app secrets be stored?",
        "a": "In Azure Key Vault, accessed through managed identity where possible. Do not store secrets in code, Git, screenshots, or plain configuration files. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "docker-container-security-checklist",
    "title": "Docker Container Security Checklist for Developers",
    "metaTitle": "Docker Security Checklist | Image, Runtime, Registry Guide | CheckMyAPK",
    "metaDescription": "Docker security checklist for base images, non-root users, secrets, vulnerability scanning, resource limits, networks, logging, and host hardening.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "docker security checklist"
    ],
    "excerpt": "Containers package apps neatly, but they do not remove security duties. Use this Docker checklist for images, runtime settings, secrets, and hosts.",
    "summaryPoints": [
      "Use small trusted base images, pin versions, scan for vulnerabilities, and rebuild regularly.",
      "Run as a non-root user, drop capabilities, set resource limits, and use read-only filesystems where possible.",
      "Keep secrets out of images and protect the Docker host and registry as production systems."
    ],
    "sections": [
      {
        "heading": "Containers Are Not Virtual Machines",
        "body": [
          "Docker containers share the host kernel and isolate processes through namespaces and control groups. That makes them efficient, but a container escape, privileged container, or compromised Docker daemon can affect the host and neighbouring containers. Treat container security as layers: trusted images, minimal packages, non-root runtime, limited capabilities, network restrictions, secret management, patched hosts, and monitoring. No single setting makes a container safe.",
          "Start with the host. Keep the operating system and Docker Engine updated, restrict who can access the Docker socket, and never expose the Docker daemon TCP port without strong authentication and encryption. Access to /var/run/docker.sock is effectively powerful host access in many setups, so mounting it into a container should be rare, justified, and tightly controlled. Separate production hosts from development machines, and do not run untrusted images on production infrastructure."
        ]
      },
      {
        "heading": "Build Safer Images",
        "body": [
          "Choose base images from official or trusted publishers, prefer minimal variants such as slim or distroless where compatible, and pin versions or digests so builds are reproducible. A tag like latest can change without review. Update base images regularly because operating system packages inside the image do not patch themselves when the host updates. Rebuild and redeploy images on a schedule and when critical vulnerabilities are fixed.",
          "Use multi-stage builds so compilers, package caches, and build tools do not ship in the final image. Copy only required files, use a .dockerignore file to exclude secrets, local configuration, test data, and version control history, and avoid installing debugging tools in production images unless needed. Fewer packages mean fewer vulnerabilities and a smaller attack surface.",
          "Scan images for known vulnerabilities in CI and in the registry. Tools can report operating system and language dependency issues, but scanning is not a substitute for updating. Set a policy for critical and high findings, track exceptions with expiry dates, and scan again after fixes. Sign images or verify signatures where your supply chain supports it, and pull from a private registry with authentication for internal images.",
          "This example uses a multi-stage build and runs as the built-in non-root node user. Adapt the base image, user, and commands to your stack, and ensure files are readable by that user without broad write permissions."
        ]
      },
      {
        "heading": "Run With Least Privilege",
        "body": [
          "Do not run containers as root unless there is a specific, reviewed reason. Create a dedicated user in the image or use the runtime user option, and ensure the application can write only to directories it needs. Drop Linux capabilities and add back only those required. Avoid --privileged, which removes much of the isolation. Use no-new-privileges, seccomp and AppArmor or SELinux profiles where available, and a read-only root filesystem with temporary writable mounts for paths that truly need them.",
          "Set CPU and memory limits so one container cannot starve the host or neighbours. Configure restart policies deliberately, health checks that reflect real readiness, and log rotation so container logs do not fill the disk. Publish only required ports, bind administrative services to localhost or private networks, and place containers on separate Docker networks by function. A public web container should not have direct network access to every internal service.",
          "Example:\nservices:\n  app:\n    image: example/app:1.4.2\n    user: \"10001:10001\"\n    read_only: true\n    tmpfs:\n      - /tmp\n    cap_drop:\n      - ALL\n    security_opt:\n      - no-new-privileges:true\n    mem_limit: 512m\n    cpus: \"1.0\"\n    ports:\n      - \"127.0.0.1:3000:3000\"\n    environment:\n      - NODE_ENV=production",
          "This Compose example is a starting point, not a universal configuration. Some applications need specific capabilities, writable paths, or network access; add those narrowly and document why."
        ]
      },
      {
        "heading": "Secrets and Configuration",
        "body": [
          "Never bake secrets into an image. Anyone who can pull the image can extract layers and recover files, including deleted ones in earlier layers. Do not pass secrets as build arguments for production images, because they may appear in image history or build logs. Use Docker secrets, orchestrator secrets, a cloud secrets manager, or runtime injection with strict access control. Rotate secrets when staff leave or exposure is suspected.",
          "Separate configuration by environment and keep production credentials out of development. Scan repositories and images for credentials. Environment variables are convenient but can leak through process inspection, error pages, and logs, so protect access to container inspection and avoid printing configuration at startup. Mount secret files with restrictive permissions where supported."
        ]
      },
      {
        "heading": "Data, Volumes, and Backups",
        "body": [
          "Containers are disposable; data is not. Use named volumes or external databases for persistent data, encrypt storage where required, and back up volumes and databases with tested restoration. Understand which paths are writable and who owns them. A container running as non-root may fail if volume permissions are wrong, but solving that by running as root or making everything world-writable creates new risk.",
          "Do not mount sensitive host directories into containers unless necessary. Mount read-only where possible. Avoid mounting the Docker socket, host root filesystem, or credential directories. If a tool truly needs host access, isolate it, review its permissions, and monitor its activity."
        ]
      },
      {
        "heading": "Monitoring and Updates",
        "body": [
          "Centralise container logs, protect them from tampering, and alert on repeated restarts, privilege changes, new containers, image pulls from unknown registries, and host resource exhaustion. Runtime security tools can detect suspicious process execution or file changes, but they need tuning. Keep an inventory of running images and versions so you know what to rebuild when a vulnerability is announced.",
          "Update strategy matters. Rebuilding an image without redeploying it changes nothing. Automate builds, tests, scans, and deployments, keep rollback images available, and remove old vulnerable images from hosts and registries according to retention policy. Test updates in staging with production-like configuration.",
          "Docker security is mostly disciplined minimalism: small images, non-root processes, few capabilities, private networks, protected secrets, patched hosts, and regular rebuilds. Apply those habits and containers become a controlled packaging method rather than a convenient way to ship risk."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "dockerfile",
      "before": "// Before: apply the checks described in this guide",
      "after": "FROM node:20-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\n\nFROM node:20-alpine\nENV NODE_ENV=production\nWORKDIR /app\nCOPY --from=build /app ./\nUSER node\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is running a container as root always wrong?",
        "a": "It increases risk if the container is compromised. Prefer a non-root user and document any exception with compensating controls."
      },
      {
        "q": "Does image scanning make a container secure?",
        "a": "No. Scanning finds known vulnerabilities. You still need updates, least privilege, secret protection, network limits, and host patching."
      },
      {
        "q": "Can I put API keys in a Docker image for a private app?",
        "a": "No. Image layers can be extracted by anyone with pull access. Inject secrets at runtime through a secrets manager or orchestrator secret. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "kubernetes-security-basics",
    "title": "Kubernetes Security Best Practices for Growing Teams",
    "metaTitle": "Kubernetes Security Best Practices | RBAC, Pods, Network | CheckMyAPK",
    "metaDescription": "Kubernetes security best practices for RBAC, namespaces, pod security, network policies, secrets, image scanning, audit logs, and cluster updates.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "kubernetes security best practices"
    ],
    "excerpt": "Kubernetes power needs guardrails. Learn practical controls for identity, pods, networks, secrets, supply chain, and cluster operations.",
    "summaryPoints": [
      "Use namespaces, RBAC least privilege, and separate service accounts for each workload.",
      "Apply Pod Security Standards, network policies, resource limits, and non-root containers.",
      "Scan images, protect secrets, enable audit logging, and keep Kubernetes and nodes updated."
    ],
    "sections": [
      {
        "heading": "Kubernetes Security Is a System Problem",
        "body": [
          "Kubernetes automates deployment and scaling, but it also concentrates power. A user or workload with excessive permissions can read secrets, deploy privileged pods, reach internal services, or exhaust cluster resources. Kubernetes security best practices therefore cover identity, workload configuration, network segmentation, supply chain, secrets, logging, and upgrades. Managed services such as EKS, GKE, and AKS secure parts of the control plane, while you remain responsible for workloads, permissions, data, and configuration.",
          "Start by defining who owns the cluster and which environments it serves. Separate production from development by cluster where risk or compliance requires it, or at least by namespace with strong policies. A shared cluster without isolation turns a test workload into a production neighbour. Document cluster access, break-glass procedures, backup strategy, and upgrade responsibility. If nobody owns upgrades, the cluster will age into known vulnerabilities.",
          "Use infrastructure as code and GitOps or reviewed deployment pipelines so changes are traceable. Direct manual changes to production with broad administrator credentials make audits and incident investigation difficult. Protect the pipeline as carefully as the cluster, because whoever can deploy can often access data."
        ]
      },
      {
        "heading": "Identity, RBAC, and Service Accounts",
        "body": [
          "Authenticate human users through your identity provider where possible, require multi-factor authentication, and map groups to Kubernetes RBAC roles. Grant namespace-scoped permissions rather than cluster-admin. Developers may need to view pods and logs in staging, but that does not require reading production secrets or modifying cluster-wide resources. Review ClusterRoleBindings regularly and remove stale users, groups, and service accounts.",
          "Each workload should use its own service account with only the API permissions it needs. Many applications need no Kubernetes API access at all; disable automatic token mounting where the pod does not call the API. Avoid using the default service account for real workloads. Short-lived bound tokens are preferable to long-lived service account token secrets. If a workload must access cloud services, use cloud workload identity integration rather than static cloud keys stored in the cluster.",
          "This example lets one service account read one named ConfigMap in one namespace. It does not grant secret access, pod creation, or cluster-wide rights."
        ]
      },
      {
        "heading": "Pod and Container Security",
        "body": [
          "Apply Pod Security Standards through namespace labels or policy engines. The restricted profile is a strong target for most workloads: non-root users, dropped capabilities, seccomp, no privilege escalation, and limited volume types. Some system components need exceptions; isolate and document them rather than weakening every namespace.",
          "Containers should run as non-root, use read-only root filesystems where possible, drop all Linux capabilities and add back only required ones, and set CPU and memory requests and limits. Resource limits protect neighbours from noisy or compromised workloads and help the scheduler make sensible decisions. Avoid privileged containers, host networking, host PID, and hostPath mounts unless there is a reviewed platform need. Those settings can bridge the gap between container and node.",
          "Use liveness and readiness probes carefully, set image pull policies deliberately, and pin image versions or digests. The latest tag makes deployments unpredictable and rollbacks unclear. Admission controllers and policy tools can reject images from untrusted registries, containers running as root, or deployments without resource limits.",
          "Example:\napiVersion: v1\nkind: Namespace\nmetadata:\n  name: production\n  labels:\n    pod-security.kubernetes.io/enforce: restricted\n    pod-security.kubernetes.io/audit: restricted\n    pod-security.kubernetes.io/warn: restricted\n---\n# Container securityContext example\nsecurityContext:\n  runAsNonRoot: true\n  runAsUser: 10001\n  allowPrivilegeEscalation: false\n  readOnlyRootFilesystem: true\n  capabilities:\n    drop: [\"ALL\"]\n  seccompProfile:\n    type: RuntimeDefault"
        ]
      },
      {
        "heading": "Network Segmentation",
        "body": [
          "By default, pods can often communicate broadly unless network policies restrict them. Start with a default-deny policy in sensitive namespaces, then allow required traffic explicitly: ingress from the ingress controller, egress to specific services, DNS, and approved external endpoints. Network policies depend on a CNI plugin that enforces them, so verify enforcement rather than assuming a policy object alone protects you.",
          "Protect ingress with TLS, authentication where needed, rate limiting, and a web application firewall when appropriate. Internal services should still authenticate and authorise requests; being inside the cluster is not proof of trust. Use service mesh or mutual TLS where the complexity is justified by security and observability needs, and manage certificates carefully.",
          "Control egress. A compromised pod that can reach any internet address can exfiltrate data or join malicious activity. Egress policies, proxies, and DNS monitoring help, especially for workloads handling sensitive data. Also protect metadata endpoints on cloud nodes so pods cannot steal node credentials; workload identity and metadata protections should be configured according to your cloud provider guidance."
        ]
      },
      {
        "heading": "Secrets, Images, and Supply Chain",
        "body": [
          "Kubernetes Secrets are base64-encoded by default, not encrypted by that encoding. Enable encryption at rest for etcd or use a cloud KMS provider, restrict secret access through RBAC, and consider an external secrets manager that syncs only required secrets into namespaces. Rotate credentials, separate secrets by environment, and never commit plaintext secrets to Git. Sealed or encrypted secret workflows still need key protection and review.",
          "Scan container images for vulnerabilities, sign images where supported, and verify provenance through admission policy. Maintain a private registry, remove old vulnerable images, and rebuild base images regularly. Generate a software bill of materials for important workloads so you can answer quickly whether a new vulnerability affects you. Dependency updates should flow through tests and staged rollouts, not emergency manual edits."
        ]
      },
      {
        "heading": "Logging, Monitoring, and Upgrades",
        "body": [
          "Enable Kubernetes audit logging for API activity, especially authentication failures, RBAC changes, secret access, exec into pods, and deployments. Ship logs to a protected central system with retention and alerts. Monitor node health, pod restarts, resource saturation, policy violations, and unusual network traffic. Runtime detection tools can flag shell execution in containers or unexpected file changes, but alerts need owners and runbooks.",
          "Keep Kubernetes, node operating systems, container runtime, ingress controllers, and add-ons updated. Plan version upgrades before support ends, test in staging, and understand API deprecations. Back up etcd where you manage it, cluster configuration, persistent volumes, and application data; test restoration. A cluster that cannot be rebuilt or restored is an availability risk.",
          "Incident readiness should cover compromised credentials, malicious pods, node isolation, secret rotation, image rollback, and customer communication. Practise revoking a service account and deploying a patched image. Kubernetes rewards teams that automate guardrails: policies in code, reviews in pipelines, alerts with owners, and upgrades on schedule. Those habits keep cluster power useful rather than dangerous."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "yaml",
      "before": "// Before: apply the checks described in this guide",
      "after": "apiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: app-config-reader\n  namespace: production\nrules:\n  - apiGroups: [\"\"]\n    resources: [\"configmaps\"]\n    resourceNames: [\"app-config\"]\n    verbs: [\"get\"]\n---\napiVersion: rbac.authorization.k8s.io/v1\nkind: RoleBinding\nmetadata:\n  name: app-config-reader\n  namespace: production\nsubjects:\n  - kind: ServiceAccount\n    name: app\n    namespace: production\nroleRef:\n  kind: Role\n  name: app-config-reader\n  apiGroup: rbac.authorization.k8s.io",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should developers have cluster-admin access?",
        "a": "Rarely. Grant namespace-scoped RBAC based on job needs, use identity provider groups, and reserve cluster-admin for a small number of operators with MFA."
      },
      {
        "q": "Are Kubernetes Secrets encrypted automatically?",
        "a": "Base64 encoding is not encryption. Enable encryption at rest, restrict RBAC access, and consider an external secrets manager."
      },
      {
        "q": "What network policy should we add first?",
        "a": "A default-deny policy in sensitive namespaces, followed by explicit allows for DNS, ingress, and required service-to-service traffic, with CNI enforcement verified. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. ---"
      }
    ]
  },
  {
    "slug": "bug-bounty-program-how-to-start",
    "title": "Bug Bounty Program: How to Start One Safely",
    "metaTitle": "Bug Bounty Program Guide | How to Start One Safely | CheckMyAPK",
    "metaDescription": "Bug bounty program guide: define scope, rules, rewards, safe harbour, triage, disclosure timelines, and fixes before inviting security researchers.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "bug bounty program"
    ],
    "excerpt": "A bug bounty can bring skilled researchers to your product, but only with clear scope, fair rules, fast triage, and a team ready to fix findings.",
    "summaryPoints": [
      "Fix basic security, logging, and incident response before inviting public testing.",
      "Publish clear scope, rules, safe harbour, reward criteria, and disclosure expectations.",
      "Triage respectfully, pay fairly for valid impact, and turn reports into lasting fixes."
    ],
    "sections": [
      {
        "heading": "What a Bug Bounty Program Is",
        "body": [
          "A bug bounty program invites security researchers to find and report vulnerabilities in defined systems, usually in exchange for recognition or payment based on severity and impact. Companies run private programs with invited researchers, public programs open to many participants, or vulnerability disclosure programs that accept reports without monetary rewards. A bounty is not a substitute for secure development, penetration testing, code review, or monitoring. It works best when the basics are already in place and the team can respond to findings quickly.",
          "The value is diverse testing. Researchers try unusual inputs, chained weaknesses, business logic flaws, and mobile or API issues that internal tests may miss. The risk is operational: unclear scope can lead to testing of third-party systems, duplicate reports can overwhelm triage, and slow responses damage trust. Starting safely means preparing scope, rules, budget, triage, and remediation before launch. This article is general guidance, not legal advice. Have qualified counsel review program terms, safe harbour language, tax and payment duties, and privacy obligations.",
          "Do not launch a public bounty because competitors have one. Launch when you can answer three questions: what may researchers test, how will reports be handled, and who fixes valid issues within a reasonable time. If those answers are vague, begin with a disclosure policy and private testing."
        ]
      },
      {
        "heading": "Get Ready Before Inviting Researchers",
        "body": [
          "Fix known critical issues first. Review authentication, authorisation, password reset, payment flows, file upload, admin panels, APIs, and mobile app secrets. Ensure logging and alerting can distinguish researcher activity from attacks, and prepare an incident process for a report that suggests active exploitation. Back up systems, protect production data, and provide test accounts or a staging environment where possible so researchers do not need real customer data to prove impact.",
          "Decide scope precisely. List domains, apps, APIs, and versions in scope, and list exclusions such as third-party services, social engineering, physical attacks, denial of service, spam, and testing against other customers' data. If a subdomain belongs to a vendor, exclude it or obtain permission. Researchers should know whether mobile apps, browser extensions, and beta features are included. Ambiguous scope creates disputes and accidental unauthorised testing.",
          "Set rules of engagement. Require researchers to stop when they access sensitive data, report promptly, avoid data destruction or service disruption, use only their own test accounts, and keep findings confidential until disclosure is agreed. Provide a secure reporting channel and ask for clear reproduction steps, affected asset, impact, and evidence with personal data minimised. State response targets you can meet, such as acknowledgement and triage timelines, without promising what the team cannot deliver."
        ]
      },
      {
        "heading": "Rewards, Severity, and Fairness",
        "body": [
          "Reward tables should reflect impact, not only technical labels. A stored cross-site scripting flaw in an admin panel, an authorisation bypass exposing customer records, and a self-only issue with no realistic victim path do not deserve the same response. Use a severity framework such as CVSS as one input, then consider data sensitivity, exploitability, user interaction, and business context. Publish ranges or criteria clearly enough that researchers can judge whether participation is worthwhile, while retaining room for exceptional impact.",
          "Budget honestly. A public program can produce many duplicates and low-severity reports, especially at launch. Private programs help control volume and quality while you learn triage. Platforms can provide researcher access, payment handling, mediation, and triage support, but they do not remove your duty to fix issues and communicate. Compare platform fees, researcher community, tax handling, and disclosure support before choosing. Avoid inventing reward promises you cannot fund.",
          "Pay promptly for valid reports according to policy. If a report is duplicate, explain that an earlier report covered the same root cause. If it is informative or out of scope, say why respectfully and point to the relevant rule. Researchers remember programs that communicate clearly, even when a report is not rewarded. Unfair or silent handling quickly reduces report quality."
        ]
      },
      {
        "heading": "Safe Harbour and Disclosure",
        "body": [
          "Safe harbour language tells good-faith researchers that you will not pursue legal action for testing within the rules. It should be reviewed by counsel and aligned with the program terms. Safe harbour cannot authorise testing against systems you do not own, and it should not encourage access to real customer data. Clear language builds trust and reduces fear that a helpful report will be treated as an attack.",
          "Disclosure policy should state when researchers may publish, how coordinated disclosure works, and what happens if a fix takes longer than expected. Many programs aim to fix and disclose within an agreed period, with extensions for complex issues communicated early. Credit researchers who want recognition, and respect anonymity where requested. Publish summaries of fixed issues when appropriate, without exposing details that endanger users who have not updated.",
          "Prepare for reports that are not vulnerabilities: misconfigurations, best-practice suggestions, scanner output without impact, and issues in excluded systems. Acknowledge them, classify consistently, and use recurring themes to improve documentation or hardening. Do not argue publicly with researchers. Mediation through a platform or a calm private explanation usually resolves disputes better."
        ]
      },
      {
        "heading": "Triage and Remediation Workflow",
        "body": [
          "Assign a triage owner and backup. Acknowledge reports, reproduce safely, assign severity, check duplicates, and create an engineering ticket with root cause and affected assets. For critical issues, involve incident response, consider temporary mitigations, rotate exposed secrets, and review logs for exploitation. Fix the root cause across similar endpoints, not only the reported URL. Add regression tests and, where relevant, detection rules.",
          "Track metrics that matter: time to acknowledge, time to triage, time to fix by severity, duplicate rate, reopened issues, and researcher satisfaction. Review scope after major product launches, acquisitions, or new mobile releases. Retire assets that no longer exist and add new ones deliberately. Periodically test the reporting channel itself so a broken form does not silence researchers.",
          "Communicate status updates even when the fix is pending. Silence feels like dismissal. A short update naming the stage, such as reproduced, fix in review, or deployed and verifying, keeps trust. After deployment, ask the researcher to retest where appropriate and close the loop."
        ]
      },
      {
        "heading": "Starting Small and Growing",
        "body": [
          "A sensible path is disclosure policy first, then a private bounty with a limited researcher group, then public launch when triage and fixes are stable. Expand scope gradually, raise rewards for high-impact areas you want tested, and run focused events around new features. Keep improving secure development so the same classes of bugs stop recurring.",
          "A bug bounty program is a relationship with the research community. Clear scope, fair rewards, safe harbour, respectful triage, and real fixes earn good reports. Treat researchers as partners in protecting users, and the program becomes more than a payment table; it becomes an early-warning system for your product."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Program scope example:\nIn scope:\n- https://app.example.com\n- https://api.example.com\n- Android app com.example.app (current release)\n\nOut of scope:\n- Third-party hosted services and vendor subdomains\n- Denial of service, social engineering, physical attacks\n- Accessing, modifying, or deleting other users' data\n- Automated scanning that degrades service availability",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should we start with a public or private bug bounty?",
        "a": "Many teams start private to control volume and learn triage, then open publicly when scope, budget, and fix capacity are ready."
      },
      {
        "q": "What should be out of scope in a bug bounty?",
        "a": "Typically third-party systems, denial of service, social engineering, physical attacks, and accessing other users' data. Define exclusions clearly for your product."
      },
      {
        "q": "Does a bug bounty replace penetration testing?",
        "a": "No. Bounties complement secure development, code review, scanning, and penetration testing. Each method finds different issues at different depths. Run a free scan on CheckMyAPK to check your app or website for common security issues before release — Free = 1 app or website. # CheckMyAPK Blog Articles — Part 3 (10 Articles)"
      }
    ]
  },
  {
    "slug": "responsible-disclosure-policy-template",
    "title": "Responsible Disclosure Policy Template: What to Include and How to Publish It",
    "metaTitle": "Responsible Disclosure Policy Template for Apps and Websites | CheckMyAPK",
    "metaDescription": "Use this responsible disclosure policy template to invite safe security reports, set clear scope and rules, and respond to researchers in an organised way.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "responsible disclosure policy"
    ],
    "excerpt": "A clear responsible disclosure policy tells security researchers how to report a flaw safely, what is in scope, and what response they can expect from your team.",
    "summaryPoints": [
      "A good policy covers scope, reporting channel, rules of engagement, and response timelines.",
      "Publish it at a stable URL and link it from your footer, contact page, and security.txt file."
    ],
    "sections": [
      {
        "heading": "What a Responsible Disclosure Policy Should Cover",
        "body": [
          "Start with scope. List the products, domains, and app packages that are in scope, for example your main website, your API domain, and your Android app. Also list what is out of scope, such as third-party services you do not control, physical attacks, and social engineering of your staff. Clear scope prevents wasted effort on systems you cannot fix and reduces arguments later.",
          "Next, explain how to report. Give one dedicated email address, such as security@yourdomain.com, and say what a useful report contains: a description of the issue, steps to reproduce it, the affected URL or app version, and any screenshots or proof of concept that is safe to share. Ask reporters not to include other users' personal data in the report. If you accept encrypted mail, publish your public key; if not, do not pretend that you do.",
          "Then set the rules of engagement. Ask researchers to test only with accounts they own, to avoid accessing, modifying, or deleting other users' data, to avoid denial-of-service testing, spam, and automated scanning that degrades the service, and to stop testing and report immediately if they encounter personal data. In return, state your safe-harbour promise: if a researcher follows the policy in good faith, you will not pursue legal action against them for that research.",
          "Finally, describe your side of the process. Say how quickly you aim to acknowledge a report, how you will keep the reporter updated, and how disclosure will be coordinated after a fix is released. Only promise timelines you can realistically meet. A small team might acknowledge within a few business days; that is fine if it is honest. Also state whether you offer rewards. If you do not run a bounty, say so plainly and offer thanks or a public credit list instead, with the researcher's permission."
        ]
      },
      {
        "heading": "A Template You Can Adapt",
        "body": [
          "The following structure works for most apps and websites. Replace the bracketed parts with your own details and have it reviewed before publishing, especially the safe-harbour wording.",
          "Keep the language plain. Researchers from many countries may read it, and legalistic wording can discourage exactly the careful reporters you want to attract."
        ]
      },
      {
        "heading": "How to Publish It So People Find It",
        "body": [
          "Publish the policy at a stable, guessable URL such as /security or /responsible-disclosure, and link to it from your website footer and contact page. For an Android app, link to the same page from your Play Store listing description or your in-app help section, and make sure the policy names the app package so it is clear the app is covered.",
          "Also add a security.txt file at /.well-known/security.txt. This is a simple text standard that security tools and researchers check automatically. A minimal example looks like this:",
          "Example:\nContact: mailto:security@example.com\nPolicy: https://example.com/responsible-disclosure\nPreferred-Languages: en\nExpires: 2027-12-31T00:00:00.000Z",
          "The Expires field matters: an expired security.txt signals that nobody maintains it. Set a reminder to renew it before the date passes, and update the contact address whenever your team changes."
        ]
      },
      {
        "heading": "Handling a Report When It Arrives",
        "body": [
          "The policy only works if the inbox behind it is monitored. Assign an owner, even if it is one developer, and check the mailbox on a regular schedule. When a report arrives, acknowledge it, reproduce the issue in a safe environment, assess its impact, and fix it based on severity. Keep the reporter informed at each stage, even if the update is simply that you are still working on it. Silence is what pushes researchers toward public disclosure.",
          "After the fix is deployed, agree on a disclosure timeline with the reporter and credit them if they wish. Then review how the flaw happened and whether a similar issue exists elsewhere in your code. Each report is free testing; treat it that way."
        ]
      },
      {
        "heading": "Common Mistakes to Avoid",
        "body": [
          "Do not copy another company's policy without checking that the scope, contacts, and promises match your reality. Do not promise response times or rewards you cannot deliver. Do not threaten legal action in the same document that asks for help. And do not hide the policy where nobody can find it — an unlinked page helps no one.",
          "A responsible disclosure policy will not fix vulnerabilities by itself, but it turns a potential public incident into a private, manageable report. Combined with your own regular scanning and testing, it is one of the cheapest security improvements a small team can make."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Responsible Disclosure Policy\n\nWe welcome reports from security researchers who help keep our users safe.\n\nScope\nIn scope: [example.com], [api.example.com], [Android app: com.example.app]\nOut of scope: third-party services, physical attacks, social engineering,\ndenial-of-service testing, and spam.\n\nHow to report\nEmail security@[example.com] with a description of the issue, steps to\nreproduce it, the affected URL or app version, and a safe proof of concept.\nPlease do not include other users' personal data.\n\nRules\n- Test only with accounts you own.\n- Do not access, modify, or delete other users' data.\n- Stop and report immediately if you encounter personal data.\n- Do not run tests that degrade the service for other users.\n- Give us reasonable time to fix the issue before public disclosure.\n\nOur commitment\n- We aim to acknowledge reports within [3] business days.\n- We will keep you updated on progress.\n- If you follow this policy in good faith, we will not take legal action\n  against you for your research.\n- We do not currently offer monetary rewards. With your permission, we are\n  happy to credit you on our acknowledgements page.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Do I need to pay a bug bounty to have a disclosure policy?",
        "a": "No. Many organisations run a disclosure policy with no monetary rewards, offering thanks and public credit instead. State clearly in the policy whether rewards are offered so expectations are set from the start."
      },
      {
        "q": "What is the difference between responsible disclosure and a bug bounty?",
        "a": "Responsible disclosure is the process of reporting a flaw privately and giving the owner time to fix it. A bug bounty adds paid rewards for valid reports. You can have the first without the second."
      },
      {
        "q": "Where should the policy live for a mobile app?",
        "a": "Host it on your website at a stable URL, name the app and its package in the scope section, and link to it from your store listing and in-app help or settings screen. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "security-audit-checklist-website-app",
    "title": "Security Audit Checklist for Websites and Apps: A Practical Starting Point",
    "metaTitle": "Security Audit Checklist for Websites and Mobile Apps | CheckMyAPK",
    "metaDescription": "Follow this security audit checklist to review authentication, data protection, dependencies, configuration and logging for your website or mobile app.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "security audit checklist"
    ],
    "excerpt": "A structured security audit checklist helps small teams review the areas where real flaws hide, from authentication and access control to dependencies and logging.",
    "summaryPoints": [
      "A structured security audit checklist helps small teams review the areas where real flaws hide, from authentication and access control to dependencies and logging."
    ],
    "sections": [
      {
        "heading": "1. Authentication and Account Security",
        "body": [
          "Start with how users prove who they are. Check that passwords are stored using a strong, modern password hashing algorithm such as bcrypt, scrypt, or Argon2 — never in plain text and never with a fast hash like MD5 or SHA-1 alone. Confirm that login endpoints are rate-limited so attackers cannot guess passwords at scale, and that error messages do not reveal whether an email address is registered.",
          "Review session handling next. Session tokens and cookies should be unpredictable, expire after a reasonable time, and be invalidated on logout and password change. Cookies that carry session data should use the HttpOnly, Secure, and SameSite attributes. If you offer password reset, check that reset tokens are single-use, expire quickly, and are sent only to the account's verified email address. Where possible, offer multi-factor authentication, at least for admin accounts."
        ]
      },
      {
        "heading": "2. Authorisation and Access Control",
        "body": [
          "Authentication asks who you are; authorisation asks what you are allowed to do. This is where many serious flaws live. For every API endpoint and page, ask: does the server check that this user is allowed to access this specific record? A classic flaw is changing an ID in a URL or request — for example from /orders/1001 to /orders/1002 — and seeing another user's data. This is often called insecure direct object reference, and it happens when the server trusts the client.",
          "Check admin functions separately. Hiding an admin button in the interface is not protection; the server must enforce the role check on every request. Also review what a newly registered user can do by default, and make sure default permissions are the minimum needed."
        ]
      },
      {
        "heading": "3. Input Handling and Injection",
        "body": [
          "Anywhere your app accepts input — forms, search boxes, file uploads, API parameters — ask how that input is handled. Database queries should use parameterised queries or an ORM's safe methods, never string concatenation with user input. Output shown in web pages should be encoded so that user-supplied content cannot run as script in another user's browser.",
          "For file uploads, restrict allowed file types, store files outside the web root or in dedicated storage, generate your own file names, and scan or validate content where feasible. Never trust the file name or content type supplied by the client. If your app fetches URLs supplied by users, be careful about server-side request forgery: validate destinations and block requests to internal addresses."
        ]
      },
      {
        "heading": "4. Data Protection in Transit and at Rest",
        "body": [
          "All traffic should use HTTPS with a valid certificate, and HTTP should redirect to HTTPS. Check that your TLS configuration disables old, weak protocol versions. For mobile apps, ensure the app validates certificates properly and does not accept all certificates in production builds.",
          "For stored data, encrypt sensitive fields where appropriate, keep database backups encrypted and access-controlled, and minimise what you collect in the first place. Data you do not store cannot leak. Review who on your team can access production data, and remove access that is no longer needed."
        ]
      },
      {
        "heading": "5. Configuration and Security Headers",
        "body": [
          "Misconfiguration is a common and avoidable source of flaws. Check that debug modes and verbose error pages are off in production, that default credentials have been changed everywhere, and that admin panels, staging environments, and database ports are not exposed to the public internet.",
          "For websites, review security headers. A Content-Security-Policy helps limit cross-site scripting impact, X-Content-Type-Options: nosniff prevents content-type confusion, and frame-ancestors or X-Frame-Options reduces clickjacking risk. Headers are defence in depth, not a substitute for fixing the underlying flaws."
        ]
      },
      {
        "heading": "6. Dependencies and Third-Party Components",
        "body": [
          "Modern apps are built from libraries. List your dependencies and check them for known vulnerabilities using a software composition analysis tool. Pay attention to abandoned packages that no longer receive security fixes. The same applies to mobile SDKs: an outdated SDK inside your app can expose your users even when your own code is sound. Schedule regular dependency updates rather than treating them as a one-time task."
        ]
      },
      {
        "heading": "7. Logging, Monitoring, and Backups",
        "body": [
          "You cannot respond to an incident you cannot see. Log authentication events, permission changes, and important errors, but never log passwords, tokens, or full payment details. Make sure someone actually reviews alerts, and test that backups can be restored — an untested backup is a hope, not a plan."
        ]
      },
      {
        "heading": "Turning the Checklist Into Action",
        "body": [
          "Work through the list, record each finding with a severity rating and an owner, fix the highest-impact issues first, and re-test after fixing. Automated scanning can help you find configuration issues, exposed files, and known vulnerable components quickly, but it does not replace reviewing access control and business logic yourself. Repeat the audit after major releases and at regular intervals, because new features bring new surface area."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How often should a small team run a security audit?",
        "a": "A reasonable rhythm is a focused review before every major release and a fuller audit a few times a year, plus quick automated scans more often. The right frequency depends on how sensitive your data is and how fast your product changes."
      },
      {
        "q": "Can automated scanning replace a manual audit?",
        "a": "No. Scanners are good at known patterns such as missing headers, exposed files, and vulnerable dependencies. They are weaker at logic flaws, such as a user accessing another user's records. Use both together."
      },
      {
        "q": "What should I fix first if the audit finds many issues?",
        "a": "Prioritise flaws that are easy to exploit and expose sensitive data or admin access, such as broken access control and injection. Then work down by severity, and re-test each fix. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "owasp-top-10-explained-simple",
    "title": "OWASP Top 10 Explained in Simple Words for Developers",
    "metaTitle": "OWASP Top 10 Explained Simply for Web Developers | CheckMyAPK",
    "metaDescription": "The OWASP Top 10 explained in plain language: the most common web application security risks, simple examples of each, and how developers can prevent them.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "owasp top 10 explained"
    ],
    "excerpt": "The OWASP Top 10 is a widely used list of the most critical web application security risks. Here is each category explained simply, with practical prevention tips.",
    "summaryPoints": [
      "The OWASP Top 10 groups the most common and serious web security risks into ten categories.",
      "Broken access control and cryptographic failures sit near the top of recent editions.",
      "Use the list as a learning and review guide, not as a complete security standard."
    ],
    "sections": [
      {
        "heading": "A01: Broken Access Control",
        "body": [
          "Access control decides what each user is allowed to see and do. It is broken when a user can reach data or functions meant for someone else. A simple example: you are logged in as a normal user, you change an order number in the URL, and you see another customer's order. Or an admin page works for any logged-in user because the server never checks the role.",
          "Prevention: enforce permission checks on the server for every request, deny access by default, and verify that the record being requested actually belongs to the requesting user. Hiding buttons in the interface is not access control."
        ]
      },
      {
        "heading": "A02: Cryptographic Failures",
        "body": [
          "This category covers weak or missing protection of sensitive data. Examples include sending passwords or personal data over plain HTTP, storing passwords with a fast unsalted hash, using outdated encryption algorithms, or hard-coding encryption keys in source code.",
          "Prevention: use HTTPS everywhere, hash passwords with bcrypt, scrypt, or Argon2, use well-reviewed encryption libraries rather than inventing your own, and keep keys in a secrets manager or environment configuration, never in the repository."
        ]
      },
      {
        "heading": "A03: Injection",
        "body": [
          "Injection happens when untrusted input is treated as a command or query. The classic case is SQL injection, where text typed into a form changes the meaning of a database query. Cross-site scripting, where attacker script runs in a victim's browser, is grouped in this area in recent editions.",
          "Prevention: use parameterised queries for databases, validate and encode output for the context where it appears, and avoid building queries or commands by string concatenation. Frameworks help, but only if you use their safe methods consistently."
        ]
      },
      {
        "heading": "A04: Insecure Design",
        "body": [
          "Some flaws are not coding mistakes but design mistakes: a password reset flow that can be abused, a checkout that trusts prices sent from the browser, or a feature with no rate limiting that invites abuse. Insecure design means the plan itself lacks security thinking.",
          "Prevention: think about abuse cases while designing, not after launch. Ask how a feature could be misused, add limits and checks on the server, and review sensitive flows such as payments, resets, and account recovery with extra care."
        ]
      },
      {
        "heading": "A05: Security Misconfiguration",
        "body": [
          "This covers unsafe settings: debug mode left on in production, default passwords unchanged, directory listing enabled, verbose error messages that reveal internals, or cloud storage buckets left public. The code may be fine while the configuration exposes it.",
          "Prevention: harden production settings, remove unused features and accounts, automate configuration where possible, and review settings after every deployment, including staging environments that may hold real data."
        ]
      },
      {
        "heading": "A06: Vulnerable and Outdated Components",
        "body": [
          "Apps are assembled from libraries, frameworks, and SDKs. If a component has a known vulnerability and you keep using the old version, attackers can exploit a flaw that is already publicly documented.",
          "Prevention: keep an inventory of your dependencies, scan them for known vulnerabilities, and update regularly. Remove components you no longer use, because unused code still adds risk."
        ]
      },
      {
        "heading": "A07: Identification and Authentication Failures",
        "body": [
          "These are weaknesses in login and session handling: allowing unlimited password guessing, weak password rules, predictable session tokens, or sessions that never expire. Credential stuffing, where attackers try passwords leaked from other sites, exploits weak authentication at scale.",
          "Prevention: rate-limit login attempts, encourage strong passwords, offer multi-factor authentication, generate unpredictable session tokens, and invalidate sessions on logout and password change."
        ]
      },
      {
        "heading": "A08: Software and Data Integrity Failures",
        "body": [
          "This category is about trusting code or data without verifying it: installing updates without signature checks, loading scripts from third parties without integrity protection, or deserialising untrusted data in unsafe ways. Supply-chain attacks, where a compromised dependency reaches many apps at once, fall in this area.",
          "Prevention: verify signatures and checksums for updates and dependencies, pin dependency versions, review where your packages come from, and treat data from outside your system as untrusted until validated."
        ]
      },
      {
        "heading": "A09: Security Logging and Monitoring Failures",
        "body": [
          "If attacks are not logged or nobody watches the logs, breaches can go unnoticed for a long time. The opposite mistake is logging secrets such as passwords and tokens, which creates a new target.",
          "Prevention: log important events such as logins, failures, and permission changes, protect the logs, set up alerts for suspicious patterns, and make sure someone is responsible for reviewing them."
        ]
      },
      {
        "heading": "A10: Server-Side Request Forgery",
        "body": [
          "Server-side request forgery, or SSRF, happens when your server fetches a URL supplied by a user without proper validation. An attacker can point it at internal services that were never meant to be public, such as cloud metadata endpoints or admin interfaces on the local network.",
          "Prevention: validate and allow-list destinations where possible, block requests to private and internal address ranges, and do not let user input freely control where your server connects."
        ]
      },
      {
        "heading": "How to Use the List Well",
        "body": [
          "Use the Top 10 as a checklist during design reviews, code reviews, and testing. It is a starting point for awareness, not a complete standard and not a certification. Real security also needs secure coding practices, dependency management, testing, and monitoring working together. If you understand these ten categories and check your own app against them honestly, you will catch many of the flaws that cause real incidents."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is the OWASP Top 10 a standard I can be certified against?",
        "a": "No. It is an awareness document that highlights common risks. OWASP publishes separate, more detailed standards and testing guides for teams that need deeper requirements."
      },
      {
        "q": "Does the order of the list mean I should fix them in that order?",
        "a": "Not exactly. The order reflects broad industry data, but your own priorities should follow the actual impact and exploitability of flaws in your app. A critical flaw in a lower category still needs urgent fixing."
      },
      {
        "q": "Does the OWASP Top 10 apply to mobile apps and APIs too?",
        "a": "The main Top 10 focuses on web applications. OWASP also publishes separate lists for mobile apps and APIs, which cover risks specific to those platforms. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "owasp-mobile-top-10-guide",
    "title": "OWASP Mobile Top 10 Guide: The Main Risks in Android and iOS Apps",
    "metaTitle": "OWASP Mobile Top 10 Guide for Android and iOS Developers | CheckMyAPK",
    "metaDescription": "A practical OWASP Mobile Top 10 guide covering insecure storage, weak authentication, network flaws and risks every Android and iOS developer should check.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "owasp mobile top 10"
    ],
    "excerpt": "The OWASP Mobile Top 10 highlights the most important security risks in mobile apps, from insecure data storage to weak cryptography and supply-chain issues.",
    "summaryPoints": [
      "The OWASP Mobile Top 10 highlights the most important security risks in mobile apps, from insecure data storage to weak cryptography and supply-chain issues."
    ],
    "sections": [
      {
        "heading": "Improper Credential Usage",
        "body": [
          "Hard-coding API keys, passwords, or tokens inside the app package is a common mistake. Anyone can extract strings from an APK or IPA file, so a secret shipped inside the app is not a secret. Leaked keys can be abused to call paid APIs at your expense or, worse, to reach backend data if the key has broad permissions.",
          "Keep real secrets on your server. Where the app needs a key for a third-party service, use a restricted key with the narrowest permissions possible, apply usage limits, and monitor for abuse. Never embed admin credentials or private signing keys in a client app."
        ]
      },
      {
        "heading": "Inadequate Supply Chain Security",
        "body": [
          "Your app includes third-party SDKs and libraries for analytics, ads, payments, and more. A vulnerable or malicious component becomes part of your app and inherits its permissions. Compromised build tools and dependency confusion are also part of this risk area.",
          "Keep an inventory of the SDKs you ship, obtain them from official sources, verify what permissions and data collection each one adds, and update them when security fixes are released. Remove SDKs you no longer use."
        ]
      },
      {
        "heading": "Insecure Authentication and Authorisation",
        "body": [
          "Mobile login flaws include weak password rules, sessions that never expire, and the serious mistake of enforcing permissions only inside the app. If the app hides an admin feature but the API accepts the request from any user, the protection is imaginary, because attackers can call the API directly without your app.",
          "Enforce authentication and authorisation on the server for every request. Use short-lived access tokens with a sensible refresh flow, support multi-factor authentication where appropriate, and consider biometric unlock as a convenience layer on top of, not instead of, proper account security."
        ]
      },
      {
        "heading": "Insufficient Input and Output Validation",
        "body": [
          "Apps accept input from users, deep links, QR codes, files, and other apps. If that input is trusted without validation, it can trigger unexpected behaviour, such as opening unintended screens through a crafted deep link or injecting content into a WebView.",
          "Validate input on both client and server, be careful with deep link parameters, and configure WebViews conservatively: disable JavaScript where it is not needed, and never expose powerful native bridges to untrusted web content."
        ]
      },
      {
        "heading": "Insecure Communication",
        "body": [
          "Apps that send data over plain HTTP, accept any TLS certificate, or skip hostname verification expose users to interception on hostile networks, such as public Wi-Fi. This includes analytics and crash-reporting traffic, not only your main API.",
          "Use HTTPS for all network traffic, rely on the platform's certificate validation, and consider certificate pinning for high-sensitivity apps, balanced against the operational risk of pinning mistakes locking users out. On Android, a network security configuration can enforce cleartext restrictions; on iOS, App Transport Security serves a similar role."
        ]
      },
      {
        "heading": "Inadequate Privacy Controls",
        "body": [
          "Collecting more personal data than needed, leaking identifiers to third-party SDKs, or storing sensitive data in logs and backups creates privacy risk even without a classic hack. App store policies also increasingly require accurate disclosure of data collection.",
          "Collect the minimum data your features need, understand what each SDK collects, avoid logging personal data, and make your privacy disclosures match reality."
        ]
      },
      {
        "heading": "Insufficient Binary Protections",
        "body": [
          "Attackers can decompile an app to understand its logic, find endpoints, and look for flaws. Obfuscation and tamper detection raise the effort required, but they are speed bumps, not walls. Any security decision that depends on the app binary staying secret will eventually fail.",
          "Use code shrinking and obfuscation in release builds, remove debug logging, and design your backend so that knowing how the app works does not grant an attacker extra access."
        ]
      },
      {
        "heading": "Security Misconfiguration",
        "body": [
          "Mobile misconfiguration includes debuggable release builds, exported Android components that other apps can invoke without permission, overly broad file-sharing settings, and backups that include sensitive data. On iOS, insecure URL schemes and overly permissive transport settings are similar concerns.",
          "Review your Android manifest for exported components and permissions, ensure release builds are not debuggable, decide deliberately what is included in backups, and request only the permissions your features genuinely need."
        ]
      },
      {
        "heading": "Insecure Data Storage",
        "body": [
          "Storing tokens, passwords, or personal data in plain text files, shared preferences, or unencrypted databases lets anyone with device access — or malware with sufficient privileges — read them. Data left in caches, screenshots, and logs is part of the same problem.",
          "Use the platform keystore or keychain for secrets, encrypt sensitive local data with keys protected by the platform, and avoid storing sensitive data on the device at all when the server can hold it instead."
        ]
      },
      {
        "heading": "Insufficient Cryptography",
        "body": [
          "Weak algorithms, home-made encryption, hard-coded keys, and predictable random number generation all undermine data protection. A common pattern is encrypting data with a key that is stored right next to it in the app, which protects against almost nothing.",
          "Use standard, well-reviewed cryptographic libraries and platform APIs, generate keys properly, and store them in the keystore or keychain. If you are not sure whether your cryptography is sound, that uncertainty itself is a reason to simplify and rely on platform features."
        ]
      },
      {
        "heading": "Putting It Into Practice",
        "body": [
          "Work through these areas before each release: check what your app stores, what it sends, what permissions it requests, which SDKs it includes, and whether your server enforces every important rule. Automated scanning of your app package can surface issues such as hard-coded secrets, debuggable builds, and risky permissions quickly, and it pairs well with manual review of your API's access control."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is it safe to put an API key inside my Android app?",
        "a": "Assume anything inside the app package can be extracted. If a key must ship in the app, restrict it as narrowly as possible, set usage limits, and never use a key with admin or broad data access. Keep true secrets on your server."
      },
      {
        "q": "Does obfuscation make my app secure?",
        "a": "Obfuscation makes reverse engineering slower, which has some value, but it does not fix flaws. Real protection comes from server-side enforcement and not trusting the client."
      },
      {
        "q": "What is the most important mobile security habit?",
        "a": "Treat the device as untrusted. Validate and authorise everything on the server, store as little sensitive data on the phone as possible, and protect what must be stored with platform keystore or keychain features. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "dast-tools-comparison-website-scanner",
    "title": "DAST Tools Comparison: How to Choose a Website Security Scanner",
    "metaTitle": "DAST Tools Comparison: Choosing a Website Security Scanner | CheckMyAPK",
    "metaDescription": "Compare DAST tools by coverage, authentication support, accuracy and reporting, and learn how dynamic website scanning fits into your security testing process.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "dast tools comparison"
    ],
    "excerpt": "DAST tools test your running website from the outside, like an attacker would. This comparison guide explains what to evaluate before choosing a scanner.",
    "summaryPoints": [
      "DAST scans a running application and finds issues visible from outside, such as misconfiguration and injection points.",
      "Compare tools on authenticated scanning, coverage, false positives, and reporting quality.",
      "Only scan websites you own or have written permission to test."
    ],
    "sections": [
      {
        "heading": "What DAST Finds Well",
        "body": [
          "A good DAST scan typically checks for issues such as missing or weak security headers, insecure cookie attributes, TLS configuration problems, exposed files and directories, verbose error messages, and some classes of injection and cross-site scripting by submitting test payloads and analysing responses. It also verifies what is actually reachable from the internet, which sometimes surprises teams who believed a staging site or admin panel was private.",
          "Because DAST tests the deployed application, it catches configuration mistakes that code review misses: debug mode left on, a forgotten test endpoint, or a reverse proxy rule that exposes an internal path."
        ]
      },
      {
        "heading": "What DAST Cannot Do",
        "body": [
          "DAST sees only what it can reach. It struggles with complex multi-step workflows, features behind unusual login flows, and business-logic flaws such as a user accessing another user's records through a valid-looking request. It also cannot see flaws in code paths it never triggers. A clean DAST report therefore means no issues were found by that scan, not that the application is free of vulnerabilities.",
          "This is why DAST works best alongside other methods: static code analysis, dependency scanning, and manual testing of access control and sensitive flows."
        ]
      },
      {
        "heading": "Features to Compare",
        "body": [
          "Authenticated scanning. Much of your application may sit behind a login. Check whether the tool can log in, maintain a session, handle multi-factor authentication or token-based auth, and scan with different user roles. A scanner limited to public pages misses most of a typical product.",
          "Coverage and crawling. Modern sites use JavaScript-heavy interfaces and APIs. Ask how the tool discovers pages and endpoints: through crawling, through an imported API specification such as OpenAPI, or through recorded traffic. Better discovery generally means better coverage.",
          "Accuracy and false positives. Every scanner produces some false positives, but volume matters. If a report contains hundreds of low-confidence findings, your team will stop reading it. Look for clear evidence with each finding — the request sent, the response received, and why it was flagged — so you can verify quickly.",
          "Scan safety and control. Active scanning sends attack-like payloads. On a production system that can create junk data, trigger emails, or stress fragile endpoints. Compare options for scan speed, excluded paths, and safe or passive modes, and consider scanning a staging environment that mirrors production.",
          "Reporting and workflow. Findings should be exportable, grouped by severity, and easy to share with developers. Integration with your issue tracker or CI pipeline helps turn scanning into a routine rather than a one-off event. Check whether you can re-scan after fixes to confirm they worked.",
          "Support and maintenance. Security checks need updating as new vulnerability classes and techniques appear. Whether the tool is open source or commercial, look at how actively it is maintained and how its detection rules are updated."
        ]
      },
      {
        "heading": "Open Source, Commercial, and Online Scanners",
        "body": [
          "Open-source DAST tools give you full control and no licence cost, but you run and maintain them yourself, and reporting or support may be limited. Commercial platforms usually add managed scanning, richer reporting, compliance-oriented features, and support, at a price that varies widely. Lightweight online scanners are quick for a first look at headers, TLS, and exposed files, but they typically scan only public surface and cannot replace deeper authenticated testing.",
          "None of these categories is automatically best. A small team might start with an online check plus an open-source scanner against staging, while a larger organisation with compliance needs might justify a commercial platform. What matters is that scanning actually happens regularly and findings get fixed."
        ]
      },
      {
        "heading": "A Sensible Way to Evaluate",
        "body": [
          "Pick a test target you own, ideally a staging copy of your real application. Run each candidate tool with the same scope and credentials, then compare: what each found, how many findings were real, how clear the evidence was, and how long setup took. Include your developers in the evaluation, because they will live with the reports. Finally, decide how often you will scan — after major releases at minimum, and on a schedule for internet-facing systems.",
          "One essential rule: only scan systems you own or have explicit written permission to test. Active scanning of someone else's website can be disruptive and may be illegal."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the difference between DAST and SAST?",
        "a": "DAST tests the running application from the outside without source code. SAST analyses source code from the inside without running it. They find different kinds of issues and are often used together."
      },
      {
        "q": "Is it safe to run a DAST scan on my production website?",
        "a": "It depends on the tool's settings and your application's robustness. Active payloads can create data or trigger side effects. Many teams scan staging first, use conservative settings on production, and schedule scans during quiet periods."
      },
      {
        "q": "How often should I run DAST scans?",
        "a": "At minimum after significant releases, and regularly for public-facing systems. The right cadence depends on how often you deploy and how sensitive your data is; consistency matters more than any specific number. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "sast-tools-comparison-code-scanner",
    "title": "SAST Tools Comparison: Choosing a Code Security Scanner for Your Team",
    "metaTitle": "SAST Tools Comparison: Choosing a Code Security Scanner | CheckMyAPK",
    "metaDescription": "Compare SAST tools by language support, accuracy, speed and developer workflow, and learn where static code analysis fits alongside other security testing.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "sast tools comparison"
    ],
    "excerpt": "SAST tools analyse your source code to find security flaws before deployment. Here is how to compare them on accuracy, speed, language support, and workflow fit.",
    "summaryPoints": [
      "SAST reads source code and flags patterns such as injection risks and hard-coded secrets.",
      "The best tool for you depends on your languages, frameworks, and tolerance for false positives.",
      "Tune rules and integrate findings into pull requests so developers actually act on them."
    ],
    "sections": [
      {
        "heading": "What SAST Finds Well",
        "body": [
          "SAST is strong at finding flaws that follow recognisable code patterns. Taint-tracking analysers follow user input through the code to see whether it reaches a dangerous function, such as a SQL query or a shell command, without proper sanitisation. SAST also catches hard-coded secrets, use of deprecated or weak algorithms, missing output encoding, and some insecure configuration in code.",
          "Because findings include file and line references, developers can fix issues quickly, and because scanning can run on every pull request, flaws are caught while the change is still fresh."
        ]
      },
      {
        "heading": "What SAST Cannot Do",
        "body": [
          "SAST does not run your application, so it cannot see runtime configuration, deployed headers, or how your system behaves under attack. It also struggles with business-logic flaws — code that is syntactically safe but lets one user access another user's data. And it only analyses the code and languages it supports; a scanner that does not understand your framework may miss framework-specific issues or flag safe code as dangerous.",
          "False positives are the classic SAST problem. If developers receive many warnings that turn out to be harmless, they learn to ignore the tool entirely. Managing that noise is as important as detection power."
        ]
      },
      {
        "heading": "Features to Compare",
        "body": [
          "Language and framework support. Start here. Confirm the tool supports your languages and, just as importantly, your frameworks and libraries, since safe and unsafe patterns differ by framework. A tool excellent for one ecosystem may be weak for another.",
          "Accuracy and false-positive rate. Evaluate on your own codebase, not on marketing examples. Run candidate tools on a real repository, sample the findings, and judge how many are genuine issues worth fixing. Also check false negatives by seeing whether the tool catches a known flaw you deliberately introduce in a test branch.",
          "Speed and integration. A scan that takes hours will not run on every pull request. Compare scan times on your codebase and check integrations with your CI system, code host, and IDE. Inline feedback in the pull request, with clear explanations, generally gets more fixes than a separate dashboard nobody opens.",
          "Rule quality and customisation. Look at whether rules are explained in plain language with remediation guidance, whether you can tune severity, suppress findings with a recorded reason, and write custom rules for your own dangerous patterns, such as internal APIs that must never receive raw user input.",
          "Secrets and dependency coverage. Some SAST tools also scan for hard-coded secrets; others focus purely on code flaws. Dependency vulnerability scanning is a separate discipline, usually handled by SCA tools, so check what is included rather than assuming.",
          "Data handling. If the tool is cloud-based, your source code may be uploaded to the vendor. Review how code is transmitted, stored, and retained, and whether a self-hosted option exists if your organisation requires it."
        ]
      },
      {
        "heading": "Open Source Versus Commercial",
        "body": [
          "Open-source SAST tools can be excellent for supported languages and cost nothing to licence, but your team handles setup, tuning, and updates. Commercial platforms typically add broader language coverage, centralised reporting, compliance mapping, and support. Code-hosting platforms increasingly bundle code scanning features as well, which can be a convenient starting point if you already use them.",
          "Rather than comparing feature lists in the abstract, run a short trial on your own code with your own developers. The tool that produces findings your team trusts and fixes is worth more than a longer feature list."
        ]
      },
      {
        "heading": "Rolling SAST Out Without Annoying Developers",
        "body": [
          "Start in report-only mode on a few repositories, tune the noisiest rules, and fix the backlog gradually instead of blocking every build on day one. Then enable checks on new code in pull requests, so the codebase gets safer with every change without demanding a giant cleanup first. Assign an owner for the tool, review suppressions periodically, and revisit rule settings as your stack evolves.",
          "SAST is one layer among several. Pair it with dependency scanning, dynamic testing of the running application, and manual review of access control and sensitive flows for a balanced programme."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the difference between SAST and DAST?",
        "a": "SAST analyses source code without running it and finds flaws early with line-level detail. DAST tests the running application from the outside and finds issues visible in deployment. They complement each other."
      },
      {
        "q": "Why does my SAST tool report so many false positives?",
        "a": "Static analysis cannot always know how data flows at runtime or what protections exist elsewhere, so it flags patterns that may be safe in context. Tuning rules, marking verified-safe patterns, and choosing a tool that understands your framework reduces the noise."
      },
      {
        "q": "Should SAST block merges in CI?",
        "a": "Many teams start by reporting only, then block on high-confidence, high-severity findings in new code once the tool is tuned. Blocking everything immediately usually creates resentment and workarounds. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "dependency-scanning-sca-vulnerable-libraries",
    "title": "Dependency Scanning and SCA: Finding Vulnerable Libraries Before Attackers Do",
    "metaTitle": "Dependency Scanning and SCA: Find Vulnerable Libraries | CheckMyAPK",
    "metaDescription": "Learn how dependency scanning and SCA tools find known vulnerabilities in open-source libraries, and how to prioritise and update them without breaking builds.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "dependency scanning sca"
    ],
    "excerpt": "Most of your app is other people's code. Dependency scanning, also called SCA, checks those libraries against known vulnerability databases so you can update in time.",
    "summaryPoints": [
      "SCA compares your dependency list against databases of known vulnerabilities.",
      "Direct and transitive dependencies both matter; transitive ones are where surprises hide.",
      "Prioritise by severity and reachability, update steadily, and automate checks in CI."
    ],
    "sections": [
      {
        "heading": "How SCA Works",
        "body": [
          "An SCA tool first builds an inventory of your dependencies, usually by reading your lock files and manifests — for example package-lock.json, requirements.txt, go.sum, or your Gradle and CocoaPods configuration. It then matches each package and version against vulnerability databases that record which versions are affected by which known flaws, typically identified by CVE numbers.",
          "The report tells you which packages are vulnerable, how severe each issue is rated, and usually which version fixes it. Some tools also check licence compliance, which matters if you distribute software commercially, and some can suggest or even open update pull requests automatically."
        ]
      },
      {
        "heading": "Direct and Transitive Dependencies",
        "body": [
          "Your direct dependencies are the packages you chose yourself. Transitive dependencies are the packages those packages depend on, and so on down the tree. A small app can easily pull in hundreds of transitive packages, and you may never have heard of most of them.",
          "Transitive dependencies are where unpleasant surprises hide: a flaw in a deep library you did not know you used, or a package that was abandoned years ago. Good SCA tools show the full tree and explain which of your direct dependencies brought in the vulnerable package, because that tells you what to update."
        ]
      },
      {
        "heading": "What to Scan",
        "body": [
          "Scan every place dependencies live: your backend services, web frontend, Android and iOS apps, and build tooling. Mobile apps deserve special attention because an SDK vulnerability ships inside your app package and can only be fixed by releasing an update that users actually install. Old app versions in the wild may remain exposed for a long time, which is another reason to keep server-side protections strong.",
          "Also scan container images if you deploy with Docker, since base images contain operating-system packages that accumulate known vulnerabilities over time. Rebuilding images regularly on updated base images is part of the fix."
        ]
      },
      {
        "heading": "Prioritising Findings",
        "body": [
          "A first scan of a mature project can produce a long list, and trying to fix everything at once usually stalls. Prioritise sensibly. Start with vulnerabilities rated high or critical severity, especially in code that handles untrusted input, authentication, or network traffic. Consider reachability: a flaw in a function your app never calls is less urgent than one in your request-handling path, though reachability analysis is imperfect and should not become an excuse to ignore updates indefinitely.",
          "Also weigh exploitability in context. A vulnerability in a library used only in your build tools is different from the same library running in production. Record your decisions when you defer a fix, with a date to revisit, so deferred items do not become forgotten items."
        ]
      },
      {
        "heading": "Updating Without Breaking Everything",
        "body": [
          "The fix for most findings is updating to a patched version, but updates can introduce breaking changes, especially across major versions. Reduce the pain by updating little and often: small, frequent updates are far easier to test than a giant upgrade after a year of neglect. Automated dependency-update bots can open pull requests for new versions, and your test suite and CI pipeline decide whether they merge safely.",
          "When a direct fix is not available — for example, the vulnerable package is transitive and its parent has not updated — options include overriding the transitive version where your package manager supports it, replacing the parent library, or adding compensating controls while you wait. Document whichever you choose.",
          "Pin your versions through lock files so builds are reproducible, and review dependency changes in pull requests like any other code change. A new dependency is new code running with your app's privileges; it deserves the same scrutiny."
        ]
      },
      {
        "heading": "Making Scanning Routine",
        "body": [
          "Run SCA in your CI pipeline on every pull request and on a schedule against your main branch, because new vulnerabilities are disclosed against code you already shipped. A scan that only runs when you change dependencies will miss the disclosure that happens next month. Route alerts to an owner, set a target response time by severity, and track how long vulnerable versions stay in production.",
          "Dependency scanning does not find flaws in your own code, and it only knows about disclosed vulnerabilities. Pair it with code scanning, dynamic testing, and keeping your own code review habits strong. Together, they cover the code you wrote and the code you borrowed."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What does SCA stand for, and is it the same as dependency scanning?",
        "a": "SCA means software composition analysis. Dependency scanning is the vulnerability-checking part of it; SCA tools may also cover licence compliance and generating a software bill of materials."
      },
      {
        "q": "My scan shows a vulnerability in a package I never installed. How?",
        "a": "It is almost certainly a transitive dependency — a package required by one of your direct dependencies. The scan report should show the dependency path so you know what to update."
      },
      {
        "q": "Should I update every dependency to the latest version immediately?",
        "a": "Update promptly for security fixes, but test changes, especially major version upgrades that may break your app. Small, frequent, tested updates are safer than rare, giant ones. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "software-bill-of-materials-sbom-guide",
    "title": "Software Bill of Materials (SBOM) Guide: What It Is and Why Developers Need One",
    "metaTitle": "SBOM Guide: Software Bill of Materials Explained | CheckMyAPK",
    "metaDescription": "An SBOM software bill of materials guide for developers: what an SBOM contains, common formats like SPDX and CycloneDX, and how to generate and use one well.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "sbom software bill of materials"
    ],
    "excerpt": "A software bill of materials lists every component in your app, like an ingredients label. Here is what an SBOM contains, which formats exist, and how to generate one.",
    "summaryPoints": [
      "An SBOM is a machine-readable inventory of your software components and their versions.",
      "SPDX and CycloneDX are the two widely used SBOM formats.",
      "Generate SBOMs automatically in your build, and keep them with each release."
    ],
    "sections": [
      {
        "heading": "What an SBOM Contains",
        "body": [
          "At minimum, an SBOM lists the components in a piece of software: package names, versions, suppliers where known, and identifiers that let tools match components against vulnerability databases. Richer SBOMs also include licence information, checksums, dependency relationships showing which component brought in which, and details about how the software was built.",
          "The value is in precision. Saying your app uses a particular library is not enough; you need the exact version, because a vulnerability may affect only some versions. An SBOM generated from your actual build captures that precision automatically, including transitive dependencies you never chose directly."
        ]
      },
      {
        "heading": "Why Teams Generate SBOMs",
        "body": [
          "The most immediate use is incident response. When a new vulnerability is announced, you can search your SBOMs and know within minutes which products and releases contain the affected component, instead of digging through repositories under pressure.",
          "SBOMs also support licence compliance, since they record the licences of the open-source components you ship. Customers, especially larger organisations and public-sector buyers, increasingly ask suppliers for SBOMs as part of procurement and security review. Some regulatory frameworks for certain sectors also expect them. Even without external pressure, an accurate component inventory makes dependency updates and audits far easier."
        ]
      },
      {
        "heading": "Common Formats: SPDX and CycloneDX",
        "body": [
          "Two formats dominate. SPDX, maintained under the Linux Foundation, began with licence compliance and is widely used for sharing component and licence information. CycloneDX, created by the OWASP community, was designed with security use cases in mind and supports vulnerability and dependency data alongside component details.",
          "Both are open standards with tooling support, and many generators can output either. The practical advice is to pick the format your customers or toolchain expect, and generate it consistently. An SBOM in a standard format that tools can parse is worth far more than a spreadsheet someone updates by hand."
        ]
      },
      {
        "heading": "How to Generate an SBOM",
        "body": [
          "Generate SBOMs automatically as part of your build or release process, not manually. Tools exist that read your lock files and manifests, inspect container images, or analyse built artifacts such as an APK, and emit an SBOM in SPDX or CycloneDX format. Generating from the built artifact has an advantage: it reflects what actually shipped, including components added during the build.",
          "A typical pipeline step looks conceptually like this:",
          "Store the SBOM alongside each release artifact, versioned with it, so you can answer questions about old releases too. If you ship a mobile app, keep the SBOM for each published version; when a vulnerability is disclosed, you will want to know which app versions in users' hands contain it."
        ]
      },
      {
        "heading": "Using an SBOM Day to Day",
        "body": [
          "An SBOM sitting in a folder does nothing by itself. Its power comes from feeding it into vulnerability scanning: tools can continuously match your SBOM components against vulnerability databases and alert you when a new flaw affects something you already shipped. This closes the gap where a dependency was safe at release time but becomes vulnerable later.",
          "SBOMs also help during code review and procurement. Before adopting a new library, you can see what it pulls in. Before shipping, you can check for components with licences your organisation cannot accept, or packages that appear abandoned."
        ]
      },
      {
        "heading": "Limitations to Understand",
        "body": [
          "An SBOM is only as accurate as the process that generated it. If it is generated from manifests but the build adds components elsewhere, the inventory will be incomplete. SBOMs also describe components, not how safely you use them; a component with no known vulnerabilities can still be integrated insecurely. And an SBOM does not fix anything — it tells you where to look so updates happen faster.",
          "Treat the SBOM as one part of a system that includes dependency scanning, regular updates, code review, and testing. Its job is to remove the guesswork about what is inside your software."
        ]
      },
      {
        "heading": "Getting Started",
        "body": [
          "Pick one product, generate an SBOM for its current release using an automated tool, and check the output against your dependency files to see whether it looks complete. Then wire generation into your release pipeline, store SBOMs with artifacts, and connect them to vulnerability alerting. That small loop — inventory, monitor, update — is the practical core of SBOM adoption, and it scales from a solo developer to a large organisation."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Example shape only — exact commands depend on the tool you choose\ngenerate-sbom --input ./build/app-release.apk --format cyclonedx --output sbom.json",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the difference between an SBOM and dependency scanning?",
        "a": "An SBOM is the inventory of components in your software. Dependency scanning checks that inventory against known vulnerability databases. The SBOM makes scanning faster and more reliable, including for already-released versions."
      },
      {
        "q": "Should I choose SPDX or CycloneDX?",
        "a": "Both are open, widely supported formats. Choose based on what your customers, partners, or tools expect; many generators can produce either, so you are rarely locked in."
      },
      {
        "q": "How often should an SBOM be generated?",
        "a": "Generate one for every release build, automatically in your pipeline, and keep it with that release. Vulnerability monitoring against stored SBOMs should run continuously, since new flaws are disclosed over time. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "supply-chain-attack-prevention-developers",
    "title": "Supply Chain Attack Prevention for Developers: Practical Steps That Help",
    "metaTitle": "Supply Chain Attack Prevention Guide for Developers | CheckMyAPK",
    "metaDescription": "Practical supply chain attack prevention for developers: verify dependencies, pin versions, protect build systems and monitor for compromised packages.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "supply chain attack prevention"
    ],
    "excerpt": "Supply chain attacks compromise the libraries, tools, and build systems you trust. These practical steps reduce the risk for small and large development teams.",
    "summaryPoints": [
      "Attackers target dependencies, maintainer accounts, and build pipelines to reach many apps at once.",
      "Pin versions, verify integrity, review new dependencies, and protect developer accounts.",
      "Monitor for compromised packages and keep an inventory so you can react quickly."
    ],
    "sections": [
      {
        "heading": "Understand Where the Risk Enters",
        "body": [
          "Supply chain risk enters at several points. A dependency itself may be compromised, for example when a maintainer's account is taken over and a malicious version is published. A look-alike package name may trick developers into installing the wrong thing, a trick often called typosquatting. Dependency confusion exploits build systems that can be fooled into fetching a public package instead of your private internal one with the same name. And your own build pipeline — CI runners, signing keys, deployment credentials — is itself part of the supply chain, because whoever controls the build controls what ships.",
          "Knowing these entry points helps you place defences where they actually work, rather than treating the problem as abstract."
        ]
      },
      {
        "heading": "Choose Dependencies Carefully",
        "body": [
          "Every dependency is code running with your application's privileges, so treat adding one as a security decision. Prefer well-maintained packages with an active community, a history of security fixes, and clear ownership. Be cautious with brand-new packages that have few users, especially for sensitive functions like authentication or cryptography, where established libraries are safer.",
          "Check the exact package name character by character before installing; typosquatting relies on a hurried copy-paste or a misremembered name. Review what a new dependency pulls in transitively, and ask whether you need it at all — a few lines of your own code sometimes replace a whole library and its entire dependency tree."
        ]
      },
      {
        "heading": "Pin Versions and Verify Integrity",
        "body": [
          "Use lock files so every build installs exactly the versions you tested, rather than silently fetching whatever is newest. Lock files typically record integrity hashes, and your package manager verifies downloads against them; do not disable that verification. When a lock file changes, review the diff in the pull request just as you would review code, because an unexpected version change is exactly how a compromised release would arrive.",
          "Updating still matters — pinned does not mean frozen forever. Update deliberately, in small steps, with tests, instead of either never updating or auto-accepting every new version the moment it appears. A short delay before adopting brand-new releases of critical packages can also help, since compromised versions are often detected and withdrawn quickly, though this must be balanced against delaying genuine security fixes."
        ]
      },
      {
        "heading": "Protect Accounts and Build Systems",
        "body": [
          "Maintainer account takeover is a recurring cause of supply chain incidents, and your own accounts are part of the same picture. Use strong, unique passwords and multi-factor authentication for code hosting, package registries, and CI systems, for every team member. Limit who can publish packages, merge to release branches, and access signing keys, and review those permissions when people change roles or leave.",
          "Harden the build pipeline itself. Keep CI credentials scoped to the minimum needed, avoid long-lived secrets where short-lived tokens are available, and be careful with build scripts and plugins from third parties, which run with the same privileges as your build. Where your platform supports it, sign your release artifacts and verify signatures on updates, so tampering between build and user is detectable."
        ]
      },
      {
        "heading": "Monitor and Be Ready to React",
        "body": [
          "Keep an inventory of your components, ideally a software bill of materials for each release, and monitor it against vulnerability and compromise disclosures. When a package you use is reported compromised, speed matters: you need to know which versions you shipped, whether the malicious code could have run, and what credentials it might have reached.",
          "Prepare that response in advance. Know how you would rotate secrets, revoke tokens, force an app update, and communicate with users. Teams that have rehearsed these steps react in hours; teams improvising under pressure take far longer."
        ]
      },
      {
        "heading": "Reduce the Blast Radius",
        "body": [
          "Assume a component could still be compromised and limit what it can do. Run services with least-privilege credentials, separate production secrets from development environments, and avoid giving build systems broader access than they need. For mobile apps, remember that a compromised SDK ships with your app's permissions, so review SDK data collection and keep server-side checks strong, since you cannot instantly update every installed copy.",
          "Supply chain security is not a single tool purchase. It is the combination of careful dependency choices, pinned and verified versions, protected accounts and pipelines, monitoring, and a rehearsed response. Built into everyday workflow, these habits protect your users and your reputation without slowing development to a halt."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is a software supply chain attack in simple words?",
        "a": "It is an attack on something your software trusts — a library, a maintainer account, or a build system — so malicious code reaches your users through your normal build or update process."
      },
      {
        "q": "Does pinning dependency versions stop supply chain attacks?",
        "a": "Pinning prevents silent, unreviewed changes and lets integrity hashes be verified, which blocks some attack paths. You still need to review updates, monitor disclosures, and protect accounts and build systems."
      },
      {
        "q": "I am a solo developer. Where should I start?",
        "a": "Enable multi-factor authentication on your code and package accounts, use lock files and review their changes, choose dependencies carefully, and keep a component inventory so you can react quickly to disclosures. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). ---"
      }
    ]
  },
  {
    "slug": "secrets-scanning-github-prevent-leaks",
    "title": "Secrets Scanning on GitHub: How to Prevent API Key and Token Leaks",
    "metaTitle": "Secrets Scanning on GitHub: Prevent API Key Leaks | CheckMyAPK",
    "metaDescription": "Set up secrets scanning on GitHub to catch leaked API keys and tokens before they are abused, and learn what to do immediately if a secret is exposed.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "secrets scanning github"
    ],
    "excerpt": "Leaked API keys in repositories are found and abused quickly. Secrets scanning on GitHub, plus good habits, helps you catch and prevent credential leaks.",
    "summaryPoints": [
      "Secrets in code, config files, and commit history are routinely discovered by automated scanners.",
      "Enable push protection and secret scanning where available, and scan locally before committing.",
      "If a secret leaks, rotate it first; deleting the commit does not un-leak it."
    ],
    "sections": [
      {
        "heading": "How Secrets Scanning Works",
        "body": [
          "Scanners look for known patterns: the formats of cloud access keys, tokens from popular services, private key blocks, and high-entropy strings that look like generated secrets. They scan the current code and, importantly, the commit history, because a secret removed in a later commit still exists in earlier ones.",
          "GitHub provides built-in secret scanning features, with availability depending on the repository and plan. Where available, secret scanning alerts you when a recognised secret is detected, and push protection can block a push that contains a detected secret before it reaches the repository. Treat these as a safety net, not as permission to be careless: pattern-based detection cannot recognise every custom credential format, so some secrets will not be flagged."
        ]
      },
      {
        "heading": "Prevent Leaks Before They Happen",
        "body": [
          "The strongest defence is never putting secrets in code at all. Load credentials from environment variables or a secrets manager, and keep local configuration in files that are listed in .gitignore from the very first commit. Provide a template file, such as .env.example, containing variable names with placeholder values so teammates know what to configure without sharing real secrets.",
          "Example:\n# .env.example — placeholders only, never real values\nDATABASE_URL=\nPAYMENT_API_KEY=",
          "For deployed applications, use your platform's secret storage or a dedicated secrets manager rather than files in the repository. In CI pipelines, use the platform's encrypted secrets feature and scope each secret to only the jobs that need it. Review pull requests for configuration files and hard-coded strings, and be especially careful when copying example code from tutorials, which often includes placeholder keys that developers replace with real ones and then commit."
        ]
      },
      {
        "heading": "Add Scanning at Every Stage",
        "body": [
          "Layer your scanning so a leak has several chances to be caught. Enable GitHub's secret scanning and push protection where your plan and repository type allow it. Add a pre-commit hook or local scanner so developers are warned before the commit is even created; local feedback is the cheapest to fix because the secret never leaves the machine. Run a scanner in CI as a backstop, and periodically scan full repository history, including older branches, because historical leaks are easy to forget.",
          "When you adopt scanning on an existing repository, expect it to find old secrets. That is the tool doing its job. Work through the findings, rotate anything real, and record false positives with a reason rather than disabling the scanner in frustration."
        ]
      },
      {
        "heading": "If a Secret Leaks, Rotate First",
        "body": [
          "The moment a real secret has been pushed — above all to a public repository — assume it is compromised. The correct first step is to revoke or rotate the credential at the provider, so the leaked value stops working. Deleting the file, amending the commit, or force-pushing a cleaned history does not un-leak a secret that bots may already have copied, and history rewriting can disrupt collaborators.",
          "After rotating, check the provider's usage logs for abuse, such as unexpected API calls, new resources, or charges. Then remove the secret from the code, move it to proper secret storage, and consider history cleanup as a secondary tidy-up, not as the fix. Finally, ask how it happened and close the gap: a missing .gitignore entry, a scanner not enabled, or a workflow that encouraged hard-coding."
        ]
      },
      {
        "heading": "Special Cases: Mobile Apps and Client-Side Keys",
        "body": [
          "Secrets scanning also matters for app repositories. Private signing keys, keystore passwords, and backend admin credentials must never be committed. Keys that ship inside a mobile app or web frontend, such as certain public API keys, are extractable by design; restrict those keys narrowly at the provider, apply quotas, and monitor usage, rather than treating them as secret. If a key grants broad access to data or billing, it belongs on your server, not in client code."
        ]
      },
      {
        "heading": "Building the Habit",
        "body": [
          "Secrets management works when it is boring and automatic: templates for configuration, .gitignore set up from day one, scanning in hooks, CI, and the hosting platform, and a team that knows rotation is the response to any leak. Set that up once, and you remove an entire category of incident from your future."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "# .gitignore\n.env\n*.pem\n*.key\ncredentials.json",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "I deleted the commit containing my API key. Am I safe?",
        "a": "Not necessarily. The secret may remain in history, in clones, or in copies made by automated scanners. Rotate or revoke the key at the provider first, then clean up the repository."
      },
      {
        "q": "Does GitHub secret scanning catch every leaked secret?",
        "a": "No. It recognises patterns for many known providers, but custom or unusual credential formats may not be detected. Combine it with local scanning, CI checks, and the habit of keeping secrets out of code entirely."
      },
      {
        "q": "Where should secrets live instead of the repository?",
        "a": "In environment variables for local development, your platform's secret storage or a secrets manager for deployed apps, and encrypted CI secrets for pipelines. Commit only placeholder templates such as .env.example. Free scan: CheckMyAPK par 1 app or website free scan karo (Free = 1 app or website). # CheckMyAPK Blog Articles — Bola Part 4 (10 Articles)"
      }
    ]
  },
  {
    "slug": "check-if-website-is-safe-before-visit",
    "title": "How to Check If a Website Is Safe Before You Visit or Pay",
    "metaTitle": "How to Check If a Website Is Safe Before You Visit | CheckMyAPK",
    "metaDescription": "Learn how to check if a website is safe before you visit, log in, or pay. Practical URL, HTTPS, certificate and reputation checks explained clearly.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "check if website is safe"
    ],
    "excerpt": "A padlock icon alone does not mean a website is trustworthy. Use these practical checks on the URL, connection, content, and reputation before entering any sensitive information.",
    "summaryPoints": [
      "HTTPS encrypts traffic, but it does not prove the site owner is honest.",
      "Read the full domain carefully, check the certificate, and look for pressure tactics.",
      "Verify a site through an independent search before logging in or paying."
    ],
    "sections": [
      {
        "heading": "Why this check matters",
        "body": [
          "Fake shops, fake login pages, and fake support pages often look polished. Logos, product photos, and even reviews can be copied in minutes. The safest habit is to slow down for thirty seconds before you type a password, one-time code, card number, or personal document. Most scams depend on urgency: a countdown timer, a warning that your account will close, or a discount that expires soon. A legitimate business can usually wait while you verify it.",
          "Checking whether a website is safe is not one single test. It is a combination of small signals. No single signal proves safety, and no tool can guarantee that a site will never misuse your data. What you can do is spot mismatches early and avoid handing sensitive information to a page you reached through an unexpected message."
        ]
      },
      {
        "heading": "Start with the URL, not the page design",
        "body": [
          "Read the domain from right to left. In login.example-bank.com, the real domain is example-bank.com, and login is only a subdomain that the owner created. In example-bank.login-secure.com, the real domain is login-secure.com, which is a completely different owner. Attackers rely on people reading only the first familiar word.",
          "Watch for look-alike spellings, extra words, and unusual endings. A brand that normally uses .com may also own other endings, but a random combination such as a brand name plus -support, -verify, or -refund deserves extra caution. Also check for characters that imitate letters, such as a lowercase L used instead of a capital I, or a zero instead of the letter O. On a phone, tap the address bar to see the full URL instead of trusting a shortened link or a button label.",
          "If you arrived from an email, SMS, social media message, or advertisement, do not use that link to log in. Open a new tab, type the address you already know, or use the official app. This one habit defeats many phishing attempts because the fake page never gets your password."
        ]
      },
      {
        "heading": "Understand what HTTPS does and does not do",
        "body": [
          "HTTPS means the connection between your browser and the server is encrypted, so other people on the network cannot easily read or change the data in transit. Modern browsers warn you when a certificate is expired, mismatched, or issued for a different domain. Never ignore those warnings to enter a password or payment detail.",
          "However, HTTPS does not mean the business is genuine. Anyone can obtain a valid certificate for a domain they control, including a scammer. The padlock tells you the connection is private; it does not tell you who is on the other end. Treat HTTPS as necessary, not sufficient.",
          "You can view certificate details from the browser's site information panel. Check that the certificate is issued for the domain you expect and has not expired. A certificate for a different name, or a browser warning you cannot explain, is a reason to leave."
        ]
      },
      {
        "heading": "Check the content for pressure and inconsistency",
        "body": [
          "Real businesses usually provide consistent contact details, a physical address where required, clear refund and privacy policies, and prices that match at checkout. Scam pages often copy text from another site, so names, currencies, phone numbers, or policies may contradict each other. Product images may be blurry, reviews may all sound similar, and every product may be discounted by an unrealistic amount.",
          "Be careful with pages that ask for information they do not need. A delivery tracking page should not need your full card number and PIN. A job application should not ask you to pay for training through a personal account. A support agent should not ask for your one-time code. When a request feels unrelated to the task, stop and verify through an official channel.",
          "Also check whether the site works like a real site. Links that all lead to the same page, a search box that does nothing, or checkout pages that change the total without explanation are warning signs. None of these alone proves fraud, but together they lower trust."
        ]
      },
      {
        "heading": "Verify reputation independently",
        "body": [
          "Search for the business name together with words such as reviews, complaints, or scam, and read beyond the site's own testimonials. Check whether the same business appears in official app stores, maps listings, or regulator registers where relevant. For a financial service, verify it with the regulator in your country rather than trusting a licence number printed on the page, because numbers can be copied.",
          "Domain age can be a weak signal. A brand-new domain claiming to be a long-established bank is suspicious, while a new small business may legitimately have a new domain. Use age as context, not as a verdict.",
          "If you own a website, run the same checks on your own pages. Make sure your contact, policy, and checkout pages are consistent, your certificate renews automatically, and old subdomains do not point to services you no longer use. Visitors judge safety from these details."
        ]
      },
      {
        "heading": "A simple 30-second routine",
        "body": [
          "First, read the full domain. Second, confirm HTTPS with no browser warning. Third, ask whether you expected this message or offer. Fourth, if money or login is involved, leave the link and reach the service through its official app or typed address. Fifth, search independently if anything feels rushed or inconsistent.",
          "If you already entered a password on a suspicious page, change that password from the official site, revoke other sessions where the service allows it, turn on two-factor authentication, and watch for password-reset emails you did not request. If you entered card details, contact your bank promptly and ask about blocking or replacing the card. Acting quickly matters more than feeling embarrassed; reporting also helps others.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Use the scan as one more signal alongside the checks above, not as a guarantee."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does a padlock icon mean a website is safe?",
        "a": "No. It means the connection is encrypted. A fraudulent site can also use HTTPS, so you still need to check the domain and the business."
      },
      {
        "q": "What should I do if my browser shows a certificate warning?",
        "a": "Do not enter passwords or payment details. Leave the page and reach the service through its official app or an address you type yourself."
      },
      {
        "q": "Is a new domain always a scam?",
        "a": "No. New businesses have new domains. Treat a very new domain as one signal among many, especially if it claims to be an established brand. ---"
      }
    ]
  },
  {
    "slug": "android-malware-signs-how-to-spot",
    "title": "Android Malware Signs: How to Spot a Harmful App Early",
    "metaTitle": "Android Malware Signs: How to Spot a Harmful App | CheckMyAPK",
    "metaDescription": "Spot android malware signs early: strange permissions, battery drain, pop-ups and unknown apps. Practical steps to check, remove and protect your phone.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "android malware signs"
    ],
    "excerpt": "Battery drain, pop-ups outside apps, and permissions that make no sense can all point to a harmful Android app. Here is how to check calmly and remove the cause.",
    "summaryPoints": [
      "Permission requests that do not match the app's purpose are a strong warning sign.",
      "Sudden pop-ups, data use, overheating, and unknown apps deserve investigation.",
      "Remove the suspect app, update the system, and secure accounts if credentials were exposed."
    ],
    "sections": [
      {
        "heading": "Malware does not always announce itself",
        "body": [
          "Android malware can steal messages, display advertisements, subscribe you to paid services, mine cryptocurrency, or give an attacker remote control. Some harmful apps are obviously fake; others are copies of popular tools with extra code hidden inside. The goal of this guide is not to panic at every slow phone. It is to recognise a pattern of signs, check the likely cause, and take safe removal steps.",
          "A single symptom rarely proves infection. A hot phone may be updating, and a battery may simply be old. Concern grows when several changes start at the same time, especially after installing an app from outside the Play Store, tapping a download link in a message, or granting unusual permissions."
        ]
      },
      {
        "heading": "Permission requests that do not fit",
        "body": [
          "Permissions are the clearest early signal. A flashlight app does not need your contacts, SMS messages, or accessibility control. A photo editor may need access to selected photos, but it should not need to read notifications or install other apps. Accessibility services are powerful because they can observe screen content and perform taps; only grant them to apps you fully trust and understand.",
          "Check permissions in Settings under Apps, then review each recently installed app. On recent Android versions you can also see permission use history in the Privacy dashboard. If an app accessed your microphone, camera, or location when you were not using it, remove that permission and consider uninstalling the app.",
          "Also watch for device administrator access, notification access, and the ability to draw over other apps. These features have legitimate uses, but malware abuses them to block removal, read one-time codes from notifications, or place fake login screens over real apps. If you do not remember granting them, investigate."
        ]
      },
      {
        "heading": "Behaviour changes to watch",
        "body": [
          "Pop-up advertisements appearing on the home screen or inside unrelated apps often come from an adware app. Browser redirects to prize pages, new toolbars, or a changed default search engine can follow a bad install. Unknown apps appearing without your action, or an app icon that disappears while the app remains installed, are serious signs.",
          "Performance changes matter too. Sudden battery drain, high mobile data use, overheating while idle, and a phone that becomes slow after one installation can indicate background activity. Check battery and data usage by app in Settings. A little-known app using large amounts of data in the background is worth removing.",
          "Financial and account signs need immediate attention. Unexpected premium SMS charges, subscriptions you did not buy, password-reset messages you did not request, or login alerts from unknown locations may mean credentials or codes were captured. In that case, securing accounts is as important as removing the app."
        ]
      },
      {
        "heading": "How the app arrived matters",
        "body": [
          "The Play Store is not perfect, but it applies checks and can remove harmful apps. Risk rises when an app comes from a forwarded APK file, a random download site, or a message urging you to install an update for your bank, courier, or government service. Legitimate organisations should not ask you to sideload an APK through a chat link.",
          "Before installing any APK directly, verify the source, check the developer identity, and review the permissions the package requests. Developers should sign releases consistently and publish checksums through an official channel so users can confirm a file was not altered."
        ]
      },
      {
        "heading": "What to do if you suspect malware",
        "body": [
          "First, disconnect from sensitive activity. Do not log in to banking apps until you have removed the suspect app. If you believe codes or passwords were exposed, use a different trusted device to change important passwords and enable two-factor authentication.",
          "Next, uninstall recently added or unknown apps, starting with the one installed just before the symptoms began. If an app refuses to uninstall, check whether it has device administrator access and remove that access in security settings, then try again. Restart the phone and observe whether pop-ups and drain stop.",
          "Run a scan with Google Play Protect and keep Android and apps updated. Security updates fix vulnerabilities that malware uses to persist or gain privileges. If symptoms continue, back up photos and documents you trust, then consider a factory reset. A reset removes installed apps, but you should reinstall selectively rather than restoring every app automatically.",
          "Avoid random \"virus cleaner\" apps that promise dramatic results. Some are merely aggressive advertisers, and a few are harmful themselves. Use built-in protections and reputable tools, and be sceptical of any page that claims your phone is infected and demands an immediate download."
        ]
      },
      {
        "heading": "Prevention for users and developers",
        "body": [
          "Users should install from official stores, review permissions, keep updates on, and treat unexpected APK links as suspicious. Developers should request the minimum permissions, explain why each is needed, avoid collecting data they do not use, and test release builds for debuggable flags and cleartext traffic. A clean permission list builds trust and reduces damage if an account or dependency is compromised.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. A scan can highlight risky permissions and configuration issues to review before you publish or install."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can malware hide without an app icon?",
        "a": "Yes, some harmful apps hide their launcher icon. Review the full app list in Settings, including recently installed and unknown entries."
      },
      {
        "q": "Is battery drain proof of malware?",
        "a": "No. Updates, weak signal, and ageing batteries also drain power. Look for drain combined with new apps, pop-ups, or unusual data use."
      },
      {
        "q": "Should I factory reset immediately?",
        "a": "Try removing the suspect app and updating first. Reset if symptoms persist or you believe the device is deeply compromised, after backing up trusted files. ---"
      }
    ]
  },
  {
    "slug": "phishing-website-how-to-check-url",
    "title": "Phishing Website Check: How to Read a URL Before You Click",
    "metaTitle": "Phishing Website Check: How to Read a URL Safely | CheckMyAPK",
    "metaDescription": "A practical phishing website check: read the real domain, spot look-alike spellings, shortened links and fake login pages before you enter any password.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "phishing website check"
    ],
    "excerpt": "Phishing pages copy real brands closely, but the URL usually gives them away. Learn to find the real domain and verify a link before you log in.",
    "summaryPoints": [
      "The registrable domain, read from the right, tells you who owns the page.",
      "Look-alike letters, extra words, and shortened links hide the destination.",
      "Never log in from an unexpected message; use the official app or typed address."
    ],
    "sections": [
      {
        "heading": "Why phishing still works",
        "body": [
          "Phishing succeeds because it imitates a moment of routine: a delivery notice, a bank alert, a shared document, or a password expiry warning. The page may use the correct logo and colours, and the message may arrive when you are busy. Attackers do not need to break encryption if they can persuade you to type your password into their form.",
          "A careful URL check takes only a few seconds and stops many attempts. It is not foolproof, because a real website can be compromised and a legitimate domain can host a malicious page. Still, the address is the hardest part for a phisher to fake perfectly, since they cannot register the exact domain a major brand already owns."
        ]
      },
      {
        "heading": "Find the real domain",
        "body": [
          "A URL has several parts. In https://support.example.com/account, the scheme is https, the host is support.example.com, and the path is /account. The registrable domain is example.com. Anything before it, such as support, is a subdomain controlled by the domain owner.",
          "Attackers exploit this by placing a trusted name in the subdomain or path. In https://example-bank.secure-login.com, the owner is secure-login.com, not the bank. In https://secure-login.com/example-bank, the bank name is only a path. Always identify the part immediately before the top-level ending such as .com, .in, or .org, then read one label to its left.",
          "Some endings have two parts, such as .co.in or .com.au. In those cases the registrable domain includes the label before that pair. When in doubt, compare the host with an address from a previous genuine email, your banking app, or a printed statement."
        ]
      },
      {
        "heading": "Look-alike spellings and hidden characters",
        "body": [
          "Phishers register domains with swapped letters, missing letters, doubled letters, hyphens, and added words such as verify, secure, support, or refund. A domain can also use characters from another alphabet that look like Latin letters. Browsers may display such names in punycode form, beginning with xn--, which is a reason to pause and verify independently.",
          "Numbers can imitate letters, and a lowercase L can resemble a capital I in some fonts. On mobile screens, long URLs are truncated, so tap the address bar to reveal the full host. Do not rely on the text of a link, because the visible words can say one address while the actual destination is another. On desktop, hovering shows the destination, although that display can also be hard to read on small screens.",
          "Shortened links hide the destination entirely. A short link is not automatically malicious, since legitimate marketing uses them, but you should not use one to log in, pay, or download software. If a message is unexpected, contact the sender through a known channel or open the official service directly."
        ]
      },
      {
        "heading": "Message clues around the link",
        "body": [
          "Check the sender as carefully as the link. An email display name can be copied; the actual address may use a different domain. Reply-to addresses can differ from the sender. Messages that create urgency, threaten account closure, promise a refund, or ask you to keep the matter secret are designed to prevent verification.",
          "Attachments add another risk. An invoice, resume, or delivery document that asks you to enable macros or sign in again should be treated with suspicion. Prefer viewing documents in a sandboxed preview and confirm unexpected attachments with the sender through another channel.",
          "QR codes deserve the same caution as links. A QR code on a poster, parking meter, or message can open a phishing page. After scanning, read the domain before entering anything, and avoid paying through a page you reached only from a sticker that could have been replaced."
        ]
      },
      {
        "heading": "Verify before you enter anything",
        "body": [
          "The strongest routine is simple: do not log in from the message. Open the official app, use a saved bookmark, or type the known address. If the alert is real, it should also appear inside your account. For a colleague's request, confirm through a known phone number or internal chat, especially if money, gift cards, or credential resets are involved.",
          "Password managers help here. They normally fill credentials only on the domain they were saved for, so a refusal to autofill on a look-alike page is a useful warning. Do not copy and paste the password to override that signal without checking why.",
          "Two-factor authentication reduces damage, but codes can also be phished in real time. Never share a one-time code with a caller or enter it on a page you reached from an unexpected link. Phishing-resistant methods such as passkeys, covered later in this series, bind the credential to the real domain."
        ]
      },
      {
        "heading": "If you clicked or entered details",
        "body": [
          "If you only opened the page, close it and avoid downloading anything. If you entered a password, change it immediately from the official site, sign out other sessions, and enable two-factor authentication. If you entered card details, contact your bank. If you installed a file, disconnect, remove it, and run the device's built-in protection scan.",
          "Report the message using your email or messaging app's phishing option. Reporting helps providers block similar attempts and protects other people.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Website owners can also scan their own site for exposed files and misconfigurations that attackers abuse."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can a phishing site have HTTPS?",
        "a": "Yes. HTTPS encrypts the connection to whoever owns that domain. It does not prove the page belongs to the brand it imitates."
      },
      {
        "q": "What is the fastest URL check?",
        "a": "Find the registrable domain by reading the host from the right, then compare it character by character with the address you expect."
      },
      {
        "q": "My password manager will not autofill. Should I paste the password?",
        "a": "Pause first. The mismatch may mean you are on a look-alike domain. Open the official app or typed address instead. ---"
      }
    ]
  },
  {
    "slug": "dns-security-dnssec-guide",
    "title": "DNS Security and DNSSEC: A Practical Guide for Website Owners",
    "metaTitle": "DNS Security and DNSSEC Guide for Website Owners | CheckMyAPK",
    "metaDescription": "Improve dns security with DNSSEC, registrar locks, MFA and record hygiene. A practical guide to signing your zone and avoiding common DNS mistakes.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "dns security dnssec"
    ],
    "excerpt": "DNS directs every visitor and email to your services. Protect the registrar account, sign the zone with DNSSEC, and keep records clean to prevent hijacking.",
    "summaryPoints": [
      "Registrar account security matters as much as DNSSEC itself.",
      "DNSSEC signs records so validating resolvers can detect forged answers.",
      "Remove stale records, monitor changes, and test after every DNS edit."
    ],
    "sections": [
      {
        "heading": "DNS is a control point, not a footnote",
        "body": [
          "The Domain Name System translates names such as www.example.com into addresses and also publishes records for email authentication, verification, and service discovery. If an attacker changes your DNS, they can redirect your website, intercept email, obtain certificates for your domain, and undermine trust in your brand. DNS security therefore deserves the same attention as server patching.",
          "Threats include registrar account takeover, stolen API tokens, stale records pointing to abandoned cloud services, and forged DNS answers that send users to the wrong server. DNSSEC addresses one part of this problem: the authenticity of DNS data. It does not encrypt queries, hide browsing, or protect a compromised registrar account, so it must sit alongside account and record hygiene."
        ]
      },
      {
        "heading": "Secure the registrar and DNS provider first",
        "body": [
          "Use a strong unique password and multi-factor authentication on the registrar and DNS provider accounts. Prefer hardware security keys or authenticator apps over SMS where available. Limit who can edit DNS, review team members regularly, and remove access when people change roles.",
          "Enable registrar lock, sometimes called transfer lock, so the domain cannot be transferred without an explicit unlock. Some registrars offer registry lock for high-value domains, which adds manual verification for sensitive changes. Keep contact email addresses current, because recovery and transfer approvals depend on them.",
          "API tokens should be scoped to the smallest permission needed and stored in a secrets manager, never in a public repository. Rotate tokens when staff leave or a build system changes. Alert on DNS changes where your provider supports it, and keep a known-good export of your zone so you can compare and restore quickly."
        ]
      },
      {
        "heading": "What DNSSEC actually does",
        "body": [
          "DNSSEC adds cryptographic signatures to DNS records. The zone owner signs records with a private key and publishes the public key in DNSKEY records. The parent zone publishes a DS record containing a hash of the child's key, creating a chain of trust from the root down to your domain. A validating resolver checks signatures and rejects answers that do not match.",
          "This protects against forged responses and cache poisoning for users whose resolvers validate. It does not guarantee that every visitor's resolver validates, and it does not stop an attacker who legitimately changes records through your account. It also does not provide confidentiality; DNS over HTTPS or DNS over TLS addresses query privacy between a client and its resolver."
        ]
      },
      {
        "heading": "Signing a zone step by step",
        "body": [
          "Most managed DNS providers can sign a zone with a few clicks. The general sequence is: enable DNSSEC at the DNS provider, copy the DS record it gives you, add that DS record at the registrar, then wait for propagation and validation. If your registrar and DNS provider are the same company, this may be automatic.",
          "The fields are key tag, algorithm, digest type, and digest. Copy them exactly from your provider; never invent values. After publishing, verify with a DNSSEC checker and by querying for DNSKEY and DS records:",
          "Example:\ndig example.com DNSKEY +dnssec\ndig example.com DS +dnssec\ndig www.example.com A +dnssec",
          "Look for the AD flag in responses from a validating resolver, and confirm there are no validation errors. If you move DNS providers, plan the transition carefully. Removing signatures or DS records in the wrong order can make the domain fail validation and appear unreachable to some users. Follow both providers' migration guidance and lower TTLs in advance when appropriate."
        ]
      },
      {
        "heading": "Record hygiene prevents quiet takeovers",
        "body": [
          "Review records you no longer recognise. Old CNAME records pointing to deleted cloud apps, storage buckets, or helpdesk services can enable subdomain takeover, where an attacker claims the abandoned resource and serves content under your name. Delete records when a service is retired.",
          "Keep TTLs sensible. Very long TTLs slow recovery during an incident; very short TTLs increase query load and may be ignored by some resolvers. Many sites use a few minutes to an hour for records they may need to change quickly.",
          "Protect email-related records too. MX, SPF, DKIM, and DMARC records affect whether mail is delivered and trusted. An attacker who edits those records can disrupt or impersonate your email. Include them in change monitoring."
        ]
      },
      {
        "heading": "Monitoring and incident readiness",
        "body": [
          "Export your zone regularly, monitor certificate transparency logs for unexpected certificates for your domains, and alert on changes to A, AAAA, CNAME, MX, NS, and DS records. Document who can approve emergency DNS changes and how to contact the registrar if the account is locked.",
          "If DNS is hijacked, regain control of the registrar account, restore known-good records, rotate passwords and tokens, check for newly issued certificates, and review email rules. Communicate through a channel that does not depend on the compromised domain if necessary.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Pair a scan with DNS checks so exposed services and stale records are reviewed together."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Example DS record format (values are illustrative only):\nexample.com.  IN  DS  12345 13 2 9F86D081884C7D659A2FEAA0C55AD015A3BF4F1B2B0B822CD15D6C15B0F00A08",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does DNSSEC encrypt my DNS queries?",
        "a": "No. DNSSEC authenticates records. Encryption between client and resolver is provided by DNS over HTTPS or DNS over TLS."
      },
      {
        "q": "Can DNSSEC break my website?",
        "a": "Yes, if DS and DNSKEY records mismatch during setup or migration. Copy values exactly and verify validation before and after changes."
      },
      {
        "q": "Is DNSSEC enough on its own?",
        "a": "No. Protect registrar accounts with MFA, lock transfers, scope API tokens, and remove stale records as well. ---"
      }
    ]
  },
  {
    "slug": "email-security-spf-dkim-dmarc-setup",
    "title": "SPF, DKIM and DMARC Setup: Email Security Explained Step by Step",
    "metaTitle": "SPF, DKIM and DMARC Setup Guide for Email Security | CheckMyAPK",
    "metaDescription": "Complete spf dkim dmarc setup guide: publish correct DNS records, align domains, read reports and move to enforcement without breaking legitimate mail.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "spf dkim dmarc setup"
    ],
    "excerpt": "SPF, DKIM, and DMARC work together to show receivers which servers may send for your domain and what to do with mail that fails. Set them up in the right order.",
    "summaryPoints": [
      "SPF lists authorised sending servers; DKIM signs messages; DMARC ties them to your domain.",
      "Start DMARC in monitoring mode, read aggregate reports, then enforce gradually.",
      "Alignment between the visible From domain and SPF or DKIM is what DMARC checks."
    ],
    "sections": [
      {
        "heading": "Why email authentication matters",
        "body": [
          "Anyone can put your domain in the visible From address of an email. Without authentication, receivers have little reliable way to distinguish your real invoices and password resets from impersonation. SPF, DKIM, and DMARC give receivers verifiable signals and give you reports about who is sending mail using your domain.",
          "These protocols reduce spoofing of your exact domain. They do not stop look-alike domains, compromised mailboxes, or misleading display names, so they complement user training and mailbox security rather than replacing them."
        ]
      },
      {
        "heading": "SPF: who may send",
        "body": [
          "Sender Policy Framework publishes a DNS TXT record listing servers authorised to send mail for a domain. A simple record looks like this:",
          "Replace the includes with the values your actual providers give you. The -all ending says servers not listed should fail; ~all is a softer signal often used during testing. A domain should have only one SPF record. Publishing several SPF TXT records causes a permanent error, so combine mechanisms into a single record.",
          "SPF has a limit of ten DNS lookups during evaluation. Long chains of includes can exceed it and cause failures. Remove providers you no longer use, avoid unnecessary mechanisms, and check the record with a validator after each change. Remember that SPF checks the envelope sender domain, which may differ from the visible From domain; DMARC alignment, discussed below, connects the two.",
          "Forwarding can break SPF because the forwarding server is not in your list. That is one reason DKIM is important: a valid signature can survive forwarding if the message is not modified."
        ]
      },
      {
        "heading": "DKIM: a signature on the message",
        "body": [
          "DomainKeys Identified Mail adds a cryptographic signature to outgoing messages. Your mail provider signs with a private key and publishes the public key in DNS under a selector, for example:",
          "Example:\nselector1._domainkey.example.com.  IN  TXT  \"v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC...\"",
          "Use the exact selector and key your provider generates; the value above is truncated for illustration. Each sending service should use its own selector so you can rotate or revoke one service without breaking others. Enable DKIM signing in every system that sends as your domain: mailbox provider, billing platform, support desk, marketing tool, and application servers.",
          "Use at least 2048-bit RSA keys where supported, or Ed25519 if your providers and receivers support it. Rotate keys periodically and remove selectors for services you have cancelled. Test by sending to an external mailbox and checking the authentication results header for dkim=pass with your domain."
        ]
      },
      {
        "heading": "DMARC: policy and reporting",
        "body": [
          "DMARC tells receivers what to do when a message fails alignment and where to send reports. Start in monitoring mode:",
          "Example:\n_dmarc.example.com.  IN  TXT  \"v=DMARC1; p=none; rua=mailto:dmarc-reports@example.com; adkim=s; aspf=s\"",
          "With p=none, receivers report but do not quarantine or reject based on DMARC. Read aggregate reports for a few weeks to discover legitimate services you forgot, such as a CRM or invoicing tool sending without DKIM. Fix those senders first.",
          "Then move gradually: p=quarantine with a percentage tag such as pct=25, increasing over time, and finally p=reject when reports show legitimate mail passes. Strict alignment (adkim=s, aspf=s) requires exact domain matches; relaxed alignment allows subdomains. Many organisations start relaxed and tighten where possible.",
          "Protect subdomains too. The sp tag sets policy for subdomains, and domains that never send mail should publish a reject policy plus an SPF record of v=spf1 -all to state clearly that no server is authorised."
        ]
      },
      {
        "heading": "A safe rollout order",
        "body": [
          "First, inventory every sender. Second, publish or fix SPF as one record. Third, enable DKIM signing everywhere with unique selectors. Fourth, publish DMARC at p=none with a reports mailbox you actually read, or a reporting service that parses the XML. Fifth, fix failures shown in reports. Sixth, raise enforcement in steps while watching delivery.",
          "Common mistakes include multiple SPF records, DKIM enabled in the provider but the DNS key never published, DMARC reports sent to an unmonitored inbox, and jumping straight to p=reject before a forgotten billing system is aligned. Another is aligning a vendor's domain instead of yours, so authentication passes but DMARC still fails because neither SPF nor DKIM matches the visible From domain."
        ]
      },
      {
        "heading": "Ongoing maintenance",
        "body": [
          "Email infrastructure changes often. Add DMARC reports and DNS records to your change process: when marketing adopts a new tool, authentication setup is part of onboarding; when a tool is cancelled, its SPF include and DKIM selector are removed. Review reports monthly for new sources, and alert on DNS changes to MX, SPF, DKIM, and DMARC records.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Use it alongside email authentication checks when reviewing your overall web presence."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "v=spf1 include:_spf.google.com include:sendgrid.net -all",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I publish two SPF records for two providers?",
        "a": "No. Combine all authorised senders into one SPF TXT record; multiple SPF records cause evaluation errors."
      },
      {
        "q": "Should I start DMARC at p=reject?",
        "a": "Usually no. Start at p=none, read reports, fix legitimate senders, then move through quarantine to reject gradually."
      },
      {
        "q": "Does DMARC stop all phishing?",
        "a": "No. It helps receivers reject spoofing of your exact domain, but look-alike domains and compromised accounts still need other defences. ---"
      }
    ]
  },
  {
    "slug": "subdomain-takeover-prevention-guide",
    "title": "Subdomain Takeover Prevention: Find and Fix Dangling DNS Records",
    "metaTitle": "Subdomain Takeover Prevention Guide: Fix Dangling DNS | CheckMyAPK",
    "metaDescription": "Subdomain takeover prevention guide: find dangling CNAME records, remove stale services, verify ownership and monitor DNS before attackers claim your name.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "subdomain takeover prevention"
    ],
    "excerpt": "A forgotten subdomain pointing to a deleted cloud service can be claimed by someone else and served under your trusted name. Here is how to find and prevent it.",
    "summaryPoints": [
      "Takeover happens when DNS points to a third-party resource that no longer exists.",
      "Inventory subdomains, check CNAME targets, and delete records for retired services.",
      "Verify ownership, monitor DNS changes, and make decommissioning include DNS cleanup."
    ],
    "sections": [
      {
        "heading": "How subdomain takeover happens",
        "body": [
          "Many teams create subdomains for campaigns, documentation, support portals, and staging environments, often as CNAME records pointing to a cloud provider. When the project ends, someone deletes the cloud resource but forgets the DNS record. The subdomain now points to a name that nobody owns at that provider.",
          "An attacker can register a resource with the same provider name. DNS still resolves your subdomain to it, so visitors see attacker-controlled content under your trusted domain. The attacker may also obtain a valid TLS certificate for the subdomain, making the page look fully legitimate. Consequences range from phishing and malware distribution to cookie theft where cookies are scoped to the parent domain.",
          "The root cause is rarely a sophisticated exploit. It is an inventory and lifecycle problem: DNS records outliving the services they pointed to."
        ]
      },
      {
        "heading": "Find your exposed subdomains",
        "body": [
          "Start with an inventory. Export your DNS zone and list every record, especially CNAMEs pointing outside your infrastructure. Reconcile the list with services your team actually runs. Records nobody recognises deserve immediate review.",
          "Check each external target. Does the provider resource still exist and belong to you? Error pages such as \"site not found\" from a hosting provider, or a target hostname that no longer resolves, are warning signs. Some providers return a fingerprint message indicating an unclaimed resource.",
          "Certificate transparency logs can reveal subdomains you forgot, because certificates are publicly logged. Search logs for your domain and compare the names with your DNS inventory. Also review old marketing pages, documentation, and code repositories for hostnames that may still have DNS entries.",
          "Be careful when testing. Confirm ownership through your provider accounts and records. Do not claim resources or serve content on subdomains you do not own; your job is to verify and clean up your own zone."
        ]
      },
      {
        "heading": "Fix dangling records safely",
        "body": [
          "If a service is retired, delete its DNS record. That is the complete fix for a dangling pointer. If the service is still needed, recreate or reclaim the resource in your own provider account and confirm the subdomain serves your content over HTTPS with the correct certificate.",
          "Where a provider supports domain verification, complete it. Verification through a TXT record or account binding helps prove the domain belongs to you and may prevent another account from attaching it. Prefer providers that require verification before a custom domain can be claimed.",
          "Reduce risk from cookies by scoping session cookies to the exact host where possible rather than the parent domain, and use the __Host- cookie prefix for sensitive cookies, which requires Secure, Path=/, and no Domain attribute. This limits what a compromised subdomain can do to the main application."
        ]
      },
      {
        "heading": "Prevent the next dangling record",
        "body": [
          "Make DNS cleanup part of decommissioning. When a campaign, vendor, or environment is retired, the checklist should include removing DNS records, revoking API tokens, removing DKIM selectors and SPF includes, and cancelling certificates or monitoring. Assign an owner and an expiry or review date to every subdomain at creation time.",
          "Limit who can create DNS records, and require review for records pointing to third-party services. Infrastructure as code helps because DNS changes go through version control and the record's purpose is documented next to it. An example of documenting intent:",
          "Monitor continuously. Alert on DNS changes, scan your zone periodically for targets that return provider \"not found\" responses, and watch certificate transparency for unexpected certificates. A monthly automated check is better than an annual manual audit because services are retired throughout the year."
        ]
      },
      {
        "heading": "Wildcard records and other traps",
        "body": [
          "Wildcard DNS records (*.example.com) can complicate takeover analysis because any name resolves. Avoid wildcards unless you have a specific need and understand how your provider handles unknown hosts. Also review NS delegations for subdomains: delegating a subdomain to a provider you no longer use hands that provider's next customer potential control over the whole subtree.",
          "Email subdomains matter too. A forgotten subdomain with MX or authentication records can be abused for spoofing if its mail service is claimed by someone else. Include mail-related records in the same inventory."
        ]
      },
      {
        "heading": "If a takeover is suspected",
        "body": [
          "Remove or repoint the DNS record immediately to stop traffic reaching the attacker. Then check what content was served, whether certificates were issued, and whether cookies scoped to the parent domain could have been exposed; rotate sessions if needed. Search for phishing reports mentioning the subdomain and notify users if they may have entered credentials. Finally, audit the rest of the zone for similar records, because one dangling record usually means the process, not just the record, needs fixing.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Combine the scan with a DNS inventory review to catch stale subdomains early."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "# docs.example.com — documentation site, owner: platform team\n# Provider: docs-hosting, review by: 2027-01-31\ndocs  IN  CNAME  example-docs.provider.example.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is a dangling DNS record?",
        "a": "A record, usually a CNAME, pointing to a third-party resource that has been deleted, leaving the name claimable by someone else."
      },
      {
        "q": "Does deleting the cloud resource remove the risk?",
        "a": "No. You must also delete the DNS record; otherwise your subdomain still points to the now-unowned provider name."
      },
      {
        "q": "Can a taken-over subdomain get HTTPS?",
        "a": "Often yes, because the attacker controls the content and can pass domain validation for that subdomain. That is why prevention matters. ---"
      }
    ]
  },
  {
    "slug": "two-factor-authentication-totp-implementation",
    "title": "Two-Factor Authentication with TOTP: Implementation Guide",
    "metaTitle": "Two-Factor Authentication TOTP Implementation Guide | CheckMyAPK",
    "metaDescription": "Implement two factor authentication totp correctly: secret generation, QR enrolment, time windows, recovery codes, rate limits and secure storage explained.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "two factor authentication totp"
    ],
    "excerpt": "TOTP codes from an authenticator app are a strong second factor when implemented carefully. This guide covers enrolment, verification, recovery, and common mistakes.",
    "summaryPoints": [
      "TOTP derives a short code from a shared secret and the current time step.",
      "Verify with a small time window, rate-limit attempts, and prevent code reuse.",
      "Encrypt secrets at rest and provide single-use recovery codes at enrolment."
    ],
    "sections": [
      {
        "heading": "How TOTP works",
        "body": [
          "Time-based one-time passwords, defined in RFC 6238, combine a shared secret with the current time. Both the server and the authenticator app divide the Unix time by a step, usually 30 seconds, hash the result with the secret using HMAC, and derive a six-digit code. If the user enters the code the server computes for the current step, the second factor succeeds.",
          "TOTP is stronger than SMS codes because it does not depend on the phone network and is not exposed to SIM-swap attacks. It is weaker than passkeys because a code can be phished in real time and typed into a fake site. Still, for many applications TOTP is a practical, widely supported upgrade from passwords alone."
        ]
      },
      {
        "heading": "Enrolment done properly",
        "body": [
          "Generate the secret on the server using a cryptographically secure random generator, with at least 160 bits of entropy. Encode it in base32 for the provisioning URI that authenticator apps read from a QR code:",
          "Replace the secret, account, and issuer with real values. The issuer and account label help users distinguish entries in their app. Show the secret as text as well, for users who cannot scan the QR code, but display it only during enrolment over HTTPS.",
          "Do not activate TOTP until the user proves possession by entering a valid code from the app. This prevents lockout from a failed scan. Require the current password, and ideally an existing second factor, before allowing enrolment changes, secret regeneration, or disabling two-factor authentication. Notify the user by email when these settings change."
        ]
      },
      {
        "heading": "Verification rules that matter",
        "body": [
          "Accept codes from the current time step and, to tolerate clock drift, one step before and after. A wider window increases the chance of guessing, so keep it small and encourage users to sync device time. Compare codes in constant time to avoid timing leaks.",
          "Rate-limit verification attempts per account and per IP address, and add progressive delays or temporary lockouts after repeated failures. A six-digit code has a million possibilities; without rate limiting, online guessing becomes feasible over time.",
          "Prevent reuse. Once a code succeeds for a time step, record that step for the user and reject the same code again. This stops replay if a code is observed. Also expire the pending-login state quickly: after password entry, the user should complete the second factor within a few minutes, and the intermediate session must not grant access to account data.",
          "Use a well-tested library for your platform rather than implementing HMAC truncation yourself. Pseudocode for the flow:",
          "Example:\non login with password:\n  if user has TOTP enabled:\n    create short-lived pending session (no account access)\n    prompt for code\non code submission:\n  check rate limit\n  verify code against steps [t-1, t, t+1], constant-time compare\n  reject if step already used\n  mark step used, upgrade session, log the event"
        ]
      },
      {
        "heading": "Storing secrets and recovery codes",
        "body": [
          "TOTP secrets must be recoverable by the server to compute codes, so they cannot be hashed like passwords. Encrypt them at rest with a key managed outside the database, ideally in a key management service, and restrict which services can decrypt. A database leak should not immediately expose every user's second factor.",
          "Recovery codes are essential for lost phones. Generate several random single-use codes at enrolment, show them once, and store only hashes of them. Let users regenerate codes after authenticating, which invalidates the old set. Treat recovery-code use as a security event: notify the user and suggest re-enrolling an authenticator.",
          "Support staff should never ask for a TOTP code or recovery code. Account recovery for users who lose both phone and codes needs a careful identity-verification process, because attackers target recovery flows precisely because they bypass strong authentication."
        ]
      },
      {
        "heading": "User experience and accessibility",
        "body": [
          "Explain enrolment in plain language with a named app suggestion, while accepting any standards-compliant authenticator. Allow users to register more than one authenticator where your design permits, such as a phone and a backup device. For sensitive actions like changing email or payout details, ask for a fresh code even within a logged-in session.",
          "Remember the limits honestly in your documentation: TOTP protects against password theft and credential stuffing, but not against a convincing real-time phishing page. Where possible, offer passkeys as a phishing-resistant option alongside TOTP."
        ]
      },
      {
        "heading": "Testing checklist",
        "body": [
          "Test enrolment, wrong codes, expired codes, clock drift, code reuse, rate limiting, recovery-code use and regeneration, disabling with password confirmation, and notifications. Test what happens when the server clock is wrong, since TOTP depends on accurate time; synchronise servers with NTP and monitor drift.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Review your app's authentication configuration as part of a broader security check."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "otpauth://totp/Example:alice@example.com?secret=BASE32SECRET&issuer=Example&algorithm=SHA1&digits=6&period=30",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is TOTP safer than SMS codes?",
        "a": "Generally yes. TOTP does not rely on the mobile network and avoids SIM-swap risk, though codes can still be phished in real time."
      },
      {
        "q": "Why accept codes from adjacent time steps?",
        "a": "To tolerate small clock differences between phone and server. Keep the window small and rate-limit attempts."
      },
      {
        "q": "Can TOTP secrets be hashed like passwords?",
        "a": "No, the server needs the secret to compute codes. Encrypt secrets at rest with externally managed keys instead. ---"
      }
    ]
  },
  {
    "slug": "passkeys-webauthn-implementation-guide",
    "title": "Passkeys and WebAuthn: A Practical Implementation Guide",
    "metaTitle": "Passkeys and WebAuthn Implementation Guide | CheckMyAPK",
    "metaDescription": "Passkeys webauthn implementation guide: registration and login ceremonies, origin checks, credential storage, recovery and rollout alongside passwords.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "passkeys webauthn implementation"
    ],
    "excerpt": "Passkeys replace typed passwords with domain-bound public-key credentials that resist phishing. This guide explains the WebAuthn ceremonies and safe rollout.",
    "summaryPoints": [
      "WebAuthn uses a key pair per site; the private key never leaves the user's device or provider.",
      "The server must verify challenge, origin, and signature on every ceremony.",
      "Plan recovery and keep a fallback while users adopt passkeys gradually."
    ],
    "sections": [
      {
        "heading": "What passkeys change",
        "body": [
          "A passkey is a FIDO2/WebAuthn credential: the authenticator creates a public-private key pair for your site, keeps the private key, and sends your server the public key. At login, your server sends a random challenge, the device signs it after user verification such as biometrics or a PIN, and your server verifies the signature. There is no shared secret to leak from your database and no password for a phishing page to collect.",
          "Crucially, credentials are bound to your domain, the relying party ID. A look-alike site cannot request a signature for your domain, so the credential simply will not work there. That origin binding is what makes passkeys phishing-resistant, unlike typed codes."
        ]
      },
      {
        "heading": "Registration ceremony",
        "body": [
          "Registration begins with the server generating options: a random challenge, your relying party information, a stable user handle, and acceptable algorithms. The browser calls navigator.credentials.create(), the authenticator creates the key pair, and the browser returns an attestation response.",
          "On the server, verify the challenge matches the one you issued, the origin is exactly yours, the relying party ID hash matches your domain, and the attestation is valid. Store the credential ID, public key, signature counter if provided, transports, and a user-friendly name and creation date. Use a maintained WebAuthn server library; hand-rolling CBOR and attestation parsing invites subtle vulnerabilities.",
          "The user handle should be a random, opaque identifier, not an email address, because it is stored on authenticators and should not expose personal data or change when the user changes email."
        ]
      },
      {
        "heading": "Login ceremony",
        "body": [
          "For login, the server issues a fresh challenge. With discoverable credentials, the browser can offer the user's passkey without requiring a username first, enabling a one-tap sign-in. The authenticator signs the challenge after user verification, and the server verifies the signature with the stored public key, checks the challenge and origin, and confirms the credential belongs to the account being signed in.",
          "Example:\n// Browser side, simplified.\nconst assertion = await navigator.credentials.get({\n  publicKey: authenticationOptionsFromServer\n});\n// Send assertion to the server; only create a session after verification.",
          "Challenges must be unpredictable, single-use, and short-lived, stored server-side or in a signed, expiring structure tied to the session. Never accept a client-supplied challenge value without comparing it to what you issued. Check the user verification flag when your policy requires biometrics or PIN, rather than mere user presence."
        ]
      },
      {
        "heading": "Storage, multiple devices, and sync",
        "body": [
          "Allow several passkeys per account and show them in settings with names, creation dates, and last-used information, plus a way to revoke a lost device. Platform passkeys may sync through the user's Apple, Google, or password-manager account, which improves recovery when a phone is replaced. Security keys provide a non-syncing option for high-risk accounts.",
          "Your relying party ID choice affects subdomains. A credential registered for example.com can be used on subdomains if the RP ID is set to the registrable domain, which is convenient but means every subdomain must be trustworthy. A compromised subdomain could then request assertions. Choose the narrowest RP ID that fits your product."
        ]
      },
      {
        "heading": "Rollout and recovery",
        "body": [
          "Introduce passkeys as an additional sign-in method first. Prompt users to create one after a successful password login, explain the benefit in one sentence, and let them decline without penalty. Measure success and failure rates by browser and platform before considering passwordless-only flows.",
          "Recovery needs honest planning. If a user loses all devices and has no synced passkey, they need another route: a second registered passkey, recovery codes, or a verified support process. Keep email-based recovery secure, because it becomes the weakest link. Notify users when a passkey is added or removed, and require fresh authentication for those changes.",
          "Fallbacks should not quietly downgrade security. If passkey login fails, offering SMS codes may be convenient but reintroduces weaker factors. Decide based on your risk model and document the choice."
        ]
      },
      {
        "heading": "Common implementation mistakes",
        "body": [
          "Frequent errors include not verifying the origin, reusing challenges, trusting the user handle from the client without checking credential ownership, storing public keys incorrectly, and forgetting to handle the signature counter where authenticators provide one. Another is testing only on one platform; behaviour differs across browsers, operating systems, and authenticator types, so test the matrix your users actually have.",
          "Also handle cancellation gracefully. Users dismiss biometric prompts; the interface should explain what happened and offer another method without locking the account."
        ]
      },
      {
        "heading": "When passkeys fit",
        "body": [
          "Passkeys suit consumer and business products where phishing and password reuse are real risks. They reduce password-reset load and remove credential-stuffing value from database leaks. They require HTTPS, careful server verification, and thoughtful recovery, but the standards and platform support are mature.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Check your site's HTTPS and security configuration before rolling out passkeys."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Browser side, simplified. Options come from your server.\nconst credential = await navigator.credentials.create({\n  publicKey: registrationOptionsFromServer\n});\n// Send credential.response to the server for verification.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Do passkeys work on a phishing site with a similar domain?",
        "a": "No. The credential is bound to your relying party ID, so a different domain cannot obtain a valid signature for your site."
      },
      {
        "q": "What does the server store?",
        "a": "The credential ID and public key, plus metadata. Private keys stay with the user's authenticator or passkey provider."
      },
      {
        "q": "Should I remove passwords immediately?",
        "a": "Usually not. Offer passkeys alongside existing login, measure adoption, and keep a secure recovery path. ---"
      }
    ]
  },
  {
    "slug": "zero-trust-security-model-explained",
    "title": "Zero Trust Security Model Explained: Principles and First Steps",
    "metaTitle": "Zero Trust Security Model Explained: Principles | CheckMyAPK",
    "metaDescription": "The zero trust security model explained in plain language: verify explicitly, least privilege, assume breach, and practical first steps for small teams.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "zero trust security model"
    ],
    "excerpt": "Zero trust means no request is trusted just because it comes from inside your network. Verify identity, device, and context for every access decision.",
    "summaryPoints": [
      "Zero trust replaces the trusted internal network with per-request verification."
    ],
    "sections": [
      {
        "heading": "The problem with the old perimeter",
        "body": [
          "Traditional security treated the office network as trusted and the internet as hostile. A firewall guarded the boundary, and once inside, systems often trusted each other freely. That model struggles when staff work from home, applications live in cloud services, and attackers who phish one laptop inherit broad internal access.",
          "The zero trust security model removes implicit trust based on network location. Every request is authenticated and authorised using identity, device state, and context, whether it comes from headquarters, a home connection, or another internal service. Being \"inside\" grants nothing by itself.",
          "Zero trust is an architecture approach, not a single product. Vendors sell components that support it, but buying a tool without changing access decisions does not create zero trust."
        ]
      },
      {
        "heading": "The three core principles",
        "body": [
          "Verify explicitly. Authenticate and authorise using all available signals: user identity, multi-factor authentication, device compliance, location, and the sensitivity of the resource. A correct password from an unmanaged device in an unusual location may deserve a step-up check or denial for a finance system, while the same user on a managed laptop proceeds.",
          "Use least-privilege access. Grant the minimum permissions needed, for the minimum time. Just-in-time elevation for administrative tasks, scoped API tokens, and role-based access that is reviewed regularly all reduce what a compromised account can reach.",
          "Assume breach. Design as if an attacker may already be present. Segment systems so one compromise does not spread everywhere, encrypt traffic even internally, log access centrally, and rehearse incident response. Micro-segmentation between workloads limits lateral movement."
        ]
      },
      {
        "heading": "Identity becomes the control plane",
        "body": [
          "In zero trust, identity is the primary perimeter. That makes strong authentication essential: phishing-resistant methods such as passkeys or security keys for administrators, MFA for everyone, and conditional access policies that consider device health. Single sign-on with a well-protected identity provider concentrates risk, so protect it accordingly with strict admin controls and monitoring.",
          "Service-to-service identity matters too. Workloads should authenticate with short-lived certificates or tokens rather than long-lived shared secrets in configuration files. Each service gets its own identity and only the permissions it needs."
        ]
      },
      {
        "heading": "Devices and context",
        "body": [
          "A managed, patched device with disk encryption is a different risk from an unknown personal laptop. Device certificates, endpoint management, and health checks let policy distinguish them. Context also includes time, network, and behaviour: bulk downloads at unusual hours can trigger alerts or additional verification.",
          "Policies should be risk-based rather than absolute. Blocking everything unusual frustrates legitimate travel and support work; allowing everything defeats the model. Step-up authentication and read-only access are useful middle options."
        ]
      },
      {
        "heading": "Practical first steps for a small team",
        "body": [
          "You do not need a multi-year programme to benefit. Start with an inventory: users, devices, applications, and where sensitive data lives. You cannot protect access you do not know exists.",
          "Next, centralise identity with single sign-on and enforce MFA, prioritising administrators, finance, and remote access. Replace broad VPN access, which often grants network-wide reach, with per-application access where feasible, so a contractor reaches one tool rather than the whole network.",
          "Then apply least privilege. Review who has admin rights, remove standing access, and introduce approval-based elevation. Scope cloud permissions and API keys, and rotate long-lived secrets.",
          "Segment critical systems. Databases should accept connections only from the application tier, administrative interfaces should not be reachable from general user networks, and backups should use separate credentials that ransomware on a workstation cannot delete.",
          "Finally, log and review. Centralise authentication and access logs, alert on impossible travel, privilege grants, and bulk data access, and test that alerts reach a human. Zero trust without visibility is only policy on paper."
        ]
      },
      {
        "heading": "Common misunderstandings",
        "body": [
          "Zero trust does not mean trusting nobody in a cultural sense; it means systems verify rather than assume. It does not require removing firewalls, which remain useful, but they stop being the only control. It is also not achieved by renaming a VPN. The test is whether each access decision uses identity and context and grants least privilege.",
          "Expect friction and plan for it. Communicate why changes are happening, pilot policies with a small group in report-only mode where possible, and provide a clear route for legitimate access requests. Security that people route around protects nothing."
        ]
      },
      {
        "heading": "Measuring progress",
        "body": [
          "Track MFA coverage, number of standing admin accounts, percentage of applications behind single sign-on, unmanaged-device access to sensitive systems, and time to revoke access when someone leaves. These concrete measures show whether trust is actually being reduced, rather than merely relabelled.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Use external scans to verify that only intended services are exposed while you tighten access."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "// After: verify with a free CheckMyAPK scan (Free = 1 app or website)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is zero trust a product I can buy?",
        "a": "No. It is an architecture approach. Products can support identity, device, and segmentation controls, but policies and access design are yours."
      },
      {
        "q": "Does zero trust mean removing the firewall?",
        "a": "No. Firewalls remain useful; zero trust adds per-request identity and context checks instead of trusting the internal network."
      },
      {
        "q": "Where should a small team start?",
        "a": "Inventory assets, enforce MFA through single sign-on, remove standing admin access, and segment critical systems and backups. ---"
      }
    ]
  },
  {
    "slug": "incident-response-plan-small-team",
    "title": "Incident Response Plan for a Small Team: A Practical Template",
    "metaTitle": "Incident Response Plan for a Small Team: Template | CheckMyAPK",
    "metaDescription": "Build an incident response plan for a small team: roles, severity levels, first-hour checklist, communication templates and lessons learned that actually work.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "incident response plan"
    ],
    "excerpt": "When an account is compromised or a site is defaced, a short written plan prevents panic. Define roles, severity, and first steps before you need them.",
    "summaryPoints": [
      "Assign an incident lead, technical lead, and communications owner in advance.",
      "Contain first, preserve evidence, then eradicate, recover, and review.",
      "Keep contact details and provider escalation routes available offline."
    ],
    "sections": [
      {
        "heading": "Why small teams need a written plan",
        "body": [
          "Incidents do not wait for a convenient time. A compromised mailbox, ransomware note, defaced homepage, or leaked database forces fast decisions: what to shut down, whom to notify, and what to tell customers. Without a plan, teams lose the first hours to confusion, delete evidence while cleaning up, or stay silent too long.",
          "An incident response plan for a small team can fit in a few pages. Its value is not bureaucracy; it is deciding roles, contacts, and priorities while calm, so the response is coordinated when pressure arrives."
        ]
      },
      {
        "heading": "Roles and contact list",
        "body": [
          "Name an incident lead who coordinates and makes trade-off decisions, a technical lead who investigates and contains, and a communications owner who drafts updates for customers and stakeholders. In a very small team one person may hold two roles, but the responsibilities should still be explicit. Add deputies for holidays and illness.",
          "Keep an offline copy of contact details: team phone numbers, hosting and cloud providers, domain registrar, payment provider, bank, legal adviser, insurer, and any regulatory notification contacts relevant to your sector. If email is compromised, you need another way to reach people. A printed copy and a copy in a separate account both help.",
          "Record where critical information lives: asset inventory, backup locations and restore instructions, DNS and registrar accounts, and who holds administrative access. Test that the people named can actually log in; a plan that depends on one person's password manager fails when that person is unavailable."
        ]
      },
      {
        "heading": "Severity levels and triggers",
        "body": [
          "Define severity in plain terms. For example: high means confirmed data exposure, active compromise of production, or payment systems affected; medium means a single compromised account or defaced page without evidence of data access; low means suspicious activity under investigation. Attach response expectations, such as immediate escalation for high severity at any hour, and next-business-day handling for low.",
          "List example triggers so staff know when to raise an incident: unexpected admin creation, mass password resets, ransomware messages, customers reporting phishing from your domain, or a provider breach notification. Encourage early reporting without blame; a false alarm is cheaper than a late discovery."
        ]
      },
      {
        "heading": "The first hour",
        "body": [
          "Confirm and scope. What is affected, since when, and is it still happening? Preserve evidence before wiping systems: export logs, note timestamps, screenshot messages, and record actions taken with times. Evidence helps investigation, insurance, and any legal obligations.",
          "Contain without destroying. Disable compromised accounts, revoke sessions and tokens, isolate affected machines from the network, and block malicious addresses. For a compromised website, taking it offline or serving a maintenance page may be better than leaving a phishing page under your domain. Balance containment against business impact, with the incident lead deciding.",
          "Communicate internally first: who is working on it, where updates will be posted, and who speaks externally. Staff should not speculate publicly or share details on social media.",
          "A first-hour checklist can be as simple as:"
        ]
      },
      {
        "heading": "Eradication, recovery, and notification",
        "body": [
          "Remove the cause: malware, malicious accounts, web shells, rogue forwarding rules in mailboxes, and persistence mechanisms. Reset credentials that may have been exposed, rotate API keys and secrets, and patch the vulnerability that allowed entry. Restoring from a backup taken before compromise is often safer than cleaning a deeply compromised system, provided backups are tested and isolated from production credentials.",
          "Recover in stages, monitoring closely after services return. Watch authentication logs, DNS changes, and outbound traffic for signs the attacker remains.",
          "Notification duties depend on your jurisdiction and sector, and deadlines can be short. Involve legal counsel early for personal-data breaches. Customer communication should state what happened, what data may be involved, what you have done, and what customers should do, such as changing passwords and watching for phishing. Avoid speculation and do not promise that data was not taken unless evidence supports it."
        ]
      },
      {
        "heading": "Templates save time",
        "body": [
          "Draft holding statements in advance: a website banner, a customer email skeleton, and an internal announcement, each with blanks for facts. Pre-written structure prevents rushed wording errors. Also prepare a status page or social account that does not depend on your main infrastructure."
        ]
      },
      {
        "heading": "Lessons learned",
        "body": [
          "Within a couple of weeks, hold a blameless review. Build a timeline, identify what detection or access control failed, and assign specific improvements with owners and dates: enable MFA on the forgotten system, segment backups, add alerting, or shorten token lifetimes. Track those actions to completion; an incident that produces no change is likely to repeat.",
          "Exercise the plan twice a year with a tabletop scenario, such as a compromised finance mailbox on a Friday evening. Exercises reveal missing contacts and unclear authority while the stakes are imaginary.",
          "CheckMyAPK par 1 app or website free scan karo — Free = 1 app or website. Regular scans help you spot exposed services before they become incidents."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "[ ] Incident lead notified, severity assigned\n[ ] Affected accounts/systems identified and contained\n[ ] Logs and evidence preserved with timestamps\n[ ] Provider support contacted if needed\n[ ] Internal update channel opened\n[ ] External communication drafted if customers are affected\n[ ] Legal/regulatory notification duties checked",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How long should a small team's plan be?",
        "a": "A few pages is enough if roles, contacts, severity levels, first-hour steps, and templates are clear and kept up to date."
      },
      {
        "q": "Should we shut everything down immediately?",
        "a": "Contain the affected accounts and systems first. The incident lead balances stopping harm against business impact and evidence preservation."
      },
      {
        "q": "When should customers be notified?",
        "a": "As soon as facts and legal duties are clear enough to give accurate, useful information. Take legal advice early for personal-data breaches. ---"
      }
    ]
  }
];
