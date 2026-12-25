import type { BlogPost } from './blogPostsApk';

// Donggu 40 frontend/web security articles (2026-12-25 team batch).
// Publish: import DONGU_WEB_40 in src/data/blogPosts.ts and spread into BLOG_POSTS.
export const DONGU_WEB_40: BlogPost[] = [
{
    slug: 'clickjacking-protection-x-frame-options-frame-ancestors',
    title: 'Clickjacking Protection: X-Frame-Options and CSP frame-ancestors Explained',
    metaTitle: 'Clickjacking Protection with frame-ancestors | CheckMyAPK',
    metaDescription: 'Stop attackers framing your site to trick users into clicking hidden buttons. Set CSP frame-ancestors and X-Frame-Options correctly, test them, and avoid breaking legitimate embeds.',
    category: 'Web & API',
    owaspRef: 'OWASP A05 Security Misconfiguration',
    publishedAt: '2026-12-25',
    readTime: '7 min read',
    keywords: ['clickjacking protection', 'x-frame-options', 'csp frame-ancestors', 'prevent iframe embedding website'],
    excerpt: 'If your login, checkout or settings page can be loaded inside an attacker iframe, the buttons your users see may not be the buttons they click. Two response headers close that hole.',
    summaryPoints: [
      'Clickjacking overlays your real page, made transparent, on top of a decoy so a click meant for the decoy lands on your page.',
      'Content-Security-Policy frame-ancestors is the modern control; X-Frame-Options is the legacy fallback for older browsers.',
      'Allow framing only for origins that genuinely embed you, and test the deployed header, not just your local config.',
    ],
    sections: [
      {
        heading: 'How a clickjacking attack actually works',
        body: [
          'The attacker builds a page that looks harmless, for example a prize button or a video play icon. Inside that page they load your site in an iframe, set the iframe opacity to near zero, and position it so your sensitive button, such as Delete Account, Transfer, or Approve, sits exactly under the decoy. The victim believes they clicked the decoy. The browser delivers the click to your page, already authenticated with the victim session cookie, and the action completes.',
          'Notice what the attacker did not need: no password, no XSS flaw, and no access to your server. The entire attack is a presentation trick, which is why input validation and authentication cannot stop it. The only reliable defense is telling the browser which origins are allowed to frame your pages, so the browser refuses to render your page inside the attacker site at all.',
        ],
      },
      {
        heading: 'frame-ancestors is the modern control, X-Frame-Options is the fallback',
        body: [
          'The Content-Security-Policy directive frame-ancestors lists the origins permitted to embed your page. The value none blocks all framing, self allows only your own origin, and an explicit list allows named partners. Unlike the older header, frame-ancestors supports multiple origins and is checked against every ancestor frame, not only the immediate parent, which matters for nested embedding tricks.',
          'X-Frame-Options accepts DENY, SAMEORIGIN, or the obsolete ALLOW-FROM. Send both headers: frame-ancestors for modern browsers and X-Frame-Options for older ones. When both are present, modern browsers follow the CSP directive. Set the headers on every HTML response, including error pages and login pages, because attackers frame whichever page performs a sensitive action.',
        ],
        bullets: [
          'Default posture: frame-ancestors none for apps that are never embedded.',
          'Dashboards with same-origin widgets: frame-ancestors self.',
          'Public embeddable widgets: allow-list partner origins explicitly, never a wildcard.',
          'Apply headers at the edge or framework middleware so no route is missed.',
        ],
      },
      {
        heading: 'Common mistakes that leave the hole open',
        body: [
          'The most frequent mistake is setting the header on the homepage only. Frameworks often apply security headers in one route group while auth, billing and admin routes live elsewhere. Another is using a meta tag: X-Frame-Options in a meta element is ignored, and frame-ancestors cannot be delivered by meta at all. These protections only work as real HTTP response headers.',
          'A subtler mistake is allow-listing a domain you do not control, or a wildcard subdomain pattern that includes user-content subdomains. If any allowed origin lets users publish arbitrary HTML, the attacker simply frames you from there. Review the allow-list whenever a partner integration ends, and remove origins that no longer embed you.',
        ],
      },
      {
        heading: 'Test the deployed site, not your intentions',
        body: [
          'After deploying, fetch your key pages with curl and read the response headers exactly as a browser receives them. CDNs and reverse proxies sometimes strip or duplicate security headers, and a duplicated Content-Security-Policy can produce a stricter or weaker result than you planned. Then try framing your own page from a test HTML file on another origin and confirm the browser blocks it and logs a CSP violation in the console.',
          'For a quick outside view, run your live URL through the free website scanner on CheckMyAPK; Free = 1 app or website, and the report shows whether clickjacking headers are present on the deployed response. Re-test after every CDN, hosting or framework change, because header configuration is exactly the kind of thing that silently regresses during a migration.',
        ],
      },
    ],
    codeDiff: {
      filename: 'next.config.js',
      language: 'javascript',
      before: '// No framing protection: any site can iframe your pages\nmodule.exports = {};',
      after: 'module.exports = {\n  async headers() {\n    return [{\n      source: \'/:path*\',\n      headers: [\n        { key: \'Content-Security-Policy\', value: "frame-ancestors \'none\'" },\n        { key: \'X-Frame-Options\', value: \'DENY\' },\n      ],\n    }];\n  },\n};',
      verifyCommand: 'curl -sI https://yourdomain.com/login | grep -i "frame-ancestors\\|x-frame-options"',
    },
    faqs: [
      { q: 'Should I use DENY or SAMEORIGIN?', a: 'Use DENY, or frame-ancestors none, if nothing should embed your pages. Use SAMEORIGIN or self only when your own pages legitimately frame each other, such as an internal widget or preview.' },
      { q: 'Does frame-ancestors replace X-Frame-Options?', a: 'For modern browsers yes, and it is more expressive. Sending both is still recommended so older browsers that ignore CSP frame-ancestors get the legacy protection.' },
      { q: 'Can I allow one partner site to embed my widget?', a: 'Yes. List that exact origin in frame-ancestors, for example frame-ancestors https://partner.example. Avoid wildcards, and scope the allowance to the widget route rather than the whole app.' },
    ],
  },
  {
    slug: 'csrf-protection-react-spa-token-samesite',
    title: 'CSRF Protection for React SPAs: Tokens, SameSite Cookies and Origin Checks',
    metaTitle: 'CSRF Protection for React SPAs Explained | CheckMyAPK',
    metaDescription: 'Cookie-authenticated React apps need CSRF defense. Learn how SameSite cookies, anti-CSRF tokens and Origin checks work together, and which requests actually need protection.',
    category: 'Web & API',
    owaspRef: 'OWASP A01 Broken Access Control',
    publishedAt: '2026-12-25',
    readTime: '7 min read',
    keywords: ['csrf protection react', 'csrf token spa', 'samesite cookie csrf', 'cross site request forgery fix'],
    excerpt: 'If your React app authenticates with cookies, a malicious site can try to spend your users session on forged requests. SameSite helps, but it is not the whole defense.',
    summaryPoints: [
      'CSRF works because browsers attach cookies automatically, even to requests triggered by another site.',
      'SameSite=Lax or Strict blocks most cross-site cookie sending, but same-site subdomains and some flows still need tokens.',
      'State-changing requests should verify an anti-CSRF token or a strict Origin and Referer check on the server.',
    ],
    sections: [
      {
        heading: 'Why cookie authentication creates CSRF risk',
        body: [
          'When a user is logged in to your app, the browser stores a session cookie and attaches it to requests to your domain automatically. That convenience is the vulnerability: if the user visits an attacker page, that page can submit a form or fetch request to your API, and the browser will include the session cookie even though the user never intended the action. Changing an email address, adding a payout account, or deleting data can all happen silently.',
          'Two details decide your exposure. First, authentication that travels automatically, meaning cookies, is forgeable; an Authorization header set by your JavaScript is not sent by an attacker page, which is why token-in-header APIs are largely immune. Second, simple requests, such as form posts, avoid CORS preflight, so the request reaches your server before any browser check can stop it. CORS is not a CSRF defense.',
        ],
      },
      {
        heading: 'SameSite cookies: strong first layer, not the only layer',
        body: [
          'Setting SameSite=Lax on the session cookie stops the browser sending it on cross-site POST requests, which blocks the classic CSRF form attack. SameSite=Strict goes further and withholds the cookie on cross-site top-level navigation too, at some cost to user experience when arriving from email links. Most apps should start with Lax and use Strict for especially sensitive sessions.',
          'Know the gaps. SameSite is about site, not origin, so a compromised or user-content subdomain of your own domain can still send requests with cookies attached. Lax also permits top-level GET navigation, so any state change performed by a GET request remains forgeable. And older browsers may ignore the attribute. That is why defense in depth still matters for important actions.',
        ],
        bullets: [
          'Set session cookies with HttpOnly, Secure and SameSite=Lax or Strict.',
          'Never perform state changes on GET requests.',
          'Treat sibling subdomains as untrusted unless you control all of them.',
          'Re-authenticate or confirm before high-impact actions like payout changes.',
        ],
      },
      {
        heading: 'Anti-CSRF tokens and Origin checks on the server',
        body: [
          'The classic token pattern issues a random value tied to the session, your React app sends it in a custom header such as X-CSRF-Token, and the server rejects state-changing requests where the token is missing or wrong. An attacker page cannot read the token because the same-origin policy blocks it, and cannot set custom headers without triggering a CORS preflight your server will refuse. The double-submit cookie variant compares a cookie value with the header value and avoids server-side storage.',
          'A complementary check validates the Origin header, falling back to Referer, against your own origin for every mutating request. Modern browsers send Origin on POST requests reliably. Many frameworks combine both: SameSite cookies, an Origin check, and tokens for the most sensitive endpoints. Whichever you choose, enforce it in server middleware so a new route cannot accidentally skip protection.',
        ],
      },
      {
        heading: 'Verify your deployed app like an attacker would',
        body: [
          'Log in to your production app, then from a page on a different origin try to submit a form to one of your state-changing endpoints and confirm the server rejects it. Inspect the session cookie in DevTools to confirm HttpOnly, Secure and SameSite are really set on the deployed response, since local development settings often differ. Also test a request with the CSRF header removed and with a wrong token; both must fail.',
          'You can get an outside view of your cookie flags and security headers with the free website scanner on CheckMyAPK; Free = 1 app or website. Fix what it reports, then re-test the forged-request scenario, because a header looking correct and a server actually rejecting forgeries are two different things.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/csrf.ts',
      language: 'typescript',
      before: '// Cookie session, no CSRF check: any site can forge this POST\napp.post(\'/api/account/email\', requireAuth, changeEmail);',
      after: '// SameSite cookie + Origin check + token header\nres.cookie(\'session\', token, { httpOnly: true, secure: true, sameSite: \'lax\' });\n\nfunction csrfGuard(req, res, next) {\n  if ([\'GET\', \'HEAD\', \'OPTIONS\'].includes(req.method)) return next();\n  const origin = req.get(\'origin\');\n  if (origin && new URL(origin).host !== req.get(\'host\')) {\n    return res.status(403).json({ error: \'Bad origin\' });\n  }\n  if (req.get(\'x-csrf-token\') !== req.session.csrfToken) {\n    return res.status(403).json({ error: \'Bad CSRF token\' });\n  }\n  next();\n}\napp.use(\'/api\', csrfGuard);',
      verifyCommand: 'curl -sI https://yourdomain.com | grep -i set-cookie # expect HttpOnly; Secure; SameSite',
    },
    faqs: [
      { q: 'Does using JWT in an Authorization header prevent CSRF?', a: 'Largely yes, because an attacker page cannot set that header for your API without a CORS preflight your server controls. The trade-off is token storage risk: tokens in localStorage are readable by any XSS flaw.' },
      { q: 'Is SameSite=Lax enough on its own?', a: 'It blocks most cross-site POST forgery, but same-site subdomains, state-changing GETs and older browsers remain gaps. Sensitive actions should also use tokens or Origin checks.' },
      { q: 'Why does CORS not stop CSRF?', a: 'CORS controls whether JavaScript can read a response. A simple forged form post is sent without preflight and executes on the server before CORS has anything to say about it.' },
    ],
  },
  {
    slug: 'open-redirect-vulnerability-fix-allowlist',
    title: 'Open Redirect Vulnerability: How Attackers Abuse Your Login Return URL',
    metaTitle: 'Open Redirect Vulnerability Fix Guide | CheckMyAPK',
    metaDescription: 'A returnUrl parameter that accepts any address turns your trusted domain into a phishing springboard. Learn allow-list validation, relative-path rules and parser tricks to block.',
    category: 'Web & API',
    owaspRef: 'OWASP A01 Broken Access Control',
    publishedAt: '2026-12-25',
    readTime: '6 min read',
    keywords: ['open redirect vulnerability', 'open redirect fix', 'returnurl validation', 'unvalidated redirect'],
    excerpt: 'Links that start on your real domain and land on a phishing page destroy user trust. The fix is boring and strict: only redirect to paths you allow.',
    summaryPoints: [
      'Open redirects lend your domain reputation to phishing and can leak tokens placed in redirect URLs.',
      'Prefer relative paths only; if absolute URLs are required, allow-list exact hosts.',
      'Validate after decoding, and watch for protocol-relative, backslash and whitespace parser tricks.',
    ],
    sections: [
      {
        heading: 'Why a harmless-looking redirect parameter is valuable to attackers',
        body: [
          'Many apps accept a next, returnUrl or redirect parameter so users land back where they started after login. If that parameter accepts a full external URL, an attacker can craft a link on your genuine domain, complete with your real TLS certificate and brand, that bounces the victim to a look-alike login page. Users trained to check the domain see yours and proceed, then hand credentials to the clone.',
          'The damage is not limited to phishing. OAuth flows and password-reset links sometimes carry codes or tokens through redirects; an open redirect in that chain can deliver those values to an attacker server. Even without tokens, open redirects are routinely chained with other flaws to bypass allow-list checks that trust your domain.',
        ],
      },
      {
        heading: 'The safest rule: relative paths only',
        body: [
          'In most products the post-login destination is a page inside your own app, so accept only relative paths. Require the value to start with a single slash, reject anything starting with a double slash or backslash, and reject values containing a scheme. Then construct the redirect from your own origin plus the validated path rather than echoing user input into a Location header.',
          'If business needs genuinely require external destinations, such as partner SSO, allow-list exact hosts and compare the parsed hostname, not a substring. Checking that a URL contains your domain is famously bypassable with addresses like yourdomain.com.attacker.example or attacker.example/?yourdomain.com. Parse with the URL constructor and compare hostname and protocol fields exactly.',
        ],
        bullets: [
          'Decode the parameter once, then validate the decoded value.',
          'Reject protocol-relative values starting with // and backslash variants like /\\.',
          'Reject whitespace and control characters that some parsers trim.',
          'Default to a safe landing page whenever validation fails.',
        ],
      },
      {
        heading: 'Parser tricks your validation must survive',
        body: [
          'Browsers and URL parsers are forgiving in ways validators often are not. Values such as //attacker.example, /\\/attacker.example, https:attacker.example, or a value with leading spaces or tabs may be treated as external by the browser while a naive check sees a relative path. Unicode look-alikes and embedded credentials, like https://yourdomain.com@attacker.example, fool human reviewers as well as string checks.',
          'The robust approach is to parse once with a strict URL parser against your own origin as base, then verify the resulting origin equals yours before redirecting. If parsing throws, or the origin differs, fall back to the default page. Test your validator with a small corpus of hostile inputs, not only the happy path your frontend sends.',
        ],
      },
      {
        heading: 'Find every redirect endpoint you ship',
        body: [
          'Search your codebase and routes for redirect parameters, logout return URLs, language switchers and email-link handlers. Each one is a potential open redirect, including the ones added years ago for a campaign. Log rejected redirect attempts for a while after fixing; a spike usually means someone was already abusing the endpoint.',
          'After deploying the fix, test the live endpoints with external values and confirm they land on your safe default instead. You can also run your site through the free website scanner on CheckMyAPK; Free = 1 app or website, as part of a broader header and exposure check before you share links publicly.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/redirect.ts',
      language: 'typescript',
      before: '// Any URL accepted: your domain becomes a phishing springboard\nres.redirect(req.query.next as string);',
      after: 'function safeRedirectTarget(input: unknown): string {\n  const fallback = \'/dashboard\';\n  if (typeof input !== \'string\') return fallback;\n  try {\n    const url = new URL(input, \'https://yourdomain.com\');\n    if (url.origin !== \'https://yourdomain.com\') return fallback;\n    return url.pathname + url.search + url.hash;\n  } catch {\n    return fallback;\n  }\n}\nres.redirect(safeRedirectTarget(req.query.next));',
      verifyCommand: 'curl -sI "https://yourdomain.com/login?next=//attacker.example" | grep -i location',
    },
    faqs: [
      { q: 'Is an open redirect really a security issue if no data leaks?', a: 'Yes. It converts your trusted domain into a phishing delivery mechanism and can be chained with OAuth or reset flows to leak codes and tokens. Browsers and users both trust the first domain they see.' },
      { q: 'Can I allow redirects to my subdomains?', a: 'Only if every subdomain is fully under your control and none host user content. Prefer exact host allow-lists over wildcard subdomain patterns.' },
      { q: 'What should happen when validation fails?', a: 'Redirect to a safe default such as the dashboard or homepage, and log the attempt. Do not show an error page that reflects the hostile URL back to the user.' },
    ],
  },
  {
    slug: 'ssrf-protection-server-side-request-forgery-url-fetch',
    title: 'SSRF Protection: Stop Your Server Fetching Attacker-Chosen URLs',
    metaTitle: 'SSRF Protection Guide for URL Fetch Features | CheckMyAPK',
    metaDescription: 'URL preview, webhook and image-fetch features can be turned inward against cloud metadata and internal services. Learn allow-lists, DNS pinning and egress controls that stop SSRF.',
    category: 'Web & API',
    owaspRef: 'OWASP A10 Server-Side Request Forgery',
    publishedAt: '2026-12-25',
    readTime: '8 min read',
    keywords: ['ssrf protection', 'server side request forgery fix', 'ssrf cloud metadata', 'url fetch security'],
    excerpt: 'The moment your server fetches a user-supplied URL, attackers will aim it at localhost, private networks and cloud metadata endpoints. Design the fetch path as hostile territory.',
    summaryPoints: [
      'SSRF turns your server into the attacker network position, reaching internal services that trust it.',
      'Allow-list destinations where possible; otherwise validate scheme, host and resolved IP, and re-check redirects.',
      'Cloud metadata endpoints need explicit blocking and, on AWS, IMDSv2; egress firewalls are the backstop.',
    ],
    sections: [
      {
        heading: 'How SSRF turns a feature into an internal network probe',
        body: [
          'Link previews, avatar importers, webhook testers, PDF generators and image proxies all fetch URLs users provide. An attacker supplies an address pointing inside your infrastructure instead of the public internet: localhost admin panels, private subnet services, or the cloud metadata address 169.254.169.254, which can return temporary credentials for your server role. The response, or even timing and error differences, tells the attacker what exists inside.',
          'The core problem is trust placement. Internal services often accept requests because they come from inside the network, and your fetching server is inside. Every user-controlled fetch therefore needs the same suspicion you would apply to letting strangers type addresses into your server browser.',
        ],
      },
      {
        heading: 'Allow-lists first, validation second',
        body: [
          'If the feature fetches from known partners, allow-list exact hosts and paths and reject everything else; this removes whole classes of bypass. When arbitrary public URLs are the product, validate in layers: only http and https schemes, no embedded credentials, resolve the hostname yourself, and reject any resolved address in private, loopback, link-local or reserved ranges, including IPv6 equivalents.',
          'Redirects must be re-validated at every hop, because a public URL can redirect inward. Disable automatic redirects in your HTTP client and follow them manually with the same checks, a hop limit, and response size and time limits. Also consider DNS rebinding: a hostname can resolve to a public address during your check and a private one during the fetch, so pin the validated address or use a resolver-aware client.',
        ],
        bullets: [
          'Block private, loopback, link-local and multicast ranges for IPv4 and IPv6.',
          'Re-validate every redirect hop; cap hops, bytes and total time.',
          'Strip internal headers and credentials from outbound fetches.',
          'Return generic errors so responses do not map your internal network.',
        ],
      },
      {
        heading: 'Cloud metadata and network-level backstops',
        body: [
          'On AWS, require IMDSv2, which demands a token obtained with a PUT request and a header, making simple SSRF GETs far less useful. On other clouds, apply the equivalent metadata protections and scope instance roles to the minimum permissions, so even a successful metadata read yields little. Never let the fetching service run with broad cloud credentials it does not need.',
          'Add egress controls as the final layer: the fetch worker should only reach the public internet on standard ports, with private ranges denied at the firewall or NAT level. Run fetching in an isolated service or sandbox with no route to internal systems, so a validation bug becomes a failed request instead of an internal compromise.',
        ],
      },
      {
        heading: 'Test with hostile URLs before attackers do',
        body: [
          'Build a test set covering localhost names, 127.0.0.1, 0.0.0.0, private ranges, IPv6 loopback, decimal and hex IP encodings, URLs with credentials, and a public URL that redirects to a private one. Every case must be rejected or safely contained, and the error shown to users must not reveal which internal addresses responded.',
          'Pair code review with an outside scan of your deployed site using the free website scanner on CheckMyAPK; Free = 1 app or website. It will not replace SSRF-specific testing, but it helps confirm the public surface, headers and exposed paths around the feature are not giving attackers additional footholds.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/safeFetch.ts',
      language: 'typescript',
      before: '// Server fetches anything the user sends, including internal addresses\nconst res = await fetch(req.body.url);',
      after: 'import { lookup } from \'node:dns/promises\';\nimport ipaddr from \'ipaddr.js\';\n\nasync function assertPublicUrl(raw: string): Promise<URL> {\n  const url = new URL(raw);\n  if (![\'http:\', \'https:\'].includes(url.protocol)) throw new Error(\'Bad scheme\');\n  if (url.username || url.password) throw new Error(\'Credentials not allowed\');\n  const records = await lookup(url.hostname, { all: true });\n  for (const r of records) {\n    const range = ipaddr.parse(r.address).range();\n    if (range !== \'unicast\') throw new Error(\'Non-public address\');\n  }\n  return url;\n}\n// Fetch with redirect: \'manual\', re-validate each hop, cap size and time.',
      verifyCommand: 'curl -s -X POST https://yourdomain.com/api/preview -d \'{"url":"http://169.254.169.254/"}\' -H "Content-Type: application/json"',
    },
    faqs: [
      { q: 'Is blocking the string localhost enough?', a: 'No. Attackers use alternate encodings, private IPs, IPv6 forms, DNS names that resolve inward, and redirects. Validate resolved addresses and every redirect hop.' },
      { q: 'What is DNS rebinding in SSRF?', a: 'A hostname that first resolves to a public IP to pass your check, then to a private IP when fetched. Pinning the validated address or checking at connect time prevents the swap.' },
      { q: 'Should webhook URLs get the same treatment?', a: 'Yes. Webhooks are server-side requests to user-chosen URLs and are a classic SSRF vector. Apply the same validation, signing and egress rules.' },
    ],
  },
  {
    slug: 'idor-insecure-direct-object-reference-api-fix',
    title: 'IDOR in APIs: When Changing One ID Exposes Another User Data',
    metaTitle: 'IDOR Vulnerability Fix for APIs | CheckMyAPK',
    metaDescription: 'Insecure direct object references let users read or modify records by guessing IDs. Learn ownership checks, scoped queries and tests that catch broken object-level authorization.',
    category: 'Web & API',
    owaspRef: 'OWASP API1 Broken Object Level Authorization',
    publishedAt: '2026-12-25',
    readTime: '7 min read',
    keywords: ['idor vulnerability', 'insecure direct object reference', 'broken object level authorization', 'api authorization check'],
    excerpt: 'Your API authenticates users correctly and still leaks data, because it never checks whether this user owns that record. That is IDOR, and it is everywhere.',
    summaryPoints: [
      'Authentication proves who you are; object-level authorization proves the record is yours.',
      'Scope every query by the authenticated owner or tenant instead of fetching by ID alone.',
      'Unguessable IDs reduce noise but are not an authorization control.',
    ],
    sections: [
      {
        heading: 'What IDOR looks like in a real API',
        body: [
          'A user views their invoice at /api/invoices/1042. Curious or malicious, they request /api/invoices/1043 and receive someone else invoice, complete with name, address and amounts. The endpoint checked that a valid session existed, then fetched by primary key alone. Multiply that pattern across orders, documents, messages, exports and admin-adjacent resources, and sequential IDs become a directory of your customer data.',
          'IDOR is consistently among the most reported API flaws because it hides in ordinary CRUD code. Every new endpoint that accepts an ID is a fresh chance to forget the ownership check, and code review focused on authentication rarely asks the second question: authorized for this object?',
        ],
      },
      {
        heading: 'Scope queries by owner, every time',
        body: [
          'The reliable fix is to make ownership part of the query itself: fetch where id equals the requested ID and owner_id equals the authenticated user, or tenant_id equals the user tenant. If nothing matches, return 404. Doing it in the query avoids race conditions and the classic mistake of fetching first and checking later on only some code paths.',
          'For shared resources, model the sharing explicitly: a membership or permission table joined into the query, with role checks for write operations. Centralize this logic in a data-access layer or policy helper so endpoints inherit it, and make the unsafe fetch-by-ID-alone pattern hard to write by accident.',
        ],
        bullets: [
          'Apply ownership scoping to read, update, delete, export and file-download endpoints.',
          'Return 404 rather than 403 for objects the user cannot access, to avoid confirming existence.',
          'Check authorization on nested resources: the parent and the child must both belong to the user.',
          'Include tenant ID in unique constraints and indexes to make scoping natural.',
        ],
      },
      {
        heading: 'Why UUIDs are not the fix',
        body: [
          'Switching to random UUIDs makes guessing impractical, and that is worth doing for public identifiers. But IDs leak through logs, referrers, shared links, screenshots and other endpoints. The moment an attacker learns one valid ID, missing authorization turns it into access. Obscurity slows enumeration; it does not create a permission boundary.',
          'Keep UUIDs as defense in depth, and still enforce ownership on the server for every object access. The same applies to signed URLs for files: expiry and scope matter, and generating a signed URL must itself require an ownership check.',
        ],
      },
      {
        heading: 'Test with two accounts, not one',
        body: [
          'Create two test users with their own data and write automated tests that attempt cross-account reads, updates and deletes for every ID-bearing endpoint. These tests catch regressions when new routes are added, which is exactly when IDOR returns. Include list endpoints too; a list that forgets the owner filter leaks at scale.',
          'Complement tests with an outside check of your deployed surface using the free website scanner on CheckMyAPK; Free = 1 app or website. It helps spot exposed routes and headers, while your two-account tests prove the authorization logic itself.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/invoices.ts',
      language: 'typescript',
      before: '// Authenticated, but any user can read any invoice\napp.get(\'/api/invoices/:id\', requireAuth, async (req, res) => {\n  const invoice = await db.invoices.findById(req.params.id);\n  res.json(invoice);\n});',
      after: '// Ownership is part of the query\napp.get(\'/api/invoices/:id\', requireAuth, async (req, res) => {\n  const invoice = await db.invoices.findOne({\n    where: { id: req.params.id, ownerId: req.user.id },\n  });\n  if (!invoice) return res.status(404).json({ error: \'Not found\' });\n  res.json(invoice);\n});',
      verifyCommand: '# With user B session, request user A invoice id: expect 404\ncurl -s -H "Authorization: Bearer USER_B_TOKEN" https://yourdomain.com/api/invoices/USER_A_ID',
    },
    faqs: [
      { q: 'Should IDOR failures return 403 or 404?', a: '404 is usually better because 403 confirms the object exists. Either is acceptable if consistent, but never return the object data.' },
      { q: 'Do admin endpoints need the same checks?', a: 'Admins need role checks plus audit logging, and ideally scoped access too. A compromised or over-privileged admin path without object checks is a high-value target.' },
      { q: 'How do I find IDOR in an existing API?', a: 'List every endpoint accepting an object ID, then test each with a second account that does not own the object, covering read, write, delete, export and download.' },
    ],
  },
  {
    slug: 'rate-limiting-login-api-brute-force-protection',
    title: 'Rate Limiting Your Login API: Brute Force and Credential Stuffing Defense',
    metaTitle: 'Login Rate Limiting Against Brute Force | CheckMyAPK',
    metaDescription: 'Unlimited login attempts invite credential stuffing with leaked password lists. Learn layered rate limits, backoff, breached-password checks and MFA that protect accounts without locking out real users.',
    category: 'Web & API',
    owaspRef: 'OWASP A07 Identification and Authentication Failures',
    publishedAt: '2026-12-25',
    readTime: '7 min read',
    keywords: ['rate limiting login api', 'brute force protection', 'credential stuffing defense', 'login attempt limit'],
    excerpt: 'Attackers do not guess passwords one by one anymore; they replay millions of leaked credentials. Your login endpoint needs friction that scales with abuse, not with your users patience.',
    summaryPoints: [
      'Credential stuffing replays breached email and password pairs at scale, so per-account and per-IP limits both matter.',
      'Progressive delays and challenges beat hard lockouts, which attackers can abuse to deny service to victims.',
      'Breached-password screening and MFA reduce the value of a correct guessed password.',
    ],
    sections: [
      {
        heading: 'The attack you are actually defending against',
        body: [
          'Classic brute force tries many passwords against one account. Credential stuffing is the industrial version: bots replay username and password pairs leaked from other breaches, betting that people reuse passwords. Success rates are low per attempt and devastating at volume, because a single success can mean account takeover, stored payment methods and personal data.',
          'This shapes the defense. Limiting only by IP fails against distributed botnets. Limiting only by account fails when attackers spray one common password across many accounts. You need several counters at once, plus signals that distinguish a returning user on a known device from a botnet node.',
        ],
      },
      {
        heading: 'Layered limits that punish bots more than people',
        body: [
          'Start with a per-IP limit on authentication endpoints, a per-account failed-attempt counter, and a global velocity check that tightens rules when attack traffic spikes. Respond with progressive delays and, after a threshold, a CAPTCHA or proof-of-work challenge rather than a permanent lock. Hard lockouts let an attacker deliberately lock a victim out, turning your defense into their denial-of-service tool.',
          'Return the same generic error for unknown account and wrong password, and keep response timing similar, so attackers cannot enumerate which emails are registered. Log failures with IP, account identifier hash and user agent, and alert on stuffing patterns such as many accounts from few networks or many networks against few accounts.',
        ],
        bullets: [
          'Per-IP and per-account counters, stored in Redis or your edge platform.',
          'Exponential backoff or challenge after repeated failures, not permanent lockout.',
          'Generic errors and consistent timing to prevent account enumeration.',
          'Stricter limits on password reset and OTP endpoints than on normal API traffic.',
        ],
      },
      {
        heading: 'Reduce the value of a correct password',
        body: [
          'Screen new passwords against known breached-password corpora using a k-anonymity service such as Have I Been Pwned, so users cannot choose credentials already circulating in stuffing lists. Encourage password managers by allowing long passphrases and paste, instead of arbitrary composition rules that push people toward reuse.',
          'Offer multi-factor authentication, ideally passkeys or authenticator apps, and require step-up verification for sensitive changes such as email, password or payout details. Notify users of new-device logins. Each layer means a stuffed credential alone is not enough to take over the account.',
        ],
      },
      {
        heading: 'Test the limits before an attack does',
        body: [
          'Script repeated failed logins against a staging account and confirm delays, challenges and alerts trigger at the thresholds you set, and that a legitimate user can still recover access. Check that limits apply across all your instances, which means shared storage rather than in-memory counters per server, and that IPv6 and proxy headers cannot be spoofed to reset identity.',
          'Run your deployed site through the free website scanner on CheckMyAPK; Free = 1 app or website, to review the public surface around your auth pages, then keep monitoring login failure rates in production so tuning is based on real traffic.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/authRateLimit.ts',
      language: 'typescript',
      before: '// Unlimited attempts: stuffing bots run all night\napp.post(\'/api/login\', loginHandler);',
      after: 'import rateLimit from \'express-rate-limit\';\n\nconst loginLimiter = rateLimit({\n  windowMs: 15 * 60 * 1000,\n  limit: 20, // per IP per window; pair with per-account counters in Redis\n  standardHeaders: true,\n  legacyHeaders: false,\n  message: { error: \'Too many attempts. Try again later.\' },\n});\napp.post(\'/api/login\', loginLimiter, loginHandler);',
      verifyCommand: 'for i in $(seq 1 25); do curl -s -o /dev/null -w "%{http_code}\\n" -X POST https://yourdomain.com/api/login -d \'{"email":"a@b.c","password":"wrong"}\' -H "Content-Type: application/json"; done | sort | uniq -c',
    },
    faqs: [
      { q: 'How many login attempts should I allow?', a: 'There is no universal number. A common starting point is a small per-account failure budget with progressive delay or challenge, plus a higher per-IP ceiling. Tune against real user failure rates.' },
      { q: 'Are account lockouts a good idea?', a: 'Temporary, escalating delays are safer than hard lockouts, which attackers can trigger against victims. Combine with MFA and notifications so owners can recover.' },
      { q: 'Does CAPTCHA alone stop credential stuffing?', a: 'It raises bot cost but can be solved by farms and frustrates users if shown always. Use it as a step-up after suspicious failures, alongside rate limits and breached-password screening.' },
    ],
  },
  {
    slug: 'password-hashing-bcrypt-argon2-storage-guide',
    title: 'Password Hashing with Argon2 and bcrypt: Storing Passwords the Right Way',
    metaTitle: 'Password Hashing: Argon2 and bcrypt Guide | CheckMyAPK',
    metaDescription: 'Plaintext, MD5 and fast SHA hashes fall instantly when a database leaks. Learn Argon2id and bcrypt parameters, salting, peppering and how to migrate existing hashes safely.',
    category: 'Web & API',
    owaspRef: 'OWASP A02 Cryptographic Failures',
    publishedAt: '2026-12-25',
    readTime: '7 min read',
    keywords: ['password hashing bcrypt', 'argon2 password hashing', 'how to store passwords securely', 'password salt pepper'],
    excerpt: 'You cannot prevent every database leak, but you can decide whether leaked passwords are readable in minutes or useless for years. That decision is your hashing algorithm and its parameters.',
    summaryPoints: [
      'Passwords must be hashed with a slow, salted, memory-hard function: Argon2id first choice, bcrypt acceptable.',
      'Fast hashes like MD5, SHA-1 and SHA-256 are designed for speed and fall to GPU cracking quickly.',
      'Migrate old hashes transparently at next login; never decrypt or email existing passwords.',
    ],
    sections: [
      {
        heading: 'Why fast hashes fail passwords',
        body: [
          'General-purpose hashes such as SHA-256 are built to be fast, which is exactly wrong for passwords. A leaked database of SHA-256 password hashes can be attacked with billions of guesses per second on commodity GPUs, and common or reused passwords fall almost immediately. Adding a unique salt per password stops precomputed rainbow tables and forces per-user work, but with a fast hash that work is still trivial.',
          'Password hashing functions deliberately cost time and, for Argon2, memory. That cost is invisible to a user logging in once, yet multiplies across every guess an attacker makes. The goal is not to make cracking impossible; it is to make it slow enough that users can reset passwords and attackers move on.',
        ],
      },
      {
        heading: 'Argon2id parameters and bcrypt settings that hold up',
        body: [
          'Argon2id is the current first choice in OWASP guidance. A reasonable starting point is 19 MiB of memory, 2 iterations and 1 lane of parallelism, tuned so verification takes roughly a quarter to half a second on your production hardware. If Argon2 is unavailable in your stack, bcrypt with a cost factor of 12 or higher remains acceptable; remember bcrypt truncates input at 72 bytes, so pre-hashing long passphrases needs care.',
          'Use a maintained library that generates a unique random salt per password and encodes algorithm, parameters and salt into the stored string. That self-describing format is what makes future parameter upgrades and algorithm migrations possible without a flag day.',
        ],
        bullets: [
          'Argon2id: memory at least 19 MiB, iterations 2, parallelism 1, tuned to your hardware.',
          'bcrypt fallback: cost 12 or higher, aware of the 72-byte input limit.',
          'Unique salt per password, generated by the library, never reused.',
          'Benchmark on production-like hardware; login latency is your tuning signal.',
        ],
      },
      {
        heading: 'Peppers, encryption and other layers, honestly assessed',
        body: [
          'A pepper is a secret value stored outside the database, for example in a KMS or environment secret, mixed into hashing so a database-only leak cannot be cracked offline. It adds real value when key management is sound, and real risk if the pepper is lost, because no password can then be verified. Treat pepper rotation as a designed process, not an afterthought.',
          'Encrypting passwords reversibly is not a substitute for hashing; anyone with the key recovers every password. Likewise, client-side hashing before sending does not replace server-side hashing, because the client hash simply becomes the password equivalent an attacker replays.',
        ],
      },
      {
        heading: 'Migrating existing hashes without locking users out',
        body: [
          'You cannot convert a stored hash to a stronger algorithm without the original password, so migrate at login: when a user authenticates successfully against the old hash, immediately rehash the presented password with the new algorithm and replace the stored value. Over weeks, active users move across; force a reset for accounts that never return or whose hashes are dangerously weak.',
          'While you are in the auth code, review the surrounding surface and scan your deployed site with the free website scanner on CheckMyAPK; Free = 1 app or website. Strong hashing protects leaked data, and strong headers, cookies and rate limits reduce the chance of the leak and of online guessing.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/passwords.ts',
      language: 'typescript',
      before: '// Fast unsalted hash: cracks at GPU speed after a leak\nimport { createHash } from \'node:crypto\';\nconst stored = createHash(\'sha256\').update(password).digest(\'hex\');',
      after: 'import argon2 from \'argon2\';\n\n// Argon2id with unique salt, parameters encoded in the output string\nexport async function hashPassword(password: string): Promise<string> {\n  return argon2.hash(password, {\n    type: argon2.argon2id,\n    memoryCost: 19456, // 19 MiB\n    timeCost: 2,\n    parallelism: 1,\n  });\n}\n\nexport async function verifyPassword(hash: string, password: string): Promise<boolean> {\n  return argon2.verify(hash, password);\n}',
      verifyCommand: 'grep -rn "createHash.*sha\\|md5\\|bcrypt.hash" server src # every password path should use Argon2id or bcrypt cost 12+',
    },
    faqs: [
      { q: 'Is bcrypt still safe to use?', a: 'Yes, with a cost factor of 12 or higher it remains acceptable, though Argon2id is preferred for new systems because its memory hardness resists GPU and ASIC cracking better.' },
      { q: 'Do I need to store the salt separately?', a: 'No. Modern libraries encode salt and parameters into the hash string itself. Store that whole string in one column.' },
      { q: 'What if my database already leaked fast hashes?', a: 'Force password resets, invalidate sessions, notify users, and move to Argon2id before reopening logins. Assume weak and reused passwords are already cracked.' },
    ],
  },
  {
    slug: 'session-cookie-security-httponly-secure-samesite',
    title: 'Session Cookie Security: HttpOnly, Secure, SameSite and Lifetime Done Right',
    metaTitle: 'Session Cookie Security: HttpOnly Secure SameSite | CheckMyAPK',
    metaDescription: 'Session cookies are bearer credentials. Set HttpOnly, Secure and SameSite correctly, scope domain and path tightly, rotate after login, and expire sessions sensibly.',
    category: 'Web & API',
    owaspRef: 'OWASP A07 Identification and Authentication Failures',
    publishedAt: '2026-12-25',
    readTime: '6 min read',
    keywords: ['session cookie security', 'httponly secure samesite cookie', 'cookie flags best practices', 'session fixation prevention'],
    excerpt: 'Whoever presents your session cookie is your user, as far as the server knows. Four cookie attributes and a sane lifetime decide how easily that credential can be stolen or abused.',
    summaryPoints: [
      'HttpOnly keeps the cookie away from JavaScript, blunting session theft through XSS.',
      'Secure restricts the cookie to HTTPS; SameSite limits cross-site sending and CSRF exposure.',
      'Rotate the session ID after login and privilege changes, and expire idle and absolute lifetimes.',
    ],
    sections: [
      {
        heading: 'Treat the session cookie as a password that travels',
        body: [
          'A session cookie is a bearer credential: the server trusts whoever presents it, with no further proof. That makes cookie theft equivalent to account takeover, and cookie misconfiguration one of the cheapest attacks available. The good news is that the main defenses are four attributes and a few lifecycle rules, all set in one place in your auth code.',
          'Generate session IDs with a cryptographically secure random source and enough entropy, at least 128 bits, and store sessions server-side or as properly signed tokens. Predictable or sequential session IDs let attackers forge valid sessions without stealing anything.',
        ],
      },
      {
        heading: 'The four attributes and what each one stops',
        body: [
          'HttpOnly prevents JavaScript from reading the cookie, so an XSS flaw cannot simply exfiltrate the session value, although it can still act within the page. Secure tells the browser to send the cookie only over HTTPS, preventing network observers and downgrade tricks from capturing it. SameSite=Lax or Strict limits cross-site sending, reducing CSRF. Together they cover theft, interception and forgery respectively.',
          'Scope matters too. Avoid setting Domain to a parent domain unless subdomains truly need the session, because every subdomain then receives and can potentially set cookies for your app. Restrict Path where practical, and use the __Host- cookie name prefix, which forces Secure, Path=/ and no Domain attribute, giving browsers a strict contract to enforce.',
        ],
        bullets: [
          'HttpOnly: always for session cookies.',
          'Secure: always in production; develop over HTTPS locally too.',
          'SameSite: Lax by default, Strict for sensitive apps, None only with Secure and a real cross-site need.',
          'Prefer __Host- prefixed cookies with Path=/ and no Domain attribute.',
        ],
      },
      {
        heading: 'Lifecycle: rotation, expiry and logout that actually ends sessions',
        body: [
          'Rotate the session ID when a user logs in, changes password, or gains privileges. Without rotation, an attacker who plants a known session ID in the victim browser before login, called session fixation, can ride the authenticated session afterwards. Frameworks often handle this, but verify rather than assume.',
          'Set both idle and absolute timeouts appropriate to your risk: banking sessions measure in minutes, consumer apps in days or weeks with refresh rotation. Logout must invalidate the session server-side, not merely delete the cookie, so a copied cookie stops working. The same invalidation should happen on password change for other devices.',
        ],
      },
      {
        heading: 'Audit the cookies your production site really sets',
        body: [
          'Log in to production and inspect Set-Cookie headers and the DevTools application panel. Local development frequently runs without Secure, and it is easy to ship that configuration by accident. Check every cookie, not only the session: remember-me, CSRF and preference cookies each deserve deliberate flags.',
          'For an external view, run your live URL through the free website scanner on CheckMyAPK; Free = 1 app or website, and review reported cookie and header issues. Fix them at the framework or middleware layer so future routes inherit safe defaults.',
        ],
      },
    ],
    codeDiff: {
      filename: 'server/session.ts',
      language: 'typescript',
      before: '// Readable by JS, sent over HTTP, sent cross-site\nres.cookie(\'session\', sessionId);',
      after: 'res.cookie(\'__Host-session\', sessionId, {\n  httpOnly: true,\n  secure: true,\n  sameSite: \'lax\',\n  path: \'/\',\n  maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days, with idle timeout server-side\n});\n// Rotate sessionId after login and privilege changes;\n// invalidate server-side on logout and password change.',
      verifyCommand: 'curl -sI https://yourdomain.com/login | grep -i set-cookie # expect HttpOnly; Secure; SameSite',
    },
    faqs: [
      { q: 'Does HttpOnly prevent XSS damage completely?', a: 'No. It prevents reading the cookie value, but injected script can still make authenticated requests from the page. Fix XSS and deploy a strict CSP as well.' },
      { q: 'When is SameSite=None correct?', a: 'Only for cookies that must work in cross-site contexts, such as embedded widgets, and always together with Secure. Session cookies for your own app rarely need it.' },
      { q: 'How long should a session last?', a: 'Match risk and usability: shorter for sensitive apps, longer with refresh rotation for consumer apps. Always combine idle and absolute timeouts, and invalidate on logout server-side.' },
    ],
  },
  {
    slug: 'oauth-pkce-public-client-security-spa-mobile',
    title: 'OAuth PKCE Explained: Securing Authorization Code Flow in SPAs and Mobile Apps',
    metaTitle: 'OAuth PKCE for SPAs and Mobile Apps | CheckMyAPK',
    metaDescription: 'Public clients cannot keep a client secret. PKCE binds the authorization code to the app that requested it, stopping code interception. Learn the flow, parameters and common mistakes.',
    category: 'Web & API',
    owaspRef: 'OWASP A07 Identification and Authentication Failures',
    publishedAt: '2026-12-25',
    readTime: '7 min read',
    keywords: ['oauth pkce', 'pkce public client', 'authorization code flow spa', 'code verifier code challenge'],
    excerpt: 'A browser or mobile app cannot hide a client secret, so OAuth gives public clients a different proof: PKCE. If you still use implicit flow or a secret in frontend code, this is your migration guide.',
    summaryPoints: [
      'PKCE proves the app exchanging the authorization code is the same app that started the flow.',
      'Use Authorization Code flow with PKCE and S256; avoid implicit flow and embedded client secrets.',
      'Validate state, redirect URIs and token responses; store tokens with XSS and theft in mind.',
    ],
    sections: [
      {
        heading: 'The problem PKCE solves: intercepted authorization codes',
        body: [
          'In the Authorization Code flow, the authorization server redirects back to your app with a short-lived code, which your app exchanges for tokens. On mobile, another app can register the same custom URL scheme and intercept that redirect, stealing the code. In browsers, codes can leak through logs, referrers or open redirects. A confidential server client proves itself with a secret during exchange; a SPA or mobile app has nowhere to hide such a secret.',
          'PKCE, Proof Key for Code Exchange, replaces the shared secret with a per-flow secret the app creates on the spot. The app generates a random code verifier, sends only its SHA-256 hash, the code challenge, with the authorization request, and presents the original verifier when exchanging the code. An interceptor who stole the code does not know the verifier, so the exchange fails.',
        ],
      },
      {
        heading: 'The flow, parameter by parameter',
        body: [
          'Generate a high-entropy code verifier, 43 to 128 characters from the unreserved set, using a cryptographic random source. Compute code_challenge as the base64url encoding of its SHA-256 hash and send code_challenge_method=S256. Always use S256; the plain method exists for constrained legacy clients and offers far less protection.',
          'Send a random state value and verify it on return to bind the response to the browser session and prevent login CSRF. Register exact redirect URIs with the provider and never accept wildcard or user-supplied redirect targets. On exchange, send the code, the verifier and the same redirect URI, then validate the token response, including issuer and audience for ID tokens.',
        ],
        bullets: [
          'Authorization Code flow with PKCE for SPAs and mobile; no implicit flow.',
          'code_challenge_method=S256, fresh verifier per flow, stored only for that flow.',
          'Random state verified on callback; nonce verified for OpenID Connect.',
          'Exact redirect URI matching registered with the provider.',
        ],
      },
      {
        heading: 'Token storage and refresh decisions after login',
        body: [
          'PKCE protects the code exchange; it does not decide where tokens live afterwards. Access tokens in localStorage are readable by any XSS flaw. For web apps, a backend-for-frontend pattern that keeps tokens server-side and gives the browser an HttpOnly session cookie is the strongest common option. If tokens must live in the browser, keep them in memory, use short access-token lifetimes, and rotate refresh tokens with reuse detection.',
          'On mobile, store tokens in platform secure storage, Keychain on iOS and Keystore-backed storage on Android, and use claimed HTTPS app links or universal links instead of custom schemes where possible. Request the narrowest scopes the feature needs; broad scopes turn a token leak into a full account compromise.',
        ],
      },
      {
        heading: 'Check your implementation against the failure modes',
        body: [
          'Test that exchanging a code without the verifier, or with a wrong verifier, is rejected by your provider. Test that a tampered state value aborts login, that an unregistered redirect URI is refused, and that codes cannot be replayed after a successful exchange. These negative tests prove the protections exist rather than merely appearing in the request.',
          'Finally, review the public surface around your auth pages with the free website scanner on CheckMyAPK; Free = 1 app or website. Headers, cookie flags and exposed paths around login are part of the same trust boundary as the OAuth flow itself.',
        ],
      },
    ],
    codeDiff: {
      filename: 'src/auth/pkce.ts',
      language: 'typescript',
      before: '// Implicit flow: tokens in the URL fragment, no code binding\nconst url = authUrl + \'?response_type=token&client_id=\' + clientId;',
      after: 'function base64Url(bytes: Uint8Array): string {\n  return btoa(String.fromCharCode(...bytes))\n    .replace(/\\+/g, \'-\').replace(/\\//g, \'_\').replace(/=+$/, \'\');\n}\n\nconst verifier = base64Url(crypto.getRandomValues(new Uint8Array(32)));\nconst digest = await crypto.subtle.digest(\'SHA-256\', new TextEncoder().encode(verifier));\nconst challenge = base64Url(new Uint8Array(digest));\nsessionStorage.setItem(\'pkce_verifier\', verifier);\n// Authorize with response_type=code, code_challenge=challenge,\n// code_challenge_method=S256, plus random state. Exchange code + verifier.',
      verifyCommand: '# Exchange a code with a wrong code_verifier at your provider token endpoint: expect invalid_grant',
    },
    faqs: [
      { q: 'Do server-side web apps need PKCE too?', a: 'It is recommended for all Authorization Code flows now, including confidential clients, as defense in depth against code injection and interception.' },
      { q: 'Is the plain code_challenge_method acceptable?', a: 'Avoid it. S256 hashes the verifier so observing the authorization request does not reveal the secret needed for exchange. Plain sends the verifier equivalent in the open.' },
      { q: 'Does PKCE replace the client secret for mobile apps?', a: 'Yes for public clients. A secret embedded in an app binary can be extracted, so providers treat mobile and SPA clients as public and rely on PKCE plus redirect URI controls.' },
    ],
  },
{
    slug: "websocket-security-authentication-origin-check",
    title: "WebSocket Security: Authentication and Origin Checks That Actually Work",
    metaTitle: "WebSocket Security: Auth and Origin Checks | CheckMyAPK",
    metaDescription: "WebSockets bypass the same-origin policy, so your server must authenticate the handshake and validate the Origin header. Learn the safe pattern for cookies, tokens and message authorization.",
    category: "Web & API",
    owaspRef: "OWASP A01 Broken Access Control",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    keywords: ["websocket security", "websocket authentication", "websocket origin check", "cross-site websocket hijacking"],
    excerpt: "A WebSocket connection is not protected by the same-origin policy the way fetch is. If your server accepts any handshake and trusts the messages that follow, another website can open a socket in your user browser and speak as them.",
    summaryPoints: [
      "Validate the Origin header on the handshake against an allow-list; browsers always send it for WebSocket connections.",
      "Authenticate during the handshake using your session cookie or a short-lived token, never a long-lived secret in the URL.",
      "Authorize every message type on the server, because a connected client can send anything, not just what your UI sends."
    ],
    sections: [
      {
        heading: "Why WebSockets need their own origin check",
        body: [
          "Developers often assume the browser same-origin policy protects WebSockets the way it protects fetch and XMLHttpRequest. It does not. A page on any origin can attempt to open a WebSocket to your server, and the browser will include cookies for your domain on that handshake if they are set to be sent cross-site. This is the basis of cross-site websocket hijacking: a malicious page silently opens a socket as the logged-in victim and reads or sends messages.",
          "The defence is explicit and simple. During the upgrade request, read the Origin header and compare it with the exact origins your own app uses. Reject anything else before upgrading the connection. Non-browser clients may not send Origin, so decide deliberately how to treat missing values instead of accepting them by default. For a browser-facing product, a missing or unexpected Origin should fail closed.",
          "Origin checking is not authentication. It only proves the request came from a page on an allowed origin. You still need to know which user is connecting and what they are allowed to do."
        ],
        bullets: [
          "Allow-list exact origins including scheme, for example https://app.example.com.",
          "Do not reflect arbitrary Origin values back as trusted.",
          "Reject the handshake with HTTP 403 when the origin is not allowed."
        ]
      },
      {
        heading: "Authenticate the handshake, not the first message",
        body: [
          "The cleanest pattern for a web app is to reuse the existing session cookie. Because the handshake is an HTTP request, your normal session middleware can identify the user before the upgrade completes. Set session cookies with HttpOnly, Secure and an appropriate SameSite attribute, and remember that SameSite is a helpful layer, not a replacement for the Origin check.",
          "For mobile or third-party clients that cannot use cookies, issue a short-lived, single-purpose token from an authenticated HTTPS endpoint and present it during the handshake, ideally in a header where the client supports it. Avoid putting long-lived API keys or session tokens in the WebSocket URL, because URLs are commonly written to proxy logs, error reports and browser history. If a query token is unavoidable, make it expire in minutes and bind it to the user and purpose.",
          "Once authenticated, attach the user identity to the socket object on the server. Never trust a user id sent inside later messages, because the client controls that payload completely."
        ]
      },
      {
        heading: "Authorize every message and limit abuse",
        body: [
          "Connection-level authentication only answers who connected. Each message still needs authorization: can this user join this room, read this channel, or perform this action? Check membership and ownership on the server for every subscribe and publish operation, using the identity stored on the socket. This prevents the common bug where any connected user can guess a room or document id and receive another customer data.",
          "Validate message shape and size before acting on it. Set a maximum payload size, parse JSON defensively, allow-list message types, and rate-limit messages per connection and per user. Without limits, one client can flood your server with oversized frames or expensive operations. Also handle slow consumers: if a client cannot keep up, drop or disconnect it rather than buffering unbounded data in memory.",
          "Use wss, meaning WebSocket over TLS, in production. Plain ws exposes messages and any handshake credentials to network observers and lets an active attacker inject frames. Terminate TLS with a valid certificate and redirect or reject plain connections."
        ],
        bullets: [
          "Check room or channel membership on every join and send.",
          "Cap frame size and messages per second per connection.",
          "Log authentication and authorization failures without logging tokens."
        ]
      },
      {
        heading: "Test it like an attacker, then scan the site",
        body: [
          "Write three quick tests. First, open a socket from a different origin in a test page and confirm the handshake is rejected. Second, connect without a session and confirm you cannot join a private room. Third, connect as user A and try to subscribe to a room belonging to user B by changing the id in the message; the server must refuse even though the UI would never offer that option.",
          "Finally, review the surrounding website surface: TLS, security headers, exposed configuration and cookie flags all affect socket safety. Run a free scan on CheckMyAPK to check your public website configuration; Free = 1 app or website, and it is a quick way to catch the easy mistakes before launch.",
          "Operationally, treat the socket layer like any other API surface. Put connection and message metrics on a dashboard, alert on spikes in rejected handshakes, and review logs after deploys that change authentication or cookie settings, because a small SameSite or domain change can silently break legitimate connections or, worse, widen who can connect. Document which origins are allowed for each environment, including local development, and keep production allow-lists free of localhost entries that were added for debugging. When you add a new client, such as a mobile app or a partner integration, decide explicitly how it authenticates instead of loosening the browser rules to make it fit. Finally, include WebSocket endpoints in your security testing scope: automated scanners often miss them, so manual tests for origin, authentication and per-message authorization are the control that proves the design works in practice. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "server/websocket.ts",
      language: "typescript",
      before: "wss.on('connection', (ws, req) => {\n  // Anyone can connect; identity comes from the client payload\n  ws.on('message', (raw) => {\n    const msg = JSON.parse(raw.toString());\n    joinRoom(ws, msg.roomId, msg.userId);\n  });\n});",
      after: "const ALLOWED_ORIGINS = new Set(['https://app.example.com']);\n\nwss.on('connection', (ws, req) => {\n  const origin = req.headers.origin;\n  if (!origin || !ALLOWED_ORIGINS.has(origin)) {\n    ws.close(4403, 'Origin not allowed');\n    return;\n  }\n  const user = getUserFromSessionCookie(req); // server-side identity\n  if (!user) { ws.close(4401, 'Unauthenticated'); return; }\n  ws.on('message', (raw) => {\n    if (raw.length > 16384) return ws.close(4409, 'Message too large');\n    const msg = parseClientMessage(raw); // allow-listed types only\n    if (msg.type === 'join' && canJoinRoom(user.id, msg.roomId)) {\n      joinRoom(ws, msg.roomId, user.id);\n    }\n  });\n});",
      verifyCommand: "Open a socket from a different origin in a test page and confirm the handshake is rejected with 403 or close code 4403."
    },
    faqs: [
      { q: "Does SameSite=Lax on my session cookie stop websocket hijacking?", a: "It helps in many browsers because cross-site cookies may be withheld, but it is not a complete control and behaviour varies with site relationships. Keep the explicit Origin allow-list on the handshake as the primary defence." },
      { q: "Can I put the auth token in the WebSocket URL query string?", a: "Avoid long-lived tokens there because URLs get logged. If you must use a query token, make it short-lived, single-purpose and issued only after normal HTTPS authentication." },
      { q: "Should I check authorization only when the user joins a room?", a: "Check on join and on sensitive actions. Membership can change while a socket stays open, so re-check for operations such as sending to a private channel or reading history." }
    ]
  },
  {
    slug: "file-upload-security-validation-guide",
    title: "File Upload Security: Validation That Stops Shells, XSS and Storage Abuse",
    metaTitle: "File Upload Security Validation Guide | CheckMyAPK",
    metaDescription: "Secure file uploads with extension and MIME allow-lists, content sniffing, random filenames, size limits, malware scanning and safe storage outside the web root.",
    category: "Web & API",
    owaspRef: "OWASP A04 Insecure Design",
    publishedAt: "2026-12-25",
    readTime: "8 min read",
    keywords: ["file upload security", "secure file upload validation", "unrestricted file upload", "upload mime type check"],
    excerpt: "An upload form is a write primitive into your server. Without strict validation, attackers upload web shells, stored XSS payloads and decompression bombs; with a few layered checks, uploads become boring and safe.",
    summaryPoints: [
      "Allow-list extensions and verify real content type from file bytes, never trusting the client supplied MIME type or filename.",
      "Store uploads outside the web root or in object storage, under random names, and serve them with safe content types.",
      "Limit size, count and processing time, scan for malware where users share files, and re-encode images when possible."
    ],
    sections: [
      {
        heading: "The three classic upload attacks",
        body: [
          "The first is code execution: an attacker uploads a script such as a PHP or JSP shell into a directory the web server executes, then requests it. The second is stored cross-site scripting: an uploaded SVG or HTML file is later served from your origin, so its script runs in your users browsers with your cookies in scope. The third is resource abuse: huge files, thousands of small files, or compressed archives that expand enormously exhaust disk, bandwidth and processing workers.",
          "All three start the same way, with the server believing what the client said about the file. The filename, extension and Content-Type header in a multipart request are attacker-controlled strings. Validation has to inspect the bytes and decide where the file may live and how it may be served."
        ],
        bullets: [
          "Treat filename, extension and declared MIME type as untrusted input.",
          "Decide the exact file types your feature needs; everything else is rejected.",
          "Assume uploaded content will be viewed by other users unless proven otherwise."
        ]
      },
      {
        heading: "Validate content, not labels",
        body: [
          "Start with an allow-list of extensions that matches the feature, for example jpg, png and pdf for receipts. Then verify the actual format by reading magic bytes or using a maintained detection library, and reject mismatches such as a script renamed to .png. For images, decode and re-encode them with an image library; this strips embedded payloads and metadata and proves the file really is an image. For PDFs and documents, parse them in a sandboxed worker if you extract text or thumbnails.",
          "Be careful with SVG. It is XML and can contain script and external references. If you accept SVG at all, sanitize it with a dedicated sanitizer, serve it with a restrictive Content-Security-Policy, or convert it to a raster image. Similarly, never serve user HTML from your main origin; use a separate sandbox domain for user content if you must host it.",
          "Enforce limits at every layer: maximum bytes per file in the reverse proxy and application, maximum files per request and per user per day, and timeouts on processing. For archives, check the uncompressed size and file count before extraction and guard against path traversal entries, which is covered in our path traversal guide."
        ]
      },
      {
        heading: "Store and serve uploads as hostile content",
        body: [
          "Generate a random server-side filename and keep the original name only as display metadata, escaped when rendered. Store files outside the executable web root, ideally in object storage with private access by default. If files must be public, serve them through a handler or CDN configuration that sets a safe Content-Type based on your validated type, plus X-Content-Type-Options: nosniff and Content-Disposition where downloads are intended.",
          "Disable script execution in upload directories at the server level as defence in depth, even if validation should already prevent scripts arriving there. Apply the principle of least privilege to the storage credentials the app uses, so a compromised app cannot delete or list unrelated buckets.",
          "Where users share files with each other, add malware scanning and quarantine: accept the upload into a pending state, scan asynchronously, and only then make it available. Tell users plainly when a file is rejected so legitimate users can fix the problem without guessing."
        ],
        bullets: [
          "Random stored names; original filename is metadata only.",
          "Private by default; signed, expiring URLs for authorized downloads.",
          "nosniff on every served upload, attachment disposition for risky types."
        ]
      },
      {
        heading: "Check your own upload flow end to end",
        body: [
          "Test with a renamed script, a double extension such as file.php.png and file.png.php, an SVG containing script, an oversized file, and a file with a path traversal name. Each should be rejected or neutralized, and none should be reachable as executable code or active HTML on your origin.",
          "Then check the public surface around the feature: headers, TLS and exposed paths. A free scan on CheckMyAPK can review your website configuration; Free = 1 app or website, which makes it an easy pre-launch sanity check.",
          "Operationally, monitor upload rejection reasons and storage growth so abuse is visible early. A sudden rise in rejected executables or oversized files usually means someone is probing the feature, and that signal is valuable even when every attempt failed. Give support and moderation teams a safe way to inspect quarantined files without opening them on a workstation, and define retention rules so old uploads are deleted rather than accumulating forever. Backups of upload storage deserve the same access controls as the live bucket, because a backup of user documents is still user documents. When you change allowed file types, update validation, serving headers and user-facing help text together, and test the full journey from upload to download by another authorized user. Upload features fail at the seams between components, so end-to-end tests matter more than unit tests of the validator alone. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "server/upload.ts",
      language: "typescript",
      before: "// Trusts the client completely\napp.post('/upload', upload.single('file'), (req, res) => {\n  const dest = 'public/uploads/' + req.file.originalname;\n  fs.renameSync(req.file.path, dest);\n  res.json({ url: '/uploads/' + req.file.originalname });\n});",
      after: "const ALLOWED = new Map([\n  ['image/png', '.png'],\n  ['image/jpeg', '.jpg'],\n  ['application/pdf', '.pdf'],\n]);\n\napp.post('/upload', requireAuth, upload.single('file'), async (req, res) => {\n  if (!req.file || req.file.size > 5 * 1024 * 1024) {\n    return res.status(413).json({ error: 'File too large' });\n  }\n  const detected = await detectTypeFromBytes(req.file.path); // magic bytes\n  const ext = detected && ALLOWED.get(detected.mime);\n  if (!ext) return res.status(415).json({ error: 'File type not allowed' });\n  const storedName = crypto.randomUUID() + ext;\n  await moveToPrivateStorage(req.file.path, storedName);\n  res.json({ id: storedName }); // serve later via authorized handler\n});",
      verifyCommand: "Upload a script renamed to .png and an SVG with script; both must be rejected, and no upload should be reachable under /uploads as active content."
    },
    faqs: [
      { q: "Is checking the file extension enough?", a: "No. Extensions are labels the client chooses. Combine an extension allow-list with content detection from the file bytes, and re-encode images where possible." },
      { q: "Are SVG uploads safe if I check the MIME type?", a: "SVG can contain script, so MIME checking is not enough. Sanitize SVG with a dedicated sanitizer, serve it with a restrictive CSP, or convert it to PNG on upload." },
      { q: "Where should uploaded files be stored?", a: "Outside the executable web root, preferably in private object storage with random names and authorized, expiring download URLs. Never let the original filename decide the storage path." }
    ]
  },
  {
    slug: "path-traversal-vulnerability-fix-guide",
    title: "Path Traversal Vulnerability: How ../ Escapes Your Folder and How to Fix It",
    metaTitle: "Path Traversal Fix: Stop ../ Directory Escape | CheckMyAPK",
    metaDescription: "Path traversal lets attackers read files outside the intended directory with ../ sequences. Learn canonicalization, base-directory checks and allow-list patterns that fix it properly.",
    category: "Web & API",
    owaspRef: "OWASP A01 Broken Access Control",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    keywords: ["path traversal vulnerability", "directory traversal fix", "dot dot slash attack", "path traversal prevention nodejs"],
    excerpt: "If a filename from the request is joined onto a folder path without checks, ../ sequences walk straight out of that folder. The fix is to resolve the final path and prove it stays inside the allowed base directory.",
    summaryPoints: [
      "Never build filesystem paths directly from user input; map ids to files on the server where possible.",
      "Resolve the canonical absolute path and verify it starts with the allowed base directory plus a separator.",
      "Apply the same check to archive extraction, downloads, template loading and any user-influenced filename."
    ],
    sections: [
      {
        heading: "How the attack works",
        body: [
          "Path traversal, also called directory traversal, happens when an application takes a filename or path from the request and opens it relative to some folder. A request for a normal file such as report.pdf works as intended. A request containing ../ sequences climbs parent directories, so ../../.env or ../../../etc/passwd can escape the intended folder and read configuration, credentials or system files, depending on the permissions of the server process.",
          "Attackers try many encodings because filters are often naive: URL encoding, double encoding, backslashes on Windows, null bytes in older stacks, and absolute paths that ignore the base folder entirely. A blocklist that strips the literal string ../ once is famously bypassable with ....//, which becomes ../ after one removal pass. This is why the reliable fix is structural, not a list of bad substrings.",
          "Traversal is not only about reading. Upload and archive extraction features can write outside the target folder, overwriting configuration or dropping a web shell into an executable directory. Any place a user influences a path deserves the same treatment."
        ],
        bullets: [
          "Read paths: downloads, image serving, template and language files.",
          "Write paths: uploads, unzip and untar extraction, report generation.",
          "Indirect paths: ids that are later used as filenames without mapping."
        ]
      },
      {
        heading: "The robust fix: resolve, then verify containment",
        body: [
          "First choice is to avoid user-supplied paths altogether. Accept an opaque id, look the file up in your database, and use the server-stored filename. The user never names a path, so there is nothing to traverse.",
          "When a filename really is required, take only its base name, join it to your allowed directory, resolve the result to a canonical absolute path, and check that the resolved path is inside the resolved base directory. Compare with the base plus a path separator so a sibling folder with a similar prefix does not pass. Reject the request if the check fails; do not try to clean it into compliance.",
          "Also decide on an allow-list of extensions and file types for the feature, and run the server process with least privilege so that even a successful escape reaches as little as possible. Containers and read-only filesystems reduce blast radius, but they complement the containment check rather than replacing it."
        ]
      },
      {
        heading: "Archives and uploads need the same check per entry",
        body: [
          "Zip and tar entries carry their own filenames, and a crafted archive can contain entries like ../../evil.js. This is often called Zip Slip. During extraction, resolve each entry destination and verify containment before writing a single byte, and skip or abort on entries that escape. Also reject absolute entry paths and symbolic links that point outside the extraction folder, because a later entry can write through the link.",
          "For uploads, generate the stored filename yourself with a random id and a validated extension. Keep the original name only as display metadata. That removes traversal from the write path entirely and avoids collisions and overwrites between users.",
          "Log rejected traversal attempts with the requested path. A burst of ../ probes is a useful early signal that someone is mapping your application, and the logs help you confirm the fix is holding in production."
        ],
        bullets: [
          "Verify containment for every archive entry before writing it.",
          "Reject absolute paths and escaping symlinks during extraction.",
          "Random server-generated names for all stored uploads."
        ]
      },
      {
        heading: "Test the escape routes, then scan the surface",
        body: [
          "Test plain ../, URL-encoded and double-encoded variants, backslashes, absolute paths, and a sibling-prefix trick such as ../uploads-private. Every one should return a clean 400 or 404 and never file contents. Repeat the same tests against archive extraction with a crafted zip.",
          "Traversal often pairs with exposed configuration files, so check what your public site reveals as well. A free scan on CheckMyAPK reviews your website exposure; Free = 1 app or website, and it takes only a moment before you ship.",
          "Operationally, search the whole codebase for path construction, not only the endpoint that was reported. File reads hide in export jobs, thumbnail generators, template loaders, language packs and admin tools, and each one needs the same containment rule. A shared helper function that resolves a name inside an allowed base directory is better than copy-pasted checks, because reviewers can audit one implementation and tests can cover it thoroughly. Add unit tests for the helper covering traversal, absolute paths, empty names, names with trailing dots or spaces on Windows, and sibling-prefix folders. In production, alert on rejected traversal attempts grouped by source, since repeated probes often precede a more targeted attack. Also review filesystem permissions for the application user: it should read only the directories it needs and write only where the feature requires, so a missed check somewhere else does not become a full filesystem read. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "server/download.ts",
      language: "typescript",
      before: "// User input goes straight into the path\napp.get('/download', (req, res) => {\n  const file = req.query.file as string;\n  res.sendFile(path.join(__dirname, 'files', file));\n});",
      after: "import path from 'node:path';\n\nconst BASE = path.resolve(__dirname, 'files');\n\napp.get('/download', (req, res) => {\n  const requested = String(req.query.file || '');\n  const name = path.basename(requested); // drop any directories\n  const resolved = path.resolve(BASE, name);\n  if (!resolved.startsWith(BASE + path.sep)) {\n    return res.status(400).json({ error: 'Invalid file' });\n  }\n  res.sendFile(resolved);\n});",
      verifyCommand: "curl 'https://yourdomain.com/download?file=../../.env' must return 400 or 404, never file contents."
    },
    faqs: [
      { q: "Is removing ../ from the input a valid fix?", a: "No. Nested sequences such as ....// survive a single removal pass, and encodings create more variants. Resolve the final path and verify it stays inside the allowed directory instead." },
      { q: "Does path.basename alone fix traversal?", a: "It removes directory components, which helps for simple download features, but you should still resolve and verify containment, and allow-list extensions. Defence in depth matters when code changes later." },
      { q: "Can path traversal affect APIs that only take an id?", a: "Yes, if the id is later used as a filename or joined into a path. Map ids to server-stored filenames and validate id format before any filesystem use." }
    ]
  },
  {
    slug: "xml-external-entity-xxe-prevention",
    title: "XML External Entity (XXE) Prevention: Configure Your Parser Safely",
    metaTitle: "XXE Prevention: Disable External Entities | CheckMyAPK",
    metaDescription: "XXE attacks make XML parsers read local files and call internal URLs. Learn how to disable DTDs and external entities in common parsers and where XXE hides in uploads and SOAP.",
    category: "Web & API",
    owaspRef: "OWASP A05 Security Misconfiguration",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    keywords: ["xml external entity xxe", "xxe prevention", "disable external entities xml parser", "xxe attack example"],
    excerpt: "If your app parses XML with DTDs and external entities enabled, an attacker document can read server files and trigger requests to internal services. The fix is parser configuration, applied everywhere XML enters.",
    summaryPoints: [
      "Disable DTD processing entirely where possible; otherwise disallow external general and parameter entities.",
      "XXE hides in SOAP, SAML, SVG, DOCX and XLSX uploads, RSS imports and config files, not just XML APIs.",
      "Prefer JSON for new APIs, and treat every XML parser instance as security configuration that needs review."
    ],
    sections: [
      {
        heading: "What an XXE payload does",
        body: [
          "XML allows a document to define entities, which are named shortcuts the parser expands. An external entity points at a URI, so a crafted document can define an entity that references a local file such as /etc/passwd or a cloud metadata URL, then include that entity in a field your application echoes back or stores. The parser helpfully fetches and inserts the contents, turning your server into the attacker reading tool.",
          "Even when the response does not reflect the file, blind XXE can exfiltrate data through outbound requests to an attacker server, or simply be used for server-side request forgery against internal services that trust your network position. Entity expansion can also be abused for denial of service, the classic billion laughs pattern, where nested entities expand exponentially.",
          "The root cause is almost always a parser left at permissive defaults, or a library wrapper that enables DTDs for compatibility. Modern parsers are safer than they used to be, but defaults differ by language, library and version, so verify rather than assume."
        ],
        bullets: [
          "External entities can read files and call internal URLs.",
          "Blind XXE exfiltrates through outbound requests without visible output.",
          "Entity expansion can exhaust memory and CPU during parsing."
        ]
      },
      {
        heading: "Where XXE hides in real applications",
        body: [
          "Obvious XML APIs are only the start. SAML single sign-on parses XML assertions, and XXE there can be catastrophic. Office documents such as DOCX and XLSX are zip files containing XML parts, and SVG images are XML too, so upload features that parse documents or images inherit the risk. RSS and Atom importers, SOAP integrations, payment callbacks and legacy config imports all parse attacker-influenced XML.",
          "Inventory every place XML is parsed, including transitive library features such as document conversion, spreadsheet import and identity providers. For each one, record the parser, its version and its entity settings. If a feature does not need XML at all, remove the parser from that path."
        ]
      },
      {
        heading: "Configure the parser to refuse entities",
        body: [
          "The strongest setting is to disallow DOCTYPE declarations entirely if your format does not need them. If DTDs are required for legitimate documents, disable external general entities, external parameter entities and XInclude, and prevent entity expansion from loading external resources. In Java, set the disallow-doctype-decl feature or the external entity features on DocumentBuilderFactory, SAXParserFactory and XMLReader. In Python, use defusedxml instead of the standard parsers for untrusted input. In Node, choose parsers that do not resolve external entities and avoid enabling entity processing options.",
          "Add limits as a second layer: maximum document size, parsing timeouts, and running document conversion in a sandboxed worker with no network access and a restricted filesystem. Egress controls that block your server from calling cloud metadata addresses and internal ranges reduce the value of any parser bug that remains.",
          "Keep parsers updated. XXE-related fixes and safer defaults ship in library updates, and an old transitive dependency can quietly reintroduce permissive behaviour."
        ],
        bullets: [
          "Disallow DOCTYPE where the format allows it.",
          "Otherwise disable external general and parameter entities and XInclude.",
          "Sandbox document parsing with no network and minimal filesystem access."
        ]
      },
      {
        heading: "Prove it with a harmless test payload",
        body: [
          "In a staging environment, submit a document that defines an external entity pointing at a file you control or a harmless internal test URL, and confirm the parser rejects it or leaves it unexpanded. Repeat for each XML entry point, including document upload and SAML, because fixing one parser instance does not fix the others.",
          "Also review the public website around these features for exposed files and weak headers. A free scan on CheckMyAPK checks your site configuration; Free = 1 app or website, so it is an easy companion check before release.",
          "Operationally, keep an inventory of XML parsers with owners and versions, and include it in dependency update reviews. Parser behaviour changes between versions, and a routine upgrade can alter entity handling in either direction, so rerun your XXE test payloads after parser updates. For partner integrations that send XML, agree the exact profile you accept, reject documents outside it early, and log rejections with enough detail to debug legitimate senders without storing full sensitive documents. Network egress rules deserve special attention: application servers rarely need to fetch arbitrary external URLs during parsing, so blocking metadata addresses and internal ranges from parser workers is cheap insurance. If you run document conversion, isolate it in a worker with CPU, memory and time limits, because entity expansion and deeply nested documents are denial-of-service vectors even when external entities are disabled. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "server/parseXml.ts",
      language: "typescript",
      before: "// Parser options left at permissive defaults; entities expanded\nimport { XMLParser } from 'fast-xml-parser';\nconst parser = new XMLParser({ processEntities: true });\nconst data = parser.parse(userSuppliedXml);",
      after: "// Reject documents that declare entities at all for this API,\n// and never resolve external resources during parsing.\nimport { XMLParser } from 'fast-xml-parser';\n\nfunction parseUntrustedXml(xml: string) {\n  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) {\n    throw new Error('DTD and entities are not allowed');\n  }\n  const parser = new XMLParser({ processEntities: false });\n  return parser.parse(xml);\n}",
      verifyCommand: "Submit a staging payload with an external entity pointing at a test file; it must be rejected or left unexpanded, with no file contents in the response."
    },
    faqs: [
      { q: "Is XXE still relevant if my API only accepts JSON?", a: "Check the rest of the system: SAML login, document and SVG uploads, RSS imports and SOAP integrations may still parse XML. Inventory every parser, not just the main API." },
      { q: "Does disabling external entities break legitimate XML?", a: "Most business XML does not need external entities. Internal entities for repeated text are also rare in APIs. Test with real partner documents in staging before enforcing in production." },
      { q: "What is blind XXE?", a: "It is XXE where the attacker cannot see the expanded content directly, so data is sent out through requests to an attacker-controlled server using parameter entities. Blocking outbound requests from parsers helps contain it." }
    ]
  },
  {
    slug: "prototype-pollution-javascript-fix",
    title: "Prototype Pollution in JavaScript: How __proto__ Breaks Your App and the Fix",
    metaTitle: "Prototype Pollution Fix for JavaScript Apps | CheckMyAPK",
    metaDescription: "Merging untrusted JSON without guards lets attackers pollute Object.prototype and change app behaviour everywhere. Learn safe merge patterns, schema validation and Map-based storage.",
    category: "Web & API",
    owaspRef: "OWASP A08 Software and Data Integrity Failures",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    keywords: ["prototype pollution javascript", "__proto__ pollution fix", "safe merge javascript", "lodash merge prototype pollution"],
    excerpt: "When user JSON is deep-merged into objects, keys like __proto__ can modify Object.prototype itself. After that, every object in the process inherits attacker-chosen values, with effects from auth bypass to denial of service.",
    summaryPoints: [
      "Block __proto__, constructor and prototype keys at every level when merging or assigning untrusted data.",
      "Prefer schema validation with explicit fields over generic deep merge of request bodies.",
      "Use Map or null-prototype objects for dictionaries keyed by user input."
    ],
    sections: [
      {
        heading: "How prototype pollution works",
        body: [
          "Every ordinary JavaScript object inherits from Object.prototype. If attacker-controlled JSON containing a __proto__ key is deep-merged into an existing object by a naive merge function, the merge can walk into the prototype and set properties on it. From then on, newly created objects appear to have those properties even though nobody set them. A polluted isAdmin flag, a default role, or a configuration value can change authorization and business logic across the whole process.",
          "The dangerous operations are familiar ones: deep merge utilities, recursive assignment of request bodies into settings objects, query-string parsers that build nested objects from bracket notation, and configuration loaders that merge user input. Older versions of popular libraries had exactly these bugs, which is why keeping dependencies updated is part of the fix, but your own merge code needs the same scrutiny.",
          "Pollution is a server-side and client-side issue. In the browser it can alter application state and sometimes lead to XSS when polluted values flow into HTML sinks. On the server it persists for the life of the process and affects other users, which makes it especially serious."
        ],
        bullets: [
          "Dangerous keys: __proto__, constructor, prototype at any nesting level.",
          "Risky sinks: deep merge, recursive assign, bracket-notation query parsers.",
          "Impact ranges from wrong defaults to authorization bypass and crashes."
        ]
      },
      {
        heading: "Fix one: validate shape instead of merging blindly",
        body: [
          "The strongest fix is to stop merging arbitrary JSON. Define the exact fields you accept with a schema validator, pick those fields explicitly, and build a fresh object from validated values. Unknown keys are dropped or rejected, so there is no path for __proto__ to reach a merge at all. This also protects against mass assignment, where attackers set fields such as role or balance that your UI never offered.",
          "Where a generic merge is genuinely needed, guard it: reject or skip dangerous keys at every depth, only merge plain objects and arrays, and never merge into objects that carry security decisions. Test the guard with nested payloads, not just a top-level __proto__ key, because real attacks hide the key several levels down.",
          "Update merge and parsing libraries and read their security advisories. If a library has a history of pollution fixes, check that your lockfile actually contains the fixed version rather than assuming the range resolved safely."
        ]
      },
      {
        heading: "Fix two: use data structures that cannot be polluted",
        body: [
          "For dictionaries keyed by user input, use a Map instead of a plain object. Map keys cannot collide with prototype properties, and lookups behave predictably for keys like constructor or toString. When an object is required, create it with Object.create(null) so it has no prototype to pollute or inherit from.",
          "Freezing Object.prototype in your application entry point is sometimes suggested as a seatbelt. It can break libraries that legitimately extend prototypes and can mask bugs during development, so treat it as an optional extra layer after proper validation, not as the main fix.",
          "Also review JSON parsing of configuration and settings stored per user. Pollution often enters through a settings endpoint that deep-merges a partial update into stored preferences, then a later request reads a polluted default. Validate settings with the same schema discipline as any other input."
        ],
        bullets: [
          "Map for user-keyed dictionaries; Object.create(null) for plain dictionaries.",
          "Schema-validate settings and profile updates field by field.",
          "Keep merge, query-parsing and config libraries patched."
        ]
      },
      {
        heading: "Test with nested payloads",
        body: [
          "Send payloads with __proto__ at the top level, nested inside objects and arrays, and using constructor.prototype paths. After each request, check in a fresh object whether the polluted property appears. It must not. Add these cases to your automated tests so a future refactor cannot reopen the hole.",
          "Then look at the wider web surface for related input-handling mistakes. A free scan on CheckMyAPK reviews your public website configuration; Free = 1 app or website, and it is a sensible companion to code-level tests.",
          "Operationally, add pollution payloads to your standard security test suite and run them against every endpoint that accepts nested JSON, including settings, profile, import and webhook handlers. Check not only the immediate response but also a later request that reads defaults, because pollution is a stateful bug whose effect appears elsewhere. Review third-party code that merges configuration, especially admin panels and low-code tools that accept arbitrary JSON. When you upgrade merge or query-parsing libraries, read the changelog for security fixes and confirm the lockfile moved. If pollution is ever confirmed in production, restart affected processes after deploying the fix, because already-polluted prototypes stay polluted until the process exits, and audit what decisions were made with polluted defaults during the exposure window. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "server/settings.ts",
      language: "typescript",
      before: "// Deep-merging the request body lets __proto__ through\napp.patch('/settings', (req, res) => {\n  deepMerge(user.settings, req.body);\n  save(user);\n  res.json(user.settings);\n});",
      after: "const DANGEROUS = new Set(['__proto__', 'constructor', 'prototype']);\n\nfunction safeMerge(target: any, source: any): any {\n  for (const key of Object.keys(source)) {\n    if (DANGEROUS.has(key)) continue;\n    const value = source[key];\n    if (value && typeof value === 'object' && !Array.isArray(value)) {\n      target[key] = safeMerge(target[key] ?? {}, value);\n    } else {\n      target[key] = value;\n    }\n  }\n  return target;\n}\n\n// Better still: schema-validate and pick known fields explicitly.\napp.patch('/settings', (req, res) => {\n  const patch = settingsSchema.parse(req.body); // unknown keys rejected\n  user.settings = { ...user.settings, ...patch };\n  save(user);\n  res.json(user.settings);\n});",
      verifyCommand: "PATCH settings with a nested __proto__ payload, then confirm a fresh object does not inherit the injected property."
    },
    faqs: [
      { q: "Is JSON.parse itself vulnerable to prototype pollution?", a: "JSON.parse creates objects with __proto__ as an ordinary own property; pollution happens later when that object is deep-merged or recursively assigned into another object without key guards." },
      { q: "Does using a Map everywhere solve the problem?", a: "Maps remove the dictionary collision risk, but merging untrusted objects into configuration or user records still needs schema validation and dangerous-key guards." },
      { q: "Can prototype pollution lead to remote code execution?", a: "Sometimes, when polluted values flow into template engines, child process options or other sensitive sinks. Even without code execution, changed defaults can bypass authorization, so treat it as high severity." }
    ]
  },
  {
    slug: "dependency-confusion-npm-supply-chain-attack",
    title: "Dependency Confusion: How Attackers Hijack Your Private npm Packages",
    metaTitle: "Dependency Confusion Attack and npm Defence | CheckMyAPK",
    metaDescription: "If your private package name is not reserved on the public registry, an attacker can publish it and your build may install their code. Learn scoping, registry pinning and lockfile defences.",
    category: "Web & API",
    owaspRef: "OWASP A08 Software and Data Integrity Failures",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    keywords: ["dependency confusion attack", "npm private package hijack", "scoped packages npm security", "supply chain attack prevention"],
    excerpt: "Build tools that check both private and public registries can be tricked into installing an attacker package with your internal name. Scoped names, a single pinned registry and lockfile discipline close the hole.",
    summaryPoints: [
      "Reserve your package names publicly or, better, publish private packages under an npm scope you control.",
      "Pin installs to one registry per scope in .npmrc so public lookups cannot substitute private packages.",
      "Commit lockfiles, verify integrity hashes in CI, and alert on unexpected registry or version changes."
    ],
    sections: [
      {
        heading: "How dependency confusion works",
        body: [
          "Many companies keep internal libraries in a private registry while also installing public packages. If an internal package has an unscoped name such as company-utils and that name is not taken on the public npm registry, an attacker can publish a public package with the same name and a very high version number. Depending on how the package manager resolves names across registries, the build may prefer the higher public version and install attacker code into developer machines and CI, where it runs install scripts with broad access.",
          "The attack needs no breach of your network. It only needs your package names, which leak through job posts, error messages, source maps, public repositories and former employees code. Researchers have demonstrated this against many large organizations, which is why registries and package managers have added protections, but configuration still matters.",
          "The same pattern applies beyond npm to other ecosystems that mix private and public sources. The principle is universal: a name must resolve to exactly one trusted source."
        ],
        bullets: [
          "Unscoped private names are the highest risk.",
          "High attacker version numbers can win naive resolution.",
          "Install scripts turn a bad download into code execution."
        ]
      },
      {
        heading: "Scope private packages and pin the registry",
        body: [
          "Publish internal packages under an organization scope you own, such as @yourcompany/utils. Scopes can be bound to your private registry in .npmrc, so the package manager never asks the public registry for those names. Claim the scope on the public registry as well, even if you publish privately, so nobody else can register look-alike scoped names.",
          "Configure .npmrc explicitly: set the default registry, map your scope to the private registry, and use authentication tokens scoped to read-only access in CI. Avoid configurations that fall back from private to public for the same name. Where your registry product supports it, enable upstream proxying with name reservation or allow-listing so internal names are blocked from public resolution.",
          "For unscoped legacy names, reserve the public name with a harmless placeholder package if policy allows, and migrate to scoped names over time. Document the naming rule so new internal packages are born scoped."
        ]
      },
      {
        heading: "Lockfiles, integrity and CI hygiene",
        body: [
          "Commit the lockfile and install in CI with the frozen or ci mode so builds use exact resolved versions and integrity hashes. Review lockfile diffs in pull requests; a dependency suddenly resolving from a different registry or jumping to an unexpected version is a red flag worth blocking on.",
          "Reduce install-time code execution where you can. Audit packages that need install scripts, consider ignoring scripts for dependencies that do not require them, and run builds with least-privilege credentials so a compromised package cannot reach production secrets. Separate the credentials that publish packages from those that merely install them.",
          "Add automated checks: dependency review on pull requests, alerts for newly published packages matching your internal names, and periodic audits of registry configuration in every repository, including templates new projects copy from."
        ],
        bullets: [
          "npm ci in pipelines; never resolve fresh versions silently.",
          "Review lockfile changes like code changes.",
          "Least-privilege tokens for install, separate tokens for publish."
        ]
      },
      {
        heading: "Audit your current setup",
        body: [
          "List your internal package names and check whether each is scoped, whether the scope is bound to the private registry in every repo, and whether any unscoped internal name is unclaimed publicly. Search build logs for resolutions that came from an unexpected registry.",
          "Supply-chain hygiene pairs with checking the deployed site itself for exposed files and weak configuration. A free scan on CheckMyAPK reviews your public website; Free = 1 app or website, making it an easy final check before release.",
          "Operationally, treat registry configuration as security-critical code. Review .npmrc changes in pull requests, keep templates for new repositories updated with the scoped registry mapping, and scan existing repositories for missing or inconsistent configuration. Onboard developers with a short explanation of why internal packages are scoped, because a helpful engineer creating an unscoped internal package can reopen the hole in an afternoon. Monitor public registries for names resembling your internal packages and scopes, and have a takedown and incident path ready if a look-alike appears. In CI, prefer ephemeral runners and short-lived credentials so that even if a malicious package executes, it finds few secrets and no persistent foothold. Finally, rehearse the response: if a suspicious package version is installed, you need to know which builds consumed it and how to rebuild them cleanly. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: ".npmrc",
      language: "ini",
      before: "# Ambiguous: private names may also resolve publicly\nregistry=https://registry.npmjs.org/\n# internal package: company-utils (unscoped, unclaimed publicly)",
      after: "# Public packages from npm; your scope only from the private registry\nregistry=https://registry.npmjs.org/\n@yourcompany:registry=https://npm.yourcompany.internal/\n@yourcompany:always-auth=true\n# Internal packages are always scoped: @yourcompany/utils\n# CI installs with: npm ci --ignore-scripts (where feasible)",
      verifyCommand: "Run npm config list and confirm your scope resolves only to the private registry; check that no unscoped internal names are unclaimed on the public registry."
    },
    faqs: [
      { q: "Does using a private registry alone prevent dependency confusion?", a: "Not if the same unscoped name can also resolve from the public registry. Scope private packages and bind the scope to the private registry so resolution is unambiguous." },
      { q: "Should I claim my internal package names on public npm?", a: "Claiming your scope is the important step. For legacy unscoped names, reserving the public name can help during migration, but scoped names with registry pinning are the durable fix." },
      { q: "How does a lockfile help against this attack?", a: "A committed lockfile pins exact versions and integrity hashes, and CI installs from it without re-resolving names. Unexpected registry or version changes become visible in code review." }
    ]
  },
  {
    slug: "npm-audit-fix-vulnerable-packages-guide",
    title: "npm audit fix: How to Patch Vulnerable Packages Without Breaking Your App",
    metaTitle: "npm audit fix Guide: Patch Vulnerabilities Safely | CheckMyAPK",
    metaDescription: "Understand npm audit output, fix what is reachable, handle breaking upgrades and transitive dependencies, and automate dependency updates with review instead of blind force fixes.",
    category: "Web & API",
    owaspRef: "OWASP A06 Vulnerable and Outdated Components",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    keywords: ["npm audit fix", "fix npm vulnerabilities", "npm audit force breaking changes", "transitive dependency vulnerability"],
    excerpt: "npm audit is a starting point, not a verdict. The skill is telling reachable production risk from dev-only noise, then upgrading in a way your tests can prove safe.",
    summaryPoints: [
      "Read the advisory: affected versions, whether the vulnerable code path is reachable, and whether it ships to production.",
      "Prefer targeted upgrades and overrides for transitive issues; treat npm audit fix --force as a breaking-change decision.",
      "Automate update pull requests with tests, so dependencies move in small reviewed steps instead of emergency jumps."
    ],
    sections: [
      {
        heading: "Read the audit before running the fix",
        body: [
          "npm audit compares your dependency tree with a vulnerability database and reports severity, affected version ranges and the path by which each package entered your tree. That path matters. A critical advisory in a build tool that never ships is different from a moderate advisory in a request parser exposed to the internet, even though the colour coding suggests the opposite priority.",
          "For each finding, ask three questions. Is the package in production dependencies or only devDependencies? Is the vulnerable function actually called with untrusted input? Is there a fixed version, and does upgrading it change APIs you use? The answers decide whether you patch today, schedule the upgrade, or document why the finding is not exploitable in your context.",
          "Keep the lockfile committed so audit results are reproducible. Auditing a floating tree tells you about a build nobody may ever run."
        ],
        bullets: [
          "Production reachable findings first, dev-only findings by exposure.",
          "Check the dependency path to find which direct package to upgrade.",
          "Note advisories with no fix available; they need mitigations or replacement."
        ]
      },
      {
        heading: "Upgrade strategies that keep the app working",
        body: [
          "Start with npm audit fix, which applies non-breaking updates within your declared version ranges, then run the test suite and a smoke check of the built app. Commit the lockfile change separately from feature work so it can be reviewed and reverted cleanly.",
          "When the vulnerable package is transitive, upgrade the direct dependency that pulls it in. If that parent has not released a fix, npm overrides in package.json can force a patched version of the transitive package, but treat overrides as temporary debt: pin them narrowly, comment why they exist, and remove them when the parent catches up. Test carefully, because the parent may rely on older behaviour.",
          "npm audit fix --force installs breaking major versions. Sometimes that is the right call, but it should be a planned upgrade with changelog review and full tests, not a reflex. Never run it blindly in CI or on a release branch the night before shipping."
        ]
      },
      {
        heading: "Make dependency updates routine",
        body: [
          "Vulnerability backlogs grow when updates are rare and scary. Enable automated update pull requests, group minor and patch updates, and let CI run tests on each one. Small frequent upgrades are reviewable; a two-year jump across five major versions is a project.",
          "Set an audit gate in CI that fails on high and critical production findings, with an explicit allow-list process for accepted risks that includes an owner and an expiry date. Track how long findings stay open, because mean time to patch is the metric that shows whether the process works.",
          "Also reduce the tree itself. Every dependency is code you ship and must maintain. Prefer platform features and small well-maintained libraries, remove unused packages, and check install scripts and maintainer health before adding new ones."
        ],
        bullets: [
          "Automated update PRs with tests, grouped sensibly.",
          "CI audit gate for production dependencies with expiring exceptions.",
          "Remove unused dependencies to shrink the attack surface."
        ]
      },
      {
        heading: "Verify the deployed result",
        body: [
          "After upgrading, rebuild, run tests, and confirm the audit is clean or that remaining findings are documented and accepted. Check that the production bundle does not accidentally include dev-only tooling and that source maps and environment files are not exposed by the new build.",
          "A free scan on CheckMyAPK can review the deployed website configuration after the update; Free = 1 app or website, and it helps catch exposure mistakes introduced during a hurried patch release.",
          "Operationally, report dependency health the way you report uptime: number of open high and critical production findings, age of the oldest finding, and percentage of dependencies on supported versions. That visibility stops audit output from becoming background noise that everyone ignores. When an advisory has no fix, assign an owner to track it and set a review date rather than leaving it in a spreadsheet forever. For major framework upgrades, plan them as product work with time allocated, because deferring them makes every later security patch harder. Keep a short runbook for emergency dependency patches covering branch, test, deploy and rollback steps, so a critical advisory on a Friday does not become improvisation. The goal is not a permanently zero audit report; it is a short, known list with owners and dates. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "package.json",
      language: "json",
      before: "{\n  \"scripts\": {\n    \"build\": \"vite build\"\n  }\n}",
      after: "{\n  \"scripts\": {\n    \"build\": \"vite build\",\n    \"audit:prod\": \"npm audit --omit=dev --audit-level=high\"\n  },\n  \"overrides\": {\n    \"vulnerable-transitive-package\": \"^2.1.1\"\n  }\n}",
      verifyCommand: "npm audit --omit=dev --audit-level=high should exit cleanly, and the full test suite should pass on the updated lockfile."
    },
    faqs: [
      { q: "Should I always run npm audit fix --force?", a: "No. The force flag applies breaking major upgrades. Review changelogs, run full tests and treat it as a planned upgrade, especially for frameworks and build tools." },
      { q: "What if there is no fixed version for a vulnerability?", a: "Check whether the vulnerable path is reachable, apply mitigations such as input restrictions, consider replacing the package, and document the accepted risk with an owner and review date." },
      { q: "Do devDependency vulnerabilities matter?", a: "They matter less for the shipped product but can still compromise developer machines and CI. Prioritize production findings, then patch dev tooling on a regular cadence." }
    ]
  },
  {
    slug: "secrets-in-git-history-remove-and-rotate",
    title: "Secrets in Git History: How to Remove Them and Why Rotation Comes First",
    metaTitle: "Remove Secrets from Git History and Rotate Keys | CheckMyAPK",
    metaDescription: "Deleting a committed API key from the latest commit is not enough. Learn the correct order: rotate first, rewrite history, force-push safely, and prevent the next leak with scanning.",
    category: "Web & API",
    owaspRef: "OWASP A02 Cryptographic Failures",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    keywords: ["remove secret from git history", "committed api key git", "git filter-repo remove secret", "rotate leaked credentials"],
    excerpt: "A secret pushed to Git is copied into every clone, fork and cache. History rewriting helps hygiene, but only rotation actually makes the leaked value useless.",
    summaryPoints: [
      "Rotate or revoke the leaked credential first; assume it was harvested within minutes of the push.",
      "Rewrite history with git filter-repo or BFG, then coordinate the force-push and fresh clones with the team.",
      "Prevent recurrence with secret scanning in pre-commit hooks and CI, plus a .gitignore that covers env files."
    ],
    sections: [
      {
        heading: "Step one is always rotation",
        body: [
          "Automated scanners watch public repositories continuously, and private repositories still spread through clones, forks, backups and CI caches. By the time you notice a committed key, you cannot know who has it. The only action that reliably ends the risk is to revoke or rotate the credential at the provider, then deploy the new value through your secret manager or environment configuration.",
          "Check provider logs for use of the old credential from unexpected places, and review what the key could access. A read-only analytics key and a cloud admin key need very different incident responses. If the secret protects user data or payments, follow your incident process and consider disclosure obligations rather than quietly fixing and moving on.",
          "Do not skip rotation because the repository is private or the commit was quickly deleted. Deleting a commit from a branch does not delete it from clones, and hosting platforms may retain unreachable objects for a time."
        ],
        bullets: [
          "Revoke or rotate at the provider before touching Git history.",
          "Review usage logs for the leaked credential.",
          "Deploy the replacement through environment or secret manager, never code."
        ]
      },
      {
        heading: "Rewrite history to remove the secret",
        body: [
          "After rotation, clean the repository so the dead secret does not keep triggering scanners and confusing future developers. Tools such as git filter-repo can remove a file from all history or replace specific strings across commits. Work on a fresh clone, follow the tool safety checks, and verify with a search across all refs that the secret string is gone.",
          "History rewriting changes commit hashes, so coordinate with everyone who has clones. Force-push the rewritten branches, ask the team to re-clone rather than merge old history back, and update forks and mirrors. If the repository is public, also check whether the secret appears in issues, pull request diffs, release assets or gists, which history rewriting does not clean.",
          "Keep a record of what was leaked, when it was rotated and which systems were checked. That record is what lets you answer questions later with facts instead of memory."
        ]
      },
      {
        heading: "Prevent the next leak",
        body: [
          "Add a .gitignore covering .env files, private keys and credential files, and commit a .env.example with placeholder names only. Then add automated secret scanning in two places: a pre-commit hook for fast local feedback, and CI or platform scanning that blocks pushes containing known secret patterns. Hooks can be bypassed, so the server-side check is the real gate.",
          "Store secrets in a secret manager or your platform environment settings, with separate values per environment and least-privilege scopes. Short-lived credentials reduce the damage window when something does leak. Review who and what can read production secrets, including CI jobs and third-party integrations.",
          "Finally, scan the deployed website too, because a secret removed from Git may still be sitting in a public bundle or an exposed env file. A free scan on CheckMyAPK checks your public site exposure; Free = 1 app or website, and it is a quick way to confirm the cleanup reached production."
        ],
        bullets: [
          ".gitignore for env and key files, .env.example with placeholders only.",
          "Pre-commit plus CI secret scanning; server-side gate is authoritative.",
          "Separate, least-privilege secrets per environment."
        ]
      },
      {
        heading: "A short checklist for the day it happens",
        body: [
          "Rotate the credential, check logs, deploy the replacement, rewrite history, force-push with team coordination, verify with a full-history search, and enable scanning before the next commit. In that order. Teams that start with history rewriting while the key is still valid are cleaning the evidence while the door stays open.",
          "Practise the rotation path for your most important keys before an incident, so the first time you rotate under pressure is not also the first time you learn where the setting lives.",
          "Operationally, make rotation boring by documenting where each important secret lives, who owns it, and how to replace it without downtime. Dual-credential support from providers, where old and new keys can both work briefly, turns an emergency rotation into a controlled change. Keep an inventory of secret locations including CI variables, deployment platforms, third-party integrations and developer machines, because rotating the value in one place while an old copy keeps working elsewhere gives false confidence. Run periodic scans across repositories, including archived ones, since old projects often contain the oldest and most powerful credentials. When people leave the team, rotate shared secrets they had access to as part of offboarding. These habits cost little during calm weeks and save hours during an incident. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "terminal",
      language: "bash",
      before: "# Deleting the file in a new commit does NOT remove it from history\ngit rm .env\ngit commit -m \"remove env\"\ngit push",
      after: "# 1) Rotate/revoke the leaked key at the provider FIRST\n# 2) Rewrite history on a fresh clone\ngit clone --mirror https://github.com/your-org/your-repo.git\ncd your-repo.git\ngit filter-repo --path .env --invert-paths\n# 3) Force-push and have the team re-clone\ngit push --force --all\n# 4) Verify the secret string is gone from all history\ngit log --all -S \"LEAKED_SECRET_PREFIX\" --oneline",
      verifyCommand: "git log --all -S \"LEAKED_SECRET_PREFIX\" --oneline returns nothing, and the old credential is rejected by the provider."
    },
    faqs: [
      { q: "If I rewrite Git history, do I still need to rotate the key?", a: "Yes. Clones, forks, caches and scanners may already have the secret. Rotation makes the leaked value useless; history rewriting is cleanup afterwards." },
      { q: "The repository is private. Is a committed secret still urgent?", a: "Yes. Private repos are cloned to laptops and CI, access lists grow, and visibility can change. Rotate first, then clean history and add scanning." },
      { q: "How do I stop secrets being committed again?", a: "Use .gitignore for env and key files, keep secrets in a manager or environment settings, and enforce secret scanning in CI or on the hosting platform so pushes with secrets are blocked." }
    ]
  },
  {
    slug: "env-file-exposed-website-fix",
    title: "Your .env File Is Public: How to Check and Fix an Exposed Environment File",
    metaTitle: "Exposed .env File on Your Website: Fix Guide | CheckMyAPK",
    metaDescription: "A publicly reachable .env file hands attackers database passwords and API keys. Learn how exposure happens, how to block it at the server, and why rotation is still required.",
    category: "Web & API",
    owaspRef: "OWASP A05 Security Misconfiguration",
    publishedAt: "2026-12-25",
    readTime: "6 min read",
    keywords: ["env file exposed", ".env publicly accessible", "block env file nginx apache", "exposed environment variables website"],
    excerpt: "Bots request /.env on every website they find. If your server answers with the file instead of a 404, your database password and API keys are already in someone else hands.",
    summaryPoints: [
      "Test /.env and common variants on your own site; a 200 response means immediate rotation of every secret inside.",
      "Block dotfiles at the web server or CDN and keep env files outside the document root.",
      "Deploy only built assets to the web root so source, config and backups are never web-reachable."
    ],
    sections: [
      {
        heading: "How env files end up public",
        body: [
          "The usual story is a deployment that copies the whole project folder into the web root. The application reads .env from that folder, and the web server happily serves it as a static file to anyone who asks. Variants include .env.production, .env.backup, config files copied during a migration, and archives such as backup.zip left beside the site.",
          "Attackers know this, so automated scanners request these paths constantly, along with /.git/config, /wp-config.php.bak and similar trophies. Server logs for almost any public site show these probes daily. If one succeeds, the attacker gets database credentials, mail passwords, cloud keys and signing secrets in a single request, often enough for full compromise.",
          "Framework protections vary. Some stacks block dotfiles by default, others serve anything under the public folder, and reverse proxy or CDN rules can accidentally override the protection. Verify behaviour on the real deployment instead of trusting the framework reputation."
        ],
        bullets: [
          "Common targets: /.env, /.env.production, /.git/config, backup archives.",
          "Risk is highest when the project root and web root are the same folder.",
          "CDN and proxy rules can re-expose files the app server blocked."
        ]
      },
      {
        heading: "Check, then rotate before anything else",
        body: [
          "Request the paths on your own site and check the status code and body. A 404 or 403 is expected; a 200 with KEY=value lines means exposure. Also check variants and any staging or old domains that may serve the same folder.",
          "If the file was reachable, treat every secret in it as compromised and rotate them: database passwords, API keys, mail credentials, JWT signing secrets and cloud keys. Check logs for successful requests to the path from unfamiliar addresses to understand the window, but do not wait for proof of abuse before rotating. Bots rarely announce themselves.",
          "After rotation, update the deployment so new values come from the platform environment or a secret manager, ideally not from a file inside the web root at all."
        ]
      },
      {
        heading: "Block dotfiles and shrink the web root",
        body: [
          "Configure the web server or CDN to deny requests for dotfiles and sensitive extensions, with an exception only for the well-known directory used for domain verification. In nginx, a location rule matching /\\. returns 404 or 403. In Apache, FilesMatch rules do the same. Test through every layer, including the CDN, because the outermost cache is what attackers actually reach.",
          "Better still, restructure deployment so only built public assets are in the document root. Source code, dependency folders, env files and backups should live outside it, with the application server reading configuration from the environment. This removes whole classes of exposure, not just the .env path.",
          "Add the checks to your release process: a smoke test that requests /.env, /.git/config and a backup filename and fails the deploy if any returns 200. Exposure regressions usually arrive through innocent infrastructure changes, and an automated check catches them the same day."
        ],
        bullets: [
          "Deny dotfiles except /.well-known/ at server and CDN.",
          "Web root contains built assets only, never source or config.",
          "Deploy smoke test fails if sensitive paths return 200."
        ]
      },
      {
        heading: "Confirm from the outside",
        body: [
          "After fixing, request the sensitive paths again from outside your network and confirm 403 or 404 responses with no file contents. Repeat for staging and any alternate hostnames pointing at the same deployment.",
          "Then run a broader external check for exposed files, headers and TLS configuration. A free scan on CheckMyAPK reviews your public website; Free = 1 app or website, and it is designed to catch exactly this kind of quiet misconfiguration.",
          "Operationally, include sensitive-path checks in uptime monitoring so a configuration change that re-exposes dotfiles alerts you within minutes rather than at the next audit. Monitor the exact URLs attackers probe, on production and staging, and treat a 200 response as an incident until proven harmless. Review deployment pipelines for steps that copy the whole workspace to a server, publish build artifacts publicly, or upload archives beside the site; those conveniences are the usual source of exposure. Keep a list of every hostname that serves your application, including old marketing domains and origin addresses, because attackers scan all of them. When you migrate hosting, repeat the sensitive-path tests before DNS cutover and again after, since the new platform defaults may differ from the old one in exactly this area. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "nginx.conf",
      language: "nginx",
      before: "# Everything under the project folder is served, including .env\nroot /var/www/myapp;\nlocation / {\n  try_files $uri $uri/ /index.html;\n}",
      after: "# Serve only built assets; block dotfiles except .well-known\nroot /var/www/myapp/dist;\n\nlocation ~ /\\.(?!well-known/) {\n  return 404;\n}\n\nlocation / {\n  try_files $uri $uri/ /index.html;\n}",
      verifyCommand: "curl -i https://yourdomain.com/.env must return 403 or 404 with no file contents, checked through the CDN as well."
    },
    faqs: [
      { q: "My .env was exposed but logs show no downloads. Must I rotate?", a: "Yes. Logs may be incomplete, rotated or only cover one layer such as the origin behind a CDN. Assume the secrets are known and rotate them." },
      { q: "Is blocking /.env enough?", a: "Block all dotfiles and sensitive variants, and better, keep config outside the web root entirely. Attackers probe many filenames, not just .env." },
      { q: "Does a 403 response leak anything?", a: "A 403 confirms something exists but not its contents. Returning 404 for sensitive paths reveals even less. Either is acceptable if the body contains no file data." }
    ]
  },
  {
    slug: "disable-directory-listing-web-server",
    title: "Disable Directory Listing on Your Web Server Before It Maps Your Site for Attackers",
    metaTitle: "Disable Directory Listing: Apache, Nginx, IIS | CheckMyAPK",
    metaDescription: "Directory listing exposes filenames, backups and admin paths to anyone. Learn how to disable autoindex on Apache, nginx and IIS, and what to check after turning it off.",
    category: "Web & API",
    owaspRef: "OWASP A05 Security Misconfiguration",
    publishedAt: "2026-12-25",
    readTime: "6 min read",
    keywords: ["disable directory listing", "apache indexes off", "nginx autoindex off", "directory browsing vulnerability"],
    excerpt: "When a folder has no index page and listing is enabled, the server helpfully prints every filename inside. Backups, exports and forgotten admin tools become a browsable menu.",
    summaryPoints: [
      "Turn off autoindex or Indexes on every server and virtual host, including staging and legacy subdomains.",
      "Listing is an information leak that makes other bugs easier to find and exploit.",
      "After disabling, audit what was visible and rotate anything sensitive that was exposed."
    ],
    sections: [
      {
        heading: "Why a file listing is more than a cosmetic issue",
        body: [
          "Directory listing, called autoindex in nginx and Indexes in Apache, shows the contents of a folder when no index document exists. Uploads folders, backup directories, export paths and old admin areas are frequent examples. The listing reveals exact filenames, sizes and modification dates, which helps an attacker choose targets: database dumps, configuration backups, private documents and forgotten scripts.",
          "Even when the files themselves require authentication, the listing leaks structure and naming patterns that speed up further attacks. And when the files are directly downloadable, listing turns guessing URLs into browsing. Combined with an exposed backup or env file, it can be the shortest path to full compromise.",
          "Listing is rarely enabled on purpose in production. It survives from development defaults, shared hosting templates, or a server migration where the new configuration did not carry the old protections."
        ],
        bullets: [
          "Check uploads, backups, exports and legacy folders first.",
          "Filenames and timestamps alone help attackers plan.",
          "Staging and old subdomains often keep weaker settings."
        ]
      },
      {
        heading: "Turn it off on Apache, nginx and IIS",
        body: [
          "On Apache, remove Indexes from the Options directive for your document root, or set Options -Indexes explicitly. On nginx, ensure autoindex is off, which is the default, and search included configuration files for any location that turns it on. On IIS, disable directory browsing in the site configuration or web.config. In every case, reload the server and test a folder without an index page to confirm you now get 403 or 404 instead of a listing.",
          "Check the whole estate, not just the main site. Virtual hosts, staging environments, old campaign subdomains and direct origin addresses may run different configurations. A CDN can also cache an old listing page, so purge cached directory URLs after the fix.",
          "While you are in the server configuration, confirm related protections: dotfiles blocked, server version banners reduced where practical, and sensitive extensions such as .sql, .bak and .zip denied or kept outside the web root entirely."
        ]
      },
      {
        heading: "Audit what was exposed while listing was on",
        body: [
          "Turning listing off stops future browsing but does not undo past exposure. Review the folders that were listable and identify anything sensitive that was downloadable: backups, exports, logs, configuration copies and private uploads. Rotate credentials found in those files and move private content behind authentication or out of the web root.",
          "Check access logs for requests to the listing pages and the sensitive files, especially from unfamiliar addresses. As with exposed env files, absence of obvious abuse in partial logs is not proof of safety for high-value secrets.",
          "Add a release check that requests a few known folder URLs and fails if a listing appears. Configuration drift during migrations is the usual way this setting comes back."
        ],
        bullets: [
          "Inventory previously listable folders and their contents.",
          "Rotate secrets found in exposed backups or config copies.",
          "Purge CDN caches of old listing pages."
        ]
      },
      {
        heading: "Verify from outside and scan the rest",
        body: [
          "From an external network, request folders without index pages on the main site, staging and legacy hostnames. Each should return 403 or 404 with no filenames. Also confirm normal pages and assets still load, since overly broad rules can break legitimate paths.",
          "Directory listing usually travels with other misconfigurations, so finish with a broader external review. A free scan on CheckMyAPK checks your public website configuration; Free = 1 app or website, and it is a fast way to catch the next quiet setting before attackers do.",
          "Operationally, add folder-listing checks to the same smoke tests that verify your homepage and login page after each deploy. Request a handful of directories that should never list, on every hostname, and fail the release if filenames appear. Keep server configuration in version control so changes to Indexes or autoindex are reviewed like code, and be suspicious of configuration snippets copied from tutorials that enable listing for convenience. For genuinely public download areas, publish an intentional index page with only the files you mean to share, rather than relying on autoindex. Review upload and export folders periodically for files that should have expired, and set retention so private documents do not accumulate in web-reachable storage. Small configuration discipline here prevents a whole category of embarrassing and damaging disclosures. Document the decision in your runbook so the next engineer inherits the reasoning, not just the configuration, and revisit it whenever the feature, framework or hosting platform changes in a way that could reopen the gap. Share the test cases with the team and keep them in version control beside the code, because a control that only one person knows how to verify tends to disappear during the next refactor or migration."
        ]
      }
    ],
    codeDiff: {
      filename: "server config",
      language: "apache",
      before: "# Apache: listing enabled\n<Directory /var/www/html>\n  Options Indexes FollowSymLinks\n</Directory>\n\n# nginx: listing enabled for a folder\nlocation /uploads/ {\n  autoindex on;\n}",
      after: "# Apache: listing disabled\n<Directory /var/www/html>\n  Options -Indexes +FollowSymLinks\n</Directory>\n\n# nginx: listing disabled (also the default; be explicit)\nlocation /uploads/ {\n  autoindex off;\n  try_files $uri =404;\n}",
      verifyCommand: "curl -i https://yourdomain.com/uploads/ must return 403 or 404 with no filename listing, on production and staging."
    },
    faqs: [
      { q: "Is directory listing a vulnerability by itself?", a: "It is an information disclosure that makes other attacks easier, and it becomes critical when listed files are downloadable backups, exports or config copies. Disable it and audit what was visible." },
      { q: "Nginx has autoindex off by default. Am I safe?", a: "Only if no included config or location block turns it on, and no other server or staging host serves the same content with listing enabled. Test the actual folders from outside." },
      { q: "Will disabling listing break my site?", a: "Normal pages and assets keep working. Only requests to folders without an index document change, returning 403 or 404 instead of a file list." }
    ]
  },
{
  "slug": "security-headers-checklist-website",
  "title": "Website Security Headers Checklist: The Headers That Actually Matter",
  "metaTitle": "Security Headers Checklist for Websites | CheckMyAPK",
  "metaDescription": "A practical website security headers checklist: CSP, HSTS, X-Content-Type-Options, frame protection, Referrer-Policy and Permissions-Policy, with copy-paste server config.",
  "category": "Web & API",
  "owaspRef": "OWASP A05 Security Misconfiguration",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "security headers checklist",
    "website security headers",
    "http security headers test"
  ],
  "excerpt": "Security headers are cheap, server-side instructions that tell browsers how to defend your users. Missing or weak headers leave clickjacking, MIME sniffing and downgrade attacks open even when your app code is clean.",
  "summaryPoints": [
    "Security headers are cheap, server-side instructions that tell browsers how to defend your users.",
    "Set headers once at the reverse proxy, CDN or framework middleware so every route inherits them.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "Security headers do not fix application bugs, but they close whole classes of browser-side attacks at the edge. Content-Security-Policy limits where scripts can load from, HSTS forces HTTPS, X-Content-Type-Options stops MIME sniffing, frame-ancestors or X-Frame-Options prevents clickjacking, Referrer-Policy limits URL leakage to third parties, and Permissions-Policy switches off camera, microphone and geolocation for pages that never need them.",
        "Attackers probe headers first because they reveal how carefully a site is operated. A page that can be framed can be used in a clickjacking lure; a response without nosniff can turn an uploaded text file into executed HTML in some contexts; a missing CSP means one XSS bug has no safety net. None of these require breaking your login or database.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Fetch your homepage and a logged-in page with curl -I and compare the response headers against the checklist. Check error pages and API responses too, because frameworks often add headers only on the main route. Then open the site in a browser and confirm nothing broke: embedded videos, payment iframes and analytics are the usual casualties of an over-strict first policy.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "Content-Security-Policy with a nonce or hash instead of unsafe-inline for scripts",
        "Strict-Transport-Security with includeSubDomains after HTTPS is proven",
        "X-Content-Type-Options: nosniff on every response",
        "frame-ancestors 'none' or 'self' inside CSP, plus X-Frame-Options for older browsers",
        "Referrer-Policy: strict-origin-when-cross-origin or stricter",
        "Permissions-Policy disabling unused browser features"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Set headers once at the reverse proxy, CDN or framework middleware so every route inherits them. Start CSP in report-only mode, collect violations for a few days, then enforce it. Keep HSTS long-lived only after HTTPS works everywhere, and review the policy whenever you add a third-party script, because each new origin widens the trust boundary.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "nginx.conf",
    "language": "nginx",
    "before": "add_header X-Frame-Options SAMEORIGIN;\n# CSP, HSTS, nosniff and referrer policy missing",
    "after": "add_header Content-Security-Policy \"default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\" always;\nadd_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;\nadd_header X-Content-Type-Options \"nosniff\" always;\nadd_header Referrer-Policy \"strict-origin-when-cross-origin\" always;\nadd_header Permissions-Policy \"camera=(), microphone=(), geolocation=()\" always;",
    "verifyCommand": "curl -sI https://yourdomain.com | grep -iE 'content-security|strict-transport|x-content|referrer|permissions'"
  },
  "faqs": [
    {
      "q": "Which security header matters most?",
      "a": "Content-Security-Policy usually has the largest impact because it can blunt XSS, but it is also the easiest to break. HSTS and nosniff are safer first steps while you tune CSP in report-only mode."
    },
    {
      "q": "Do API responses need security headers too?",
      "a": "Yes. nosniff, cache controls and frame protection still matter, and error responses are often where headers go missing. Setting them at the proxy covers APIs and pages together."
    },
    {
      "q": "Can security headers break my site?",
      "a": "Yes, mainly CSP blocking legitimate scripts, fonts or embeds. That is why you deploy report-only first, read the violation reports, and only then enforce."
    }
  ]
},
{
  "slug": "hsts-preload-https-redirect-fix",
  "title": "HSTS and HTTPS Redirects: Stop Downgrade Attacks Without Locking Yourself Out",
  "metaTitle": "HSTS Preload and HTTPS Redirect Guide | CheckMyAPK",
  "metaDescription": "How HSTS, includeSubDomains and preload work, how to redirect HTTP to HTTPS safely, and the mistakes that can lock users out of your own site.",
  "category": "Web & API",
  "owaspRef": "OWASP A02 Cryptographic Failures",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "hsts preload",
    "https redirect",
    "strict transport security",
    "http to https redirect nginx"
  ],
  "excerpt": "A redirect sends users to HTTPS once; HSTS makes the browser refuse plain HTTP for your domain afterwards. Together they close the downgrade window attackers use on public Wi-Fi.",
  "summaryPoints": [
    "A redirect sends users to HTTPS once; HSTS makes the browser refuse plain HTTP for your domain afterwards.",
    "Roll out in stages.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "When a user types your domain without a scheme, the first request may go over plain HTTP. A network attacker can intercept that request, keep the victim on HTTP, and proxy the real HTTPS site while reading or modifying traffic. A server redirect helps only after that first exposed request reaches your server honestly.",
        "HSTS solves this by letting your HTTPS response teach the browser: for the next max-age seconds, only ever contact this host over HTTPS. includeSubDomains extends the rule to subdomains, and preload bakes your domain into browsers so even the very first visit is protected. The same strength makes mistakes painful, because browsers will refuse HTTP even if your certificate breaks.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Test three things: http://yourdomain.com redirects to https in one hop, the HTTPS response carries Strict-Transport-Security, and every subdomain you include actually serves a valid certificate. Check www and non-www, plus old subdomains from DNS that may point at forgotten services.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "One-hop 301 redirect from HTTP to the canonical HTTPS host",
        "HSTS max-age raised gradually to 31536000",
        "includeSubDomains only after auditing every subdomain",
        "Preload only when you are certain HTTPS is permanent",
        "Automated certificate renewal with expiry alerts"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Roll out in stages. First fix certificates and redirects everywhere, then send HSTS with a short max-age such as one day, watch for breakage, and raise it to a year. Add includeSubDomains only when every subdomain is HTTPS-ready. Submit for preload last, understanding removal is slow, and keep certificate renewal automated and monitored.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "nginx.conf",
    "language": "nginx",
    "before": "server {\n  listen 80;\n  server_name yourdomain.com;\n  location / { proxy_pass http://app; }\n}",
    "after": "server {\n  listen 80;\n  server_name yourdomain.com www.yourdomain.com;\n  return 301 https://yourdomain.com$request_uri;\n}\nserver {\n  listen 443 ssl;\n  server_name yourdomain.com;\n  add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;\n  location / { proxy_pass http://app; }\n}",
    "verifyCommand": "curl -sI http://yourdomain.com | head -5; curl -sI https://yourdomain.com | grep -i strict"
  },
  "faqs": [
    {
      "q": "What does HSTS preload do?",
      "a": "It adds your domain to a list shipped inside browsers, so the HTTPS-only rule applies before the first visit. It is powerful and slow to undo, so treat it as the final step."
    },
    {
      "q": "Can HSTS lock users out?",
      "a": "Yes, if your certificate expires or a subdomain has no HTTPS, browsers will refuse to fall back to HTTP. Automate renewal and audit subdomains before long max-age values."
    },
    {
      "q": "Is a redirect alone enough?",
      "a": "No. The first HTTP request can still be intercepted. HSTS removes that window for returning visitors, and preload removes it for first-time visitors too."
    }
  ]
},
{
  "slug": "tls-certificate-expired-fix-https",
  "title": "TLS Certificate Expired? Fix HTTPS Errors and Stop Them Recurring",
  "metaTitle": "Fix Expired TLS Certificate and HTTPS Errors | CheckMyAPK",
  "metaDescription": "Why browsers show certificate expired errors, how to renew and install a TLS certificate correctly, and how to automate renewal with monitoring so it never happens again.",
  "category": "Web & API",
  "owaspRef": "OWASP A02 Cryptographic Failures",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "tls certificate expired fix",
    "ssl certificate expired",
    "https certificate error",
    "lets encrypt renewal failed"
  ],
  "excerpt": "An expired certificate turns your whole site into a browser warning page. The fix is usually renewal automation, not another manual calendar reminder.",
  "summaryPoints": [
    "An expired certificate turns your whole site into a browser warning page.",
    "Renew through your provider or Let's Encrypt, install the full chain, reload the server, and re-check from outside.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "Certificates expire by design; short lifetimes limit damage from a stolen key and force automation. Sites break when renewal was manual, when the ACME challenge path changed after a redesign, when DNS moved, or when the new certificate was issued but the server was never reloaded to use it.",
        "Users see NET::ERR_CERT_DATE_INVALID or a similar warning and most simply leave. Worse, if HSTS is enabled there is no click-through for many visitors, and APIs, webhooks and mobile apps fail silently in the background while the homepage looks like the only problem.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Check the dates your server actually presents, not the file you think it uses, with openssl s_client or an online checker. Verify the full chain, the hostname coverage including www, and whether a CDN or load balancer terminates TLS with a different certificate than the origin.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "Confirm presented expiry date and hostname coverage from outside",
        "Install intermediate chain, not just the leaf certificate",
        "Reload or restart the TLS terminator after renewal",
        "Automate renewal and test the challenge path",
        "Monitor expiry externally with early alerts"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Renew through your provider or Let's Encrypt, install the full chain, reload the server, and re-check from outside. Then automate: certbot or your platform's managed certificates, a renewal dry-run in staging, and an external monitor that alerts at 30, 14 and 3 days before expiry. Document who owns renewal so it does not depend on one person's memory.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "terminal",
    "language": "bash",
    "before": "# Manual renewal remembered too late\ncertbot renew  # fails: challenge path blocked",
    "after": "# Automated, tested renewal\ncertbot renew --dry-run\nsystemctl reload nginx\nopenssl s_client -connect yourdomain.com:443 -servername yourdomain.com </dev/null 2>/dev/null | openssl x509 -noout -dates",
    "verifyCommand": "echo | openssl s_client -connect yourdomain.com:443 -servername yourdomain.com 2>/dev/null | openssl x509 -noout -dates -subject"
  },
  "faqs": [
    {
      "q": "Why did auto-renewal fail silently?",
      "a": "Common causes are a blocked /.well-known/acme-challenge path, DNS changes, a new WAF rule, or a server that was never reloaded. Dry-runs and external expiry monitoring catch these early."
    },
    {
      "q": "Does an expired certificate affect APIs too?",
      "a": "Yes. Mobile apps, webhooks and server-to-server calls validate certificates and will fail, often without a visible warning page. Monitor the API hostname separately."
    },
    {
      "q": "Should I buy a longer certificate to avoid this?",
      "a": "Public certificates are intentionally short-lived now. Automation plus monitoring is the reliable answer, not a longer manual cycle."
    }
  ]
},
{
  "slug": "mixed-content-https-fix-website",
  "title": "Mixed Content on HTTPS: Find and Fix Insecure Resources",
  "metaTitle": "Fix Mixed Content Errors on HTTPS Websites | CheckMyAPK",
  "metaDescription": "Mixed content warnings mean an HTTPS page loads HTTP scripts, images or fonts. Learn how browsers block active mixed content and how to find every insecure URL.",
  "category": "Web & API",
  "owaspRef": "OWASP A05 Security Misconfiguration",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "mixed content fix",
    "https mixed content warning",
    "insecure content blocked",
    "upgrade insecure requests"
  ],
  "excerpt": "Your page is HTTPS but one script, image or stylesheet still loads over HTTP. Browsers block the dangerous ones and warn about the rest, and users see a broken or untrusted page.",
  "summaryPoints": [
    "Your page is HTTPS but one script, image or stylesheet still loads over HTTP.",
    "Replace HTTP URLs with HTTPS or protocol-relative paths on your own origin, fix the asset host's certificate, and update stored content in the database.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "Mixed content happens when an HTTPS document references HTTP subresources. Active content such as scripts, stylesheets and iframes can be modified by a network attacker and therefore gets blocked. Passive content such as images is often auto-upgraded or warned about, but it still leaks browsing activity and can be swapped.",
        "The usual sources are hard-coded http:// URLs in templates, old database content, third-party widgets, and assets served from a subdomain that never got a certificate. A site can pass a homepage check and still have mixed content on older blog posts, checkout pages or error templates.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Open the browser console on key pages and read the mixed content messages, then crawl the site and grep the HTML and CSS for http:// references to your own domains. Check fonts and background images in stylesheets, which page-source searches often miss.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "Search templates, CSS and database content for http:// asset URLs",
        "Give every asset subdomain a valid certificate",
        "Use relative URLs for same-origin resources",
        "Add upgrade-insecure-requests as a safety net",
        "Re-crawl old posts and checkout pages after the fix"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Replace HTTP URLs with HTTPS or protocol-relative paths on your own origin, fix the asset host's certificate, and update stored content in the database. As a safety net, send Content-Security-Policy: upgrade-insecure-requests so browsers rewrite remaining HTTP requests to HTTPS automatically while you clean up the source.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "index.html",
    "language": "html",
    "before": "<script src=\"http://cdn.yourdomain.com/app.js\"></script>\n<img src=\"http://yourdomain.com/banner.png\">",
    "after": "<script src=\"https://cdn.yourdomain.com/app.js\"></script>\n<img src=\"/banner.png\">\n<!-- Response header safety net:\nContent-Security-Policy: upgrade-insecure-requests -->",
    "verifyCommand": "curl -s https://yourdomain.com | grep -o 'http://[^\" ]*' | sort -u"
  },
  "faqs": [
    {
      "q": "What is the difference between active and passive mixed content?",
      "a": "Active content like scripts and iframes can change page behaviour and is blocked. Passive content like images is lower risk but still leaks and can be replaced, so fix both."
    },
    {
      "q": "Does upgrade-insecure-requests fix everything?",
      "a": "It rewrites requests in supporting browsers, which is a good safety net, but the underlying HTTP URLs should still be corrected for crawlers, older clients and clarity."
    },
    {
      "q": "Why does only one page show the warning?",
      "a": "Mixed content is per-resource. One old post, widget or template with an HTTP asset is enough, which is why a crawl beats checking only the homepage."
    }
  ]
},
{
  "slug": "subdomain-takeover-dangling-dns-fix",
  "title": "Subdomain Takeover: Dangling DNS Records Attackers Claim",
  "metaTitle": "Subdomain Takeover Prevention Guide | CheckMyAPK",
  "metaDescription": "Forgotten subdomains pointing at deleted cloud services can be claimed by attackers. Learn how subdomain takeover works and how to audit DNS before someone else does.",
  "category": "Web & API",
  "owaspRef": "OWASP A05 Security Misconfiguration",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "subdomain takeover",
    "dangling dns record",
    "cname takeover prevention",
    "dns audit subdomains"
  ],
  "excerpt": "A subdomain that points to a deleted app, bucket or pages site is an invitation: whoever recreates that resource controls content on your trusted domain.",
  "summaryPoints": [
    "A subdomain that points to a deleted app, bucket or pages site is an invitation: whoever recreates that resource controls content on your trusted domain..",
    "Delete records for dead services in the same change that deletes the service.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "Subdomain takeover starts with a dangling DNS record. Your team deletes a Heroku app, S3 bucket, GitHub Pages site or Azure resource, but the CNAME or A record for promo.yourdomain.com stays. An attacker registers a resource with the same name at the provider, and suddenly their content is served from your subdomain.",
        "The damage is trust-based. Cookies scoped to the parent domain may be sent, phishing pages look legitimate, and password-reset or OAuth flows that allow subdomains can be abused. Search engines and users see your brand, not the attacker's.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Export every DNS record and match each subdomain to a living service and an owner. Look for CNAMEs to cloud providers, records returning provider not-found pages, and subdomains nobody on the team recognises. Include records created for campaigns, staging, docs and status pages, which are the ones most often abandoned.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "Inventory every subdomain with an owner and purpose",
        "Delete DNS when the underlying service is deleted",
        "Check CNAME targets for provider not-found responses",
        "Avoid broad parent-domain cookies where possible",
        "Re-audit DNS after migrations and campaign launches"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Delete records for dead services in the same change that deletes the service. Where a subdomain must stay, point it at a resource you control. Add DNS changes to code review, run a periodic dangling-record scan, and be careful with wildcard records and cookie scope so one forgotten host cannot affect the main app.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "dns-records.txt",
    "language": "text",
    "before": "promo.yourdomain.com  CNAME  deleted-app.herokuapp.com\n# app deleted months ago, record still live",
    "after": "# Record removed with the service.\n# Remaining subdomains each map to a live, owned resource:\nwww.yourdomain.com    CNAME  yourdomain.com\napp.yourdomain.com    A      203.0.113.10",
    "verifyCommand": "dig +short promo.yourdomain.com; curl -sI https://promo.yourdomain.com | head -5"
  },
  "faqs": [
    {
      "q": "How do attackers find dangling subdomains?",
      "a": "They enumerate subdomains from certificate logs and DNS datasets, then check which CNAME targets return provider not-found responses that can be re-registered."
    },
    {
      "q": "Is a dangling A record also risky?",
      "a": "Yes, if the IP is released back to a cloud pool and reassigned. CNAME takeovers are more common, but stale A records deserve the same cleanup."
    },
    {
      "q": "What should I do if a subdomain was already claimed?",
      "a": "Remove the DNS record immediately, then investigate cookies, tokens and user reports tied to that host, and rotate anything that may have been exposed."
    }
  ]
},
{
  "slug": "dns-rebinding-protection-guide",
  "title": "DNS Rebinding Protection: When a Website Attacks Your Local Network",
  "metaTitle": "DNS Rebinding Attack Protection | CheckMyAPK",
  "metaDescription": "DNS rebinding lets a malicious site reach localhost and internal services through the browser. Learn how it works and how to defend servers and local apps.",
  "category": "Web & API",
  "owaspRef": "OWASP A10 Server-Side Request Forgery",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "dns rebinding protection",
    "dns rebinding attack",
    "localhost security browser",
    "private network access chrome"
  ],
  "excerpt": "A visitor opens an attacker page, and their browser starts talking to services on their own machine or office network. That is DNS rebinding, and local tools are frequent targets.",
  "summaryPoints": [
    "A visitor opens an attacker page, and their browser starts talking to services on their own machine or office network.",
    "Defend in layers: validate Host against an allow-list, require a token or login even on localhost for sensitive actions, check Origin on state-changing requests, and keep DNS resolvers filtering private answers for public names where appropriate.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "DNS rebinding exploits the gap between name resolution and trust. The attacker's domain first resolves to a public IP so the page loads, then re-resolves to 127.0.0.1 or a private address. Because the browser thinks it is still talking to the attacker's origin, scripts can read responses from local services that assumed only local users could reach them.",
        "Developer tools, router admin pages, local AI servers, databases with HTTP interfaces and internal dashboards have all been exposed this way. The service is not hacked directly; the victim's browser becomes the bridge across the network boundary.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Check whether your local or internal service validates the Host header, requires authentication, and binds only where it must. If a service answers any Host name on localhost without auth, assume a rebinding page can read it. Browsers are adding Private Network Access protections, but support and enforcement vary, so do not rely on the browser alone.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "Validate the Host header on local and internal services",
        "Require authentication or a per-install token on localhost tools",
        "Check Origin for state-changing requests",
        "Block private and loopback answers in resolvers where feasible",
        "Keep browser Private Network Access protections enabled"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Defend in layers: validate Host against an allow-list, require a token or login even on localhost for sensitive actions, check Origin on state-changing requests, and keep DNS resolvers filtering private answers for public names where appropriate. For public servers that fetch URLs, apply the same private-IP blocking used against SSRF.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "server.js",
    "language": "javascript",
    "before": "app.listen(3000); // answers any Host, no auth\napp.get('/admin', (req, res) => res.json(secrets));",
    "after": "const ALLOWED_HOSTS = new Set(['localhost:3000', '127.0.0.1:3000']);\napp.use((req, res, next) => {\n  if (!ALLOWED_HOSTS.has(req.headers.host)) return res.status(403).end();\n  next();\n});\napp.get('/admin', requireToken, (req, res) => res.json(status));",
    "verifyCommand": "curl -s -H 'Host: evil.example' http://127.0.0.1:3000/admin -o /dev/null -w '%{http_code}\\n' # expect 403"
  },
  "faqs": [
    {
      "q": "Is DNS rebinding the same as SSRF?",
      "a": "They are related. SSRF makes your server fetch internal URLs; rebinding makes a victim browser fetch local or internal services. Both need private-address and host validation."
    },
    {
      "q": "Does HTTPS stop rebinding?",
      "a": "Not by itself. The attacker controls their domain and can get a valid certificate for it. Host validation and authentication on the target service are the real defences."
    },
    {
      "q": "Are home routers affected?",
      "a": "Some admin interfaces have been. Keeping firmware updated and requiring login for admin pages reduces the risk substantially."
    }
  ]
},
{
  "slug": "graphql-security-introspection-depth-limit",
  "title": "GraphQL Security: Introspection, Depth Limits and Query Cost",
  "metaTitle": "GraphQL Security Best Practices | CheckMyAPK",
  "metaDescription": "GraphQL APIs need introspection control, depth and complexity limits, and per-field authorization. Learn the settings that stop schema scraping and expensive query abuse.",
  "category": "Web & API",
  "owaspRef": "OWASP API Security",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "graphql security",
    "graphql introspection disable",
    "graphql depth limit",
    "graphql query complexity"
  ],
  "excerpt": "GraphQL gives clients exactly the data they ask for, including, if you let them, your entire schema and a query expensive enough to hurt the database.",
  "summaryPoints": [
    "GraphQL gives clients exactly the data they ask for, including, if you let them, your entire schema and a query expensive enough to hurt the database..",
    "Disable or restrict introspection in production, enforce maximum depth and complexity, paginate list fields, set timeouts, and authorize inside resolvers or a field-level policy layer.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "Introspection lets anyone enumerate every type, field and mutation your API supports. That is wonderful for developer tooling and equally useful for an attacker mapping admin-only fields. Separately, nested queries can multiply work: friends of friends of friends can turn one request into a database denial of service.",
        "Authorization is the third trap. Hiding a field in the frontend does nothing; each resolver must check that the caller may access that object. GraphQL makes it easy to secure the front door and forget a nested field that returns another user's data.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Query your production endpoint for __schema and see what answers. Send a deeply nested query in staging and watch resolver and database load. Then test authorization as a low-privilege user against admin fields and other users' IDs, because schema visibility plus weak resolvers is the dangerous combination.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "Disable production introspection or require admin auth",
        "Enforce query depth and complexity limits",
        "Paginate every list field with a sane maximum",
        "Authorize per field and per object, not just per endpoint",
        "Consider persisted queries for first-party clients"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Disable or restrict introspection in production, enforce maximum depth and complexity, paginate list fields, set timeouts, and authorize inside resolvers or a field-level policy layer. Persisted queries help public clients by allow-listing known operations. Log expensive queries so limits can be tuned with real data instead of guesses.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "graphql-server.js",
    "language": "javascript",
    "before": "const server = new ApolloServer({ typeDefs, resolvers });\n// introspection on, no depth or cost limits",
    "after": "const server = new ApolloServer({\n  typeDefs,\n  resolvers,\n  introspection: process.env.NODE_ENV !== 'production',\n  validationRules: [depthLimit(8), createComplexityLimitRule(1000)],\n});",
    "verifyCommand": "curl -s https://api.yourdomain.com/graphql -H 'Content-Type: application/json' -d '{\"query\":\"{ __schema { types { name } } }\"}'"
  },
  "faqs": [
    {
      "q": "Should introspection always be off in production?",
      "a": "For public APIs, restricting it reduces free reconnaissance. Some teams keep it for partners behind authentication. The key is making it a deliberate choice, not a default."
    },
    {
      "q": "What depth limit should I set?",
      "a": "Start from your deepest legitimate query and add a small margin. Eight to ten is common, but measure your real client queries first."
    },
    {
      "q": "Does GraphQL need rate limiting too?",
      "a": "Yes, and cost-based limiting is better than request counting, because one GraphQL request can do the work of hundreds of REST calls."
    }
  ]
},
{
  "slug": "rest-api-authentication-api-key-vs-oauth",
  "title": "REST API Authentication: API Keys vs OAuth, and When Each Fails",
  "metaTitle": "API Key vs OAuth for REST APIs | CheckMyAPK",
  "metaDescription": "API keys identify an application; OAuth delegates user access. Learn which to use, how to store and rotate keys, and the mistakes that leak credentials.",
  "category": "Web & API",
  "owaspRef": "OWASP API Security",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "rest api authentication",
    "api key vs oauth",
    "api key security best practices",
    "oauth2 api security"
  ],
  "excerpt": "Choosing between API keys and OAuth is really choosing what the credential proves: which app is calling, or which user granted access.",
  "summaryPoints": [
    "Choosing between API keys and OAuth is really choosing what the credential proves: which app is calling, or which user granted access..",
    "Use API keys only from servers, hash them at rest like passwords, scope them per environment, and support rotation with overlapping validity.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "An API key is a shared secret that identifies a client application or account. It is simple and works well for server-to-server calls, metering and quotas. It does not, by itself, prove which end user is acting, and a key shipped in a browser or mobile app can be extracted by anyone.",
        "OAuth 2.0 is a delegation framework: a user grants a client limited access, represented by short-lived access tokens with scopes. It fits user-facing integrations, third-party apps and anything needing per-user consent and revocation. The cost is complexity, and misconfigured redirect URIs or implicit flows have caused real account takeovers.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Audit where each credential lives. Keys in frontend code, mobile binaries, public repos or URLs are exposed. Tokens without expiry, scope checks or audience validation are bearer secrets that work for whoever steals them. Check logs too, because Authorization headers and query-string keys love ending up there.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "API keys: server-side only, hashed at rest, rotatable",
        "OAuth: authorization code with PKCE for user delegation",
        "Short-lived tokens with scopes and audience checks",
        "Never put credentials in URLs or frontend bundles",
        "Log usage without logging the secret itself"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Use API keys only from servers, hash them at rest like passwords, scope them per environment, and support rotation with overlapping validity. Use OAuth with authorization code flow plus PKCE for user delegation, short token lifetimes, refresh token rotation, and strict redirect URI matching. In both cases, authenticate over HTTPS only and authorize every request server-side.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "api-client.js",
    "language": "javascript",
    "before": "// Key shipped to every browser\nfetch('https://api.example.com/data', {\n  headers: { 'X-API-Key': 'sk_live_hardcoded_in_bundle' }\n});",
    "after": "// Browser calls your server; server holds the key\nfetch('/api/data');\n// Server route adds the key from a secret store,\n// checks the session, and rate-limits per user.",
    "verifyCommand": "grep -rn \"X-API-Key\\|sk_live\" src/ dist/ 2>/dev/null | head # expect no secrets in frontend code"
  },
  "faqs": [
    {
      "q": "Can I use an API key in a mobile app?",
      "a": "Treat any key in a shipped app as public. Use it only for identification and quotas, never as proof of trust, and put real authorization on your server."
    },
    {
      "q": "When is OAuth overkill?",
      "a": "For a single server-to-server integration with no end-user delegation, a scoped, rotatable API key over HTTPS is usually simpler and safer than a half-implemented OAuth flow."
    },
    {
      "q": "How often should keys rotate?",
      "a": "Rotate on suspicion immediately, and routinely on a schedule your clients can handle. Supporting two active keys during rotation avoids downtime."
    }
  ]
},
{
  "slug": "broken-access-control-api-authorization-fix",
  "title": "Broken Access Control in APIs: Authorization Checks That Actually Hold",
  "metaTitle": "Broken Access Control API Fix Guide | CheckMyAPK",
  "metaDescription": "Broken access control is the most common serious API flaw: authenticated users reaching other users' data. Learn object-level authorization, deny-by-default design and testing.",
  "category": "Web & API",
  "owaspRef": "OWASP A01 Broken Access Control",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "broken access control",
    "api authorization check",
    "idor broken access control",
    "object level authorization"
  ],
  "excerpt": "Being logged in is not being allowed. Broken access control is what happens when an API checks authentication and forgets to check ownership.",
  "summaryPoints": [
    "Being logged in is not being allowed.",
    "Design deny-by-default: centralize authorization policy, scope database queries by owner where possible so foreign objects simply do not exist for the caller, and return 404 or 403 consistently without leaking existence.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "Every endpoint that takes an object ID, such as /api/invoices/123, must answer two questions: who is calling, and may this caller access this specific object? Skipping the second question creates IDOR and broken object-level authorization, where changing a number in the URL reads someone else's invoice, message or medical record.",
        "Function-level gaps are the sibling flaw: admin endpoints that only check that some user is logged in, or that rely on the frontend hiding the button. Attackers call APIs directly, so hidden UI is not a control. Role checks must happen server-side on every request, including background jobs and GraphQL fields.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Test with two accounts. As user B, request user A's objects by ID, replay admin calls with a normal token, and try HTTP method and parameter variations. Automated tests should encode these cases so a refactor cannot quietly reopen them.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "Check ownership on every object-level endpoint",
        "Scope queries by owner or tenant in the data layer",
        "Enforce roles server-side for admin functions",
        "Deny by default; allow-list what each role may do",
        "Add two-account authorization tests to CI"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Design deny-by-default: centralize authorization policy, scope database queries by owner where possible so foreign objects simply do not exist for the caller, and return 404 or 403 consistently without leaking existence. Log authorization failures; repeated probing is a useful detection signal.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "invoices.js",
    "language": "javascript",
    "before": "app.get('/api/invoices/:id', requireAuth, async (req, res) => {\n  const invoice = await db.invoices.findById(req.params.id);\n  res.json(invoice); // any logged-in user, any invoice\n});",
    "after": "app.get('/api/invoices/:id', requireAuth, async (req, res) => {\n  const invoice = await db.invoices.findOne({\n    id: req.params.id,\n    ownerId: req.user.id, // ownership enforced in the query\n  });\n  if (!invoice) return res.status(404).end();\n  res.json(invoice);\n});",
    "verifyCommand": "# As user B, request user A's invoice; expect 404 or 403\ncurl -s -H \"Authorization: Bearer $USER_B_TOKEN\" https://api.yourdomain.com/api/invoices/123 -o /dev/null -w '%{http_code}\\n'"
  },
  "faqs": [
    {
      "q": "Is hiding admin buttons in the UI enough?",
      "a": "No. Attackers call the API directly. Every admin function must verify the caller's role on the server, on every request."
    },
    {
      "q": "Should I return 403 or 404 for other users' objects?",
      "a": "404 leaks less because it does not confirm the object exists. Either is acceptable if applied consistently; existence leaks matter most for sensitive records."
    },
    {
      "q": "How do I test access control systematically?",
      "a": "Create two users and an admin, then script cross-account reads, writes and admin calls. Run the suite in CI so regressions fail the build."
    }
  ]
},
{
  "slug": "mass-assignment-vulnerability-api-fix",
  "title": "Mass Assignment Vulnerability: When Your API Updates Fields It Should Not",
  "metaTitle": "Mass Assignment Vulnerability Fix | CheckMyAPK",
  "metaDescription": "Mass assignment lets attackers set fields like isAdmin or balance by adding them to a normal request. Learn allow-listing, DTOs and framework settings that prevent it.",
  "category": "Web & API",
  "owaspRef": "OWASP API Security",
  "publishedAt": "2026-12-25",
  "readTime": "6 min read",
  "keywords": [
    "mass assignment vulnerability",
    "mass assignment fix",
    "dto allowlist api",
    "isadmin mass assignment"
  ],
  "excerpt": "Your profile update endpoint accepts name and email. An attacker adds isAdmin: true to the same request, and your ORM happily saves it. That is mass assignment.",
  "summaryPoints": [
    "Your profile update endpoint accepts name and email.",
    "Fix it with explicit allow-lists: pick named fields from the body into a DTO, validate types, and never spread raw input into a model.",
    "Verify on the live deployment and keep the check in your release routine."
  ],
  "sections": [
    {
      "heading": "Why this matters and how the attack works",
      "body": [
        "Mass assignment happens when a framework binds the whole request body onto a model object. Fields you never exposed in the form, such as role, balance, verified, ownerId or plan, become writable by anyone who guesses their names. Field names are easy to guess and often visible in API responses.",
        "The impact ranges from privilege escalation to free premium plans and transferred ownership. It is especially common in generated CRUD endpoints and admin scaffolds reused for public APIs, and in update endpoints that spread the request body into a database update.",
        "Developers usually search for this topic after a scanner, a reviewer or a user report flags it, and the results mix outdated advice with framework-specific snippets. The reliable approach is to understand the mechanism first: what the browser or server trusts, where that trust boundary sits, and which single setting or check removes the attacker's advantage. Once the mechanism is clear, the configuration change is usually small, and the harder part is proving the fix works on the live deployment, including old routes, subdomains and error pages that templates forget.",
        "It also helps to separate severity from noise. Not every warning deserves an emergency deploy, but issues that expose credentials, other users' data or a trusted domain deserve priority over cosmetic hardening. Write down what an attacker gains, what they need first, and whether the flaw is reachable by an unauthenticated visitor. That short threat model keeps the fix focused and gives reviewers a reason to approve it quickly."
      ]
    },
    {
      "heading": "How to check your own site or API",
      "body": [
        "Send your own update request with extra fields and see what sticks. Try role, isAdmin, plan, balance and ownerId on profile and settings endpoints, then fetch the object to confirm whether the values changed. Check create endpoints too, not only updates.",
        "Reproduce the issue safely on staging or with your own account before changing production. Save the exact request, response headers or screenshot that proves the problem, because after the fix you will repeat the same test and compare. If you cannot reproduce it, you cannot claim it is fixed. Pay attention to caches and CDNs during verification, since a cached old response can make a correct fix look broken, and a cached new response can hide a route that is still exposed.",
        "Check neighbouring surfaces while you are there. The same misconfiguration often exists on the www host, an API subdomain, a staging environment with real data, or a legacy path kept for old mobile apps. Attackers enumerate those hosts from certificate logs, so your audit should too. A short inventory of hosts, routes and owners turns a one-off fix into a repeatable check the team can run after every release."
      ],
      "bullets": [
        "Allow-list writable fields per endpoint",
        "Never spread raw request bodies into models",
        "Separate admin field sets behind admin authorization",
        "Validate types and ranges, not just presence",
        "Test isAdmin and balance injection in CI"
      ]
    },
    {
      "heading": "The fix, step by step",
      "body": [
        "Fix it with explicit allow-lists: pick named fields from the body into a DTO, validate types, and never spread raw input into a model. Separate admin update paths with their own authorization and field lists. Tests that attempt privilege fields should fail loudly if the behaviour returns.",
        "Apply the change in the smallest place that covers every route: shared middleware, the reverse proxy, or a central authorization helper, rather than copying snippets into individual handlers where they will drift. Review the diff for accidental weakening elsewhere, such as a broader CORS origin added to make a test pass. Then deploy to staging, run the reproduction again, and only then promote the same build to production so the tested artifact is the shipped artifact.",
        "Before you ship the change, run a free scan on CheckMyAPK to see how your live website or APK looks from the outside; Free = 1 app or website, so you can verify the fix on the real deployment rather than trusting a local config file. Pair that external view with your own logs for a few days: watch for blocked requests, authorization failures or certificate errors that suggest legitimate users hit the new rule. A good security fix is boring in production, and the monitoring is how you know it stayed that way."
      ]
    },
    {
      "heading": "Common mistakes and keeping it fixed",
      "body": [
        "Common mistakes are predictable. Teams fix the homepage and forget the API host, copy a permissive example from a forum, or add an exception for a partner that quietly becomes permanent. Another classic is testing while logged in as an admin, which hides exactly the access-control and header problems real visitors face. Test as an anonymous visitor and as a low-privilege user, from outside your office network, before calling the work done.",
        "Finally, make the fix durable. Add the check to your deployment pipeline or a scheduled scan, document the decision next to the configuration, and name an owner for renewals, DNS records and policy reviews. Security settings decay as frameworks, providers and team members change. The goal is not a perfect score on one afternoon; it is a site that stays correct on an ordinary Tuesday months later, when nobody remembers this article."
      ]
    }
  ],
  "codeDiff": {
    "filename": "profile.js",
    "language": "javascript",
    "before": "app.patch('/api/profile', requireAuth, async (req, res) => {\n  const user = await db.users.update(req.user.id, { ...req.body });\n  res.json(user); // isAdmin, plan, balance all writable\n});",
    "after": "app.patch('/api/profile', requireAuth, async (req, res) => {\n  const { name, email } = req.body; // explicit allow-list\n  const user = await db.users.update(req.user.id, { name, email });\n  res.json(user);\n});",
    "verifyCommand": "curl -s -X PATCH https://api.yourdomain.com/api/profile -H \"Authorization: Bearer $TOKEN\" -H 'Content-Type: application/json' -d '{\"name\":\"Test\",\"isAdmin\":true}'"
  },
  "faqs": [
    {
      "q": "Which frameworks are affected by mass assignment?",
      "a": "Any that bind request data to models automatically, including Rails, Laravel, Django REST and hand-rolled Node spread updates. The fix is allow-listing everywhere."
    },
    {
      "q": "Is hiding fields in API responses enough?",
      "a": "No. Attackers guess common field names like isAdmin and role. Writable fields must be allow-listed on the server regardless of what responses show."
    },
    {
      "q": "What about nested objects in the request?",
      "a": "Nested payloads can reach related models. Validate the full shape with a schema and reject or strip unknown keys at every level."
    }
  ]
},
{
    slug: 'insecure-deserialization-javascript-nodejs-fix',
    title: 'Insecure Deserialization in JavaScript and Node.js: How to Fix It',
    metaTitle: 'Insecure Deserialization in Node.js | CheckMyAPK',
    metaDescription: 'Accepting serialized objects from users can lead to prototype pollution, code execution and auth bypass. Learn safe parsing patterns for JSON, cookies and queues in Node.js.',
    category: 'Web & API',
    owaspRef: 'OWASP A08 Software and Data Integrity Failures',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['insecure deserialization javascript', 'nodejs deserialization vulnerability', 'node serialize exploit', 'safe json parsing nodejs'],
    excerpt: 'JSON.parse is usually safe; reviving class instances, functions or signed-looking blobs from user input is where deserialization turns dangerous.',
    summaryPoints: ['Never deserialize untrusted data into live objects, functions or class instances.', 'Parse plain JSON, then validate shape, types and ranges with a schema before use.', 'If state must travel through the client, sign it and still re-check authorization on the server.'],
    sections: [
      {
        heading: 'What insecure deserialization javascript really means',
        body: ['Deserialization is turning stored or transmitted bytes back into objects your program trusts. In JavaScript the everyday case, JSON.parse, only produces plain data. Risk starts when code uses libraries that revive functions, Dates with custom logic, class instances, or Node serialization formats that can carry executable behaviour, or when parsed data is merged straight into configuration, session or user objects.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'An attacker who controls the payload can smuggle unexpected fields such as isAdmin, __proto__, constructor prototypes, or nested objects where your code expected strings. Depending on the library and sinks, results range from prototype pollution and authorization bypass to remote code execution in older node-serialize style flaws. Even without code execution, trusting a client-supplied role or price is a business-logic failure created at the deserialize step.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['Search the codebase for deserialize, unserialize, node-serialize, serialize-javascript used on input, eval-like revival, and JSON.parse results passed directly into Object.assign, lodash merge, database updates or session objects. Test endpoints with extra fields, wrong types, deeply nested objects and __proto__ keys, and confirm the server ignores or rejects them rather than storing them.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Accept only plain JSON, parse it in a try block, then validate with a schema validator such as Zod, Joi or Ajv that strips unknown keys and enforces types, lengths and enums. Build a fresh object from validated fields instead of merging input into existing objects. For cookies or tokens, use signed, expiring formats and treat every claim as a hint to re-check against the database.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'src/routes/profile.ts',
      language: 'typescript',
      before: 'const data = unserialize(req.body.payload);\nObject.assign(currentUser, data);\nawait db.users.update(currentUser);',
      after: 'const parsed = ProfileSchema.parse(JSON.parse(req.body));\n// Schema strips unknown keys; only these fields can change\nawait db.users.update(req.user.id, {\n  displayName: parsed.displayName,\n  bio: parsed.bio,\n});',
      verifyCommand: 'grep -rn "unserialize\\|deserialize" src # review every hit; send {isAdmin:true} and confirm it is ignored',
    },
    faqs: [
      { q: 'Is JSON.parse itself insecure?', a: 'No. JSON.parse produces plain data and does not execute code. Danger comes from what you do next: merging it into trusted objects or skipping validation.' },
      { q: 'Can signed cookies be trusted completely?', a: 'Signing proves the server issued the value and it was not altered, if the secret is strong. It does not prove the user is still authorized, so re-check permissions server-side.' },
      { q: 'What about message queues and cache data?', a: 'Treat queue and cache payloads as untrusted too, especially if other services or tenants can write them. Validate on consumption, not only on production.' },
    ],
  },
  {
    slug: 'regex-denial-of-service-redos-javascript-fix',
    title: 'ReDoS: Regex Denial of Service in JavaScript and How to Prevent It',
    metaTitle: 'ReDoS in JavaScript: Prevention Guide | CheckMyAPK',
    metaDescription: 'A crafted input can make a backtracking regex hang your Node.js server. Learn to spot catastrophic patterns, set limits and rewrite validators safely.',
    category: 'Web & API',
    owaspRef: 'OWASP A04 Insecure Design',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['regex denial of service', 'redos javascript', 'catastrophic backtracking regex', 'nodejs regex dos fix'],
    excerpt: 'One vulnerable regular expression plus one crafted string can pin a Node.js event loop. The fix is simpler patterns, input limits and timeouts.',
    summaryPoints: ['Nested quantifiers over overlapping character classes cause catastrophic backtracking.', 'Cap input length before regex validation and prefer linear, anchored patterns.', 'Test validators with long near-miss strings, not only valid examples.'],
    sections: [
      {
        heading: 'What regex denial of service really means',
        body: ['Regular expression denial of service, or ReDoS, happens when a regex engine tries an exponential number of ways to match a string that almost matches. JavaScript uses a backtracking engine, so patterns like (a+)+$ or (\\w+\\s?)*$ can take seconds, minutes or longer on a few dozen crafted characters. Because Node.js handles requests on a single event loop per process, one stuck regex stalls every other request.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'Attackers look for regexes applied to user input: email and URL validators, search filters, slug checks, log parsers and WAF-like rules. They send a long string that nearly matches, ending with a character that forces failure. The server burns CPU retrying combinations while legitimate users time out, and repeated requests keep the process saturated.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['Audit regexes with nested quantifiers, alternations that overlap, and unbounded .* groups. Time each validator against near-miss inputs of increasing length in a test script. If doubling input length multiplies runtime many times over, the pattern is unsafe regardless of how correct it looks for normal data.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Rewrite patterns to be anchored, specific and free of nested quantifiers; split complex validation into simple checks such as length, character allow-lists and URL parsing with the built-in URL class. Enforce a maximum input length before running any regex, and consider a linear-time engine or worker with a timeout for unavoidable complex matching on untrusted text.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'src/validate.ts',
      language: 'typescript',
      before: '// Catastrophic backtracking on near-miss input\nconst emailRe = /^([a-zA-Z0-9]+[._-]?)+@[a-z]+\\.[a-z]+$/;\nreturn emailRe.test(input);',
      after: 'if (input.length > 254) return false;\n// Simple, anchored, no nested quantifiers\nconst emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nreturn emailRe.test(input);',
      verifyCommand: 'time node -e "console.log(/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(\'a\'.repeat(5000)+\'!\'))" # should return instantly',
    },
    faqs: [
      { q: 'Are all complex regexes vulnerable?', a: 'No. Risk comes from ambiguity: multiple ways to match the same characters combined with repetition. Specific, anchored patterns with disjoint alternatives are usually fine.' },
      { q: 'Does input length limiting solve ReDoS?', a: 'It greatly reduces impact and is essential, but a short crafted string can still be slow with a bad pattern. Fix the pattern and keep the limit.' },
      { q: 'Should I use a regex timeout in Node.js?', a: 'There is no built-in per-regex timeout. Run risky matching in a worker thread you can terminate, or use a linear-time regex library for untrusted input.' },
    ],
  },
  {
    slug: 'web-cache-poisoning-deception-prevention',
    title: 'Web Cache Poisoning and Cache Deception: Prevention Guide',
    metaTitle: 'Web Cache Poisoning Prevention | CheckMyAPK',
    metaDescription: 'Unkeyed headers and cacheable private pages let attackers poison shared caches or steal account pages. Learn cache keys, Vary, and private response rules.',
    category: 'Web & API',
    owaspRef: 'OWASP A05 Security Misconfiguration',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['web cache poisoning', 'cache deception vulnerability', 'cdn cache poisoning fix', 'cache-control private authenticated'],
    excerpt: 'If a shared cache stores the wrong response under a popular URL, every visitor can receive attacker content — or another user private page.',
    summaryPoints: ['Only cache public, identical-for-everyone responses in shared caches.', 'Include every input that changes the response in the cache key, or ignore it.', 'Mark authenticated and personalized responses Cache-Control: private, no-store.'],
    sections: [
      {
        heading: 'What web cache poisoning really means',
        body: ['Web cache poisoning occurs when an attacker gets a shared cache — a CDN or reverse proxy — to store a malicious response for a URL other people request. It usually exploits unkeyed inputs: headers such as X-Forwarded-Host that change the generated page but are not part of the cache key. Cache deception is the mirror image: a private page is stored under a public-looking URL, such as adding a fake .css suffix, and later served to the attacker.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'A poisoned homepage can redirect visitors, inject script references, or serve wrong download links at CDN scale. In deception attacks, the victim visits a crafted link to their own account page with a static-looking extension; the cache stores the authenticated response and the attacker fetches it without credentials. Both attacks turn a performance layer into a distribution layer.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['Review which routes set public caching and whether responses vary by cookie, language, host header or query string. Test with two accounts and a shared cache in staging: request a private URL with a static suffix, then fetch it logged out. Also send spoofed X-Forwarded-Host and X-Original-URL headers and see whether the response, and the cached copy, change.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Default authenticated, personalized and Set-Cookie responses to private, no-store. For public pages, define the cache key explicitly, strip or ignore untrusted forwarding headers at the edge, and use Vary only for headers you truly support. Normalize URLs before caching so fake extensions cannot disguise dynamic routes.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'src/middleware/cache.ts',
      language: 'typescript',
      before: '// Every response cached publicly, including account pages\nres.setHeader(\'Cache-Control\', \'public, max-age=3600\');',
      after: 'if (req.user || res.getHeader(\'Set-Cookie\')) {\n  res.setHeader(\'Cache-Control\', \'private, no-store\');\n} else {\n  res.setHeader(\'Cache-Control\', \'public, max-age=300, s-maxage=3600\');\n}',
      verifyCommand: 'curl -sI https://yourdomain.com/account | grep -i cache-control # expect private, no-store',
    },
    faqs: [
      { q: 'Is caching authenticated pages ever safe?', a: 'Only in a private browser cache with careful directives, never in a shared CDN cache keyed only by URL. Personalized HTML should be private, no-store.' },
      { q: 'What is an unkeyed input?', a: 'Anything that changes the response but is not part of the cache key, such as a forwarded host header. Attackers vary it once and everyone gets the poisoned copy.' },
      { q: 'Does Vary: Cookie fix cache deception?', a: 'Not reliably, and it destroys cache efficiency. Correct Cache-Control on private responses and URL normalization are the dependable fixes.' },
    ],
  },
  {
    slug: 'http-request-smuggling-basics-prevention',
    title: 'HTTP Request Smuggling Basics: CL.TE, TE.CL and Prevention',
    metaTitle: 'HTTP Request Smuggling Prevention | CheckMyAPK',
    metaDescription: 'When front-end and back-end servers disagree on request length, attackers can smuggle requests past security controls. Learn the variants and safe proxy settings.',
    category: 'Web & API',
    owaspRef: 'OWASP A05 Security Misconfiguration',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['http request smuggling', 'cl.te te.cl vulnerability', 'request smuggling prevention', 'http2 downgrade smuggling'],
    excerpt: 'Request smuggling lives in the gap between two HTTP parsers. Consistent parsing, HTTP/2 end to end, and rejecting ambiguous requests close it.',
    summaryPoints: ['Smuggling exploits disagreement over Content-Length versus Transfer-Encoding.', 'Reject requests with both headers, duplicate lengths or obfuscated encoding.', 'Keep proxy and origin on maintained software and avoid HTTP downgrading where possible.'],
    sections: [
      {
        heading: 'What http request smuggling really means',
        body: ['HTTP request smuggling happens when a front-end server and a back-end server disagree about where one request ends and the next begins. In CL.TE, the front end uses Content-Length while the back end uses Transfer-Encoding; in TE.CL the reverse. The leftover bytes of the attacker request are treated as the start of the next request on a reused connection.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'A smuggled request can bypass front-end access controls, poison a shared cache, capture the next user request including headers, or queue a response that is delivered to a victim. Because connections are pooled, one crafted request can affect users who never interacted with the attacker. Modern variants also abuse HTTP/2 to HTTP/1.1 downgrading at the edge.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['Inventory every proxy, load balancer and CDN hop and confirm each rejects ambiguous requests: both Content-Length and Transfer-Encoding, duplicate Content-Length with different values, spaces or vertical bars in header names, and chunk extensions handled inconsistently. Use vendor guidance and safe detection tooling in staging rather than experimenting on production connections shared with users.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Prefer HTTP/2 end to end so there is no ambiguous length framing. Where HTTP/1.1 remains, normalize requests at the edge, reject duplicates and obfuscations, disable connection reuse between untrusted front ends and origins if your stack cannot guarantee consistent parsing, and keep all HTTP parsers patched. Treat parser disagreement as a configuration bug, not an application bug.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'nginx.conf',
      language: 'nginx',
      before: '# Ambiguous requests forwarded as-is to the origin\nlocation / {\n  proxy_pass http://origin;\n  proxy_http_version 1.1;\n}',
      after: '# Reject ambiguous framing at the edge; keep parsers updated\nlocation / {\n  if ($http_transfer_encoding ~* "chunked") {\n    # Only allow when no Content-Length is present (enforce in WAF/edge rules)\n  }\n  proxy_pass http://origin;\n  proxy_http_version 1.1;\n  proxy_set_header Connection "";\n}',
      verifyCommand: 'Review edge logs for requests containing both Content-Length and Transfer-Encoding; they should be rejected with 400',
    },
    faqs: [
      { q: 'Can my application code fix request smuggling alone?', a: 'Usually not. It is a parser and proxy configuration issue. Application teams fix it by choosing consistent edge settings and rejecting ambiguous requests before the origin.' },
      { q: 'Is HTTP/2 immune?', a: 'Native HTTP/2 framing removes the classic ambiguity, but downgrading HTTP/2 to HTTP/1.1 at the edge reintroduces risk if headers are translated carelessly.' },
      { q: 'Should I test smuggling on production?', a: 'No. Smuggled requests can affect real users sharing connections. Test in staging with the same proxy chain, or use vendor-safe detection methods.' },
    ],
  },
  {
    slug: 'cors-preflight-wildcard-credentials-fix',
    title: 'CORS Preflight, Wildcards and Credentials: The Safe Configuration',
    metaTitle: 'CORS Wildcard and Credentials Fix | CheckMyAPK',
    metaDescription: 'Access-Control-Allow-Origin * cannot be used with credentials, and reflecting any origin is worse. Learn exact-origin CORS, preflight caching and Vary headers.',
    category: 'Web & API',
    owaspRef: 'OWASP A05 Security Misconfiguration',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['cors wildcard credentials', 'access-control-allow-origin * credentials', 'cors preflight fix', 'reflect origin cors vulnerability'],
    excerpt: 'CORS is not authentication, but a sloppy policy lets any website read your API responses with the victim cookies attached.',
    summaryPoints: ['Never combine wildcard origin with credentials; browsers block it for a reason.', 'Reflect only exact origins from an allow-list, and send Vary: Origin.', 'Preflight approval is not authorization; still authenticate every request.'],
    sections: [
      {
        heading: 'What cors wildcard credentials really means',
        body: ['Cross-Origin Resource Sharing tells browsers whether JavaScript from one origin may read responses from another. Simple requests go straight through; requests with custom headers or JSON bodies trigger a preflight OPTIONS request first. The dangerous configurations are reflecting any Origin back with Access-Control-Allow-Credentials: true, or trying to pair a wildcard origin with credentialed requests.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'With reflected origins and credentials allowed, any malicious website can call your API using a logged-in victim browser and read the responses: account data, tokens in JSON, or admin endpoints that rely on cookies. The victim only has to visit the attacker page. Wildcard policies without credentials still expose public-but-sensitive data to every site and scraper.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['Send requests with several Origin values — your real frontend, an evil origin, null, and a subdomain lookalike — and inspect Access-Control-Allow-Origin and Allow-Credentials on both preflight and actual responses. Confirm evil origins receive no allow header, and that responses include Vary: Origin so caches do not mix policies between origins.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Maintain an exact allow-list of frontend origins, compare the full scheme and host, and only then reflect that origin with credentials if needed. Limit allowed methods and headers to what the API uses, set a modest preflight max-age, and keep authentication and CSRF defenses independent of CORS, because non-browser clients ignore CORS entirely.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'src/middleware/cors.ts',
      language: 'typescript',
      before: '// Reflects every origin with credentials: any site can read the API\nres.setHeader(\'Access-Control-Allow-Origin\', req.headers.origin || \'*\');\nres.setHeader(\'Access-Control-Allow-Credentials\', \'true\');',
      after: 'const ALLOWED = new Set([\'https://app.yourdomain.com\']);\nconst origin = req.headers.origin;\nif (origin && ALLOWED.has(origin)) {\n  res.setHeader(\'Access-Control-Allow-Origin\', origin);\n  res.setHeader(\'Access-Control-Allow-Credentials\', \'true\');\n  res.setHeader(\'Vary\', \'Origin\');\n}',
      verifyCommand: 'curl -sI -H "Origin: https://evil.example" https://api.yourdomain.com/me | grep -i access-control # expect no allow-origin',
    },
    faqs: [
      { q: 'Does CORS protect my API from attackers?', a: 'No. CORS only controls what browsers let JavaScript read. Attackers using curl ignore it, so authentication, authorization and rate limiting still matter.' },
      { q: 'Can I use * for a public API?', a: 'Yes, for truly public, non-credentialed data. The moment responses are personalized or cookie-authenticated, use an exact origin allow-list.' },
      { q: 'Why do I need Vary: Origin?', a: 'Without it, a shared cache may serve a response approved for one origin to a different origin. Vary tells caches the policy depends on the Origin header.' },
    ],
  },
  {
    slug: 'x-content-type-options-nosniff-mime-sniffing',
    title: 'X-Content-Type-Options nosniff: Stop MIME Sniffing Attacks',
    metaTitle: 'X-Content-Type-Options nosniff Guide | CheckMyAPK',
    metaDescription: 'Without nosniff, browsers may guess uploaded files or API responses are HTML and execute them. Learn correct Content-Type handling for uploads and downloads.',
    category: 'Web & API',
    owaspRef: 'OWASP A05 Security Misconfiguration',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['x-content-type-options nosniff', 'mime sniffing attack', 'content type sniffing fix', 'nosniff header security'],
    excerpt: 'One missing header lets a browser reinterpret a text file or upload as HTML. nosniff plus correct Content-Type closes the gap.',
    summaryPoints: ['Send X-Content-Type-Options: nosniff on every response.', 'Serve user uploads with safe types and Content-Disposition where needed.', 'Never let user input choose the Content-Type of a response.'],
    sections: [
      {
        heading: 'What x-content-type-options nosniff really means',
        body: ['MIME sniffing is a browser feature that guesses a resource type from its content when the declared Content-Type seems wrong. It was meant for compatibility, but it means a file served as text/plain or an image can be interpreted as HTML if it contains markup. The X-Content-Type-Options: nosniff header instructs browsers to trust the declared type and block mismatched scripts and styles.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'The classic path is file upload: an attacker uploads an HTML or SVG file with script, the server stores it and serves it from your domain, and sniffing or a wrong type lets it execute in your origin, stealing session data or performing actions as viewers. API responses reflected into pages can be sniffed the same way when types are missing or generic.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['Inspect response headers for pages, APIs, downloads and uploaded files. Confirm nosniff is present everywhere, uploads are served with an explicit safe type or as attachments, and SVG uploads are sanitized or served from a separate sandbox domain. Test an upload containing HTML markup and confirm the browser downloads or displays it as inert text.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Add nosniff globally in your framework or reverse proxy, set accurate Content-Type values, and for user files add Content-Disposition: attachment unless inline display is required. Validate uploads by content, not only extension, and consider a separate user-content domain so even a successful upload cannot run in your main origin.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'src/middleware/headers.ts',
      language: 'typescript',
      before: '// No nosniff; uploads served with guessed types\nres.sendFile(uploadPath);',
      after: 'res.setHeader(\'X-Content-Type-Options\', \'nosniff\');\nres.setHeader(\'Content-Type\', \'application/octet-stream\');\nres.setHeader(\'Content-Disposition\', \'attachment; filename="download"\');\nres.sendFile(uploadPath);',
      verifyCommand: 'curl -sI https://yourdomain.com/ | grep -i x-content-type-options # expect nosniff',
    },
    faqs: [
      { q: 'Does nosniff break anything?', a: 'It can block scripts or styles served with wrong types, which is the point. Fix the server to send text/javascript and text/css correctly and nothing breaks.' },
      { q: 'Are SVG uploads safe with nosniff?', a: 'SVG can contain script when served as image/svg+xml and opened directly. Sanitize SVGs or serve user uploads from a separate domain with a restrictive CSP.' },
      { q: 'Should APIs send nosniff too?', a: 'Yes. JSON responses should be application/json with nosniff so browsers never reinterpret them as HTML.' },
    ],
  },
  {
    slug: 'referrer-policy-privacy-security-guide',
    title: 'Referrer-Policy: Stop Leaking URLs, Tokens and Search Terms',
    metaTitle: 'Referrer-Policy Privacy and Security Guide | CheckMyAPK',
    metaDescription: 'The Referer header can leak private paths and reset tokens to third parties. Choose strict-origin-when-cross-origin or stricter and audit outbound links.',
    category: 'Web & API',
    owaspRef: 'OWASP A05 Security Misconfiguration',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['referrer-policy header', 'referer leak token', 'strict-origin-when-cross-origin', 'referrer policy best practice'],
    excerpt: 'Every outbound click can carry your full URL to another site. A one-line Referrer-Policy decides how much of it travels.',
    summaryPoints: ['Full URLs can contain reset tokens, invite codes and private paths.', 'strict-origin-when-cross-origin is a sensible default for most sites.', 'Use no-referrer or rel=noreferrer for especially sensitive pages and links.'],
    sections: [
      {
        heading: 'What referrer-policy header really means',
        body: ['When a browser follows a link or loads a subresource, it may send a Referer header containing the URL of the current page. Modern defaults limit cross-origin leakage to the origin, but older settings, meta tags or explicit policies can send the full path and query string. If your URLs contain password-reset tokens, magic links, search terms or internal identifiers, that header becomes a leak channel.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'Third-party analytics, ads, fonts and outbound destinations receive referrer data in server logs. A reset link opened and then followed by a click to an external site can hand the token to that site, where anyone with log access could replay it before expiry. Even without tokens, private paths reveal internal structure, customer IDs and unlisted content locations.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['List pages whose URLs contain secrets or personal data, then inspect the Referrer-Policy header and any meta referrer tags. Click outbound links from those pages in a test browser and observe the Referer sent. Also check whether tokens in URLs are single-use and short-lived, because policy headers are defense in depth, not a substitute.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Set Referrer-Policy: strict-origin-when-cross-origin globally, or no-referrer for admin, account and token pages. Add rel="noreferrer noopener" to user-generated external links. Better still, move secrets out of URLs where possible, expire links quickly, and invalidate them after first use.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'src/middleware/headers.ts',
      language: 'typescript',
      before: '// No policy: full URL may leak cross-origin on some setups\napp.use(express.static(\'public\'));',
      after: 'app.use((req, res, next) => {\n  res.setHeader(\'Referrer-Policy\', \'strict-origin-when-cross-origin\');\n  next();\n});',
      verifyCommand: 'curl -sI https://yourdomain.com/ | grep -i referrer-policy # expect strict-origin-when-cross-origin',
    },
    faqs: [
      { q: 'Will a strict policy break analytics?', a: 'You lose full referring paths cross-origin, but origin-level attribution remains. Most analytics setups work fine with strict-origin-when-cross-origin.' },
      { q: 'What is the difference between no-referrer and same-origin?', a: 'no-referrer sends nothing anywhere. same-origin sends the full URL only to your own origin and nothing cross-origin, useful for internal navigation analytics.' },
      { q: 'Do I still need short-lived reset tokens?', a: 'Yes. Referrer policy reduces one leak path; tokens also leak through logs, screenshots and browser history. Short expiry and single use remain essential.' },
    ],
  },
  {
    slug: 'permissions-policy-browser-features-security',
    title: 'Permissions-Policy: Disable Camera, Mic and Location You Do Not Use',
    metaTitle: 'Permissions-Policy Header Guide | CheckMyAPK',
    metaDescription: 'Permissions-Policy lets your site switch off powerful browser features for itself and iframes. Learn a safe default policy and per-feature allow-lists.',
    category: 'Web & API',
    owaspRef: 'OWASP A05 Security Misconfiguration',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['permissions-policy header', 'disable camera microphone website', 'feature policy security', 'permissions policy iframe'],
    excerpt: 'If your site never uses the camera, microphone or geolocation, say so in a header — then injected or embedded content cannot ask either.',
    summaryPoints: ['Permissions-Policy controls powerful features for your pages and iframes.', 'Disable features you do not use; allow-list origins for features you embed.', 'It complements CSP and sandboxing, especially around third-party iframes.'],
    sections: [
      {
        heading: 'What permissions-policy header really means',
        body: ['Permissions-Policy, formerly Feature-Policy, is a response header that enables or disables browser features such as camera, microphone, geolocation, payment, USB and autoplay. Policies apply to your own document and, by default, restrict embedded iframes unless you delegate specific features to specific origins. It turns implicit browser capability into an explicit allow-list.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'Without a policy, injected script or a compromised third-party iframe may prompt users for camera, microphone or location in your site name, enabling convincing phishing and privacy abuse. Even honest embeds often request more capability than they need. A restrictive policy ensures a content bug cannot suddenly become a sensor-access bug.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['Inventory features your product genuinely uses, including in embedded video, maps, payment and support widgets. Inspect current headers, then test key flows with a restrictive policy in staging and watch console violations. Pay special attention to iframes, which need explicit allow attributes matching your header policy.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Start from a deny-most baseline and open only what product flows require, scoped to self or named origins. Review the policy whenever a new embed is added, and keep it in the same header middleware as CSP so security headers ship together and are covered by tests.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'src/middleware/headers.ts',
      language: 'typescript',
      before: '// No policy: any embed may request powerful features\napp.use(express.static(\'public\'));',
      after: 'app.use((req, res, next) => {\n  res.setHeader(\'Permissions-Policy\',\n    \'camera=(), microphone=(), geolocation=(), payment=(self), usb=(), interest-cohort=()\');\n  next();\n});',
      verifyCommand: 'curl -sI https://yourdomain.com/ | grep -i permissions-policy # expect restrictive feature list',
    },
    faqs: [
      { q: 'Will Permissions-Policy break embedded videos?', a: 'Only if you disable features the embed needs, such as autoplay or fullscreen. Allow those features for the specific embed origin and test the flow.' },
      { q: 'How is this different from browser permission prompts?', a: 'The header decides whether a feature may be requested at all. If policy allows it, the user still sees the normal browser prompt before access is granted.' },
      { q: 'Should every site send Permissions-Policy?', a: 'Yes. Even a simple marketing site benefits from disabling camera, microphone and location it never uses.' },
    ],
  },
  {
    slug: 'service-worker-security-cache-poisoning',
    title: 'Service Worker Security: Cache Poisoning, Scope and Update Risks',
    metaTitle: 'Service Worker Security Guide | CheckMyAPK',
    metaDescription: 'A service worker controls every request in its scope. Learn safe caching strategies, scope limits, update handling and why auth responses must stay out of cache.',
    category: 'Web & API',
    owaspRef: 'OWASP A05 Security Misconfiguration',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['service worker security', 'service worker cache poisoning', 'pwa security best practices', 'service worker scope'],
    excerpt: 'A service worker is a programmable proxy inside the browser. Cache the wrong response once and users may keep receiving it long after you fix the server.',
    summaryPoints: ['Only register service workers from your own origin over HTTPS, with the narrowest scope.', 'Never cache authenticated API responses or personalized HTML in shared cache storage.', 'Version caches, clean old ones on activate, and plan an emergency update path.'],
    sections: [
      {
        heading: 'What service worker security really means',
        body: ['Service workers intercept network requests for pages in their scope, decide what to cache, and can serve content offline. That power makes them part of your security boundary: a poisoned or stale cache can keep serving old JavaScript, wrong account data or attacker-influenced responses after the server is fixed. Scope is determined by the worker script location, so a worker at the root controls the whole origin.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'If an attacker can influence a cached response — through an XSS bug, a compromised dependency, or caching an error or personalized page under a shared key — the worker may replay it to the same user repeatedly. Caching authenticated API data risks leaking it to the next user of a shared device. A worker that never updates can also pin users to a vulnerable app version indefinitely.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['List every cache your worker writes, what keys it uses, and whether responses vary by user. Test logout and account switching on a shared browser profile, deploy a changed worker and confirm clients update, and verify the worker script itself is served with no-cache or short cache headers so updates are discovered promptly.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Cache only static, versioned assets and truly public pages. Use network-first for HTML and APIs, cache-first only for hashed assets, and delete old caches during activation. Keep scope as narrow as the product allows, serve the worker from your own origin, and include a kill-switch worker you can deploy if a bad version ships.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'public/sw.js',
      language: 'javascript',
      before: '// Caches everything, including authenticated API data\nself.addEventListener(\'fetch\', (e) => {\n  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));\n});',
      after: 'const CACHE = \'static-v3\';\nself.addEventListener(\'fetch\', (e) => {\n  const url = new URL(e.request.url);\n  if (url.pathname.startsWith(\'/api/\')) return; // never cache API/auth\n  if (e.request.mode === \'navigate\') {\n    e.respondWith(fetch(e.request).catch(() => caches.match(\'/offline.html\')));\n    return;\n  }\n  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));\n});',
      verifyCommand: 'In DevTools Application tab, confirm Cache Storage contains no /api/ or account responses after login and logout',
    },
    faqs: [
      { q: 'Can a service worker be registered by another site?', a: 'No. Workers are same-origin and require HTTPS or localhost. Risk comes from your own worker caching the wrong things or from script injection in your origin.' },
      { q: 'How do I force-update a bad service worker?', a: 'Deploy a changed worker script; browsers check on navigation. A kill-switch worker that clears caches and unregisters itself is the emergency option.' },
      { q: 'Should HTML be cached for offline use?', a: 'Only a generic offline fallback page. Personalized HTML should be network-first so users never see stale or another account content.' },
    ],
  },
  {
    slug: 'localstorage-vs-cookies-token-storage-xss',
    title: 'localStorage vs Cookies for Token Storage: The XSS Trade-off',
    metaTitle: 'localStorage vs Cookies for Tokens | CheckMyAPK',
    metaDescription: 'Tokens in localStorage are readable by any XSS payload; HttpOnly cookies are not, but need CSRF defense. Compare storage options for SPAs and APIs.',
    category: 'Web & API',
    owaspRef: 'OWASP A07 Identification and Authentication Failures',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    keywords: ['localstorage vs cookies token storage', 'where to store jwt frontend', 'httponly cookie vs localstorage', 'xss token theft spa'],
    excerpt: 'Where you store the session token decides what an XSS bug can steal. HttpOnly cookies keep tokens away from JavaScript; localStorage hands them over.',
    summaryPoints: ['Any script in your origin can read localStorage, including injected script.', 'HttpOnly, Secure, SameSite cookies hide tokens from JavaScript but require CSRF thinking.', 'Short-lived access tokens plus rotating refresh tokens limit damage either way.'],
    sections: [
      {
        heading: 'What localstorage vs cookies token storage really means',
        body: ['Single-page apps often store JWTs in localStorage because it is easy to attach an Authorization header. The trade-off is stark: localStorage is readable by every script running in your origin, so one XSS flaw, one compromised dependency or one malicious tag-manager snippet can exfiltrate long-lived tokens. Cookies marked HttpOnly cannot be read by JavaScript at all; the browser attaches them automatically.', 'The important detail is that this is usually a configuration and design problem, not a single line of obviously bad code. Teams copy a working snippet, a framework default, or an old tutorial, and the risky behaviour ships quietly because normal users never notice it. Security review has to look at what an attacker can force the system to do, not only at what the happy path does. That is why the topic matters even for small products: the vulnerable surface is often a header, a parser, a cache rule or a storage choice that sits in front of every request.', 'Token theft from localStorage is silent and durable: the attacker replays the token from anywhere until it expires or is revoked. Cookie-based sessions shift the risk to CSRF, where the browser helpfully sends cookies on forged cross-site requests — which is why SameSite attributes and anti-CSRF tokens exist. Neither storage choice fixes XSS itself; they change what XSS can reach.'],
      },
      {
        heading: 'How to check your own site or app',
        body: ['Search your frontend for localStorage and sessionStorage token keys, check token lifetimes, and confirm whether refresh tokens rotate and are revoked on logout. Inspect session cookies for HttpOnly, Secure and SameSite. Then assume an XSS exists and ask what the payload could read or do in each design.', 'Work in staging first when a test could affect shared state, other users, or production caches and connections. Capture evidence as you go: the exact request, the response headers, the account or origin used, and whether the behaviour survives logout, cache expiry and a fresh browser profile. A finding you cannot reproduce is hard to fix and easy to regress. Compare the result with what your framework documentation says should happen, because many of these flaws are really mismatches between two components that each look correct in isolation.', 'Also check the deployed artifact, not only source code. Environment variables, CDN rules, reverse-proxy settings and build-time inlining can all change the behaviour users actually receive. A clean repository with a risky edge configuration is still a risky product.'],
        bullets: ['Reproduce with a second account, origin or browser profile where relevant.', 'Record headers and status codes before and after the fix.', 'Add the check to CI or a release checklist so it cannot silently return.'],
      },
      {
        heading: 'The fix, step by step',
        body: ['Prefer server-set HttpOnly, Secure, SameSite=Lax or Strict session cookies for browser apps, with CSRF tokens for state-changing requests when SameSite alone is not enough. If bearer tokens are unavoidable, keep access tokens short-lived and in memory, rotate refresh tokens with reuse detection, and invest in CSP and dependency hygiene to prevent XSS in the first place.', 'Apply the smallest change that removes the risky behaviour, then re-run the same test that reproduced it. Avoid broad rewrites during a security fix: they make review harder and can introduce new holes. If a third-party library or platform default is responsible, upgrade or reconfigure it rather than wrapping it in fragile workarounds. Where a feature genuinely needs the risky capability, scope it as narrowly as possible — one origin, one route, one permission, one short-lived token — and document why.', 'After deploying, run a free scan on CheckMyAPK to verify the live site or app from the outside; Free = 1 app or website, which is enough to confirm the fix reached production and did not break the public surface.'],
      },
      {
        heading: 'Common mistakes and rollout advice',
        body: ['The most common mistake is fixing the visible symptom while leaving the underlying trust decision unchanged: blocking one payload, one header value or one route while the same pattern exists elsewhere. Search the whole codebase and configuration for siblings of the flaw before closing the ticket. The second mistake is shipping without a rollback or monitoring plan; security headers, cache rules and auth storage changes can break logins, embeds or offline behaviour if rolled out blind.', 'Roll out behind a flag or in report-only mode where the technology supports it, watch error rates and support reports, and keep the previous configuration ready to restore. Tell support what changed in plain language so user reports can be matched to the release. Finally, write the decision down where the next developer will see it — in the header middleware, the auth module, or the runbook — because most of these vulnerabilities return through a well-meaning refactor, not through malice.'],
      },
    ],
    codeDiff: {
      filename: 'src/auth/session.ts',
      language: 'typescript',
      before: '// Long-lived token readable by any injected script\nlocalStorage.setItem(\'access_token\', token);\nlocalStorage.setItem(\'refresh_token\', refreshToken);',
      after: '// Server sets: Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax\n// Frontend keeps no token in web storage; requests send cookies\nawait fetch(\'/api/me\', { credentials: \'include\' });',
      verifyCommand: 'In DevTools, confirm no tokens in localStorage and session cookie shows HttpOnly, Secure and SameSite',
    },
    faqs: [
      { q: 'Is sessionStorage safer than localStorage?', a: 'Only slightly: it clears when the tab closes, but any XSS payload in the tab can still read it. It is not a security boundary.' },
      { q: 'Do HttpOnly cookies prevent XSS damage completely?', a: 'No. Injected script can still make authenticated requests from the victim browser. It just cannot steal the token for later use elsewhere.' },
      { q: 'What if my API is used by mobile apps too?', a: 'Mobile apps can use secure platform storage and bearer tokens, while the web app uses cookies. The same API can support both authentication methods.' },
    ],
  }
];
