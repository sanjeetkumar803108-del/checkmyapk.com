import type { BlogPost } from './blogPostsApk';

export const FINAL8_BLOG_POSTS: BlogPost[] = [
{
    slug: 'sql-injection-prevention-parameterized-queries',
    title: 'SQL Injection Prevention with Parameterized Queries',
    metaTitle: 'SQL Injection Prevention: Parameterized Queries Guide',
    metaDescription: 'Learn sql injection prevention with parameterized queries in Node.js, allowlists for sorting, least-privilege database users, and safe error handling.',
    category: 'Web & API',
    owaspRef: 'OWASP Top 10 A03:2021 Injection',
    publishedAt: '2026-12-24',
    readTime: '7 min read',
    keywords: ['sql injection prevention', 'parameterized queries', 'node pg security', 'sql injection node.js', 'database security', 'owasp injection'],
    excerpt: 'Parameterized queries separate SQL code from user data. This guide shows the safe pattern in Node.js, plus allowlists for sorting, least-privilege database access, and error handling that does not leak schema details.',
    summaryPoints: [
      'Send values as bound parameters, never as text pasted into a SQL string.',
      'Column names and sort direction cannot be bound, so map them through a fixed allowlist.',
      'Give the application a database user with only the permissions it truly needs.',
      'Return generic errors to clients and keep detailed database errors in server logs.',
    ],
    sections: [
      {
        heading: 'Why string-built queries fail',
        body: [
          'SQL injection happens when untrusted input becomes part of the SQL text itself. If an application builds a query by joining strings, an attacker can supply input that closes a quote, adds a condition, or appends a second statement where the driver allows it. The database then runs attacker-shaped logic instead of the query the developer intended, which can expose rows, bypass a login check, or modify data.',
          'Escaping quotes by hand is a fragile defence because correctness depends on the database, character set, and every code path remembering to escape. A single missed field, a numeric value treated as safe, or a search term reused in a new query can reopen the hole. The reliable fix is structural: keep the SQL statement fixed and pass every value separately so the database never parses data as code.',
        ],
      },
      {
        heading: 'Parameterized queries in Node with pg',
        body: [
          'With the pg library for PostgreSQL, placeholders such as $1 and $2 mark where values belong, and the values travel in a separate array. The driver sends the statement and the parameters in a way that keeps them distinct, so a value containing quotes or SQL keywords is treated as data for comparison or storage. This pattern works for text, numbers, dates, and identifiers that come from a request, a file, or another service.',
          'Apply the pattern everywhere, including search filters, pagination limits after numeric validation, and updates built from form fields. For an IN list, generate one placeholder per element and pass the elements as parameters, rather than joining the values into the string. Also validate types at the API boundary, for example by rejecting a non-numeric id with a 400 response, because parameterization prevents injection but does not make invalid input meaningful.',
        ],
        bullets: [
          'Use one placeholder per value and keep the parameter order explicit.',
          'Never interpolate request data into the query text, even after escaping.',
          'Validate types and ranges before the query for clearer errors.',
        ],
      },
      {
        heading: 'ORMs help, but raw fragments still need care',
        body: [
          'A modern ORM such as Prisma, Sequelize, or TypeORM parameterizes ordinary model queries for you, which removes a large class of mistakes. The risk returns when developers drop to raw SQL for a complex report, pass a string condition to a where option, or use a literal helper with interpolated input. Treat every raw fragment as hand-written SQL and bind its values with the replacement or parameter mechanism the ORM provides.',
          'Review code search results for template literals and string concatenation near query calls, because those are the places injection usually hides. Pay special attention to admin reports, export endpoints, and search screens, since they often accept flexible filters and are added after the main launch. A short review checklist for new endpoints keeps the safe pattern consistent as the codebase and the team grow.',
        ],
      },
      {
        heading: 'Allowlist identifiers such as ORDER BY',
        body: [
          'Placeholders bind values, not identifiers. A table name, column name, or the ASC and DESC keywords cannot be sent as a parameter, so sorting and grouping need a different control. Accept a short key from the client, such as created or price, and map it in server code to a fixed column expression from an object you define. If the key is not in the map, fall back to a safe default or reject the request.',
          'Use the same allowlist approach for sort direction, report type, and any selectable field name. Never place the raw client string into the ORDER BY clause, even if it looks like a plain word, because spaces and punctuation can turn it into a subquery or expression. Allowlisting also improves the product, since clients get a documented set of sort options instead of accidental access to internal column names.',
        ],
      },
      {
        heading: 'Least privilege and safe error handling',
        body: [
          'Parameterization is the main control, and database permissions limit the damage if another bug appears. Connect the application with a dedicated user that can read and write only the tables it needs, with no rights to drop tables, create users, or read unrelated schemas. Separate credentials per environment, rotate them through your secret manager, and keep them out of source control and client-side code at all times.',
          'Error responses should not reveal table names, column names, or fragments of the failing query, because that detail helps an attacker refine the next attempt. Log the full error on the server with a request identifier, then return a generic message and the correct status code to the client. Turn off verbose database errors in production, and test that a malformed search returns a clean 400 or 500 response with no schema detail.',
        ],
      },
      {
        heading: 'Test the fix and scan before release',
        body: [
          'Add regression tests that send classic injection payloads to login, search, and detail endpoints and assert that they behave like ordinary non-matching values. Test sorting with an unknown key, an IN list with several values, and an update that contains quotes in a name or address. These tests prove the safe pattern survived refactoring and give reviewers a concrete check instead of a promise in a pull request description.',
          'Finally, review the whole surface: website, API, and any mobile app that talks to the same backend. Before you publish, run a scan on CheckMyApk — the free plan covers 1 app or website, so you can check your release candidate and then fix findings in priority order. Combine that external view with code review and tests, and injection becomes a solved pattern rather than a recurring surprise.',
        ],
      },
    ],
    codeDiff: {
      filename: 'src/users.ts',
      language: 'typescript',
      before: "const query = 'SELECT id, email FROM users WHERE id = ' + req.query.id;\nconst result = await pool.query(query);",
      after: "const result = await pool.query(\n  'SELECT id, email FROM users WHERE id = $1',\n  [req.query.id]\n);",
      verifyCommand: 'grep -Rn "pool.query" src',
    },
    faqs: [
      {
        q: 'Do parameterized queries stop every SQL injection attack?',
        a: 'They stop injection through bound values when used consistently. Identifiers such as sort columns still need an allowlist, and raw SQL fragments in an ORM must bind values instead of interpolating them.',
      },
      {
        q: 'Is escaping user input enough if I cannot change the query?',
        a: 'Escaping is error-prone and depends on database and encoding details. Refactor to bound parameters; treat escaping only as a temporary layer while that work is scheduled, not as the final fix.',
      },
      {
        q: 'Can I parameterize a table name or ORDER BY column?',
        a: 'No. Placeholders bind values, not identifiers or keywords. Map a client-supplied key through a fixed server-side allowlist and reject or default anything outside that list.',
      },
    ],
  },
  {
    slug: 'password-hashing-bcrypt-argon2-best-practices',
    title: 'Password Hashing with Bcrypt and Argon2: Best Practices',
    metaTitle: 'Password Hashing Bcrypt and Argon2 Best Practices',
    metaDescription: 'Password hashing bcrypt and Argon2id best practices: salts, cost tuning, rehash on login, breached password checks, and mistakes that expose accounts.',
    category: 'Web & API',
    owaspRef: 'OWASP Password Storage Cheat Sheet',
    publishedAt: '2026-12-24',
    readTime: '7 min read',
    keywords: ['password hashing bcrypt', 'argon2id password storage', 'bcrypt cost factor', 'password salt', 'secure password storage', 'owasp password storage'],
    excerpt: 'Passwords must be stored with a slow, salted password hashing function such as Argon2id or bcrypt. This guide covers cost tuning, rehashing on login, breached password checks, and the fast hashes to never use.',
    summaryPoints: [
      'Prefer Argon2id; use bcrypt with a tuned cost when Argon2id is unavailable.',
      'A unique random salt per password is generated by the library and stored with the hash.',
      'Never store plain text passwords or fast hashes such as MD5, SHA-1, or SHA-256 alone.',
      'Rehash on successful login when parameters improve, and screen new passwords against breach lists.',
    ],
    sections: [
      {
        heading: 'Why passwords need a slow hash',
        body: [
          'If a database leaks, attackers test password guesses offline against the stolen hashes, free from login rate limits. A fast general-purpose hash lets them try enormous numbers of candidates quickly, and common or reused passwords fall first. Password hashing functions are deliberately slow and, in the case of Argon2id, memory-hard, which raises the cost of every guess and buys users time to change reused passwords elsewhere.',
          'Plain text storage is the worst failure, but MD5, SHA-1, and a single round of SHA-256 are also unsuitable because they were designed for speed and integrity checks, not for resisting guessing. Encryption is not a substitute either, since anyone who obtains both the database and the key can recover every password. A one-way, salted, tunable password hash is the correct storage primitive for login credentials.',
        ],
      },
      {
        heading: 'Argon2id first, bcrypt as a solid option',
        body: [
          'Current OWASP guidance prefers Argon2id with at least 19 MiB of memory, an iteration count of 2, and parallelism of 1, or an equivalent stronger configuration tuned to your servers. Argon2id resists both GPU cracking and side-channel concerns better than older options. Use a maintained library, store the full encoded hash string it returns, and verify with the library function rather than comparing strings yourself.',
          'Bcrypt remains acceptable when Argon2id is not available in your stack. Set a cost factor of at least 10 and tune upward so one hash takes roughly a few hundred milliseconds on production hardware without making login feel broken. Note that bcrypt only uses the first 72 bytes of input, so reject or carefully pre-process very long passwords according to current guidance instead of silently truncating user expectations.',
        ],
        bullets: [
          'Argon2id: memory cost at least 19 MiB, time cost 2, parallelism 1.',
          'Bcrypt: cost factor 10 or higher, tuned on production-like hardware.',
          'Store the encoded hash output, which already carries salt and parameters.',
        ],
      },
      {
        heading: 'Salts, peppers, and timing details',
        body: [
          'A salt is a unique random value generated per password so that two users with the same password get different hashes and precomputed rainbow tables become useless. Both Argon2id and bcrypt libraries generate the salt for you and embed it in the encoded output, so do not invent your own salt column or reuse one value across accounts. If your code handles salts manually, that is a sign to switch to the library defaults.',
          'A pepper is an extra secret kept outside the database, sometimes applied with an HMAC before hashing. It can help if only the database leaks, but it adds key management and rotation complexity, and a lost pepper can lock out every user. Add a pepper only with a clear secret-management plan. For verification, always use the library verify function, which is designed to avoid leaking timing differences during comparison.',
        ],
      },
      {
        heading: 'Rehash on login as parameters improve',
        body: [
          'Hash parameters that are strong today will need raising as hardware improves, and old accounts may still carry weaker settings or an older algorithm. The clean upgrade path is rehash on login: after a successful verification, check whether the stored hash uses current parameters, and if not, hash the just-presented password again and update the record. The user notices nothing, and the fleet of hashes strengthens gradually.',
          'Plan the same path for algorithm migration, for example from bcrypt to Argon2id. Keep verification support for the old format, write new hashes in the new format at registration and password change, and let successful logins convert the rest. Track how many legacy hashes remain so the migration has an end date, and force a password reset for privileged accounts that never log in to trigger the upgrade.',
        ],
      },
      {
        heading: 'Breached password checks and login defences',
        body: [
          'Strong storage does not help if a user chooses a password already exposed in a public breach, because attackers try those lists first. Screen new and changed passwords against a breached-password service using a privacy-preserving range query, or a local blocklist of common passwords, and reject matches with a helpful message. Encourage long passphrases and allow paste and password managers instead of imposing complex composition rules.',
          'Pair storage with online defences: rate limit login attempts per account and per IP address, add progressive delays or CAPTCHA after repeated failures, and support multi-factor authentication for sensitive accounts. Return the same generic error for an unknown email and a wrong password so the login form does not reveal which accounts exist. Alert users about password changes and new-device logins so they can react quickly.',
        ],
      },
      {
        heading: 'Audit your storage and scan before release',
        body: [
          'Audit the codebase for every place a password is handled: registration, login, reset, admin creation, and seed scripts. Confirm no log line, analytics event, or error report captures a raw password, and that reset tokens are random, single-use, and short-lived. Check a sample database row to confirm it holds an encoded Argon2id or bcrypt hash and nothing that resembles the original password or a fast digest.',
          'Then look at the product from the outside, including the website, API, and mobile app that share the same accounts. Before you publish, run a scan on CheckMyApk — the free plan covers 1 app or website, so you can check the release candidate and fix exposed issues before real users trust it with passwords. Good hashing is invisible when done right, and that is exactly the point.',
        ],
      },
    ],
    codeDiff: {
      filename: 'src/auth/password.ts',
      language: 'typescript',
      before: "const hash = crypto.createHash('md5').update(password).digest('hex');\nawait db.users.update({ id, passwordHash: hash });",
      after: "const hash = await argon2.hash(password, {\n  type: argon2.argon2id,\n  memoryCost: 19456,\n  timeCost: 2,\n  parallelism: 1,\n});\nawait db.users.update({ id, passwordHash: hash });",
      verifyCommand: 'grep -Rn "createHash" src',
    },
    faqs: [
      {
        q: 'Is bcrypt still safe to use for password hashing?',
        a: 'Yes, with a cost factor of at least 10 tuned to your hardware. Argon2id is preferred for new systems because it is memory-hard, but a well-configured bcrypt setup is far better than any fast hash.',
      },
      {
        q: 'Do I need to store the salt in a separate column?',
        a: 'No. Argon2id and bcrypt libraries generate a unique random salt per password and embed it, with the parameters, in the encoded hash string. Store that whole string and verify with the library.',
      },
      {
        q: 'What should I do if old hashes use MD5 or SHA-256?',
        a: 'Verify against the old hash once at login, then immediately rehash with Argon2id or bcrypt and replace the record. Force resets for privileged or dormant accounts, and treat the old hashes as exposed if they ever leaked.',
      },
    ],
  },
  {
    slug: 'api-rate-limiting-express-prevent-abuse',
    title: 'API Rate Limiting in Express to Prevent Abuse',
    metaTitle: 'API Rate Limiting Express: Prevent Abuse Guide',
    metaDescription: 'API rate limiting Express guide: per-IP and per-account limits, stricter login throttling, 429 responses, Redis stores, and safe proxy configuration.',
    category: 'Web & API',
    owaspRef: 'OWASP API Security Top 10 API4:2023 Unrestricted Resource Consumption',
    publishedAt: '2026-12-24',
    readTime: '7 min read',
    keywords: ['api rate limiting express', 'express rate limit', '429 too many requests', 'login rate limiting', 'redis rate limiter', 'api abuse prevention'],
    excerpt: 'Rate limiting protects an Express API from credential stuffing, scraping, and accidental overload. This guide covers per-IP and per-account limits, stricter login rules, correct 429 responses, and Redis-backed counters.',
    summaryPoints: [
      'Apply a general limit per IP address and a tighter limit on login and other sensitive routes.',
      'Combine IP-based and account-based keys so distributed attacks on one account still slow down.',
      'Return 429 with a Retry-After header and standard rate limit headers for well-behaved clients.',
      'Use a shared Redis store when more than one instance serves traffic, and configure trust proxy carefully.',
    ],
    sections: [
      {
        heading: 'What rate limiting actually protects',
        body: [
          'Every public endpoint can be called far faster by a script than by a person. Without limits, an attacker can stuff leaked credentials into the login form, enumerate accounts through a reset endpoint, scrape a catalogue, or simply exhaust database and bandwidth capacity. Rate limiting caps how many requests a client may make in a window, which turns those attacks from cheap and instant into slow and visible.',
          'Limits also protect you from honest mistakes, such as a mobile app retry loop or a partner integration polling in a tight cycle. The goal is not to punish normal users but to keep headroom for them. Start by measuring legitimate traffic per route, then set limits comfortably above real usage while still low enough that abuse becomes impractical and alerts fire before costs or downtime grow.',
        ],
      },
      {
        heading: 'Layer limits: general, sensitive, and account-based',
        body: [
          'A common Express setup applies a broad limiter to all API routes, then stricter limiters to login, registration, password reset, one-time code verification, and expensive search or export endpoints. For example, a general allowance might permit hundreds of requests per quarter hour per IP address, while login permits only a handful of failed attempts in the same period. Tune the exact numbers from your own traffic and support data.',
          'IP address alone is not enough, because attackers rotate addresses and many real users share one address behind carrier NAT. Add an account-based key for authentication routes, counting attempts against the submitted email or user id regardless of source address. Count failures more strictly than successes, so a legitimate user who signs in correctly is not locked out by an attacker guessing at the same account from elsewhere.',
        ],
        bullets: [
          'General API limiter per IP address for overall protection.',
          'Strict limiter on login, reset, and one-time code routes.',
          'Account-based counter so rotating IP addresses do not reset the budget.',
        ],
      },
      {
        heading: 'Respond with 429 and useful headers',
        body: [
          'When a client exceeds a limit, respond with HTTP 429 Too Many Requests and a Retry-After header that states how long to wait. Include the standard RateLimit headers so well-behaved clients and SDKs can slow down before hitting the wall. Keep the error body small and consistent with the rest of your API, and avoid revealing whether an account exists in the message returned by authentication routes.',
          'Clients should honour Retry-After with exponential backoff and jitter instead of retrying immediately, which only extends the penalty window. Document the limits in your API reference, including which routes are stricter and how partners can request a higher allowance. Clear documentation reduces support tickets and makes the limit a contract rather than a surprise discovered during a launch or a marketing spike.',
        ],
      },
      {
        heading: 'Use Redis when you run more than one instance',
        body: [
          'The default in-memory store in express-rate-limit counts requests inside one Node process. That is fine for a single instance, but as soon as a load balancer spreads traffic across several instances, each process keeps its own counter and the effective limit multiplies. A shared store such as Redis keeps one counter per key across the fleet, so the configured limit means the same thing in production as it did in testing.',
          'Choose a maintained Redis store package, set a key prefix per environment, and make sure counter expiry matches the window so old keys clean themselves up. Decide what happens if Redis is briefly unavailable: failing open keeps the API up but removes protection, while failing closed can block everyone. For login routes, many teams prefer a conservative fallback, and either choice should be logged and alerted.',
        ],
      },
      {
        heading: 'Trust proxy: the setting that can undo everything',
        body: [
          'Express determines the client IP address from the socket, or from the X-Forwarded-For header when trust proxy is enabled. If your app sits behind a known load balancer or CDN, you need that setting so limits apply to the real client instead of the proxy. If the app is directly reachable and trust proxy is on, attackers can forge X-Forwarded-For values and receive a fresh budget with every request.',
          'Set trust proxy to the exact number of proxy hops you operate, or to the specific proxy addresses, rather than enabling it blindly. Then verify in staging that requests through the real proxy chain produce the expected client address in logs, and that a forged header from outside is ignored. Revisit this setting whenever hosting changes, because a migration that adds or removes a proxy silently changes who the limiter thinks the client is.',
        ],
      },
      {
        heading: 'Test the limits and scan before release',
        body: [
          'Write an automated test that exceeds the login limit and asserts a 429 response with a Retry-After header, then confirms that a different account and a normal route still work. Test again with two app instances sharing Redis to prove counters are global, and simulate the proxy headers your production platform sends. Add dashboards for 429 rates per route so a sudden spike is visible as abuse, a broken client, or a limit set too low.',
          'Rate limiting is one layer beside authentication, input validation, and monitoring, so review the whole API surface before launch. Before you publish, run a scan on CheckMyApk — the free plan covers 1 app or website, so you can check the release candidate and confirm sensitive routes behave as expected from the outside. Calm, predictable limits keep real users fast and make abuse expensive.',
        ],
      },
    ],
    codeDiff: {
      filename: 'src/app.ts',
      language: 'typescript',
      before: "app.post('/login', loginHandler);\napp.use('/api', apiRouter);",
      after: "const loginLimiter = rateLimit({\n  windowMs: 15 * 60 * 1000,\n  limit: 10,\n  standardHeaders: true,\n  legacyHeaders: false,\n});\napp.post('/login', loginLimiter, loginHandler);\napp.use('/api', apiLimiter, apiRouter);",
      verifyCommand: 'grep -Rn "rateLimit" src',
    },
    faqs: [
      {
        q: 'What rate limit should I set for a login endpoint?',
        a: 'Start from your real traffic. Many APIs allow only a handful of failed login attempts per account and per IP address in a 15 minute window, then return 429 with Retry-After. Tune from logs so normal users are unaffected.',
      },
      {
        q: 'Why did my limit stop working after scaling to two servers?',
        a: 'The default in-memory store counts per process, so each instance enforces its own budget. Move counters to a shared Redis store so every instance sees the same count for a given key.',
      },
      {
        q: 'Is enabling trust proxy safe for rate limiting?',
        a: 'Only when the app truly sits behind proxies you control, and only for the exact hop count or addresses involved. Enabled carelessly, it lets clients forge X-Forwarded-For and bypass IP-based limits.',
      },
    ],
  },
  {
    slug: 'oauth-pkce-mobile-app-security',
    title: 'OAuth PKCE for Mobile Apps: A Secure Login Flow',
    metaTitle: 'OAuth PKCE Mobile App Security Guide for Android',
    metaDescription: 'OAuth PKCE mobile app security guide: authorization code flow with S256, system browsers, app links, state and nonce, and secure refresh token storage.',
    category: 'Android APK',
    owaspRef: 'OWASP MASVS-AUTH and RFC 7636 PKCE',
    publishedAt: '2026-12-24',
    readTime: '7 min read',
    keywords: ['oauth pkce mobile app', 'pkce android', 'oauth authorization code flow', 'custom tabs oauth', 'android app links oauth', 'refresh token rotation'],
    excerpt: 'Mobile apps are public clients and cannot keep a client secret. OAuth authorization code flow with PKCE, a system browser, verified app links, and rotating refresh tokens gives Android users a login flow that resists interception.',
    summaryPoints: [
      'Use authorization code flow with PKCE and the S256 challenge method for every mobile login.',
      'Open the authorization page in a Custom Tab or system browser, never an embedded WebView.',
      'Ship no client secret in the APK, because anything inside an app package can be extracted.',
      'Verify redirect app links, check state and nonce, and rotate refresh tokens in secure storage.',
    ],
    sections: [
      {
        heading: 'Why mobile apps need PKCE',
        body: [
          'A mobile app is a public client: its code and resources ship to devices you do not control, so any embedded client secret can be extracted from the APK. The classic authorization code flow assumed a confidential server-side client that could prove its identity with that secret. On mobile, an attacker app could intercept the redirect containing the authorization code and exchange it first, hijacking the login.',
          'PKCE, defined in RFC 7636 and pronounced pixy, closes that gap without a secret. The app generates a random code verifier for each login attempt, sends a SHA-256 hash of it as the code challenge with the authorization request, and later presents the original verifier when exchanging the code. Only the app instance that started the flow knows the verifier, so an intercepted code is useless to anyone else.',
        ],
      },
      {
        heading: 'The authorization code flow with S256, step by step',
        body: [
          'For each attempt, generate a high-entropy code verifier of 43 to 128 characters from a secure random source, compute its SHA-256 digest, and base64url-encode the digest without padding to form the challenge. Send the challenge with code_challenge_method set to S256. Avoid the plain method, which sends the verifier itself and removes the protection if the authorization request is observed.',
          'After the user signs in and consents, the authorization server redirects back with a short-lived, single-use code. The app then posts the code, the original verifier, the redirect URI, and its client id to the token endpoint over HTTPS. The server hashes the verifier, compares it with the stored challenge, and only then issues tokens. Use a maintained library such as AppAuth for Android instead of hand-rolling these steps.',
        ],
        bullets: [
          'Fresh code verifier per login attempt, from a secure random generator.',
          'S256 challenge only; never the plain method in production.',
          'Authorization codes stay short-lived and single-use on the server.',
        ],
      },
      {
        heading: 'System browser and Custom Tabs, not WebView',
        body: [
          'Open the authorization page in a Chrome Custom Tab or the system browser. The user sees the real domain, can use saved passwords and passkeys, and the app cannot read the page content or keystrokes. This separation protects credentials from a malicious or compromised app and is required by major identity providers, which block sign-in from embedded web views.',
          'An embedded WebView breaks that trust boundary: the host app controls the view and could inspect input, inject script, or present a fake page that looks identical. It also breaks single sign-on, because cookies and sessions are not shared with the browser. If a login screen inside your app collects a password directly, replace it with the browser-based flow and let the identity provider handle credentials and multi-factor prompts.',
        ],
      },
      {
        heading: 'Redirects: verified app links and state checks',
        body: [
          'The redirect back into the app is the moment interception attacks target. Prefer verified Android App Links over HTTPS, where domain ownership is proven with a Digital Asset Links file, so only your app can claim the redirect. If a custom scheme is unavoidable, use a unique reverse-domain scheme and rely on PKCE to make an intercepted code worthless, while planning a move to app links.',
          'Include a random state value in the authorization request and verify it matches on return, which binds the response to the attempt your app started and blocks login CSRF. When using OpenID Connect, also send a nonce and validate it inside the ID token, together with issuer, audience, expiry, and signature. Reject any response that fails these checks, and never accept tokens delivered directly in a redirect without the code exchange.',
        ],
      },
      {
        heading: 'Token storage and refresh token rotation',
        body: [
          'Keep access tokens short-lived and store refresh tokens in encrypted storage backed by the Android Keystore, such as EncryptedSharedPreferences or a Keystore-wrapped key, never in plain preferences, logs, or analytics. Treat tokens like passwords: exclude them from backups where appropriate, clear them on logout, and avoid sending them to any endpoint except your own API over HTTPS.',
          'Ask the authorization server for refresh token rotation, where every refresh returns a new refresh token and invalidates the previous one. If an old token is ever presented again, that signals possible theft, and the server can revoke the whole token family and force a fresh login. Combine rotation with reasonable session lifetimes and a server-side revoke option so a lost phone does not mean a permanently valid session.',
        ],
      },
      {
        heading: 'Test the flow and scan before release',
        body: [
          'Test the unhappy paths as carefully as the happy one: cancel in the Custom Tab, return with a mismatched state, replay an authorization code, present a wrong verifier, and reuse an old refresh token after rotation. Confirm the app handles each case with a clean retry instead of a crash or a half-logged-in state. Also verify the release APK contains no client secret, test credentials, or leftover debug endpoints.',
          'Login security touches the app, the identity provider configuration, and the API that accepts the tokens, so review all three together. Before you publish, run a scan on CheckMyApk — the free plan covers 1 app or website, so you can check the release APK and fix exposed issues before users sign in with real accounts. PKCE plus a system browser is a small amount of code for a large reduction in account-takeover risk.',
        ],
      },
    ],
    codeDiff: {
      filename: 'app/src/main/java/com/example/auth/Pkce.kt',
      language: 'kotlin',
      before: "// Embedded WebView login with a secret shipped in the APK\nwebView.loadUrl(authUrl + \"&client_secret=\" + BuildConfig.CLIENT_SECRET)",
      after: "val verifier = ByteArray(32).also { SecureRandom().nextBytes(it) }\nval codeVerifier = Base64.encodeToString(verifier, Base64.URL_SAFE or Base64.NO_WRAP or Base64.NO_PADDING)\nval digest = MessageDigest.getInstance(\"SHA-256\").digest(codeVerifier.toByteArray(Charsets.US_ASCII))\nval codeChallenge = Base64.encodeToString(digest, Base64.URL_SAFE or Base64.NO_WRAP or Base64.NO_PADDING)\n// Send codeChallenge with code_challenge_method=S256 in a Custom Tab",
      verifyCommand: 'grep -Rn "client_secret" app/src/main',
    },
    faqs: [
      {
        q: 'Does PKCE replace the client secret in a mobile app?',
        a: 'Yes. A mobile app cannot keep a secret, so PKCE proves that the app exchanging the code is the same instance that started the flow, using a per-attempt verifier and its S256 challenge instead.',
      },
      {
        q: 'Why is a WebView login screen a security problem?',
        a: 'The host app controls an embedded WebView and could inspect input or imitate the provider page. A Custom Tab or system browser keeps credentials with the identity provider and preserves single sign-on.',
      },
      {
        q: 'How should refresh tokens be stored on Android?',
        a: 'In encrypted storage backed by the Android Keystore, never in plain preferences or logs. Use refresh token rotation so each refresh issues a new token and reuse of an old one triggers revocation.',
      },
    ],
  },
  {
    slug: "android-keystore-secure-token-storage",
    title: "Android Keystore Secure Storage: How to Protect Tokens on Device",
    metaTitle: "Android Keystore Secure Storage for Tokens | CheckMyApk",
    metaDescription: "Store Android tokens safely with Android Keystore AES-GCM encryption, avoid plain SharedPreferences, handle biometric invalidation and backup rules.",
    category: "Android APK",
    owaspRef: "OWASP MASVS: Storage",
    publishedAt: "2026-12-24",
    readTime: "7 min read",
    keywords: ["android keystore secure storage", "android keystore aes-gcm", "encryptedsharedpreferences deprecated", "secure token storage android", "android biometric key invalidation", "android backup exclusion rules"],
    excerpt: "Access tokens, refresh tokens and API secrets do not belong in plain SharedPreferences. Android Keystore lets your app encrypt them with a key that never leaves protected storage.",
    summaryPoints: [
      "Never store session or refresh tokens in plain SharedPreferences or plain files.",
      "Generate an AES-GCM key inside Android Keystore and store only the ciphertext and IV.",
      "Check current Jetpack guidance before choosing a helper library, because some older APIs are deprecated.",
      "Exclude token files from backup and handle keys that become invalid after biometric changes.",
    ],
    sections: [
      {
        heading: "Why plain SharedPreferences is the wrong place for tokens",
        body: [
          "SharedPreferences is a convenient key-value store, but convenience is not the same as protection. Values written there are stored as plain XML in the app private directory. On a normal, non-rooted phone other apps cannot read that directory, yet the data can still be exposed through a device backup, a rooted or compromised device, forensic extraction, debug builds, or a separate bug that leaks app files. A refresh token is especially sensitive because it often stays valid for a long time and can be exchanged for new access tokens without the user entering a password again.",
          "The same concern applies to plain text files, unencrypted databases, and tokens hard-coded in source code or resources. Anything shipped inside the APK can be extracted by decompiling the package, so an embedded secret is not a secret once the app is published. Treat the device as an environment you do not fully control: keep long-lived credentials to a minimum, prefer short-lived access tokens, and encrypt anything sensitive that must remain on the device between app launches.",
        ],
      },
      {
        heading: "How Android Keystore AES-GCM encryption works",
        body: [
          "Android Keystore is a system service for generating and using cryptographic keys without exposing the raw key material to your app process. You ask the system to create a key under an alias, specify the algorithm and permitted uses, and then ask the system to perform encryption or decryption with that key. On many devices the key operations are backed by a trusted execution environment or secure hardware, although the exact backing depends on the device, so your code should not assume a particular hardware level for every user.",
          "For token storage, AES in Galois/Counter Mode, written as AES/GCM/NoPadding, is a sound default because it provides both confidentiality and integrity. If an attacker modifies the stored ciphertext, decryption fails instead of silently returning altered data. Each encryption must use a fresh initialisation vector, or IV, generated by the cipher. Store the IV alongside the ciphertext, because the IV is not secret, but never reuse the same IV with the same key for different plaintexts, and never invent your own IV from a timestamp or a counter you manage by hand.",
        ],
        bullets: [
          "Generate the key inside AndroidKeyStore with a stable alias for your app.",
          "Use AES/GCM/NoPadding and store the ciphertext plus the cipher-generated IV.",
          "Keep the token plaintext in memory only for as long as it is needed.",
          "Delete the stored value and the key alias on logout.",
        ],
      },
      {
        heading: "Choosing a storage layer: EncryptedFile, DataStore and Tink",
        body: [
          "Writing raw Keystore code is doable, but many teams prefer a small, well-tested layer on top of it. Options have included EncryptedFile for files, a DataStore file whose contents you encrypt yourself, or Google Tink, which provides higher-level encryption APIs and can integrate with Android Keystore for key wrapping. Whichever route you choose, the important property is the same: the encryption key is protected by Android Keystore, the stored bytes are ciphertext, and your app fails closed when decryption does not succeed instead of falling back to plain text.",
          "One caution deserves emphasis. EncryptedSharedPreferences and parts of the older Jetpack Security library have been deprecated in newer releases, and guidance in this area has changed over time. Do not copy an old tutorial without checking the current Jetpack and Android developer documentation for the versions you target. Prefer a Keystore-backed encryption approach that is actively maintained, pin the dependency versions you have tested, and plan a migration path so existing users are moved from an older store to the new one without losing their session unexpectedly or leaving plain copies behind.",
        ],
      },
      {
        heading: "Biometric binding and key invalidation",
        body: [
          "For higher-value actions you can require user authentication before a Keystore key can be used, for example by requiring a biometric prompt or device credential for decryption. This binds use of the key to the presence of the enrolled user rather than to anyone holding an unlocked phone. It is a good fit for payment confirmation, viewing sensitive documents, or unlocking a stored refresh token, but it adds friction, so apply it where the risk justifies it and explain to the user why the prompt appears.",
          "Authentication-bound keys can become permanently invalid. If a new fingerprint or face is enrolled, or the lock screen is removed, a key created with invalidation on biometric enrolment will no longer work. Your app must expect this normal event, catch the key invalidation exception, delete the unusable ciphertext, and ask the user to sign in again. The worst outcome is a crash loop or a silent fallback to weaker storage. Test this path deliberately by enrolling a new biometric on a test device and confirming that the app recovers cleanly with a clear message.",
        ],
      },
      {
        heading: "Backup exclusion and data extraction rules",
        body: [
          "Encrypted tokens should not travel to a new device through backup. Even ciphertext is tied to a Keystore key that does not move with the backup, so a restored token file is usually useless and can cause confusing errors. Worse, if any part of your storage was accidentally plain, backup becomes a route for that data to leave the device. Use Android backup rules, and on newer Android versions the data extraction rules, to exclude token files, encrypted preference files and key-related material from cloud backup and device-to-device transfer.",
          "Review the whole data set while you are there. Caches, logs, analytics events and crash reports should never contain tokens, passwords, or full authorization headers. Check that your HTTP logging is disabled or redacted in release builds, because a single debug log line can undo careful storage work. Also set a sensible token lifetime on the server, support revocation when a user signs out everywhere or changes a password, and rotate refresh tokens so a stolen copy has a limited window of use.",
        ],
        bullets: [
          "Exclude token and encrypted-storage files in backup and data extraction rules.",
          "Redact authorization headers from logs, analytics and crash reports.",
          "Use short-lived access tokens and server-side revocation for refresh tokens.",
          "Test restore behaviour on a second device before release.",
        ],
      },
      {
        heading: "A practical checklist before you ship",
        body: [
          "Start by searching your codebase for plain storage of sensitive values, including SharedPreferences, plain files, and unencrypted database columns. Move tokens behind a single small storage class so the rest of the app never touches ciphertext, IVs or aliases directly. Add unit tests for encrypt and decrypt round trips, tampered ciphertext, missing keys, and the re-login path after invalidation. Then test on a real device, because emulator Keystore behaviour and biometric flows can differ from the phones your users actually hold.",
          "Finally, scan the built app the way an outsider would, looking for hard-coded secrets, exported components that expose data, and backup settings that include sensitive files. CheckMyApk can help with that outside view of your own build, and the free plan covers 1 app or website, so you can run a first check before release and fix what it reports in your storage code.",
        ],
      },
    ],
    codeDiff: {
      filename: "SecureTokenStore.kt",
      language: "kotlin",
      before: `// Before: token stored as plain text
val prefs = context.getSharedPreferences("session", Context.MODE_PRIVATE)
prefs.edit().putString("refresh_token", token).apply()
val saved = prefs.getString("refresh_token", null)`,
      after: `// After: AES-GCM key generated inside Android Keystore
val keyStore = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
if (!keyStore.containsAlias("token_key")) {
    val spec = KeyGenParameterSpec.Builder(
        "token_key",
        KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
    )
        .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
        .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
        .setKeySize(256)
        .build()
    KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
        .apply { init(spec) }
        .generateKey()
}
val key = keyStore.getKey("token_key", null) as SecretKey
val cipher = Cipher.getInstance("AES/GCM/NoPadding")
cipher.init(Cipher.ENCRYPT_MODE, key)
val iv = cipher.iv // store this IV next to the ciphertext; it is not secret
val ciphertext = cipher.doFinal(token.toByteArray(Charsets.UTF_8))
// Persist Base64(iv) and Base64(ciphertext) only, never the plain token.`,
      verifyCommand: "grep -R \"putString\" app/src/main --include=*.kt",
    },
    faqs: [
      {
        q: "Is EncryptedSharedPreferences still safe to use?",
        a: "It has been deprecated in newer Jetpack Security releases, so check the current Android and Jetpack guidance for your target versions before adopting it. A maintained Keystore-backed approach, such as encrypting a DataStore file yourself or using Tink with Keystore wrapping, is usually the safer long-term choice.",
      },
      {
        q: "Can I store the encryption key in my app code instead?",
        a: "No. A key shipped inside the APK can be extracted by decompiling the app. Generate the key inside Android Keystore so the raw key material is not available to your app process, and store only ciphertext and the IV.",
      },
      {
        q: "What happens to stored tokens when a user adds a new fingerprint?",
        a: "If the key was created to invalidate on biometric enrolment, it becomes unusable and decryption will fail. Catch that case, delete the stored ciphertext, and ask the user to sign in again instead of crashing or falling back to plain storage.",
      },
    ],
  },
  {
    slug: "secure-file-upload-validation-guide",
    title: "Secure File Upload Validation: A Practical Guide for Web Apps",
    metaTitle: "Secure File Upload Validation Guide | CheckMyApk",
    metaDescription: "Secure file upload validation with allowlists, magic bytes, size limits, random renaming, safe storage, scanning and authorized downloads explained.",
    category: "Web & API",
    owaspRef: "OWASP Cheat Sheet: File Upload",
    publishedAt: "2026-12-24",
    readTime: "7 min read",
    keywords: ["secure file upload validation", "file upload allowlist magic bytes", "prevent malicious file upload", "zip bomb protection upload", "secure file storage webroot", "authorized file download"],
    excerpt: "File upload is one of the most abused features on the web. Validate type by content, limit size, rename randomly, store outside the webroot and authorize every download.",
    summaryPoints: [
      "Allowlist extensions and MIME types, then verify the real file content with magic bytes.",
      "Enforce size limits early and treat archives as a zip bomb and path traversal risk.",
      "Rename files randomly, store them outside the webroot or in object storage, and never execute them.",
      "Scan uploads and check authorization on every download, not only on upload.",
    ],
    sections: [
      {
        heading: "Why uploads are dangerous when validation is weak",
        body: [
          "A file upload feature accepts arbitrary bytes from the internet and writes them to your server, which makes it a natural target. If an attacker can upload a script and then request it through the browser, the server may execute it and hand over control of the application. Even without code execution, uploads can be used to store phishing pages, malware for other users to download, oversized files that fill the disk, or crafted documents that attack the software which later opens them. The risk is not theoretical; it follows directly from trusting user-supplied names, types and content.",
          "The safe mindset is to treat every uploaded file as hostile until your server has checked it. The browser file picker, the accept attribute, and client-side JavaScript checks are only user experience helpers, because an attacker sends requests directly to your API and ignores them. All real decisions must happen on the server: what types are allowed, how large a file may be, where it is stored, who may download it, and how it is served back. Design those decisions before writing the upload endpoint, not after an incident forces the issue.",
        ],
      },
      {
        heading: "Allowlist extension, MIME type and magic bytes together",
        body: [
          "Start with an allowlist of the exact file types your feature needs, for example PNG, JPEG and PDF for receipts, and reject everything else by default. A blocklist of dangerous extensions is weaker because attackers find variations you did not list, such as double extensions, unusual casing, or server-specific handler extensions. Check the extension from the supplied name, but never rely on it alone, because renaming a script to photo.png takes seconds and the Content-Type header in the request is also chosen by the sender.",
          "Verify the actual content by reading the first bytes of the file, often called magic bytes or file signatures. A PNG begins with a known signature, a JPEG with its start-of-image marker, and a PDF with the characters %PDF. Use a maintained library for type detection rather than hand-rolled checks where possible, and require the detected type, the extension and the declared MIME type to agree with your allowlist. For images, an even stronger step is to decode and re-encode the image with a trusted library, which strips many embedded payloads and confirms the file really is a valid image.",
        ],
        bullets: [
          "Allowlist only the extensions and MIME types the feature genuinely needs.",
          "Detect the real type from magic bytes and require all signals to agree.",
          "Reject double extensions and names with path separators or null bytes.",
          "Re-encode images where practical instead of serving the original bytes.",
        ],
      },
      {
        heading: "Size limits, archives and zip bomb caution",
        body: [
          "Enforce a maximum file size that matches the feature, and enforce it while the file is streaming in, not after the whole body has been read into memory. Without limits, a few large uploads can exhaust memory, fill the disk, or tie up worker processes. Apply limits at several layers: the web server or reverse proxy, the upload middleware, and your own handler. Also limit the number of files per request and per user, and put timeouts on slow uploads so connections cannot be held open indefinitely.",
          "Archives need special care. A small ZIP file can expand into gigabytes when extracted, a classic zip bomb, and archive entries can contain paths such as ../../ that escape the extraction folder if you join paths carelessly. If your feature does not need archives, reject them. If it does, set limits on the number of entries, the total uncompressed size and the compression ratio, extract into an isolated directory, and verify that every resolved entry path stays inside that directory before writing anything to disk.",
        ],
      },
      {
        heading: "Random renaming and storage outside the webroot",
        body: [
          "Never store a file under the name the user supplied. Generate a random name on the server, for example a UUID plus the validated extension, and keep the original name only as display metadata after sanitising it. Random names prevent overwriting existing files, guessing the URLs of other users uploads, and smuggling in names that the web server interprets as scripts or configuration. Store the mapping between the random name, the owner, and the detected type in your database so you can enforce ownership later.",
          "Store uploads outside the public webroot, or in object storage with private access by default. If files sit in a web-accessible folder and the server is misconfigured, an uploaded file may be executed or served with a dangerous content type. When you serve a file back, set a safe Content-Type based on your validated type, add Content-Disposition where downloads are expected, and send the X-Content-Type-Options: nosniff header so browsers do not reinterpret the content as HTML. The upload directory should also be mounted or configured so scripts inside it cannot run.",
        ],
      },
      {
        heading: "Scanning, authorization and safe downloads",
        body: [
          "Validation of type does not prove a file is harmless. A valid PDF or office document can still carry malicious content aimed at the person who opens it. Where the risk justifies it, scan uploads with an antivirus engine or a scanning service, quarantine files until scanning completes, and keep the scanner updated. For user-generated content that will be shown to others, such as profile images or attachments in a shared workspace, scanning and re-encoding together reduce the chance that your platform becomes the delivery route for someone else attack.",
          "Authorization must be checked on download as carefully as on upload. A common flaw is an endpoint that serves any file by ID to any signed-in user, so changing a number in the URL exposes another customer invoice. Check that the requesting user owns the file or has an explicit share, use unguessable identifiers, and prefer short-lived signed URLs for object storage. Log upload and download events with the user and file identifiers, so abuse can be investigated, and give users and moderators a way to report and remove harmful files quickly.",
        ],
        bullets: [
          "Scan uploads and quarantine files until the scan result is known.",
          "Check ownership or sharing permission on every single download request.",
          "Serve files with a validated Content-Type and nosniff header.",
          "Use short-lived signed URLs instead of permanent public links for private files.",
        ],
      },
      {
        heading: "Putting the checks together in one endpoint",
        body: [
          "A secure upload endpoint is a short pipeline where each step can reject the file: authenticate the user, enforce size and count limits while streaming, detect the real type from content, compare it with the allowlist, generate a random storage name, write to private storage, scan, and only then mark the file as available. Keep the order deliberate. There is no benefit in scanning a file you will reject for type, and no safety in marking a file available before the scan finishes. Return clear but generic error messages that help honest users without teaching attackers exactly which check they failed.",
          "Test the endpoint the way an attacker would: renamed scripts, double extensions, oversized files, archives with traversal paths, and downloads of another user file. Then review the surrounding site for the same class of mistake in other endpoints. CheckMyApk can scan your own website for common weaknesses, and the free plan covers 1 app or website, so you can check the upload flow as part of a first review before inviting real users.",
        ],
      },
    ],
    codeDiff: {
      filename: "upload.ts",
      language: "typescript",
      before: `// Before: trusting the name and type sent by the client
app.post("/upload", upload.single("file"), (req, res) => {
  const target = "public/uploads/" + req.file.originalname;
  fs.renameSync(req.file.path, target);
  res.json({ url: "/uploads/" + req.file.originalname });
});`,
      after: `// After: allowlist, magic-byte check, random name, private storage
const ALLOWED = new Map([
  ["image/png", "png"],
  ["image/jpeg", "jpg"],
  ["application/pdf", "pdf"],
]);
const MAX_BYTES = 5 * 1024 * 1024;

app.post("/upload", requireAuth, upload.single("file"), async (req, res) => {
  if (!req.file || req.file.size > MAX_BYTES) {
    return res.status(400).json({ error: "File too large or missing" });
  }
  const detected = await fileTypeFromFile(req.file.path); // magic bytes
  if (!detected || !ALLOWED.has(detected.mime)) {
    await fs.promises.unlink(req.file.path);
    return res.status(400).json({ error: "File type not allowed" });
  }
  const storedName = crypto.randomUUID() + "." + ALLOWED.get(detected.mime);
  const target = path.join(PRIVATE_UPLOAD_DIR, storedName); // outside webroot
  await fs.promises.rename(req.file.path, target);
  await saveFileRecord({ ownerId: req.user.id, storedName, mime: detected.mime });
  return res.status(201).json({ id: storedName });
});`,
      verifyCommand: "curl -F file=@shell.php.png https://example.com/upload",
    },
    faqs: [
      {
        q: "Is checking the file extension enough?",
        a: "No. An attacker can rename any file, and the declared Content-Type is also under their control. Combine an extension and MIME allowlist with magic-byte detection of the real content, and re-encode images where practical.",
      },
      {
        q: "Where should uploaded files be stored?",
        a: "Outside the public webroot, or in object storage that is private by default. Serve them through a handler that checks authorization, sets a validated Content-Type, and sends the nosniff header, so uploaded files are never executed by the server.",
      },
      {
        q: "Do I need to worry about ZIP uploads if I only allow images?",
        a: "If archives are not on your allowlist, reject them like any other disallowed type. If you later accept archives, add limits on entry count and total uncompressed size, and verify extracted paths cannot escape the target folder, to guard against zip bombs and path traversal.",
      },
    ],
  },
  {
    slug: "android-deep-link-hijacking-app-links-fix",
    title: "Android Deep Link Hijacking: Fix It With Verified App Links",
    metaTitle: "Android Deep Link Hijacking and App Links Fix | CheckMyApk",
    metaDescription: "Prevent Android deep link hijacking by replacing custom schemes with verified App Links, assetlinks.json, SHA-256 fingerprints and parameter checks.",
    category: "Android APK",
    owaspRef: "OWASP MASVS: Platform Interaction",
    publishedAt: "2026-12-24",
    readTime: "7 min read",
    keywords: ["android deep link hijacking", "verified android app links", "assetlinks.json sha256 fingerprint", "android custom scheme risk", "autoverify app links", "validate deep link parameters"],
    excerpt: "Custom URL schemes can be claimed by any app, so links meant for your app can open somewhere else. Verified App Links tie your https domain to your signing certificate.",
    summaryPoints: [
      "Custom schemes are not owned by your app; another app can register the same scheme.",
      "Verified App Links use autoVerify plus assetlinks.json with your SHA-256 signing fingerprint.",
      "Treat every deep link parameter as untrusted input and validate it before acting.",
      "Review exported activities so only intended entry points can be opened from outside.",
    ],
    sections: [
      {
        heading: "How deep link hijacking happens",
        body: [
          "A deep link takes a user from a browser, email or another app straight to a screen inside your app. The older way to build one is a custom scheme, such as myapp://reset-password, declared in an intent filter. The problem is ownership: Android does not reserve a custom scheme for the app that invented it. Any other installed app can declare the same scheme in its own manifest, and when a link with that scheme is tapped, the user may be shown a chooser or, worse, the other app may open directly and receive the full link, including any tokens inside it.",
          "That is deep link hijacking, and it matters most when links carry something valuable. Password reset links, magic sign-in links, payment confirmations and invite links all become dangerous if a look-alike app can intercept them. Even for harmless links, hijacking breaks trust, because users land in an app that imitates yours and asks for credentials. The fix is not a more obscure scheme name. Obscurity does not create ownership, and an attacker only needs to read your manifest, which is visible in the published APK, to copy the scheme exactly.",
        ],
      },
      {
        heading: "Verified App Links and assetlinks.json",
        body: [
          "Android App Links solve the ownership problem by using ordinary https URLs on a domain you control. You declare an intent filter with autoVerify enabled for your domain and paths, and you publish a Digital Asset Links file at https://your-domain/.well-known/assetlinks.json. That file states which Android package may open links for the domain and lists the SHA-256 fingerprint of the signing certificate used to sign your app. Android checks the file and, when it matches the installed app, opens matching links directly in your app without a chooser.",
          "Details decide whether verification succeeds. The assetlinks.json file must be served over https with a successful response, without redirects that break verification, and the fingerprint must match the certificate that actually signed the build users install. If you use Play App Signing, that is the app signing key fingerprint shown in Play Console, not only your upload key. Include fingerprints for every signing key you legitimately use, such as a separate key for internal testing builds, and re-check verification after any key or domain change, because a silent failure quietly returns users to the browser or a chooser dialog.",
        ],
        bullets: [
          "Use https URLs on a domain you control instead of a custom scheme.",
          "Publish assetlinks.json under /.well-known/ with package name and SHA-256 fingerprint.",
          "Enable autoVerify on the intent filter for the exact hosts and paths you claim.",
          "Test verification on a real device after every signing key or domain change.",
        ],
      },
      {
        heading: "Migrating away from a custom scheme",
        body: [
          "Migration is usually a sequence rather than a single change. First add the verified App Links intent filter alongside the existing scheme, publish assetlinks.json, and confirm on test devices that https links open the app directly. Then update your website, emails and server-generated links to use the https form, because old emails and shared messages will keep circulating for a long time. Only when you are confident the new path works should you consider removing the custom scheme, and many apps keep it for a while for compatibility while making sure nothing sensitive depends on it.",
          "Keep the fallback behaviour graceful. If the app is not installed, an https link simply opens your website, where the same content or a store link can be shown. That is a real advantage over a custom scheme, which fails with an error when no app handles it. Make sure the web fallback for sensitive flows, such as password reset, is itself secure, with the same token expiry and single-use rules, because attackers will happily use whichever path you left weaker. Consistency between the web and app flows is part of the security design, not an afterthought.",
        ],
      },
      {
        heading: "Never trust deep link parameters",
        body: [
          "Verified ownership proves the link was meant for your app; it does not prove the link is honest. Anyone can craft a URL for your domain and send it to a user, so every path segment and query parameter arriving through a deep link is untrusted input. Validate identifiers against the expected format, check that referenced content exists and belongs to the signed-in user, and require normal authentication before showing private data. A deep link should navigate, not authorize: opening myapp content through a link must never bypass the login or permission checks the same screen would apply when reached by tapping inside the app.",
          "Be especially careful with parameters that trigger actions. A link that immediately deletes an account, confirms a payment, changes an email address, or accepts an invite turns a single tap into a state change an attacker can arrange. Require an explicit confirmation inside the app for sensitive actions, bind tokens to the intended account, make them single-use and short-lived, and ignore unexpected parameters instead of passing them into web views or network requests. If a parameter ends up inside a WebView URL, validate the host against an allowlist so a crafted link cannot steer your app to an attacker page.",
        ],
        bullets: [
          "Validate the format of every identifier and token from a deep link.",
          "Check authentication and ownership before showing private content.",
          "Require in-app confirmation for payments, deletions and account changes.",
          "Allowlist hosts before loading any deep link value in a WebView.",
        ],
      },
      {
        heading: "Exported activities and intent handling",
        body: [
          "Deep links work because an activity is exported, meaning other apps and the system can start it. Every exported component is part of your attack surface, so audit the manifest and export only what must be reachable from outside. Since Android 12, components with intent filters must declare their exported state explicitly, which is a good prompt to review each one. Internal screens should not be exported at all, and the activity that handles links should be a thin entry point that validates the incoming intent and then routes to internal screens.",
          "Handle malformed intents defensively. The incoming data may be null, the URI may be missing pieces, and extras may contain unexpected types. Code that assumes a perfect link will crash, and crash-on-tap is both a reliability bug and a sign that input handling is loose. Write tests with hostile links: missing tokens, oversized parameters, encoded traversal sequences, links for other users content, and links opened while signed out. The app should land on a safe screen with a clear message in every one of those cases.",
        ],
      },
      {
        heading: "Check your links the way an attacker would",
        body: [
          "A practical review takes an afternoon. List every intent filter in the manifest, note which schemes and hosts you claim, confirm assetlinks.json matches your release signing fingerprint, and tap test links from a browser, an email client and a messaging app on a device where a second app also claims your old custom scheme. Then try to abuse your own parameters: swap in another account identifier, replay a used reset token, and open a sensitive link while signed out. Each attempt should fail safely and visibly rather than silently succeeding.",
          "Automated scanning of the built APK helps catch what manual review misses, such as exported components you forgot or cleartext endpoints behind a link flow. CheckMyApk can review your own app package for issues like these, and the free plan covers 1 app or website, so you can run a first check on your release build and fix the link handling before users depend on it.",
        ],
      },
    ],
    codeDiff: {
      filename: "AndroidManifest.xml",
      language: "xml",
      before: `<!-- Before: custom scheme any app can also claim -->
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="myapp" android:host="reset-password" />
</intent-filter>`,
      after: `<!-- After: verified App Link on your own https domain -->
<intent-filter android:autoVerify="true">
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="https"
          android:host="example.com"
          android:pathPrefix="/reset-password" />
</intent-filter>

<!-- Publish at https://example.com/.well-known/assetlinks.json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "com.example.app",
    "sha256_cert_fingerprints": ["AA:BB:CC:DD:...:FF"]
  }
}] -->`,
      verifyCommand: "adb shell pm verify-app-links --re-verify com.example.app",
    },
    faqs: [
      {
        q: "Why is a custom URL scheme unsafe for reset links?",
        a: "Android does not reserve custom schemes for one app. Another installed app can declare the same scheme and receive the link, including any token inside it. Verified App Links tie an https domain to your package and signing certificate instead.",
      },
      {
        q: "Which SHA-256 fingerprint goes in assetlinks.json?",
        a: "The fingerprint of the certificate that signed the build users install. With Play App Signing that is the app signing key fingerprint from Play Console. Add extra fingerprints only for other keys you legitimately sign builds with, such as internal testing.",
      },
      {
        q: "Does a verified App Link mean I can trust its parameters?",
        a: "No. Verification proves the link belongs to your app, not that it is honest. Anyone can craft a URL for your domain, so validate parameters, require authentication and ownership checks, and confirm sensitive actions inside the app.",
      },
    ],
  },
  {
    slug: "csrf-protection-samesite-cookies-guide",
    title: "CSRF Protection With SameSite Cookies and Tokens: A Complete Guide",
    metaTitle: "CSRF Protection: SameSite Cookies and Tokens | CheckMyApk",
    metaDescription: "Stop CSRF attacks with SameSite cookies, synchronizer tokens, Origin checks and safe HTTP methods, plus HttpOnly and Secure cookie flags explained.",
    category: "Web & API",
    owaspRef: "OWASP Cheat Sheet: Cross-Site Request Forgery Prevention",
    publishedAt: "2026-12-24",
    readTime: "7 min read",
    keywords: ["csrf protection samesite", "samesite lax strict cookies", "csrf synchronizer token pattern", "origin referer check csrf", "httponly secure cookie flags", "cross site request forgery prevention"],
    excerpt: "CSRF tricks a signed-in browser into sending requests the user never intended. SameSite cookies help, but tokens, Origin checks and safe methods complete the defence.",
    summaryPoints: [
      "CSRF works because browsers attach cookies automatically to cross-site requests.",
      "SameSite=Lax or Strict reduces exposure but has limits, so do not rely on it alone.",
      "Use synchronizer tokens for state-changing requests and verify Origin or Referer as a second layer.",
      "Keep GET requests free of state changes and set HttpOnly and Secure on session cookies.",
    ],
    sections: [
      {
        heading: "What CSRF is and why cookies make it possible",
        body: [
          "Cross-Site Request Forgery, or CSRF, is an attack where a malicious page causes a victim browser to send a request to a site where the victim is signed in. The attacker does not read the response and does not know the victim password. They do not need to, because the browser helpfully attaches the victim session cookie to the forged request, so the server sees an authenticated request and performs the action. Changing an email address, transferring funds, deleting content or adding an attacker as an administrator are all classic outcomes when a sensitive endpoint accepts forged requests.",
          "The attack needs three ingredients: a state-changing endpoint, authentication carried by cookies, and predictable request parameters. A simple form on an attacker page can POST to your site, and even an image tag can trigger a GET request to a URL the attacker chooses. The same-origin policy stops the attacker page from reading your responses, but it does not stop the request from being sent. That is why CSRF defence is about proving a request was intended by your own pages, rather than about hiding data from the attacker.",
        ],
      },
      {
        heading: "SameSite cookies: Lax, Strict and their limits",
        body: [
          "The SameSite cookie attribute tells the browser when to attach a cookie to cross-site requests. SameSite=Strict withholds the cookie from all cross-site requests, including top-level navigation, which is strong but can surprise users who follow a link from email and appear signed out until they navigate within the site. SameSite=Lax, the default in modern browsers when no attribute is set, withholds cookies from cross-site POST requests while still sending them on top-level GET navigation, which preserves normal link behaviour. SameSite=None allows cross-site sending and must be paired with the Secure attribute; reserve it for cases that genuinely need cross-site cookies, such as some embedded or federated flows.",
          "SameSite is a valuable layer, not a complete defence. Lax still sends cookies on top-level GET requests, so any state change reachable by GET remains forgeable by simply getting the victim to click or load a link. Protection also depends on the browser, and same-site is broader than same-origin: a vulnerable subdomain can still make requests that carry your cookies. Treat SameSite as the seatbelt that reduces impact, and keep a dedicated CSRF token check as the mechanism that actually proves intent for sensitive actions.",
        ],
        bullets: [
          "Set SameSite=Lax as a baseline, or Strict where the user experience allows it.",
          "Use SameSite=None only when cross-site cookies are truly required, always with Secure.",
          "Remember that Lax still sends cookies on top-level GET navigation.",
          "Do not treat SameSite as a replacement for CSRF tokens on sensitive actions.",
        ],
      },
      {
        heading: "The synchronizer token pattern",
        body: [
          "The synchronizer token pattern is the standard primary defence. When the server renders a form or serves your single-page application, it includes a random, unpredictable token tied to the user session. The browser submits that token back in a form field or a custom header with each state-changing request, and the server rejects the request if the token is missing or does not match. An attacker page can force the browser to send cookies, but it cannot read your pages to learn the token, and it cannot set custom headers on a simple cross-site form, so the forged request fails the check.",
          "Implement the details carefully. Generate tokens with a cryptographically secure random source, compare them in constant time where your framework does not already do so, and rotate the token after login and after privilege changes. Use a well-tested framework feature rather than inventing your own scheme; most mature web frameworks include CSRF protection that only needs to be enabled and applied consistently. The most common failure is coverage: one forgotten API route, often an older endpoint or a webhook-style handler, left without the check while everything else is protected.",
        ],
      },
      {
        heading: "Origin and Referer checks as a second layer",
        body: [
          "Checking the Origin header gives you an independent signal about where a request came from. Browsers send Origin on POST requests and on cross-origin requests generally, and a page cannot forge it. Your server can compare the Origin value with the hosts it expects and reject state-changing requests whose Origin is present but does not match. The Referer header can serve as a fallback when Origin is absent, although privacy settings and referrer policies mean it is sometimes missing, so design the fallback to fail safely for sensitive endpoints rather than silently allowing everything.",
          "Header checks are best used as defence in depth alongside tokens, not as the only control. They are simple to add at a middleware layer and can catch forged requests even if a token check is missed on some route. Be careful with allowlists: include only your real production hosts, be explicit about subdomains you trust, and never reflect an arbitrary Origin back as trusted. Log rejected requests during rollout so you can spot legitimate integrations, such as payment callbacks, that need a separate, properly authenticated path instead of a CSRF exemption granted too broadly.",
        ],
      },
      {
        heading: "Safe methods and cookie flags",
        body: [
          "HTTP methods carry meaning, and CSRF defence depends on respecting it. GET, HEAD and OPTIONS should be safe: they must not change state, charge money, delete records or confirm actions. The moment a GET endpoint performs a change, SameSite=Lax stops helping, link prefetchers and crawlers can trigger the action accidentally, and an image tag on any page becomes an attack tool. Move every state change behind POST, PUT, PATCH or DELETE with a token check, and require re-authentication or a confirmation step for the most sensitive operations such as changing the account email or payout details.",
          "Finally, set the supporting cookie flags on the session cookie itself. HttpOnly prevents JavaScript from reading the cookie, which limits the damage if a cross-site scripting bug appears. Secure restricts the cookie to https connections so it is not leaked over plain HTTP. A sensible session cookie therefore looks like a random session identifier with HttpOnly, Secure, SameSite=Lax or Strict, and a scoped Path. None of these flags alone stops CSRF, but together with tokens and header checks they shrink the ways a forged or stolen credential can be abused.",
        ],
        bullets: [
          "Never change state in a GET, HEAD or OPTIONS handler.",
          "Set HttpOnly and Secure on session cookies, with SameSite=Lax or Strict.",
          "Require re-authentication for email, password and payout changes.",
          "Apply token checks to every state-changing route, including older API endpoints.",
        ],
      },
      {
        heading: "Testing your CSRF defence before release",
        body: [
          "Testing is straightforward and worth doing by hand once. Sign in, capture a legitimate state-changing request, then replay it from a different origin with the token removed, with a wrong token, and with only the cookie present. Each attempt should be rejected. Try the same action through a GET request and confirm it does nothing. Check the session cookie in browser developer tools to confirm HttpOnly, Secure and SameSite are actually present on the deployed site, because a correct-looking configuration file that never reached production is a common and quiet failure.",
          "Then look at the site as a whole, since CSRF rarely travels alone: missing security headers, cookies without flags and mixed content often appear together. CheckMyApk can scan your own website for common weaknesses of this kind, and the free plan covers 1 app or website, so you can verify your cookie and header settings on the live site and fix gaps before attackers find them.",
        ],
      },
    ],
    codeDiff: {
      filename: "server.ts",
      language: "typescript",
      before: `// Before: cookie without flags, state change on GET
app.post("/login", (req, res) => {
  res.cookie("session", sessionId);
  res.json({ ok: true });
});
app.get("/account/delete", requireAuth, (req, res) => {
  deleteAccount(req.user.id); // forgeable with an image tag
  res.json({ ok: true });
});`,
      after: `// After: hardened cookie, POST only, token + Origin check
app.post("/login", (req, res) => {
  res.cookie("session", sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
  });
  res.json({ ok: true, csrfToken: issueCsrfToken(req.session) });
});

app.post("/account/delete", requireAuth, (req, res) => {
  const origin = req.get("origin");
  if (origin && origin !== "https://example.com") {
    return res.status(403).json({ error: "Bad origin" });
  }
  const sent = req.get("x-csrf-token") ?? "";
  const expected = req.session.csrfToken ?? "";
  const ok =
    sent.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sent), Buffer.from(expected));
  if (!ok) return res.status(403).json({ error: "Bad CSRF token" });
  deleteAccount(req.user.id);
  return res.json({ ok: true });
});`,
      verifyCommand: "curl -i -X POST https://example.com/account/delete -H \"Cookie: session=TEST\"",
    },
    faqs: [
      {
        q: "Does SameSite=Lax alone stop CSRF?",
        a: "It blocks cookies on cross-site POST requests, which stops many attacks, but cookies are still sent on top-level GET navigation and same-site subdomains are not separated. Keep synchronizer tokens for state-changing requests and never change state on GET.",
      },
      {
        q: "Do APIs that use bearer tokens need CSRF protection?",
        a: "If authentication is only in an Authorization header that your JavaScript sets, and no cookie carries the session, classic CSRF does not apply because an attacker page cannot set that header. If cookies are involved at all, apply token and Origin checks.",
      },
      {
        q: "What is the difference between HttpOnly and SameSite?",
        a: "HttpOnly stops JavaScript from reading the cookie, which limits damage from cross-site scripting. SameSite controls when the browser sends the cookie on cross-site requests, which reduces CSRF. Session cookies should normally have HttpOnly, Secure and SameSite set together.",
      },
    ],
  },
];
