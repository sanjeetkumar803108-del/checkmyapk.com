import type { BlogPost } from './blogPostsApk';

export const MEDICAL200_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "jwt-authentication-security-best-practices",
    "title": "JWT Authentication Security: Best Practices for Developers",
    "metaTitle": "JWT Authentication Security: Best Practices for Developers | CheckMyAPK",
    "metaDescription": "Learn JWT security best practices: signing, expiry, storage, claims validation, and common mistakes that expose APIs to token forgery.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "6 min read",
    "keywords": [
      "jwt security best practices",
      "jwt authentication",
      "json web token security",
      "secure jwt implementation"
    ],
    "excerpt": "JSON Web Tokens are convenient, but small implementation mistakes can turn them into a way to forge identities. This guide covers the checks that matter most.",
    "summaryPoints": [
      "A secure JWT setup depends on strong signing, strict validation, short lifetimes, and careful storage.",
      "This article explains each control, shows a verification example, and lists mistakes to avoid in production APIs."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "JSON Web Tokens, usually called JWTs, are a compact way to carry signed claims between a client and a server. A typical token has three parts separated by dots: a header, a payload, and a signature. The header describes the signing algorithm, the payload contains claims such as the subject, issuer, audience, and expiry time, and the signature lets the server check that the first two parts were not changed after signing. It is important to understand what a JWT does not do. Signing is not encryption. Anyone who obtains a token can usually decode the header and payload and read the claims inside. For that reason, passwords, private keys, full payment details, and other secrets should never be placed in a JWT payload.",
          "#### Choose a strong signing method and protect the key The first decision is how tokens are signed. Symmetric algorithms such as HS256 use the same secret to sign and verify. That can work when one trusted service both issues and verifies tokens, but every verifier then holds a secret that could also create new tokens. Asymmetric algorithms such as RS256 or ES256 use a private key for signing and a public key for verification. This is often a better fit when several services, gateways, or third parties need to verify tokens without being able to issue them. Whichever family you choose, generate keys with a proper random source, store private material in a secrets manager or protected configuration, and plan rotation before you need it in an emergency. A key identifier, usually the kid header, helps verifiers select the correct public key during rotation.",
          "Never accept a token simply because it looks well formed. The server must verify the signature with an algorithm it explicitly allows. Historical JWT libraries had flaws around algorithm confusion, including accepting none or treating an RSA public key as an HMAC secret. Modern libraries are safer when configured correctly, but the application still has to pin the expected algorithm instead of trusting whatever the token header requests. If your identity provider issues RS256 tokens, your API should accept RS256 and reject HS256 for those tokens. That one configuration choice prevents a whole class of downgrade and confusion attacks.",
          "#### Validate claims, not just the signature A valid signature only proves that a trusted issuer created the token and that it was not modified. It does not prove the token was meant for your API, that it is still current, or that the subject should be allowed to perform the requested action. After signature verification, validate the standard claims. Check exp so expired tokens are rejected, and consider nbf if tokens should not be used before a certain time. Check iss against the exact issuer you trust, and check aud against your API or service identifier. Use the sub claim as the stable user or client identifier, and do not trust a user ID supplied separately in the request body when it conflicts with the token subject.",
          "Authorization is a separate step. A token may prove who the caller is while still lacking permission for an admin endpoint, another tenant's data, or a billing action. Keep role or scope claims small and meaningful, and re-check sensitive permissions on the server. If a user's access is removed, a long-lived token containing an old admin role can remain dangerous until it expires. Short access-token lifetimes reduce that window. For higher-risk actions, require fresh authentication or check current account state rather than relying only on claims issued earlier.",
          "#### Keep lifetimes short and handle refresh tokens carefully Access tokens should usually live for minutes, not days. The exact lifetime depends on the product, but shorter is safer because a stolen bearer token can be replayed until it expires or is revoked. Refresh tokens solve the usability problem by letting a client obtain a new access token without asking the user to sign in again. They are also more powerful, so they need stronger handling. Store refresh tokens server-side in hashed form where possible, rotate them on each use, and detect reuse of an old refresh token as a possible sign of theft. When reuse is detected, revoke the token family and require the user to authenticate again.",
          "Revocation deserves a plan before launch. Pure stateless JWT verification cannot instantly invalidate a token unless the server also checks a denylist, a token version, or session state. You do not need to check a database on every request for every product, but you should know the trade-off. For logout, password change, account disablement, and suspected compromise, decide how quickly access must stop. A common pattern is a short access token plus server-side refresh-token revocation. Another is a per-user token version claim that is incremented when sessions must be invalidated.",
          "#### Store tokens where your threat model allows Browser storage is a frequent source of debate. Tokens in localStorage are easy for JavaScript to use, but any successful cross-site scripting flaw can read them. HttpOnly cookies are not readable by page JavaScript, which reduces token theft through XSS, but cookie-based authentication then needs CSRF protection, correct SameSite settings, and the Secure attribute. There is no storage choice that removes the need to prevent XSS and CSRF. For many web applications, a secure, HttpOnly, SameSite cookie with CSRF defenses is a sound default. For native mobile apps, use the platform's protected storage rather than plain files or preferences. In all cases, send tokens only over HTTPS and never put them in URLs, where they can leak through logs, browser history, and referrer headers.",
          "The example below shows the shape of strict verification in Node.js. The important parts are the explicit algorithm list, issuer, and audience. In real code, the key should come from your identity provider's published keys or your protected configuration, and errors should return a generic authentication failure to the client while detailed reasons are logged safely on the server.",
          "#### Avoid common JWT mistakes Do not invent your own token format or signing code. Use a maintained library and keep it updated. Do not accept tokens from multiple issuers unless each issuer, key set, and audience is deliberately configured. Do not log full tokens, because logs become a collection of live credentials. Do not put authorization decisions entirely in the client; hiding a button is not access control. Finally, test negative cases: expired tokens, wrong audience, wrong issuer, modified payload, wrong algorithm, and tokens signed with an unknown key should all fail. Those tests are as important as the happy path because attackers will send exactly those malformed requests."
        ],
        "bullets": [
          "Use a strong signing algorithm and protect private keys or secrets.",
          "Pin allowed algorithms and verify issuer, audience, and expiry.",
          "Keep access tokens short-lived and rotate refresh tokens.",
          "Store browser tokens with XSS and CSRF risks in mind.",
          "Plan revocation for logout, password change, and compromise.",
          "Never place secrets or sensitive personal data in the payload."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Before you ship your next API release, run a free CheckMyAPK scan of your website or API surface to spot exposed keys, risky headers, and common configuration issues. The Free plan includes 1 app or website slot, so you can start with your most important project."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "import jwt from \"jsonwebtoken\";\n\nfunction verifyAccessToken(token, publicKey) {\n  return jwt.verify(token, publicKey, {\n    algorithms: [\"RS256\"],\n    issuer: \"https://auth.example.com\",\n    audience: \"api.example.com\",\n    clockTolerance: 30\n  });\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is a JWT encrypted by default?",
        "a": "No. A signed JWT is encoded and tamper-evident, not confidential. Anyone holding it can normally read the header and payload, so sensitive data should stay out of the claims."
      },
      {
        "q": "How long should a JWT access token last?",
        "a": "It depends on risk and usability, but minutes rather than days is a common starting point for access tokens. Longer sessions are usually handled with carefully rotated refresh tokens."
      },
      {
        "q": "Can a JWT be revoked before it expires?",
        "a": "Not by signature verification alone. Revocation needs server-side state such as a denylist, token version, session check, or short lifetimes combined with refresh-token revocation."
      }
    ]
  },
  {
    "slug": "oauth-2-pkce-explained",
    "title": "OAuth 2.0 PKCE Explained: How It Protects Authorization Codes",
    "metaTitle": "OAuth 2.0 PKCE Explained: How It Protects Authorization Codes | CheckMyAPK",
    "metaDescription": "OAuth PKCE explained in plain language: code verifier, code challenge, the full flow, and why public clients should always use it.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "oauth pkce",
      "pkce flow",
      "oauth authorization code",
      "code verifier code challenge"
    ],
    "excerpt": "PKCE stops an intercepted OAuth authorization code from being exchanged by someone else. Here is how the verifier and challenge work together.",
    "summaryPoints": [
      "PKCE binds an authorization code to the client instance that started the login flow.",
      "This article walks through the flow step by step, explains where it is required, and shows how to generate a verifier and challenge correctly."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "OAuth 2.0 lets an application obtain limited access to a user's account without handling the user's password. In the authorization code flow, the user signs in at the authorization server, approves the request, and the application receives a short-lived code. The application then exchanges that code at the token endpoint for an access token. This design keeps tokens out of the browser redirect, but it raises a question: what if someone intercepts the code before the real application exchanges it? For confidential clients, a client secret helps prove that the exchange request comes from the registered application. Public clients, such as mobile apps and browser-based single-page applications, cannot reliably keep a secret because their code is distributed to users. PKCE was created to close that gap.",
          "PKCE stands for Proof Key for Code Exchange, and it is pronounced \"pixy\". The idea is simple. Before starting the flow, the client creates a secret random value called the code verifier. It derives a code challenge from that verifier and sends only the challenge with the authorization request. Later, when exchanging the code, the client sends the original verifier. The authorization server hashes the verifier, compares it with the challenge it stored for that code, and issues tokens only if they match. An attacker who steals the code but does not know the verifier cannot complete the exchange.",
          "#### The PKCE flow step by step First, the client generates a high-entropy code verifier. The specification allows a length between 43 and 128 characters using unreserved URI characters. In practice, generating 32 or more random bytes and encoding them in base64url produces a suitable verifier. Second, the client creates the code challenge. With the S256 method, the challenge is the base64url encoding of the SHA-256 hash of the verifier. Third, the client sends the user to the authorization endpoint with parameters such as response_type=code, client_id, redirect_uri, scope, state, code_challenge, and code_challenge_method=S256. The state value is separate from PKCE and helps protect against cross-site request forgery on the redirect.",
          "Fourth, after the user authenticates and consents, the authorization server redirects back with a code and the same state. The client checks that state matches the value it sent. Fifth, the client posts the code to the token endpoint together with the original code_verifier, the same redirect_uri, and its client identifier. The server verifies that the code is valid, unexpired, unused, issued to that client, and bound to the stored challenge. It hashes the verifier and compares the result. Only then does it return tokens. If any check fails, the exchange must fail, and the code should not remain usable for repeated guessing.",
          "#### Why S256 matters PKCE defines two challenge methods: plain and S256. With plain, the challenge is the verifier itself, which means anyone who sees the authorization request also learns the secret needed at exchange time. That defeats much of the purpose when the request can be observed. S256 sends only a hash, so observing the challenge does not reveal the verifier. Modern guidance is to use S256 and to require it where possible. If a client or library defaults to plain, change the configuration. Authorization servers should also reject missing PKCE parameters for public clients and, increasingly, for all authorization code flows.",
          "PKCE is now recommended broadly, not only for mobile apps. Current OAuth security best practice treats PKCE as a general protection for the authorization code flow. Confidential server-side web applications still use their client secret or another client authentication method, and PKCE adds protection against code injection and interception. In other words, PKCE does not replace client authentication where a secret can be kept; it complements it. It also does not replace exact redirect URI matching. The authorization server must compare redirect URIs strictly, because an open redirect can send codes to an attacker-controlled location.",
          "#### Generating a verifier and challenge Use a cryptographically secure random generator, never Math.random, timestamps, or a value derived from the user ID. Generate a fresh verifier for each authorization request and keep it only for the duration of that flow. In a browser application, session storage is a common temporary place, but the verifier should be removed after the exchange. In a mobile app, keep it in memory or protected storage while the system browser handles sign-in. The example below uses the Web Crypto API to create a verifier and an S256 challenge. The same logic applies in other languages: random bytes, base64url encoding without padding, SHA-256 for the challenge, and base64url encoding again.",
          "#### What PKCE does not solve PKCE protects the code exchange. It does not make a malicious application trustworthy, and it does not stop phishing if a user is tricked into approving access on a look-alike site. It does not secure tokens after they are issued, so access tokens still need safe storage, short lifetimes, and transport over HTTPS. It also does not replace scope design. Request only the scopes the application needs, because a token with broad permissions causes more damage if it is stolen. For refresh tokens in public clients, rotation and reuse detection are important companion controls.",
          "Implementation mistakes are usually quiet ones. A library may silently fall back to no PKCE if configuration is missing. A mobile app may use an embedded web view instead of the system browser, weakening the user's ability to verify the sign-in page. A server may accept a code more than once or keep codes valid for too long. Authorization codes should be single-use and short-lived, and the token endpoint should bind each code to the client, redirect URI, user, and challenge from the original request. Test the failure cases: wrong verifier, missing verifier, reused code, mismatched redirect URI, and plain challenge where S256 is required. All of them should be rejected."
        ],
        "bullets": [
          "Generate a fresh, high-entropy verifier for every flow.",
          "Always use the S256 challenge method.",
          "Keep exact redirect URI matching and check state.",
          "Make codes single-use and short-lived on the server.",
          "Request narrow scopes and protect issued tokens after login.",
          "Use the system browser for native app sign-in."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Building an app that signs users in with OAuth? Run a free CheckMyAPK scan to check your app or website surface for leaked keys and risky configuration before release. The Free plan gives you 1 app or website slot to get started."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "function base64UrlEncode(bytes) {\n  let binary = \"\";\n  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });\n  return btoa(binary).replace(/\\+/g, \"-\").replace(/\\//g, \"_\").replace(/=+$/, \"\");\n}\n\nasync function createPkcePair() {\n  const verifier = base64UrlEncode(crypto.getRandomValues(new Uint8Array(32)));\n  const digest = await crypto.subtle.digest(\"SHA-256\", new TextEncoder().encode(verifier));\n  const challenge = base64UrlEncode(new Uint8Array(digest));\n  return { verifier, challenge, method: \"S256\" };\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What does PKCE stand for?",
        "a": "PKCE stands for Proof Key for Code Exchange. It proves that the client exchanging an authorization code is the same client instance that started the flow."
      },
      {
        "q": "Is PKCE only for mobile apps?",
        "a": "No. It was designed for public clients that cannot keep a secret, but current best practice recommends it for the authorization code flow more generally, including web applications."
      },
      {
        "q": "What is the difference between the code verifier and code challenge?",
        "a": "The verifier is the secret random value kept by the client. The challenge is derived from it, usually with SHA-256, and is sent first so the server can later check the verifier without having seen it in advance."
      }
    ]
  },
  {
    "slug": "api-rate-limiting-best-practices",
    "title": "API Rate Limiting Best Practices: Algorithms, Headers, and Limits",
    "metaTitle": "API Rate Limiting Best Practices: Algorithms, Headers, and Limits | CheckMyAPK",
    "metaDescription": "API rate limiting best practices: choose limits, algorithms, and response headers that protect your service without breaking good clients.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "api rate limiting",
      "rate limit api",
      "token bucket",
      "api throttling"
    ],
    "excerpt": "Rate limiting protects APIs from abuse, runaway clients, and expensive endpoints. The key is choosing limits that match real usage and real cost.",
    "summaryPoints": [
      "Good rate limiting combines per-client limits, stricter rules for sensitive endpoints, clear 429 responses, and monitoring.",
      "This guide explains common algorithms and how to roll limits out without surprising legitimate users."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Rate limiting controls how many requests a client can make in a period of time. It is one of the simplest protections an API can have, and also one of the easiest to implement badly. A limit that is too loose does little against credential stuffing, scraping, or a buggy client retrying in a tight loop. A limit that is too strict breaks integrations, punishes users behind shared networks, and creates support tickets. The goal is not to pick a fashionable number. The goal is to understand what your API can safely handle, what normal clients actually do, and which operations are expensive or sensitive enough to deserve stricter rules.",
          "Start by separating concerns. A global limit protects the service as a whole during traffic spikes. Per-user or per-API-key limits stop one customer from consuming capacity meant for everyone else. Per-IP limits help with unauthenticated endpoints, but IP addresses are shared by offices, schools, mobile carriers, and VPNs, so they should rarely be the only signal. Sensitive endpoints need their own rules. Login, password reset, one-time code verification, search, export, and file upload endpoints usually deserve tighter limits than a cheap read endpoint. A single uniform limit across the whole API is simple to explain and often wrong in both directions.",
          "#### Choose an algorithm that matches the behavior you want The fixed window algorithm counts requests in calendar windows, such as each minute. It is easy to implement with a counter and an expiry, but it allows bursts at window boundaries: a client can use the full allowance at the end of one minute and again at the start of the next. The sliding window approach smooths that edge by looking back over the last period, at the cost of storing more data or using an approximation. Token bucket algorithms allow a controlled burst up to the bucket size while refilling tokens at a steady rate. That matches many real clients, which are quiet for a while and then make several requests at once. Leaky bucket approaches smooth traffic into a steadier output rate and are useful when downstream systems dislike bursts.",
          "For most APIs, a token bucket or sliding window is a reasonable default. The important thing is to be deliberate. If your clients legitimately send batches, a strict per-second limit with no burst allowance will fail them even when their average rate is fine. If your backend is a fragile database query, allowing a large burst may be exactly what you cannot afford. Express limits in terms clients can reason about, such as requests per minute with a stated burst, and document them. Hidden limits that clients discover only through errors create brittle integrations and angry developers.",
          "#### Identify the client fairly Authenticated requests should normally be limited by account, API key, or client ID rather than IP address alone. That way, a customer with many users behind one office network is not treated as a single person, and an abuser cannot escape a limit simply by changing networks while keeping the same key. For unauthenticated traffic, combine IP-based limits with other signals where appropriate, and be careful with forwarded headers. Only trust X-Forwarded-For or similar headers when your proxy chain is known and configured to set them; otherwise, clients can spoof the header and evade limits or frame another address.",
          "Consider cost-based limiting for endpoints that vary in expense. A request that exports a large report, runs a complex search, or processes an uploaded file is not equal to a request that returns a small profile object. Some APIs assign points or weights to operations and limit total cost per window. That is more complex, but it aligns the limit with the resource you are protecting. Even a simple version helps: stricter separate limits for the few endpoints you know are expensive. Also protect downstream dependencies. If a third-party service has its own quota, your limiter should keep you from burning through it because one client misbehaved.",
          "#### Respond clearly when a limit is hit When a client exceeds a limit, return HTTP 429 Too Many Requests. Include a Retry-After header telling the client how long to wait, and consider rate limit headers that show the limit, remaining allowance, and reset time. Header names vary by convention, so document whichever you use. The response body should be machine-readable and should not leak internal details about your infrastructure. Clients, in turn, should respect Retry-After, use exponential backoff with jitter, and avoid retrying non-idempotent requests blindly. If you publish an SDK or examples, show that behavior in the sample code, because many clients will copy it.",
          "The example below shows a small token bucket check in pseudocode-like JavaScript. Production systems usually keep buckets in a shared store such as Redis when several API instances run at once; an in-memory map only works for a single process and resets on restart. The logic, however, is the same: refill based on elapsed time, spend a token if one is available, and otherwise tell the client when to retry.",
          "#### Roll out, monitor, and tune Do not guess limits in a meeting and enforce them the same day. First measure current traffic by endpoint, client, and time of day. Then run the limiter in log-only mode to see who would have been limited. That step reveals batch jobs, health checks, partner integrations, and internal tools that nobody remembered. When you enforce, start with generous limits that catch clear abuse, communicate changes to API consumers, and tighten gradually. Monitor 429 responses by endpoint and client. A sudden rise can mean an attack, a client bug, a marketing launch, or a limit that no longer fits legitimate growth.",
          "Rate limiting is not a substitute for authentication, authorization, input validation, or capacity planning. It will not fix a slow query or an endpoint that returns far more data than clients need. It also should not be the only defense for login endpoints; combine it with strong password hashing, breached-password checks where appropriate, and multi-factor options. Used well, though, rate limiting buys time and fairness. It keeps one actor from deciding how much of your service everyone else gets, and it turns overload from a mystery outage into a controlled, observable response."
        ],
        "bullets": [
          "Measure real traffic before choosing numbers.",
          "Use separate, stricter limits for login, reset, and expensive endpoints.",
          "Limit authenticated traffic by account or key, not IP alone.",
          "Return 429 with Retry-After and document your headers.",
          "Use a shared store when running multiple API instances.",
          "Monitor limited clients and tune limits over time."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want a quick outside view of your API surface? Run a free CheckMyAPK scan to look for exposed keys, missing security headers, and other common issues. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "function allowRequest(bucket, nowMs) {\n  const refillPerMs = bucket.limit / bucket.windowMs;\n  const elapsed = nowMs - bucket.updatedAt;\n  bucket.tokens = Math.min(bucket.limit, bucket.tokens + elapsed * refillPerMs);\n  bucket.updatedAt = nowMs;\n  if (bucket.tokens >= 1) {\n    bucket.tokens -= 1;\n    return { allowed: true };\n  }\n  const retryAfterSeconds = Math.ceil((1 - bucket.tokens) / refillPerMs / 1000);\n  return { allowed: false, retryAfterSeconds };\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What HTTP status code should a rate-limited request return?",
        "a": "Use 429 Too Many Requests, ideally with a Retry-After header so well-behaved clients know when to try again instead of retrying immediately."
      },
      {
        "q": "Should rate limits be based on IP address or API key?",
        "a": "Authenticated traffic is usually better limited by account or API key. IP-based limits still help for unauthenticated endpoints, but shared networks mean an IP is not the same as a person."
      },
      {
        "q": "What is the difference between rate limiting and throttling?",
        "a": "The terms overlap. Rate limiting usually rejects requests above a threshold, while throttling can also mean delaying or smoothing requests so they proceed at a controlled pace."
      }
    ]
  },
  {
    "slug": "idor-broken-object-level-authorization",
    "title": "IDOR Vulnerability: Broken Object Level Authorization Explained",
    "metaTitle": "IDOR Vulnerability: Broken Object Level Authorization Explained | CheckMyAPK",
    "metaDescription": "What an IDOR vulnerability is, how broken object level authorization happens in APIs, and how to prevent it with server-side ownership checks.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "idor vulnerability",
      "broken object level authorization",
      "bola api security",
      "object level authorization"
    ],
    "excerpt": "Changing an ID in a request should never let one user read another user's data. When it does, that is an IDOR, and it is usually a missing ownership check.",
    "summaryPoints": [
      "IDOR flaws appear when an API authenticates the user but forgets to check whether that user may access the specific object requested.",
      "This article explains the pattern, gives a safe implementation example, and shows how to test for it."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "An Insecure Direct Object Reference, or IDOR, happens when an application lets a user access an object simply by supplying its identifier, without checking whether that user is allowed to access that particular object. In API security guidance, the same problem is often called Broken Object Level Authorization, or BOLA. The names differ slightly in origin, but the core flaw is identical: authentication succeeded, authorization for the specific record did not happen. A user signs in correctly, requests an invoice, document, message, or profile by ID, changes the ID to another value, and receives someone else's data.",
          "This bug is common because it hides inside otherwise reasonable code. A developer writes an endpoint that loads a record by ID and returns it. The route is protected by login middleware, so it feels secure. Tests use one account and pass. The missing step is the ownership or permission condition in the query itself. The problem becomes more serious when IDs are sequential or predictable, because an attacker can walk through records one by one. But unpredictable IDs are not a fix. UUIDs make guessing harder, yet IDs leak through shared links, logs, screenshots, referrer headers, and other endpoints. Authorization must not depend on the secrecy of an identifier.",
          "#### Where IDOR appears in real applications Any endpoint that acts on a specific object can have this flaw: viewing an order, downloading an attachment, editing a profile, deleting a comment, approving a request, exporting a report, or changing a setting for a workspace. Read access gets the most attention, but write and delete operations are often more damaging. An attacker who can update another user's address, cancel another customer's booking, or delete another team's file has moved from privacy violation to integrity damage. Multi-tenant applications are especially exposed because every query must also respect tenant boundaries. A record can belong to the right user role and still belong to the wrong organization.",
          "Nested resources create another trap. Suppose an endpoint looks like /projects/{projectId}/files/{fileId}. Checking that the user belongs to the project is not enough if the file belongs to a different project. Checking the file's owner is not enough if project permissions are what matter. Each level of the path needs a consistent authorization story, and the final object returned or modified must be the one that was authorized. Similar issues appear with indirect references: a request body contains an account ID, a form field contains a price or owner field, or a batch endpoint accepts a list of IDs and only checks the first one. Attackers look for the path where the check was forgotten, including older API versions and mobile endpoints that share the same backend.",
          "#### Fix it at the data access layer The most reliable fix is to scope every object lookup by the caller's permissions. Instead of fetching by ID alone and checking afterwards, include the owner or tenant condition in the query so unauthorized records are simply not found. Returning a 404 for records the user cannot access is often preferable to a 403, because it avoids confirming that the record exists. That choice should be consistent and documented. Where sharing is a feature, the query needs to express the real rule: owner, shared user, team member with a sufficient role, or public visibility. Write that rule once in a policy or repository layer rather than repeating slightly different checks in every controller.",
          "The example below shows the difference. The unsafe version loads an invoice by ID and trusts that login was enough. The safe version scopes the lookup to the authenticated user's account. In a team product, the condition might instead check membership in the invoice's organization with an appropriate role. The principle does not change: the identifier from the client selects a candidate record, and the server decides whether this caller may touch it.",
          "#### Do not trust IDs or ownership fields from the client A related mistake is accepting ownership from the request. If a create endpoint accepts ownerId, accountId, role, or isAdmin from JSON and stores it without checking, users can create records in someone else's account or elevate themselves. This is sometimes called mass assignment, and it pairs naturally with IDOR. Use an allowlist of fields the client may set, and derive owner, tenant, and role from the authenticated session or token. The same applies to updates: a user who may edit their display name should not be able to edit their account's plan, balance, or verification status by adding extra fields to the request.",
          "Frontend hiding is not authorization. Removing a button, disabling a menu, or keeping an admin route out of navigation does nothing when the API endpoint itself accepts the request. Mobile apps and browser clients are under the user's control, so every meaningful permission must be enforced on the server. This also applies to file downloads. If files are stored in object storage, generate short-lived signed URLs only after the authorization check, and do not expose predictable permanent URLs for private files.",
          "#### Test with two accounts, every time IDOR testing is straightforward and should be part of routine development. Create two users in different accounts or tenants. As the first user, create objects and note their IDs. As the second user, try to read, update, delete, download, and share those objects through every endpoint that accepts an ID. Repeat with roles: a viewer should not perform editor actions, and a member of one workspace should not reach another workspace's data even with a valid ID. Automate these tests for critical resources so a future refactor cannot silently remove a check. Code review should also flag new endpoints that fetch by ID without a visible authorization condition.",
          "Logging helps detection. Repeated requests for records that return not found, sequential ID probing, and access attempts across tenants are signals worth alerting on, especially when they come from one account at high speed. Rate limiting can slow enumeration, but it is a supporting control, not the fix. The fix remains boring and effective: authenticate the caller, authorize the specific object, scope the query, and test with a second account."
        ],
        "bullets": [
          "Scope object queries by owner, tenant, or sharing rule.",
          "Never rely on unpredictable IDs as authorization.",
          "Derive owner and role from the session, not the request body.",
          "Check every ID in nested and batch endpoints.",
          "Return consistent errors that do not confirm private records exist.",
          "Test read, update, delete, and download with two separate accounts."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Before your next release, run a free CheckMyAPK scan of your website or API surface for exposed keys, header issues, and common misconfigurations. The Free plan covers 1 app or website slot, ideal for your main product."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Unsafe: any signed-in user can request any invoice ID.\nconst invoice = await db.invoices.findById(req.params.id);\n\n// Safer: the lookup itself enforces ownership.\nconst invoice = await db.invoices.findOne({\n  id: req.params.id,\n  accountId: req.user.accountId\n});\nif (!invoice) return res.status(404).json({ error: \"Not found\" });",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the difference between IDOR and BOLA?",
        "a": "They describe the same core flaw. IDOR is the older web term, while Broken Object Level Authorization is the API-focused name for missing per-object permission checks."
      },
      {
        "q": "Do UUIDs prevent IDOR attacks?",
        "a": "No. UUIDs make guessing harder, but IDs can leak in many ways. The server still has to check that the caller is authorized for the specific object requested."
      },
      {
        "q": "Should an IDOR-protected endpoint return 403 or 404?",
        "a": "Many APIs return 404 for objects the caller cannot access so the response does not confirm the record exists. Consistency matters more than the specific choice."
      }
    ]
  },
  {
    "slug": "how-to-prevent-sql-injection",
    "title": "How to Prevent SQL Injection: Parameterized Queries and More",
    "metaTitle": "How to Prevent SQL Injection: Parameterized Queries and More | CheckMyAPK",
    "metaDescription": "How to prevent SQL injection with parameterized queries, safe sorting, least-privilege database accounts, and testing that catches unsafe code.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "how to prevent sql injection",
      "sql injection prevention",
      "parameterized queries",
      "prepared statements"
    ],
    "excerpt": "SQL injection happens when user input becomes part of a query's structure. Parameterized queries separate code from data and stop the attack at its root.",
    "summaryPoints": [
      "The reliable defense against SQL injection is to send values as parameters instead of building query strings.",
      "This article explains why escaping alone is fragile, how to handle sorting and dynamic filters safely, and which supporting controls reduce damage."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "SQL injection is one of the oldest and best-understood web vulnerabilities. It occurs when an application builds a database query by mixing trusted SQL code with untrusted input, and the input is interpreted as part of the query structure instead of as a plain value. A search box, login form, product filter, or API parameter can all become entry points. Depending on the database, permissions, and query shape, an attacker may read data they should not see, modify records, bypass a login check, or in severe configurations affect the underlying system. The encouraging part is that the primary defense is well known and dependable when applied consistently.",
          "The core idea is separation of code and data. In a parameterized query, also called a prepared statement with bound parameters, the SQL structure is fixed and values are sent separately. The database knows which parts are instructions and which parts are data, so a value containing quotes or SQL keywords is treated as a value. This is fundamentally different from escaping input and hoping every special case was handled for every database and character encoding. Escaping functions have their place in narrow contexts, but as a general strategy they are fragile. One forgotten field, one numeric parameter concatenated without quotes, or one legacy code path can reopen the hole.",
          "#### Use parameters for every value Every user-influenced value should be bound as a parameter: strings, numbers, dates, IDs, search terms, and values inside IN lists. Modern ORMs and query builders usually parameterize values by default, which is a good reason to use them rather than hand-written string building. The danger returns when developers drop down to raw SQL fragments and interpolate variables into them. Treat any raw query containing string concatenation or template interpolation with input as a code review red flag. Search the codebase for patterns where variables are inserted into SQL text, especially in reporting, admin, and legacy modules that receive less attention.",
          "The example below shows the unsafe and safe versions of the same lookup in a Node.js style. In the safe version, the placeholder marks where a value belongs and the driver sends the email separately. Exact placeholder syntax differs by database and library, but the principle is the same. Note also that the password is not compared inside the query as plain text; in a real login flow, the application fetches the stored password hash and verifies it with a password hashing library.",
          "#### Handle sorting, columns, and dynamic filters with allowlists Parameters can bind values, but they generally cannot bind identifiers such as table names, column names, or sort directions. Applications often need dynamic sorting, for example letting a user sort products by price or name. The safe approach is an allowlist: map the client's choice to a fixed set of column names and directions defined in server code, and reject or default anything else. Never insert a raw sort parameter into an ORDER BY clause. The same rule applies to optional filters. Build the query structure from fixed fragments chosen by server-side conditions, and bind every value as a parameter. Dynamic structure is acceptable when the structure comes from your code; it is dangerous when it comes from the request.",
          "Search features need a small extra thought. When using LIKE, the percent and underscore characters act as wildcards. That is usually a correctness issue rather than injection, but it can let users craft broader searches than intended. Escape wildcard characters in the search term when literal matching is expected, and use the database's escape syntax correctly. Also be careful with second-order injection, where input is stored safely in one place and later concatenated into a query by another feature, such as an admin report or a batch job. Data read from the database is not automatically trusted for query construction.",
          "#### Reduce damage with least privilege and good errors Prevention is the goal, but defense in depth limits harm if a flaw slips through. The database account used by the application should have only the permissions it needs. A web application rarely needs rights to drop tables, create users, or read unrelated schemas. Separate accounts for migrations and runtime help enforce that boundary. Network rules should keep the database reachable only from the application tier, not from the public internet. Backups should exist and be tested, because integrity attacks and accidents both happen.",
          "Error handling matters too. Detailed database errors returned to users can reveal table names, query fragments, and database type, giving an attacker a map. Return a generic error to the client and log the detail on the server with a correlation ID. Input validation is a useful supporting layer: an ID field that must be a positive integer should be parsed and rejected if it is not. Validation is not a substitute for parameterization, because legitimate text fields will always contain characters that are meaningful in SQL. Validate for business rules, parameterize for safety.",
          "#### Test and review like an attacker would Automated scanners and linters can flag string-built queries, and they are worth running in continuous integration. They will not catch every logic path, so combine them with code review rules and tests. In a test environment, try inputs containing quotes, comment markers, and boolean expressions in search and login fields, and confirm they are treated as literal values. Review stored procedures as well; a procedure that builds dynamic SQL internally can be injectable even when the application calls it with parameters. Finally, keep database drivers and ORM libraries updated, since parameter handling bugs, while uncommon, are exactly the kind of flaw you do not want to inherit."
        ],
        "bullets": [
          "Bind every value as a parameter, including numbers and IDs.",
          "Use allowlists for sort columns, directions, and table choices.",
          "Review raw SQL and string concatenation as high-risk code.",
          "Give the application database account least-privilege access.",
          "Return generic errors and log details only on the server.",
          "Test quote and keyword inputs in a safe environment."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Give your public surface a quick check with a free CheckMyAPK scan for leaked keys, security headers, and common configuration problems. The Free plan includes 1 app or website slot to start with."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Unsafe: input becomes part of the SQL string.\nconst bad = `SELECT id, email, password_hash FROM users WHERE email = '${email}'`;\n\n// Safer: the value is bound as a parameter.\nconst result = await db.query(\n  \"SELECT id, email, password_hash FROM users WHERE email = $1\",\n  [email]\n);",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is escaping user input enough to prevent SQL injection?",
        "a": "Escaping alone is fragile and easy to apply inconsistently. Parameterized queries are the reliable primary defense because the database treats values as data, not query structure."
      },
      {
        "q": "Can an ORM still be vulnerable to SQL injection?",
        "a": "Yes. ORMs usually parameterize values, but raw SQL fragments, unsafe ordering options, or string interpolation inside query builder calls can reintroduce the flaw."
      },
      {
        "q": "How do I handle dynamic sorting safely?",
        "a": "Map the requested sort option through a server-side allowlist of fixed columns and directions. Parameters cannot bind column names, so raw client input must never enter the ORDER BY clause."
      }
    ]
  },
  {
    "slug": "nosql-injection-mongodb-prevention",
    "title": "NoSQL Injection in MongoDB: How It Works and How to Stop It",
    "metaTitle": "NoSQL Injection in MongoDB: How It Works and How to Stop It | CheckMyAPK",
    "metaDescription": "NoSQL injection in MongoDB explained: operator injection through JSON, type validation, safe queries, and defenses for login and search endpoints.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "nosql injection",
      "mongodb injection",
      "nosql injection prevention",
      "operator injection"
    ],
    "excerpt": "MongoDB queries are objects, so attacker-controlled JSON can smuggle in query operators. Validating types before querying stops the classic bypass.",
    "summaryPoints": [
      "NoSQL injection often works by sending objects where strings are expected, turning equality checks into operator expressions.",
      "This article shows the pattern, the validation fix, and the supporting controls that keep MongoDB queries safe."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "NoSQL injection is the document-database cousin of SQL injection. Instead of breaking out of a quoted string, the attacker influences the structure of a query object. MongoDB is the most common example because its queries are JSON-like documents and its operators begin with a dollar sign, such as $gt, $ne, and $where. If an application takes request JSON and places values directly into a query without checking their types, an attacker can send an object where the application expected a string. The database then interprets that object as an operator expression rather than a literal value, and a check that should match one exact value can suddenly match many documents.",
          "The classic demonstration is a login endpoint. The application expects an email and a password as strings and queries for a user matching both, or matching the email before verifying a password hash. If the attacker sends the password field as an object containing a not-equal operator, a naive query may match the first user whose password field is not equal to an empty string. Modern applications should never query by plain-text password at all, which removes that exact pattern, but the underlying lesson applies to many endpoints: password reset tokens, invite codes, API keys, search filters, and account lookups all compare attacker-supplied values against stored ones.",
          "#### The root cause is missing type validation In a typed language with strict request models, a field declared as a string will reject an object before it reaches the database. In loosely typed stacks, especially JavaScript APIs that pass req.body values straight into queries, nothing stops an object from flowing through. The same risk appears with arrays, numbers where strings are expected, and nested objects in query parameters parsed by frameworks that support bracket syntax. A URL such as a parameter with bracketed keys can be parsed into a nested object by some parsers, turning a simple query string into an operator payload. Knowing how your framework parses bodies and query strings is part of securing the endpoint.",
          "The fix starts with validating the shape and type of every input before it is used in a query. Define a schema for each endpoint: which fields are allowed, what type each must be, what length or format is acceptable, and what happens to unexpected fields. Reject the request when types do not match instead of coercing silently. A schema validation library makes this consistent and testable. After validation, build queries explicitly from the validated fields rather than spreading the whole request object into a filter. Spreading user input into a query is the NoSQL equivalent of string concatenation in SQL: convenient, and exactly where the vulnerability lives.",
          "#### Build queries explicitly and avoid dangerous operators Some MongoDB operators deserve special caution. $where evaluates JavaScript on the server and should be avoided in application queries; it is slow and historically associated with injection when input reaches it. Regular expression searches built from raw user input can cause expensive scans or unexpected matching, so escape user text when a literal search is intended and consider dedicated search indexes for real search features. Aggregation pipelines deserve the same care as find queries. If user input can influence pipeline stages, field paths, or expressions, an attacker may reshape the computation. Allowlist the fields users may filter or sort by, and map their choices to fixed server-side paths.",
          "The example below shows a login lookup done safely. The request is validated so email and password must be strings, the query searches by email only, and the password is checked against the stored hash with a dedicated library. Even if an attacker sends an object for the email field, validation rejects it before MongoDB sees it. The generic error message also avoids revealing whether the account exists.",
          "#### Sanitize as a second layer, not the only layer Libraries exist that strip keys beginning with $ or containing dots from user input. Used carefully, they can add defense in depth, especially in older codebases. They are not a complete strategy. Stripping keys can silently change legitimate data, miss operators in unexpected positions, or create a false sense of safety while other endpoints remain unvalidated. Prefer explicit schemas and explicit query construction, and treat sanitization as a backup. The same thinking applies to object key injection in updates. If users can control field names in an update document, they may overwrite fields such as role, balance, or verification status. Allowlist updatable fields and construct the update document on the server.",
          "Database-level controls reduce the blast radius. The application should connect with a MongoDB user that has only the roles it needs on only the databases it uses. Authentication must be enabled, the database should not be exposed directly to the internet, and TLS should protect connections. These steps do not fix injection, but they matter because an exposed, unauthenticated database is a complete compromise without any injection at all. Backups, audit logging where available, and monitoring for unusual query patterns round out the operational side.",
          "#### Test the endpoints that compare secrets and filters Testing for NoSQL injection is practical. For each endpoint that accepts JSON or query parameters, send objects and arrays where strings are expected and confirm the API rejects them with a validation error. Try operator-shaped values in login, token verification, search, and filter parameters in a test environment. Check bracket-style query parameters as well, because parser behavior differs between frameworks. Add these cases to automated tests for critical endpoints so a refactor cannot quietly remove validation. In code review, flag any place where request data is spread into a filter, update, or aggregation stage, and any use of $where or user-controlled regular expressions.",
          "NoSQL databases are not inherently less safe than relational ones. The vulnerability comes from trusting the shape of client input. When types are validated, queries are built explicitly, dangerous operators are avoided, and database access is least-privilege, MongoDB applications can be as resistant to injection as well-built SQL applications. The discipline is the same in both worlds: the client supplies values, and the server alone decides the structure of the query."
        ],
        "bullets": [
          "Validate types with a schema before any value reaches a query.",
          "Never spread request objects directly into filters or updates.",
          "Query by identifier, then verify password hashes in code.",
          "Avoid $where and escape user text in regex searches.",
          "Allowlist filter, sort, and update fields.",
          "Keep MongoDB authenticated, private, and least-privilege."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Shipping a MongoDB-backed API? Run a free CheckMyAPK scan to check your website or API surface for exposed keys and common misconfigurations. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "const schema = z.object({\n  email: z.string().email().max(254),\n  password: z.string().min(1).max(200)\n});\n\nconst parsed = schema.safeParse(req.body);\nif (!parsed.success) return res.status(400).json({ error: \"Invalid request\" });\n\nconst user = await users.findOne({ email: parsed.data.email.toLowerCase() });\nconst ok = user && await verifyPassword(parsed.data.password, user.passwordHash);\nif (!ok) return res.status(401).json({ error: \"Invalid email or password\" });",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How does NoSQL injection differ from SQL injection?",
        "a": "SQL injection alters a query string, while NoSQL injection usually alters a query object by sending operators where literal values are expected. Both come from trusting client-controlled structure."
      },
      {
        "q": "Does using Mongoose prevent MongoDB injection?",
        "a": "Mongoose schemas and casting help, but they are not a guarantee. Raw queries, loose schemas, and spreading request data into filters can still allow operator injection."
      },
      {
        "q": "Is stripping dollar-sign keys enough protection?",
        "a": "It can help as a second layer, but explicit type validation and explicit query construction are the reliable primary defenses."
      }
    ]
  },
  {
    "slug": "xss-prevention-backend-developers",
    "title": "XSS Prevention for Backend Developers: Output Encoding and CSP",
    "metaTitle": "XSS Prevention for Backend Developers: Output Encoding and CSP | CheckMyAPK",
    "metaDescription": "How to prevent XSS as a backend developer: context-aware output encoding, safe HTML handling, CSP headers, and cookie settings that limit damage.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "how to prevent xss",
      "xss prevention",
      "cross site scripting defense",
      "content security policy"
    ],
    "excerpt": "Cross-site scripting is often treated as a frontend problem, but backend decisions about encoding, storage, and headers determine whether it succeeds.",
    "summaryPoints": [
      "Preventing XSS means treating user data as data in every output context, sanitizing rich HTML properly, and adding browser defenses such as CSP and HttpOnly cookies.",
      "This guide focuses on the backend responsibilities."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Cross-site scripting, or XSS, happens when attacker-controlled content is executed as script in another user's browser in the context of your site. The script can read page content, perform actions as the victim, change what the page shows, and in some setups steal tokens. XSS is frequently described as a frontend bug, and frontend code certainly matters. But backend developers control how data is stored, how APIs return it, which headers accompany responses, how cookies are configured, and whether rich text is sanitized before it is saved or served. A backend that treats XSS as someone else's problem will eventually ship the hole.",
          "There are three common shapes. Stored XSS saves the payload in a database, such as a comment, profile name, or support ticket, and serves it to later viewers. Reflected XSS echoes input from the current request, such as a search term, into the response. DOM-based XSS happens when client-side code inserts data into the page unsafely, but the data often comes from an API the backend provides. All three share the same root: untrusted data reached a browser execution context without being encoded or sanitized for that context.",
          "#### Encode for the context, not once for everywhere The central defense is context-aware output encoding. Data placed in HTML text needs HTML encoding so characters like < and > become harmless entities. Data placed inside an attribute needs attribute encoding and quoted attributes. Data placed in a URL needs URL encoding and scheme checks, because a javascript: link is dangerous even when properly quoted. Data placed in JavaScript needs to be serialized as data, ideally through JSON encoding, rather than interpolated into a script string. A value that is safe in one context is not automatically safe in another, which is why a single \"sanitize input\" function applied at the door cannot solve the problem.",
          "Modern template engines and frontend frameworks usually escape by default. React escapes values rendered as text, and server templates such as Jinja or Handlebars escape interpolated values unless told not to. The dangerous moments are the escape hatches: dangerouslySetInnerHTML, | safe, v-html, raw HTML helpers, and manual string building. Each use should be reviewed and justified. When the backend returns JSON, set the correct Content-Type of application/json and include X-Content-Type-Options: nosniff so browsers do not reinterpret the response as HTML. APIs that return user content for later rendering should return the raw value as data and let the rendering layer encode it, rather than storing pre-encoded text that gets double-encoded or decoded unpredictably.",
          "#### Handle rich text with a real sanitizer Some products genuinely need formatted content: blog posts, documentation, comments with bold and links. The answer is not to write a regex that removes script tags. HTML parsing is too complex for pattern matching, and attackers know more edge cases than any hand-written filter. Use a maintained sanitizer such as DOMPurify on the client or a server-side equivalent with an allowlist of tags and attributes. Configure it deliberately. Allow the formatting you intend, remove event handler attributes, restrict URL schemes to safe ones such as https, http, and mailto, and consider adding rel=\"noopener noreferrer\" to user-supplied links. Sanitize on output or on save consistently, and re-check stored content when your allowlist changes.",
          "File uploads create another XSS path. If users can upload HTML or SVG files and those files are served from your main domain with a sniffable content type, opening the file can run script in your origin. Serve user uploads from a separate domain or with a safe Content-Disposition, validate file types by content rather than extension alone, and remember that SVG is XML that can contain script. The same caution applies to error pages and previews that reflect file names or metadata.",
          "#### Add browser defenses with headers and cookies A Content Security Policy, or CSP, tells the browser which sources may load scripts, styles, images, and other resources. A policy that disallows inline script and restricts script sources to your own origin can neutralize many injected payloads even if an encoding bug exists. CSP needs care because real applications often have inline scripts, analytics, and third-party widgets. Start in report-only mode, collect violation reports, fix legitimate sources, and then enforce. Use nonces or hashes for necessary inline scripts rather than unsafe-inline. A CSP is a safety net, not a license to skip encoding.",
          "Cookie settings limit what a successful script can steal. Session cookies should be HttpOnly so page JavaScript cannot read them, Secure so they travel only over HTTPS, and SameSite set appropriately for your flows. HttpOnly does not stop an injected script from making requests as the user from within the page, so it is damage limitation rather than prevention. Still, it prevents the simplest token theft and is a baseline expectation. The example below shows a set of response headers in an Express-style configuration. Adapt the CSP to your real asset sources; copying a policy blindly can break your own pages.",
          "#### Validate input, but do not rely on it Input validation still has a role. A display name probably does not need angle brackets, a country field should match a known list, and length limits reduce abuse. Validation enforces business rules and shrinks attack surface. It cannot be the main XSS defense because legitimate content often contains characters that are dangerous only in specific contexts, and because data arrives from imports, other services, and older records, not just the form you validated. Encode on output regardless of how clean the input looked on arrival. That habit protects every path, including the ones nobody remembered.",
          "Testing should include stored content viewed by a different user, search terms reflected in results, profile fields shown in admin panels, and API responses rendered by mobile web views. Admin interfaces deserve special attention because a stored payload that fires for an administrator is far more valuable to an attacker than one that fires for its author. Keep frameworks and sanitizers updated, review raw HTML usage in code review, and treat any new rich-text feature as a security-sensitive change."
        ],
        "bullets": [
          "Rely on framework escaping and review every raw HTML escape hatch.",
          "Encode for HTML, attribute, URL, and JavaScript contexts separately.",
          "Sanitize rich text with a maintained allowlist sanitizer.",
          "Serve user uploads safely and watch SVG and HTML files.",
          "Deploy a CSP, starting in report-only mode.",
          "Set session cookies to HttpOnly, Secure, and SameSite."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Check your site's security headers and exposed surface with a free CheckMyAPK scan before attackers do. The Free plan includes 1 app or website slot, so you can scan your main site first."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "app.use((req, res, next) => {\n  res.setHeader(\"Content-Security-Policy\",\n    \"default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\");\n  res.setHeader(\"X-Content-Type-Options\", \"nosniff\");\n  res.setHeader(\"Referrer-Policy\", \"strict-origin-when-cross-origin\");\n  next();\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does input validation prevent XSS?",
        "a": "Validation helps but is not sufficient. The reliable defense is context-aware output encoding, plus proper sanitization when rich HTML is allowed."
      },
      {
        "q": "Is JSON from an API safe from XSS?",
        "a": "JSON is safe when served with the correct content type and inserted into the page as data. It becomes dangerous if client code injects values into HTML without escaping."
      },
      {
        "q": "What does a Content Security Policy do for XSS?",
        "a": "CSP restricts which scripts the browser will execute, so many injected payloads fail even if an encoding bug exists. It is a safety net that complements encoding."
      }
    ]
  },
  {
    "slug": "csrf-protection-explained",
    "title": "CSRF Protection Explained: Tokens, SameSite Cookies, and Origin Checks",
    "metaTitle": "CSRF Protection Explained: Tokens, SameSite Cookies, and Origin Checks | CheckMyAPK",
    "metaDescription": "CSRF protection explained: how cross-site request forgery works, and how anti-CSRF tokens, SameSite cookies, and origin checks stop it.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "csrf protection",
      "csrf token",
      "cross site request forgery",
      "samesite cookie csrf"
    ],
    "excerpt": "CSRF tricks a signed-in browser into making requests the user never intended. Tokens and SameSite cookies make those forged requests fail.",
    "summaryPoints": [
      "Cross-site request forgery abuses the browser's habit of attaching cookies automatically.",
      "This article explains the attack, compares token-based and cookie-based defenses, and shows how to protect state-changing endpoints."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Cross-Site Request Forgery, or CSRF, is an attack where a malicious site causes a victim's browser to send a request to a target site where the victim is already signed in. The browser attaches the victim's cookies automatically, so the target site sees an authenticated request and may act on it. The attacker usually cannot read the response, because the same-origin policy blocks that, but reading is often unnecessary. Changing an email address, transferring funds, deleting content, adding an admin, or altering settings only requires that the request be accepted. CSRF is therefore about unwanted actions, not stolen data.",
          "The attack works because cookies are ambient authority: they are sent based on the destination, not based on which site initiated the request. A form on an attacker's page can post to your application, and an image tag can trigger a GET request to your domain. If your application performs state changes on GET requests, even loading an image can cause damage. The first rule follows immediately: GET, HEAD, and OPTIONS should be safe methods that do not change state. Logging out, deleting records, or approving requests must require POST, PUT, PATCH, or DELETE, and those requests need CSRF defenses when authentication relies on cookies.",
          "#### Anti-CSRF tokens are the classic defense The synchronizer token pattern gives each session, or each form, a secret random token that the server embeds in pages and expects back with state-changing requests. The attacker's site cannot read the token from your pages because of the same-origin policy, so it cannot include a valid one in the forged request. The server compares the submitted token with the expected value and rejects mismatches. Tokens should be unpredictable, tied to the session, and compared in a way that does not leak through timing where practical. Frameworks commonly provide this protection; the important thing is to enable it and not exempt endpoints casually.",
          "For APIs consumed by your own frontend, a common variant is the double-submit cookie pattern. The server sets a random value in a cookie, and the frontend reads it and sends it back in a custom header such as X-CSRF-Token. The server checks that the header matches the cookie. A cross-site form cannot set custom headers, and a cross-site script cannot read your cookie to learn the value. Custom headers also trigger a CORS preflight for cross-origin requests, which adds another barrier. The cookie holding the CSRF value is intentionally readable by your JavaScript, unlike the session cookie, which should remain HttpOnly. Keep those two cookies separate in purpose and configuration.",
          "#### SameSite cookies reduce the attack surface The SameSite cookie attribute controls whether cookies are sent on cross-site requests. Strict withholds the cookie on all cross-site requests, including top-level navigation, which is strong but can surprise users who follow a link from email and appear signed out. Lax, the default in modern browsers when no attribute is set, withholds cookies on cross-site POST requests while allowing them on top-level GET navigation. That blocks the classic forged form POST in supporting browsers. None allows cross-site sending and requires Secure; it is needed for some embedded and cross-site scenarios and removes this layer of protection.",
          "SameSite is valuable, but it should not be the only defense for sensitive applications. Definitions of site are broader than origin, so a vulnerable subdomain can still be same-site while being a different origin. Older browsers and unusual client setups may behave differently. Defense in depth means combining SameSite with tokens for important state changes. That combination also protects you if a future product decision loosens cookie settings for an integration and nobody remembers that CSRF protection depended on them.",
          "#### Origin and Referer checks as an extra layer Checking the Origin header on state-changing requests is a useful additional control. Browsers send Origin on POST requests, and your server can verify that it matches an allowlist of your own origins. The Referer header can serve as a fallback, though privacy settings and policies sometimes suppress it. These checks are simple and effective when configured strictly, but allowlists must be maintained as domains change, and non-browser clients need a clear story. APIs authenticated with bearer tokens in an Authorization header are generally not vulnerable to classic CSRF, because browsers do not attach that header automatically. The risk returns the moment authentication moves into cookies, including when a token is stored in a cookie for convenience.",
          "The example below shows a small Express-style check for a double-submit token. Real applications should prefer their framework's maintained CSRF middleware, rotate tokens appropriately, and apply protection to every state-changing route, including login and password change forms. Login CSRF, where an attacker signs a victim into the attacker's account, is less discussed but real, and token protection on the login form prevents it.",
          "#### Common gaps to look for CSRF protection often exists on the main web application and is missing somewhere else: an older API version, a mobile web view endpoint, an admin tool on a subdomain, or a webhook-style route that accepts cookie authentication. Inventory state-changing endpoints and confirm each one is covered. JSON APIs are not automatically safe. A simple cross-site form cannot easily send a JSON content type without a preflight, but form-encoded endpoints, content-type confusion, and permissive CORS settings can reopen the door. CORS itself is not CSRF protection; it controls whether scripts may read responses, and a misconfigured CORS policy that reflects origins with credentials can make matters worse.",
          "Re-authentication is appropriate for the most sensitive actions. Changing a password, email address, payout destination, or security settings should require the current password or a fresh multi-factor check even with CSRF tokens in place. That limits damage from session theft as well as forgery. Finally, test the protection directly: submit a state-changing request without a token, with a wrong token, and from a different origin, and confirm each is rejected. A control that has never been observed failing is a control you are merely hoping exists."
        ],
        "bullets": [
          "Keep GET requests free of state changes.",
          "Use anti-CSRF tokens for cookie-authenticated actions.",
          "Set session cookies to SameSite Lax or Strict where possible.",
          "Check Origin headers as an additional layer.",
          "Protect login, password change, and admin endpoints too.",
          "Require re-authentication for the most sensitive changes."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Run a free CheckMyAPK scan to review your website's headers, cookies configuration surface, and other common issues from the outside. The Free plan gives you 1 app or website slot to begin."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "function csrfProtection(req, res, next) {\n  if ([\"GET\", \"HEAD\", \"OPTIONS\"].includes(req.method)) return next();\n  const cookieToken = req.cookies.csrf_token;\n  const headerToken = req.get(\"x-csrf-token\");\n  if (!cookieToken || !headerToken || cookieToken !== headerToken) {\n    return res.status(403).json({ error: \"Invalid CSRF token\" });\n  }\n  next();\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Are APIs that use bearer tokens vulnerable to CSRF?",
        "a": "Generally no, because browsers do not attach Authorization headers automatically. If the token is stored in a cookie instead, CSRF defenses become necessary again."
      },
      {
        "q": "Does SameSite=Lax fully prevent CSRF?",
        "a": "It blocks classic cross-site POST forgery in modern browsers, but same-site subdomain attacks and edge cases remain. Tokens provide an important second layer."
      },
      {
        "q": "What is the double-submit cookie pattern?",
        "a": "The server sets a random CSRF value in a cookie and requires the frontend to send the same value in a custom header. A cross-site attacker can do neither reliably, so forged requests fail."
      }
    ]
  },
  {
    "slug": "password-hashing-bcrypt-scrypt-argon2",
    "title": "Password Hashing: bcrypt vs scrypt vs Argon2 Compared",
    "metaTitle": "Password Hashing: bcrypt vs scrypt vs Argon2 Compared | CheckMyAPK",
    "metaDescription": "Password hashing compared: bcrypt, scrypt, and Argon2id, with guidance on parameters, salts, migration, and what never to use for passwords.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "password hashing",
      "bcrypt vs argon2",
      "argon2id",
      "secure password storage"
    ],
    "excerpt": "Fast hashes are wrong for passwords. bcrypt, scrypt, and Argon2 are deliberately slow and memory-hard; here is how to choose and configure one.",
    "summaryPoints": [
      "Secure password storage uses a slow, salted, tunable hashing function such as Argon2id, bcrypt, or scrypt.",
      "This article compares them, explains parameters and migration, and lists practices that undermine even a good algorithm."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Password hashing exists for the day your database is copied by someone who should not have it. If passwords are stored in plain text, that day is catastrophic. If they are stored with a fast general-purpose hash such as SHA-256, an attacker can test guesses at enormous speed on modern hardware. Password hashing functions are designed to make each guess expensive. They are deliberately slow, they use a unique random salt per password so identical passwords produce different stored values and precomputed tables are useless, and their cost can be increased over time as hardware improves. Choosing one of the established algorithms and configuring it sensibly is one of the highest-value security decisions a backend team makes.",
          "Three names dominate current practice: bcrypt, scrypt, and Argon2. All three can be appropriate when used through maintained libraries with current parameter guidance. The worst choices are the improvised ones: plain text, reversible encryption with a key stored beside the data, a single round of MD5 or SHA-1 or SHA-256, or a home-grown combination of hashes and salts. If a design review ever produces the phrase \"we hash it twice for extra security\", stop and use a real password hashing function instead.",
          "#### bcrypt: the long-standing default bcrypt has been used for decades and is available in almost every language and framework. It has a cost parameter that controls how much work each hash requires, and increasing the cost by one doubles the work. Its output format conveniently includes the algorithm version, cost, and salt, so verification and future upgrades are straightforward. bcrypt has two well-known limitations. It only uses the first 72 bytes of the password, so very long passwords are effectively truncated unless the application pre-hashes carefully, which introduces its own complications. It is also not memory-hard, meaning attackers with specialized hardware can parallelize guessing more easily than with memory-hard functions. Even so, bcrypt with an appropriate cost remains far better than fast hashes and is still widely accepted, especially in existing systems.",
          "#### scrypt: memory-hard and widely supported scrypt was designed to require significant memory as well as computation, raising the cost of large-scale parallel guessing. Its parameters control CPU and memory cost, block size, and parallelization. That flexibility is powerful and also a way to misconfigure it; parameters copied from old examples may be far too weak for current hardware or too heavy for your servers. scrypt is built into some standard libraries, including Node.js crypto and Python hashlib, which makes it available without extra dependencies. When parameters follow current guidance and the implementation is maintained, scrypt is a sound choice. Teams should benchmark on production-like hardware, because memory settings that look fine on a laptop can cause problems under concurrent login load.",
          "#### Argon2id: the current first choice for new systems Argon2 won the Password Hashing Competition and its Argon2id variant is the usual recommendation for new applications where a good library is available. Argon2id combines resistance to side-channel attacks with strong defense against GPU-based cracking. Its parameters let you tune memory usage, number of iterations, and parallelism independently, so you can fit the cost to your servers. The encoded output stores the parameters and salt with the hash, which simplifies verification and upgrades. As with scrypt, parameters should come from current guidance, such as the OWASP password storage cheat sheet, and then be benchmarked so login latency and memory use stay acceptable under load. If Argon2id is available in your stack through a maintained binding, it is a sensible default.",
          "The example below shows hashing and verification with Argon2 in Node.js. Notice that the application never compares passwords directly and never needs to store or log the plain password. The library generates the salt and encodes the parameters into the stored string. Verification reads those parameters back, so older hashes continue to work after you raise costs for new ones.",
          "#### Parameters, upgrades, and migration Cost parameters are a balance. Too low and offline guessing is cheap; too high and login endpoints become a denial-of-service target, because every attempt forces expensive work. Rate limiting login attempts, reasonable timeouts, and capacity planning are part of password hashing, not separate topics. Aim for a verification time that is noticeable to an attacker testing billions of guesses but acceptable to a user signing in once. Revisit parameters as hardware and guidance evolve.",
          "Upgrading is easier than many teams expect. When a user logs in successfully, the application has the plain password available for that moment. If the stored hash uses an old algorithm or weak parameters, rehash it with current settings and save the new value. This migrates active users gradually without forcing a password reset. For dormant accounts with very weak legacy hashes, consider wrapping or requiring reset on next login, depending on risk. Never email users their passwords, and design reset flows with single-use, expiring tokens, because the reset path becomes the easiest way into an account if it is weaker than the login path.",
          "#### Practices that undermine good hashing A strong algorithm cannot compensate for surrounding mistakes. Do not log passwords or password hashes. Do not send passwords anywhere except the authentication endpoint over HTTPS. Limit password length sensibly to prevent absurd inputs from consuming resources, while allowing long passphrases; a maximum measured in hundreds of characters is more reasonable than a low cap that forces short passwords. Allow paste and password managers, check new passwords against known breached password lists where feasible, and offer multi-factor authentication. Hashing protects stored passwords after a database leak. It does not stop phishing, credential stuffing with passwords reused from other sites, or a user choosing a weak password, so the surrounding controls matter."
        ],
        "bullets": [
          "Use Argon2id for new systems where a maintained library exists.",
          "bcrypt and scrypt remain acceptable with current parameters.",
          "Never use fast hashes or reversible encryption for passwords.",
          "Let the library generate salts and encode parameters.",
          "Rehash on login when parameters or algorithms are upgraded.",
          "Rate limit login and protect the password reset flow."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "While you review authentication, run a free CheckMyAPK scan of your app or website surface for leaked keys and common configuration issues. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "import argon2 from \"argon2\";\n\n// At registration or password change:\nconst passwordHash = await argon2.hash(password, { type: argon2.argon2id });\nawait db.users.update(userId, { passwordHash });\n\n// At login:\nconst ok = await argon2.verify(user.passwordHash, submittedPassword);\nif (!ok) return res.status(401).json({ error: \"Invalid email or password\" });",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Which is better, bcrypt or Argon2?",
        "a": "For new systems, Argon2id is generally preferred because it is memory-hard and tunable. bcrypt with an appropriate cost is still acceptable, especially in existing applications."
      },
      {
        "q": "Why not use SHA-256 for passwords?",
        "a": "SHA-256 is designed to be fast, which lets attackers test huge numbers of guesses after a database leak. Password hashing functions are deliberately slow and salted."
      },
      {
        "q": "Do I need to add my own salt?",
        "a": "No. bcrypt, scrypt, and Argon2 implementations generate a unique random salt per password and store it with the hash. Adding home-grown salt handling usually creates bugs."
      }
    ]
  },
  {
    "slug": "secure-session-cookies-guide",
    "title": "Secure Session Cookies: HttpOnly, Secure, SameSite, and Expiry",
    "metaTitle": "Secure Session Cookies: HttpOnly, Secure, SameSite, and Expiry | CheckMyAPK",
    "metaDescription": "Session cookie security guide: HttpOnly, Secure, SameSite, expiry, rotation, and the session fixation and hijacking mistakes to avoid.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "6 min read",
    "keywords": [
      "session cookie security",
      "secure cookies",
      "httponly samesite",
      "session management security"
    ],
    "excerpt": "A session cookie is a bearer credential for your user's account. Its attributes decide how easily it can be stolen, forged, or replayed.",
    "summaryPoints": [
      "Secure session cookies combine HttpOnly, Secure, and SameSite attributes with unpredictable IDs, sensible expiry, and rotation at login.",
      "This article explains each setting and the session management mistakes behind common account takeovers."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "After a user signs in, most web applications give the browser a session cookie. On every later request, the browser presents that cookie and the server treats the request as coming from that user. That makes the session identifier a bearer credential: whoever presents a valid one is, as far as the server is concerned, the user. Session cookie security is therefore account security. The good news is that the core practices are well established. Generate unpredictable session IDs, protect them in transit, restrict how browsers expose and send them, expire them sensibly, and invalidate them when they should no longer work.",
          "Start with the identifier itself. Session IDs must come from a cryptographically secure random generator and be long enough that guessing is infeasible; at least 128 bits of entropy is a common baseline. Never derive a session ID from the user ID, email address, timestamp, or a sequence. Do not accept a session ID supplied by the client that the server did not issue, and regenerate the session ID after login and after privilege changes such as password change or role elevation. Regeneration prevents session fixation, where an attacker plants a known session ID in a victim's browser before login and then uses the same ID after the victim authenticates.",
          "#### The three attributes every session cookie needs The HttpOnly attribute prevents page JavaScript from reading the cookie. That does not stop cross-site scripting from acting within the page, but it stops the simplest and most damaging outcome: copying the session cookie and replaying it from elsewhere. The Secure attribute tells the browser to send the cookie only over HTTPS, protecting it from network observers and from accidental leakage over plain HTTP. In production, session cookies should always be Secure, and the site should redirect HTTP to HTTPS and use HSTS so the secure path is the only path. The SameSite attribute controls cross-site sending. Lax is a reasonable default for many applications, blocking cross-site POST sending while preserving normal navigation. Strict is stronger where the user experience allows it. None should be reserved for genuine cross-site needs and always paired with Secure.",
          "Two smaller attributes also matter. Path scopes where the cookie is sent; setting it to / is typical for a session cookie, while narrower paths can reduce exposure for admin areas in some designs. The Domain attribute deserves caution. If you do not set it, the cookie belongs to the exact host that set it. Setting a broad domain shares the cookie with subdomains, which means a weak or compromised subdomain can affect the main application's sessions. Prefer host-only cookies unless sharing is a deliberate requirement. Cookie name prefixes such as __Host- let browsers enforce that the cookie was set with Secure, Path=/, and no Domain attribute, which is a useful hardening step where supported.",
          "#### Expiry, idle timeout, and absolute timeout A session should not live forever. Two clocks matter. An idle timeout ends the session after a period of inactivity, which limits the value of a cookie taken from an unattended or shared computer. An absolute timeout ends the session after a fixed maximum lifetime no matter how active it is, forcing periodic re-authentication. Appropriate values depend on the sensitivity of the application; a banking product and a casual forum will choose differently. The cookie's Max-Age or Expires attribute controls how long the browser keeps it, but the server must also enforce expiry in its own session store. A cookie that the browser forgot is gone; a copied cookie presented later must still be rejected by the server after expiry or logout.",
          "Remember-me features need separate treatment. A long-lived remember-me cookie is effectively a credential and should be a random token stored hashed on the server, rotated on use, and revocable per device. Do not implement remember-me by simply giving the session cookie a very long life. Users should be able to see and revoke active sessions, especially after a password change. When a password is changed or reset, invalidate other sessions by default; that is often the moment a user is trying to lock an attacker out.",
          "#### Server-side sessions versus cookie-carried data Some frameworks store session data on the server and put only an opaque ID in the cookie. Others sign or encrypt session data into the cookie itself. Both can work, but the trade-offs differ. Server-side sessions make revocation and expiry straightforward because deleting the record ends the session. Cookie-carried sessions scale without a session store, but revocation is harder, data size is limited, and the signing or encryption key becomes critical. If session data travels in the cookie, sign it to prevent tampering, encrypt it if the contents are sensitive, and never place secrets or authorization decisions in it without server verification. For most applications that need logout, device management, or quick invalidation, server-side sessions are easier to reason about.",
          "The example below shows a session cookie configuration in an Express-style application. The secret comes from protected configuration, the cookie is HttpOnly, Secure, and SameSite=Lax, and the lifetime is bounded. In development over plain HTTP, Secure cookies will not be sent, so teams often toggle that flag by environment while keeping it on in production. That toggle should be explicit and tested, because a production deployment accidentally running with development cookie settings is a real and common failure.",
          "#### Protect the session beyond the cookie Cookie attributes are necessary but not sufficient. Session endpoints still need CSRF protection for state-changing requests, because SameSite reduces but does not eliminate forgery risk. Login endpoints need rate limiting and monitoring so session creation cannot be abused for credential stuffing. Session IDs should not appear in URLs, where they leak through logs, history, and referrer headers, and they should not be written to application logs. Bind sessions to additional signals cautiously; strict IP binding breaks mobile users whose addresses change, while ignoring obvious anomalies wastes a detection opportunity. A balanced approach is to flag or challenge sessions that suddenly change device or location characteristics for sensitive actions.",
          "Finally, test the lifecycle end to end. Confirm the cookie flags in a real browser against the production configuration, verify that logout truly invalidates the session on the server, check that the ID changes after login, and confirm that an old cookie is rejected after password change and after expiry. Session security failures are rarely exotic. They are missing attributes, IDs that never rotate, and sessions that never die. Each is easy to check and inexpensive to fix before an attacker checks them for you."
        ],
        "bullets": [
          "Use long, random, server-issued session IDs and rotate at login.",
          "Set HttpOnly, Secure, and SameSite on session cookies.",
          "Prefer host-only cookies; avoid broad Domain attributes.",
          "Enforce idle and absolute timeouts on the server.",
          "Invalidate sessions on logout and password change.",
          "Keep session IDs out of URLs and logs."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "See how your site presents itself to the outside world with a free CheckMyAPK scan for header, cookie-surface, and exposed-key issues. The Free plan includes 1 app or website slot to start."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "app.use(session({\n  name: \"__Host-session\",\n  secret: process.env.SESSION_SECRET,\n  resave: false,\n  saveUninitialized: false,\n  cookie: {\n    httpOnly: true,\n    secure: true,\n    sameSite: \"lax\",\n    path: \"/\",\n    maxAge: 1000 * 60 * 60 * 8\n  }\n}));",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What does HttpOnly do for a session cookie?",
        "a": "It prevents page JavaScript from reading the cookie, so an XSS flaw cannot simply copy and replay the session ID elsewhere. It does not remove the need to prevent XSS itself."
      },
      {
        "q": "Should SameSite be Lax or Strict?",
        "a": "Lax suits many applications because it blocks cross-site POST sending while keeping normal navigation smooth. Strict is stronger and works when users do not need to arrive signed in from external links."
      },
      {
        "q": "How long should a session last?",
        "a": "It depends on sensitivity. Combine an idle timeout with an absolute maximum lifetime, enforce both on the server, and treat remember-me as a separate revocable token."
      }
    ]
  },
  {
    "slug": "server-side-api-key-management",
    "title": "Server-Side API Key Management: A Practical Guide",
    "metaTitle": "Server-Side API Key Management: A Practical Guide | CheckMyAPK",
    "metaDescription": "Learn practical api key management for servers: storage, scoping, rotation, revocation, and monitoring without exposing keys to clients.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "api key management",
      "server-side api keys",
      "api key rotation",
      "api key security"
    ],
    "excerpt": "API keys belong on the server, scoped narrowly and rotated on a schedule. This guide covers storage, access control, and what to do when a key leaks.",
    "summaryPoints": [
      "Good api key management treats every key as a credential with an owner, a scope, and an expiry plan.",
      "Keep keys server-side, store them in a secrets manager or environment variables, restrict what each key can do, and be ready to revoke and rotate quickly."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "API keys are simple, which is exactly why they get mishandled. A key copied into a frontend bundle, a mobile app, a public repository, or a screenshot stops being a credential and becomes public information. Server-side api key management is the discipline of keeping keys where only your backend can use them, limiting what each key can do, and knowing how to replace one in minutes rather than days.",
          "The first rule is placement. If code runs in a browser or on a user's phone, anything embedded in it can be extracted. Minification and obfuscation slow people down; they do not create secrecy. When a third-party service requires a secret key, your client should call your own backend, and your backend should call the provider with the key attached. That proxy pattern also gives you a place to authenticate users, apply rate limits, validate input, and log usage per account instead of trusting anonymous traffic.",
          "#### Inventory every key you own You cannot manage keys you do not know about. Maintain an inventory that records, for each key: the provider, the purpose, the environment (development, staging, production), the owner on your team, the date created, the permissions granted, and where it is stored. Do not record the key value itself in the inventory. A spreadsheet or a page in your internal wiki is enough to start; the value matters less than the habit of registering a key when it is created and removing it when a project ends. Forgotten keys from old experiments are a common source of exposure because nobody is watching their usage or rotating them.",
          "Separate keys by environment and by service. A development key should never reach production data, and a key used by your billing worker should not be shared with your reporting job. Separation limits the blast radius of a leak and makes rotation easier, because you can replace one key without touching unrelated systems. If a provider lets you create multiple keys, use that feature instead of sharing one master key everywhere.",
          "#### Store keys outside your code Keys should never be committed to version control, hard-coded in source files, or baked into container images. Load them at runtime from environment variables injected by your platform, or better, from a dedicated secrets manager that provides access control, audit logs, and versioning. Restrict who and what can read each secret: your production service account may need the payment key, but your CI pipeline and your whole engineering team usually do not.",
          "Also protect keys in transit and in logs. Send them only over HTTPS, prefer authorization headers over query strings because URLs are commonly logged, and make sure your logging and error-reporting tools redact known secret patterns. A key that appears in an exception trace sent to a third-party error tracker has effectively been shared with that vendor and everyone with access to that project.",
          "#### Scope keys to the minimum permission Many providers let you restrict a key by permission, by IP address, by referrer, or by product. Use every restriction that fits. A key that only reads public data should not be able to write or delete. A server key should be limited to your server's egress IP addresses when the provider supports it. Scoping does not prevent a leak, but it determines how much damage a leaked key can do and how urgently you must respond.",
          "Where a provider offers short-lived tokens or signed requests instead of static keys, prefer them. Short-lived credentials reduce the window in which a stolen value is useful. If you must use static keys, treat rotation as routine maintenance rather than an emergency procedure.",
          "#### Rotate and revoke without downtime Rotation works best when your system can accept two keys at once. The usual sequence is: create a new key, deploy it alongside the old one, confirm traffic is using the new key, then revoke the old key. Some providers support overlapping keys natively; where they do not, your own configuration should allow a primary and a secondary value during the transition. Practice this before you need it. A rotation procedure that has never been tested tends to fail at the worst moment.",
          "Revocation is the emergency counterpart. If a key appears in a public place, assume it has been copied and revoke it immediately; do not wait to see whether it is abused. Then issue a replacement, update your deployment, and review provider logs for unfamiliar usage, unexpected IP addresses, or operations your application never performs. If the key granted access to user data, assess what could have been read and follow your incident-response and disclosure obligations.",
          "#### Monitor usage and set alerts Providers often expose usage dashboards or logs. Check them periodically for volume changes, new geographies, or error patterns that suggest someone else is using your key. Set billing or quota alerts where available so unusual consumption is noticed early. On your own side, log which key identifier (not the secret value) each outbound request used, so you can correlate your traffic with the provider's records during an investigation.",
          "A short checklist pulls this together:",
          "None of this requires exotic tooling. It requires treating keys as credentials with a lifecycle: created deliberately, stored safely, scoped narrowly, watched, rotated, and revoked when their job ends. Teams that build those habits find that a leaked key becomes an inconvenience instead of a crisis."
        ],
        "bullets": [
          "Keep secret keys only on servers; proxy client requests through your backend.",
          "Inventory every key with an owner, purpose, environment, and permissions.",
          "Store values in a secrets manager or environment variables, never in code.",
          "Scope each key to the minimum permission and network restrictions available.",
          "Rotate on a schedule with an overlap period; revoke immediately on exposure.",
          "Monitor usage and alert on anomalies."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want a quick look at what your site or app exposes publicly? Run a free CheckMyAPK scan of your website/API surface or APK for leaked keys, manifest flags, headers, and CORS issues. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Server-side only: the key is read from the environment,\n// never shipped to the browser or mobile app.\nconst apiKey = process.env.EXAMPLE_PROVIDER_API_KEY;\nif (!apiKey) {\n  throw new Error(\"EXAMPLE_PROVIDER_API_KEY is not configured\");\n}\n\nasync function fetchProviderData(userId) {\n  const response = await fetch(\"https://api.example.com/v1/records\", {\n    headers: {\n      Authorization: `Bearer ${apiKey}`,\n      \"X-Request-User\": userId,\n    },\n  });\n  if (!response.ok) {\n    throw new Error(`Provider request failed: ${response.status}`);\n  }\n  return response.json();\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I put an API key in my frontend if I restrict it by domain?",
        "a": "Some providers issue publishable or browser keys designed for client use with referrer restrictions; those are fine to expose. Secret keys are different and must stay server-side, because domain restrictions can be spoofed by non-browser clients."
      },
      {
        "q": "How often should I rotate API keys?",
        "a": "There is no universal interval. Rotate on a regular schedule that fits your risk and operational capacity, and immediately whenever a key may have been exposed or a team member with access leaves."
      },
      {
        "q": "What should I do first if a key leaks publicly?",
        "a": "Revoke it first, then issue and deploy a replacement, then review usage logs for abuse. Removing the public copy does not help if the key remains valid."
      }
    ]
  },
  {
    "slug": "secrets-management-environment-variables",
    "title": "Secrets Management with Environment Variables, Done Right",
    "metaTitle": "Secrets Management with Environment Variables, Done Right | CheckMyAPK",
    "metaDescription": "Practical secrets management with environment variables: naming, loading, validation, separation by environment, and common mistakes to avoid.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "secrets management",
      "environment variables security",
      "env secrets",
      "secret storage"
    ],
    "excerpt": "Environment variables are a solid baseline for secrets management when they are injected at runtime, validated at startup, and kept out of code and images.",
    "summaryPoints": [
      "Environment variables keep secrets out of source code, but they are not magic.",
      "This article explains how to name, load, and validate them, how to separate environments, and when to graduate to a dedicated secrets manager."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Almost every application needs secrets: database passwords, API keys, signing keys, and tokens for third-party services. Secrets management is how you supply those values to your application without writing them into code, committing them to a repository, or sharing them in chat messages. Environment variables are the most common mechanism, and used carefully they are a reasonable baseline. Used carelessly, they create a false sense of security.",
          "The core idea is separation between code and configuration. Your code describes how to connect to a database; the environment supplies which database and with what credentials. The same build artifact can then run in development, staging, and production with different values, and a leaked repository does not automatically leak production credentials. This only works if secrets truly stay out of the repository, including in example files, test fixtures, and commit history.",
          "#### Name variables clearly and document them Give each variable a specific, unambiguous name that identifies the service and purpose, such as DATABASE_URL, PAYMENT_API_KEY, or SESSION_SIGNING_SECRET. Avoid generic names like KEY or SECRET that collide between libraries. Maintain a committed .env.example file listing every variable name with a placeholder value and a short comment, so new developers know what to configure without seeing real secrets. The example file must contain only fake values; a real credential pasted there \"temporarily\" tends to stay.",
          "Prefix variables that are safe to expose to a frontend distinctly, and understand your framework's convention. Some frameworks inline variables with a public prefix into the browser bundle at build time. Anything inlined that way is public, no matter what you named it. Secret variables must never use that prefix, and it is worth searching your built assets occasionally to confirm no secret value slipped in.",
          "#### Load secrets at runtime, not build time Inject environment variables when the process starts, through your hosting platform, container orchestrator, or a local .env file that is excluded from version control. Do not bake secrets into container images with build arguments or ENV instructions in a Dockerfile: image layers can be inspected by anyone who can pull the image, and build arguments may be recorded in image metadata. Runtime injection keeps the artifact shareable while the secret stays in the deployment environment.",
          "For local development, a .env file is convenient, but treat it as a secret file. Add it to .gitignore before you create it, keep its permissions restrictive, and never copy a production .env to a laptop for debugging. Use separate, low-privilege credentials for development so a compromised laptop does not become a production incident.",
          "#### Validate configuration at startup Fail fast when configuration is missing or malformed. At startup, check that every required variable is present and non-empty, and that values parse correctly — a port is a number, a URL is a URL. A clear error message naming the missing variable saves hours compared with a mysterious failure on the first request. Validation also catches the dangerous case where an application silently falls back to a default credential or an insecure default setting because a variable was not set.",
          "Be careful with error messages and logs: name the variable, never print its value. The same applies to health-check endpoints and debug pages, which should not dump the process environment. Frameworks sometimes expose environment details on error pages in development mode; make sure development mode is off in production.",
          "#### Separate environments and limit access Each environment gets its own secrets. Development, staging, and production should not share database passwords or API keys, and staging should not contain copies of production data protected by weaker credentials. Limit who can view or change production variables in your hosting platform, and prefer platforms that log access and changes. When a team member leaves, rotate the secrets they could access; environment variables do not expire on their own.",
          "Remember that environment variables are visible to the process and, depending on the platform, to other processes or users on the same machine, and they can appear in crash dumps or diagnostic output. That is usually an acceptable trade-off for a baseline, but it is one reason larger teams move to a secrets manager that provides short-lived credentials, fine-grained access policies, audit trails, and automated rotation.",
          "#### Know when to graduate to a secrets manager A dedicated secrets manager becomes worthwhile when you have many services, need audit logs of who accessed which secret, want automatic rotation, or must meet compliance requirements. The migration path is straightforward if your code already reads configuration from one place: replace the source of values while keeping variable names stable. Many secrets managers can also inject values as environment variables, so the application code may not change at all.",
          "Whatever mechanism you use, a few habits matter most:",
          "Environment variables will not solve every secrets problem, but combined with separation, validation, and access control they prevent the most common failures: credentials in repositories, shared production keys on laptops, and silent insecure defaults. Start there, and add a secrets manager when your scale or audit needs demand it."
        ],
        "bullets": [
          "Keep secrets out of code, images, tickets, and chat; rotate any that appear there.",
          "Commit only .env.example with placeholders; gitignore real .env files.",
          "Use distinct credentials per environment and per service.",
          "Validate required variables at startup and fail with a clear message.",
          "Never log secret values or expose the environment through debug endpoints.",
          "Restrict and audit who can read or change production configuration."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Curious whether secrets are visible from outside your deployment? CheckMyAPK offers a free scan of your website/API surface or APK for leaked keys, manifest flags, headers, and CORS problems — the Free plan covers 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// config.js — read and validate environment variables in one place.\nfunction requireEnv(name) {\n  const value = process.env[name];\n  if (!value) {\n    throw new Error(`Missing required environment variable: ${name}`);\n  }\n  return value;\n}\n\nexport const config = {\n  databaseUrl: requireEnv(\"DATABASE_URL\"),\n  paymentApiKey: requireEnv(\"PAYMENT_API_KEY\"),\n  sessionSecret: requireEnv(\"SESSION_SIGNING_SECRET\"),\n  port: Number(process.env.PORT || 3000),\n};",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Are environment variables secure enough for production secrets?",
        "a": "They are a widely used baseline and far better than hard-coding. Their limits are visibility to the process environment and lack of built-in rotation or audit, which a secrets manager addresses."
      },
      {
        "q": "Should I commit a .env file if the repository is private?",
        "a": "No. Private repositories get cloned, forked, and accessed by CI systems and former team members. Keep real values out of version control entirely and commit only an example file with placeholders."
      },
      {
        "q": "What if a secret was committed in the past and later deleted?",
        "a": "Treat it as exposed. It remains in history and in existing clones, so rotate the credential and then clean the history if needed."
      }
    ]
  },
  {
    "slug": "exposed-env-file-how-to-fix",
    "title": "Exposed .env File: How to Fix It and Rotate Secrets",
    "metaTitle": "Exposed .env File: How to Fix It and Rotate Secrets | CheckMyAPK",
    "metaDescription": "Found your .env file exposed online? Block access, rotate every secret inside, check logs, and prevent it happening again. Step-by-step fix.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "env file exposed",
      "dotenv exposure",
      "env file security",
      "rotate leaked secrets"
    ],
    "excerpt": "An exposed .env file hands attackers your database passwords and API keys. Block it, rotate everything inside, and fix the deployment so it cannot recur.",
    "summaryPoints": [
      "If your .env file is reachable over the web, assume every value in it is compromised.",
      "This guide walks through confirming the exposure, blocking access at the server, rotating each secret, reviewing logs, and preventing a repeat."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Few findings are as urgent as discovering that your .env file is downloadable from your website. That file typically contains database credentials, API keys, mail server passwords, and signing secrets — effectively the keys to your application. Automated scanners probe for /.env constantly, so an env file exposed today should be treated as an env file already collected by strangers. The response has two halves: stop the exposure, and replace every secret the file contained. Doing only the first half leaves valid credentials in unknown hands.",
          "Start by confirming the exposure yourself. Request the URL from outside your network, for example with curl https://your-site.example/.env, and check whether you receive file contents rather than a 403 or 404 response. Also check common variants such as /.env.local, /.env.production, /.env.bak, and backup copies your editor or deployment tool may have created. Note exactly which files were reachable; that determines which secrets must be rotated.",
          "#### Why .env files end up exposed The usual cause is a web server document root that points at the project directory instead of a dedicated public folder. Frameworks such as Laravel and many Node setups expect only a public/ directory to be web-accessible, with .env sitting one level above it. If the whole project is served, every file in it — .env, configuration, backups — becomes a URL. Other causes include deploying by copying the entire project folder to a shared host, static-site generators publishing the project root, and server rules that block dotfiles for one server (say, Apache .htaccess) but are lost when migrating to another (such as Nginx, which ignores .htaccess).",
          "#### Step 1: Block access at the server Fix the document root first if you can: point the web server at the public directory only. As a second layer, add explicit deny rules for dotfiles and sensitive paths. Defense in depth matters because a future migration or misconfiguration can silently remove one layer.",
          "For Nginx, a location block returning 404 for dotfiles is a common pattern. For Apache, FilesMatch rules or the framework's shipped .htaccess can deny access, provided overrides are enabled. After changing configuration, reload the server and re-test from outside, including the variants you found earlier. A rule that works for /.env but not /.env.production is only half a fix.",
          "The exception for .well-known keeps certificate validation and similar standard paths working. Test your site's normal pages afterwards to make sure the rule did not break legitimate routes.",
          "#### Step 2: Rotate every secret in the file Blocking access does not un-leak the contents. Rotate each credential the file contained: database passwords, API keys, SMTP credentials, cloud access keys, and application signing secrets. Rotating a session or cookie signing secret will log users out, which is acceptable compared with leaving a known secret valid. Where a provider supports overlapping credentials, create the new one, deploy it, verify, then revoke the old. Where it does not, schedule a brief maintenance window rather than skipping rotation.",
          "Update the values wherever they are used: the production environment, CI variables, background workers, and any other service sharing the credential. This is also the moment to stop sharing one credential across environments — issue separate values for staging and production so the next incident is smaller.",
          "#### Step 3: Review logs and look for abuse Check web server access logs for requests to /.env and its variants, noting dates, source addresses, and response codes. A 200 response to an unfamiliar address means the file was downloaded. Then look for consequences: database logins from unexpected addresses, API usage you cannot account for, new admin users, password resets, or outbound mail you did not send. Providers' dashboards and logs help here. If user data may have been accessed, follow your incident-response process and any notification obligations that apply to you.",
          "Preserve relevant logs before they rotate away. Even if you find no sign of abuse, absence of evidence is not proof the file was never taken, which is why rotation in step 2 is not optional.",
          "#### Step 4: Prevent a repeat Move secrets out of the web-accessible tree entirely, or better, inject them through your platform's environment configuration or a secrets manager so no .env file exists on the server at all. Add .env to .gitignore and confirm it was never committed; if it was, rotate again and clean history. Add a deployment check that requests /.env after each release and fails the deploy if it returns anything other than 403 or 404. Finally, scan your other sites and subdomains — the same deployment mistake often exists in more than one place.",
          "A compact checklist for the whole response:",
          "An exposed .env is serious but recoverable. Teams that block access, rotate thoroughly, and fix the deployment pattern come out with stronger configuration than they had before — the key is treating the file's contents as public from the moment you find the problem."
        ],
        "bullets": [
          "Confirm exposure from outside, including .env variants and backups.",
          "Fix the document root and add explicit dotfile deny rules.",
          "Rotate every secret the file contained; revoke the old values.",
          "Review access logs and provider activity for abuse.",
          "Remove secrets from the web tree; inject them at runtime instead.",
          "Add a post-deploy check so exposure is caught immediately next time."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Not sure what your deployment exposes to the internet? Run a free CheckMyAPK scan against your website/API surface or APK to check for leaked keys, manifest flags, headers, and CORS issues. Free plan: 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "nginx",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Nginx: deny access to dotfiles such as .env and .git\nlocation ~ /\\.(?!well-known).* {\n    deny all;\n    return 404;\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "If I block access quickly, do I still need to rotate secrets?",
        "a": "Yes. You cannot know who downloaded the file before you blocked it, and automated scanners request it routinely. Rotation is what makes the leaked copy useless."
      },
      {
        "q": "My server returns 403 for /.env — is that safe?",
        "a": "A 403 means access is denied, which is the goal, though returning 404 reveals slightly less. Either is fine as long as the file contents are never served; also test variants like /.env.local."
      },
      {
        "q": "Should the .env file exist on the server at all?",
        "a": "It can, if it sits outside the document root with restrictive permissions. Injecting secrets via platform configuration or a secrets manager removes the file from the server and is generally preferable."
      }
    ]
  },
  {
    "slug": "exposed-git-folder-on-your-server",
    "title": "Exposed .git Folder on Your Server: Risks and Fixes",
    "metaTitle": "Exposed .git Folder on Your Server: Risks and Fixes | CheckMyAPK",
    "metaDescription": "An exposed .git folder can leak your full source code and history. Learn how it happens, how to block it, and what to rotate afterwards.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "git folder exposed",
      "dotgit exposure",
      "git directory security",
      "source code leak"
    ],
    "excerpt": "If /.git is reachable on your website, attackers can reconstruct your source code and history, including old secrets. Block it and audit what leaked.",
    "summaryPoints": [
      "A publicly accessible .git directory lets anyone download your repository, including deleted files and previously committed secrets.",
      "This article explains the risk, how to test for it, how to block access, and how to clean up afterwards."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Deploying a website by cloning a Git repository into the web root is convenient, and it is also how many sites end up with a git folder exposed to the entire internet. The .git directory contains everything needed to reconstruct your project: current source code, full commit history, branch names, remote URLs, and files you deleted long ago. If a secret was ever committed — an API key, a database password, a private configuration file — it is still in that history, waiting to be extracted.",
          "Attackers do not need to guess. Requests for /.git/HEAD and /.git/config are part of routine automated scanning, and tools exist that rebuild a working repository from a partially exposed .git directory by fetching objects one by one. Even when directory listing is disabled, predictable file paths inside .git make reconstruction feasible. Treat a reachable .git folder as a full source-code disclosure.",
          "#### How to check whether you are exposed From outside your network, request a few well-known paths: /.git/HEAD, /.git/config, and /.git/logs/HEAD. If any returns file contents — HEAD typically contains a reference like ref: refs/heads/main — the folder is exposed. Check every domain and subdomain, including staging and old marketing sites, because deployment habits repeat. Also check for related leftovers such as /.svn/, /.hg/, backup archives like backup.zip, and editor swap files, which leak similar information.",
          "A 403 or 404 response is what you want. Be careful with single-page application fallbacks that return your app's HTML with a 200 status for every path; that can mask the test, so inspect the response body rather than trusting the status code alone.",
          "#### Why source code disclosure matters Source code reveals how your application works: routes, authentication logic, validation rules, internal API endpoints, and the exact versions of dependencies you use. That knowledge makes other attacks faster and more targeted. History is worse. Deleted files remain in history, so a .env file committed once and removed in the next commit is still fully recoverable. Commit messages and author details can expose internal names, email addresses, and infrastructure details. Remote URLs in .git/config sometimes embed credentials or reveal private repository locations.",
          "Even if your code contains no secrets today, exposure removes the assumption that attackers must probe your application blindly. Security should not depend on code secrecy, but there is no reason to hand out a map.",
          "#### Fix the deployment, not just the symptom The cleanest fix is to stop deploying the repository into the web root. Build an artifact — compiled assets, a container image, or a release archive — and deploy only the files the site needs, with the document root pointing at a public directory. The .git folder should not exist on the production server at all.",
          "If you must deploy by pulling a repository on the server, keep the checkout outside the document root and serve only the public subdirectory. As a second layer, add server rules denying access to dotfiles and version-control directories, so a future misconfiguration does not silently re-expose them.",
          "For Nginx, the equivalent is a location block matching /\\. paths and returning 404, with an exception for .well-known if you use it. After applying rules, reload the server and re-test the paths from outside, then confirm normal pages and assets still load.",
          "#### Audit what was in the repository Once access is blocked, assess what the exposed history contained. Search the full history for secrets: API keys, passwords, private keys, tokens, and configuration files. Tools designed for secret scanning can help, but even a manual search for common patterns is better than nothing. Every credential that ever appeared in the repository must be rotated, because you cannot know who downloaded it or when. This includes credentials in deleted files and old branches.",
          "Review access logs for requests under /.git/ to understand how long the folder was reachable and whether it was downloaded. Preserve those logs. If the repository contained user data, database dumps, or private keys, treat the incident accordingly and follow your response and notification process.",
          "#### Prevent it from coming back Add the check to your deployment pipeline: after each deploy, request /.git/HEAD and /.env on the production URL and fail the pipeline if either returns content. Add secret scanning to your repository so credentials are caught before they are committed, and keep a .gitignore that covers environment files, keys, and backups from the first commit. Periodically scan your public surface the way an outsider would, including subdomains you may have forgotten.",
          "Checklist:",
          "A git folder exposed on a production server is a deployment mistake, not a sophisticated attack, and it is entirely preventable. Fix the deployment pattern once, rotate what history contained, and verify with an outside check so it stays fixed."
        ],
        "bullets": [
          "Test /.git/HEAD, /.git/config, and similar paths on every host.",
          "Deploy artifacts or serve only a public directory; keep .git off the server.",
          "Add explicit deny rules for dotfiles as a second layer.",
          "Search full history for secrets and rotate everything found.",
          "Review logs for downloads and preserve them.",
          "Automate a post-deploy exposure check."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want an outsider's view of your public surface? CheckMyAPK can scan your website/API surface or APK for leaked keys, manifest flags, headers, and CORS issues for free — the Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "apache",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Apache: block version-control and dotfile access\n<FilesMatch \"^\\.\">\n    Require all denied\n</FilesMatch>\nRedirectMatch 404 /\\.(git|svn|hg)(/|$)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Directory listing is disabled — can attackers still get my code?",
        "a": "Yes. Files inside .git have predictable names, and known tools reconstruct repositories by requesting objects directly. Disabling listing is not protection."
      },
      {
        "q": "I deleted the secret from the repo months ago. Is it still at risk?",
        "a": "Yes, if the .git folder was exposed. Deleted content remains in commit history and can be recovered from the exposed objects, so rotate that credential."
      },
      {
        "q": "Is blocking /.git with server rules enough on its own?",
        "a": "It stops the immediate exposure, but keeping the repository out of the web root is more robust. Use both: correct deployment plus deny rules as a backstop."
      }
    ]
  },
  {
    "slug": "source-maps-in-production",
    "title": "Source Maps in Production: Risks and Safer Options",
    "metaTitle": "Source Maps in Production: Risks and Safer Options | CheckMyAPK",
    "metaDescription": "A source map exposed in production reveals your original frontend code. Learn the trade-offs and safer ways to debug without publishing maps.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "source map exposed",
      "javascript source maps",
      "production debugging",
      "frontend security"
    ],
    "excerpt": "Source maps make production debugging easier and your original code readable by anyone. Here is how to keep the benefit without publishing the maps.",
    "summaryPoints": [
      "Public source maps let anyone reconstruct your unminified frontend source, comments included.",
      "This article explains what maps contain, when publishing them is acceptable, and how to use private maps for error tracking instead."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Modern frontend builds minify and bundle JavaScript, turning readable source files into compact output that is hard to debug. Source maps bridge that gap: a .map file maps positions in the minified bundle back to the original files, lines, and variable names. Browser developer tools load the map automatically when the bundle references it, which is wonderful for debugging — and means anyone visiting your site can read your original source code almost as you wrote it. A source map exposed in production is therefore a deliberate trade-off, not a neutral default.",
          "It is worth being precise about the risk. Your frontend code is already delivered to every visitor; minification is not encryption, and a determined person can read and understand a minified bundle. Source maps lower the effort dramatically by restoring file structure, original names, and often the full original source text embedded in the map. Comments, internal naming, feature flags, unfinished features, and API endpoint details become easy to find. If a secret was mistakenly included in frontend code, a source map makes it trivial to locate — though the secret was already exposed in the bundle itself.",
          "#### What a source map contains A typical map is a JSON file with fields for the generated file, the list of original sources, mappings between positions, and frequently a sourcesContent field holding the complete original text of each source file. That last field is why maps are so revealing: no reconstruction is needed, the source is simply there. Maps also reveal your project structure, dependency versions in some setups, and internal file paths from the build machine.",
          "Check what your own site publishes. Open your production bundle and look for a trailing sourceMappingURL comment, then request that .map URL. If it loads, your maps are public. Also check whether your build uploads maps to a public storage bucket or CDN path that anyone can guess or enumerate from the bundle reference.",
          "#### When public source maps are acceptable For open-source projects, public maps cost nothing; the source is already published. Some teams also accept public maps for public-facing marketing sites where the code holds no sensitive logic and faster debugging by anyone is harmless. The decision should be conscious, though. Ask what the map reveals beyond the bundle: internal admin routes, unreleased feature code, comments about security workarounds, or third-party code you license rather than own. If any of that matters, keep maps private.",
          "Never treat removing source maps as a security control for secrets. API keys and credentials must not be in frontend code at all, with or without maps. Removing maps raises the effort to read your code; it does not make embedded secrets safe.",
          "#### The better pattern: private maps for error tracking Most teams want source maps for one reason: readable stack traces when production errors occur. Error-tracking services solve this by accepting map uploads privately. Your build generates maps, uploads them to the error tracker tagged with a release identifier, and does not publish them to your public server or CDN. When an error arrives, the service applies the map server-side and shows you the original location, while visitors receive only the minified bundle.",
          "To do this, configure your bundler to generate maps without referencing them in the output, or strip the sourceMappingURL comment after upload. Many bundlers support a \"hidden source map\" mode designed exactly for this: maps are generated but not linked from the bundle. Upload them during your release process, then delete them from the deploy artifact or exclude them from what gets published. Verify afterwards by requesting the expected .map URL on production and confirming it returns 404.",
          "Other bundlers offer equivalent options; the principle is the same. Keep the map, remove the public link, and control who can access the uploaded copies.",
          "#### If you keep maps public, reduce what they reveal Some organizations publish maps intentionally for transparency or to help users debug integrations. In that case, review the contents first: ensure no secrets, internal URLs, or sensitive comments are present, and consider excluding sourcesContent so the map helps with positions but does not embed full source text. Be aware that without embedded content, tools can still use file names and mappings, so this reduces rather than eliminates disclosure.",
          "Also remember maps for CSS and for server-side bundles. A map for a Node service accidentally served as a static file exposes backend code, which is more sensitive than frontend code. Audit static file serving so build artifacts you did not intend to publish — maps, manifests, backups — are not reachable.",
          "#### A practical checklist",
          "Source maps are a debugging tool, and like most tools they belong in the hands of your team rather than the open internet. Keeping them private preserves readable stack traces while denying casual readers a neatly reconstructed copy of your codebase."
        ],
        "bullets": [
          "Check production bundles for sourceMappingURL and test the map URL.",
          "Decide deliberately whether public maps are acceptable for each app.",
          "Prefer hidden maps uploaded privately to your error tracker.",
          "Exclude .map files from deployment artifacts and public buckets.",
          "Search frontend code and maps for secrets; remove and rotate any found.",
          "Re-verify after releases, since build changes can re-enable public maps."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "See what else your site reveals to visitors: run a free CheckMyAPK scan of your website/API surface or APK for leaked keys, manifest flags, headers, and CORS issues. The Free plan gives you 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// webpack.config.js — generate maps for your error tracker,\n// but do not reference them from the public bundle.\nmodule.exports = {\n  mode: \"production\",\n  devtool: \"hidden-source-map\",\n  // Upload the generated .map files to your error-tracking\n  // service during release, and exclude them from deployment.\n};",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does removing source maps make my frontend code secure?",
        "a": "No. The minified bundle is still delivered to browsers and can be read. Removing maps raises effort and hides comments and structure, but secrets must never be in frontend code regardless."
      },
      {
        "q": "How do I debug production errors without public maps?",
        "a": "Generate hidden source maps and upload them privately to your error-tracking service, which applies them to stack traces server-side. You keep readable traces without publishing the maps."
      },
      {
        "q": "Are source maps a problem for open-source projects?",
        "a": "Generally not, since the source is already public. Still check that maps do not embed secrets or internal paths from your build environment."
      }
    ]
  },
  {
    "slug": "firebase-security-rules-guide",
    "title": "Firebase Security Rules Guide: Lock Down Your Data",
    "metaTitle": "Firebase Security Rules Guide: Lock Down Your Data | CheckMyAPK",
    "metaDescription": "Write firebase security rules that actually protect your data: deny by default, check auth, validate fields, and test before you deploy.",
    "category": "Cloud & BaaS",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "firebase security rules",
      "firestore rules",
      "realtime database rules",
      "firebase authentication"
    ],
    "excerpt": "Firebase apps talk directly to the database, so security rules are your authorization layer. Deny by default, tie access to the signed-in user, and validate writes.",
    "summaryPoints": [
      "Because Firebase clients connect straight to Firestore, Realtime Database, and Storage, firebase security rules decide who can read and write what.",
      "This guide covers deny-by-default design, per-user access, data validation, and testing."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Firebase's client SDKs connect your app directly to Cloud Firestore, the Realtime Database, and Cloud Storage. There is no traditional backend server checking each request, which means firebase security rules are not an optional extra — they are your authorization layer. The Firebase API key in your app configuration identifies your project; it does not protect your data. Anyone who extracts that configuration can talk to your database endpoints, and only your rules decide what they can do.",
          "The most dangerous rules are the permissive ones used during early development, such as allowing all reads and writes while you prototype. If those reach production, anyone can read, modify, or delete your data without signing in. Start from the opposite direction: deny everything, then open exactly the paths your app needs, for exactly the users who should have them.",
          "#### Deny by default and structure data around users Design your data so rules are easy to write. A common Firestore pattern stores per-user data under a document keyed by the user's ID, such as users/{userId}/notes/{noteId}. The rule then compares the path's userId with the authenticated user's ID from request.auth.uid. If they match, access is allowed; otherwise it is denied. This is simple, auditable, and scales without complex queries in rules.",
          "Avoid designs where authorization depends on reading many other documents, because rules have limits on document access calls and complex rules become hard to reason about. Denormalize a small amount of ownership information onto documents when it makes rules straightforward — for example, storing an ownerId field on each document and checking it in the rule.",
          "#### Require authentication and check ownership Every rule should begin by asking who is making the request. In Firestore rules, request.auth is null for unauthenticated requests. Require it to be non-null, then check ownership or role. For shared or public data, be explicit about what anonymous users may read, and never let anonymous users write unless the feature truly requires it and is protected by validation and abuse controls.",
          "Roles can be implemented with custom claims on the user's ID token, set through the Firebase Admin SDK from a trusted server environment. A rule can then check a claim such as request.auth.token.admin == true. Keep role assignment server-side only; clients must never be able to grant themselves claims or write to whatever collection your rules trust for roles without strict checks.",
          "#### Validate the shape of writes Authentication answers who; validation answers what. Rules can inspect incoming data through request.resource.data and enforce that required fields exist, have the right types, stay within size limits, and that immutable fields like ownerId and createdAt do not change on update. Validation in rules matters because a signed-in user can bypass your app's UI and send requests directly with the SDK or REST API. Client-side validation improves user experience; rules validation enforces the actual constraints.",
          "Also restrict which fields can be written at all. If a user profile document contains a plan or isAdmin field that only your server should set, your rule must prevent clients from creating or modifying that field, or store such fields in a separate document clients cannot write.",
          "Note the hasOnly check: it prevents clients from adding unexpected fields, which closes a whole class of privilege-escalation tricks through extra properties.",
          "#### Apply the same thinking to Storage and Realtime Database Cloud Storage rules use a similar model with paths and request.auth, and can also validate file size and content type on upload. Restrict uploads to the owner's folder, cap file sizes, and allow only the content types your app expects. For the Realtime Database, rules are JSON expressions with .read and .write at each path; remember that a grant at a parent path cannot be revoked deeper in the tree, so keep grants as narrow and as deep as possible.",
          "#### Test rules before and after deploying Firebase provides a rules simulator in the console and the Emulator Suite for local testing, including unit-testing libraries for rules. Write tests for the cases that matter: an unauthenticated user is denied, a user can read their own data, a user cannot read another user's data, and invalid writes are rejected. Run these tests in CI so a rules change cannot silently open access. After deploying, verify behavior with a real unauthenticated request against your project, the same way an outsider would.",
          "Checklist:",
          "Firebase makes it easy to ship quickly, and rules are where safety is decided. Deny by default, tie data to owners, validate writes, and test — that combination turns a public endpoint into a properly guarded database."
        ],
        "bullets": [
          "Start from deny-all; open only the paths your app needs.",
          "Require authentication and match request.auth.uid to the data owner.",
          "Validate field names, types, and sizes on every write.",
          "Keep privileged fields writable only by your server via the Admin SDK.",
          "Apply equivalent rules to Storage and Realtime Database.",
          "Test rules in the emulator and in CI; verify after deployment."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Building on Firebase or another backend? CheckMyAPK's free scan checks your website/API surface or APK for leaked keys, manifest flags, headers, and CORS issues — Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    // Deny everything by default\n    match /{document=**} {\n      allow read, write: if false;\n    }\n\n    // Users can access only their own notes\n    match /users/{userId}/notes/{noteId} {\n      allow read, delete: if request.auth != null\n        && request.auth.uid == userId;\n      allow create, update: if request.auth != null\n        && request.auth.uid == userId\n        && request.resource.data.title is string\n        && request.resource.data.title.size() > 0\n        && request.resource.data.title.size() <= 200\n        && request.resource.data.keys()\n             .hasOnly(['title', 'body', 'updatedAt']);\n    }\n  }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is my Firebase API key a secret I must hide?",
        "a": "No. The API key identifies your project and is expected in client apps. Protection comes from security rules, authentication, and restricting the key's use where the platform allows."
      },
      {
        "q": "Can users bypass my app and query Firestore directly?",
        "a": "Yes, using the same configuration your app uses. That is normal for Firebase, which is why rules must enforce authorization and validation on every request."
      },
      {
        "q": "How do I handle admin access in rules?",
        "a": "Use custom claims set via the Admin SDK from a trusted server, and check the claim in rules. Never let clients write the data your rules rely on for roles."
      }
    ]
  },
  {
    "slug": "supabase-row-level-security",
    "title": "Supabase Row Level Security: Policies That Protect Data",
    "metaTitle": "Supabase Row Level Security: Policies That Protect Data | CheckMyAPK",
    "metaDescription": "Enable supabase rls on every table and write policies tied to auth.uid() so users can only access their own rows. Includes examples and pitfalls.",
    "category": "Cloud & BaaS",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "supabase rls",
      "row level security postgres",
      "supabase policies",
      "supabase anon key"
    ],
    "excerpt": "Supabase exposes your Postgres database through an API, so row level security is what stands between users and each other's data. Enable it everywhere.",
    "summaryPoints": [
      "With Supabase, the anon key reaches every browser, so supabase rls policies are your real authorization layer.",
      "This guide shows how to enable RLS, write per-user policies, handle public data, and avoid common mistakes."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Supabase gives your frontend direct access to a Postgres database through its API layer, using an anon key that is designed to be public. That architecture is productive, but it means authorization cannot live only in your UI. Supabase rls — Postgres row level security — is the mechanism that decides, for every query, which rows the current user may see or change. If RLS is disabled on a table exposed through the API, anyone with the anon key can potentially read and modify all of its rows.",
          "The mental model is simple. Each table can have RLS enabled, and once enabled, access is denied unless a policy grants it. Policies are SQL expressions evaluated per row, typically comparing a column such as user_id with auth.uid(), the ID of the signed-in user from their JWT. Your application code still filters queries for usability, but the database enforces the boundary even if someone crafts requests by hand.",
          "#### Enable RLS on every table in exposed schemas The first step is inventory. Every table in schemas exposed through the API — typically public — should have RLS enabled, including tables you consider internal or harmless. A forgotten table without RLS is a common finding because new tables are created during development and the enable step is missed. Make enabling RLS part of your migration template so it happens with table creation, not as a later cleanup.",
          "Remember that the service role key bypasses RLS entirely. It belongs only on trusted servers, never in frontend code, mobile apps, or public repositories. If a service role key leaks, row level security cannot help you; rotate it immediately. Treat the anon key as public identification and the service role key as a full-access credential.",
          "#### Write policies around ownership Most applications follow an ownership pattern: each row belongs to a user, and users can access only their own rows. Store the owner's ID in a user_id column, ideally defaulting to auth.uid() so inserts set it automatically, and write separate policies for select, insert, update, and delete. Being explicit per operation prevents surprises — for example, allowing users to read their rows but not delete them, if that is what your product requires.",
          "For inserts and updates, use WITH CHECK to constrain the new row, not just USING to constrain visible rows. Without a check, a user might insert a row with someone else's user_id or update their row to belong to another user. A sound update policy checks both: the existing row is theirs, and the resulting row is still theirs.",
          "Policies apply to specific database roles. Supabase requests run as the anon role when signed out and the authenticated role when signed in, so consider which role each policy targets. A policy without a role restriction applies broadly; being explicit makes intent clear and review easier.",
          "#### Handle public and shared data deliberately Some data is meant to be public, such as published blog posts or product listings. A select policy of using (true) grants read access to everyone, including anonymous visitors. That is fine when intended, but scope it: public read, authenticated write, owner-only modification. For partially public data, encode the condition in the policy, for example allowing select when is_published = true or when the row belongs to the requester.",
          "Shared data, such as team workspaces, needs membership checks. A policy can test whether the user belongs to the row's team by querying a membership table. Keep those membership tables themselves protected by RLS, and be careful to avoid recursive policy definitions that query the same table they protect in ways Postgres cannot resolve. Index the columns your policies filter on, such as user_id and team IDs, so policy checks stay fast as tables grow.",
          "#### Common pitfalls to avoid Several mistakes recur. Enabling RLS but writing a permissive policy like using (true) for all operations defeats the purpose. Forgetting WITH CHECK on insert or update allows ownership spoofing. Storing authorization data in user-editable profile fields lets users promote themselves; role information should live where users cannot modify it, or in JWT claims managed server-side. Views and functions need attention too: by default, views may run with the view owner's permissions, so check how your views interact with RLS and use security-invoker options where appropriate. Finally, storage buckets have their own policies; protect files with the same ownership logic as rows.",
          "#### Test policies like an attacker Create two test users and verify, through the API rather than only the UI, that each can access their own data and cannot access the other's. Test signed-out access as well. Repeat these checks when policies change, ideally as automated tests against a local or staging Supabase instance. Review the policy list for every table periodically; a quick query of the Postgres catalogs shows which tables have RLS enabled and what policies exist, making audits straightforward.",
          "Checklist:",
          "Row level security moves authorization into the database, where it applies to every client equally. Enable it everywhere, write ownership policies carefully, and test from the outside — then the public anon key stops being a worry."
        ],
        "bullets": [
          "Enable RLS on every table in API-exposed schemas, in the same migration.",
          "Keep the service role key server-side only; it bypasses RLS.",
          "Write per-operation policies comparing auth.uid() to the owner column.",
          "Use WITH CHECK on insert and update to prevent ownership spoofing.",
          "Make public data explicitly public; scope shared data by membership.",
          "Test with two users and signed-out requests through the API."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Using Supabase with a web or mobile frontend? Run a free CheckMyAPK scan of your website/API surface or APK for leaked keys, manifest flags, headers, and CORS issues. Free plan: 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "sql",
      "before": "// Before: apply the checks described in this guide",
      "after": "-- Enable RLS and restrict notes to their owner\nalter table public.notes enable row level security;\n\ncreate policy \"Users can view own notes\"\n  on public.notes for select\n  using (auth.uid() = user_id);\n\ncreate policy \"Users can create own notes\"\n  on public.notes for insert\n  with check (auth.uid() = user_id);\n\ncreate policy \"Users can update own notes\"\n  on public.notes for update\n  using (auth.uid() = user_id)\n  with check (auth.uid() = user_id);\n\ncreate policy \"Users can delete own notes\"\n  on public.notes for delete\n  using (auth.uid() = user_id);",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is the Supabase anon key safe to expose in my frontend?",
        "a": "Yes, it is designed for client use, provided RLS is enabled with correct policies. The service role key is the one that must stay secret, since it bypasses RLS."
      },
      {
        "q": "What happens if I enable RLS but create no policies?",
        "a": "Access through the API is denied for roles subject to RLS. That is a safe default; you then add policies granting exactly the access your app needs."
      },
      {
        "q": "Do I still need authorization checks in my application code?",
        "a": "Yes, for user experience and for business logic beyond row ownership. But RLS is the enforcement layer that holds even when requests bypass your UI."
      }
    ]
  },
  {
    "slug": "secure-file-upload-validation",
    "title": "Secure File Upload Validation: A Developer Checklist",
    "metaTitle": "Secure File Upload Validation: A Developer Checklist | CheckMyAPK",
    "metaDescription": "File upload security essentials: allowlist types, verify content, rename files, store outside the web root, and serve downloads safely.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "file upload security",
      "upload validation",
      "file type checking",
      "malware scanning uploads"
    ],
    "excerpt": "Uploads are a classic entry point for attacks. Validate type by content, rename files, store them away from executable code, and serve them safely.",
    "summaryPoints": [
      "Secure file upload validation combines an allowlist of types, content verification, size limits, random filenames, isolated storage, and safe download handling.",
      "This article walks through each layer and the attacks it prevents."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "File uploads sit at the intersection of usefulness and danger. Users need to attach documents, images, and data files, but every uploaded file is untrusted content arriving on your server. Weak file upload security has led to remote code execution when an attacker uploads a script into a web-accessible folder and requests it, to stored cross-site scripting through crafted SVG or HTML files, and to denial of service through enormous or decompression-bomb files. No single check solves this; safety comes from layers that each assume the others might fail.",
          "Start by defining what your feature actually needs. If users upload profile photos, you need a few image formats within a modest size — not arbitrary files of any size. Writing down the allowed types, maximum size, and who may upload gives every later control a clear target, and it prevents the common drift where validation is loosened to accommodate an edge case and never tightened again.",
          "#### Allowlist types and verify content, not names Use an allowlist of permitted extensions and MIME types, and reject everything else. A denylist of dangerous extensions will miss something — double extensions, alternate script extensions, and server-specific handlers make denylists fragile. But extensions and the browser-supplied content type are both attacker-controlled, so verify the file's actual content. Check magic bytes or use a library that identifies file type from content, and for images, decode and re-encode the file with an image library; a file that cannot be decoded as an image is not an image, whatever its name says. Re-encoding also strips embedded metadata and some payloads hidden in image files.",
          "Be careful with formats that are containers or active content. SVG is XML and can contain script; if you accept SVG, sanitize it with a dedicated sanitizer or serve it in a way that prevents script execution. Archives such as ZIP can contain path traversal entries and nested payloads; if you extract them, validate every entry's destination path and apply the same type rules to extracted files. Office documents and PDFs can carry macros or embedded scripts, so treat them as untrusted when other users download them.",
          "#### Limit size and count, and handle failures safely Enforce maximum file size at multiple points: in your web server or proxy configuration, in your framework's upload handling, and in your application logic. Without early limits, an attacker can exhaust disk or bandwidth before your code runs. Also limit the number of files per request and per user, and consider rate limiting uploads to reduce abuse. When validation fails, delete the temporary file, return a generic error, and log enough detail for debugging without echoing attacker-controlled filenames into pages unsanitized.",
          "#### Rename files and store them outside the web root Never store an upload under its original filename in a predictable location. Generate a random identifier for the stored name, keep the validated extension, and record the original name in your database for display purposes only. Random names prevent overwriting existing files, guessing other users' uploads, and path traversal through crafted names containing directory separators.",
          "Store uploads outside the web-accessible directory tree, or in object storage with private access by default. The goal is that an uploaded file can never be executed as code or served directly by URL without your application deciding it should be. If you must store within the web root, configure the server to never execute scripts in the upload directory and to serve files with safe content types — but isolation outside the web root is the stronger default.",
          "Note the comment in the example: the MIME type from the client is only a first filter. After upload, verify the content itself before making the file available to anyone.",
          "#### Scan, quarantine, and serve downloads safely If users download each other's files, scan uploads with an antivirus or malware-scanning service and quarantine files until scanning completes. This matters most for document-sharing features, where your platform could otherwise become a distribution channel. Keep scanning results with the file record and block downloads of flagged files.",
          "When serving a file, authorize the request first: check that the current user is allowed to access that specific file, rather than relying on an unguessable URL alone. Send a Content-Disposition: attachment header for downloads so browsers save rather than render the file, set an accurate Content-Type, and add X-Content-Type-Options: nosniff so browsers do not reinterpret the content as HTML. For files that must render inline, such as images, serve them from a separate domain or with a restrictive content security policy so a crafted file cannot run script in your site's origin.",
          "#### Checklist",
          "Uploads will always carry some risk, but layered validation turns a classic attack surface into a manageable feature. Assume every file is hostile until it has passed your checks, and make sure that even a file that slips through cannot execute, cannot be guessed, and cannot run script in your users' browsers."
        ],
        "bullets": [
          "Define allowed types, size, and count per feature; allowlist, never denylist.",
          "Verify content by magic bytes or decoding; re-encode images.",
          "Sanitize SVG; validate archive entries before extraction.",
          "Rename uploads randomly; keep original names only as display metadata.",
          "Store outside the web root or in private object storage.",
          "Scan for malware when users share files.",
          "Authorize downloads and serve with safe headers."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Accepting uploads in your app or site? CheckMyAPK's free scan reviews your website/API surface or APK for leaked keys, manifest flags, headers, and CORS issues — the Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Express + multer example: allowlist types, cap size,\n// and store under a random name outside the web root.\nimport multer from \"multer\";\nimport crypto from \"node:crypto\";\nimport path from \"node:path\";\n\nconst allowed = new Map([\n  [\"image/png\", \".png\"],\n  [\"image/jpeg\", \".jpg\"],\n  [\"application/pdf\", \".pdf\"],\n]);\n\nconst upload = multer({\n  storage: multer.diskStorage({\n    destination: \"/var/app/uploads\", // outside the web root\n    filename: (req, file, cb) => {\n      const ext = allowed.get(file.mimetype) || \"\";\n      cb(null, crypto.randomUUID() + ext);\n    },\n  }),\n  limits: { fileSize: 5 * 1024 * 1024, files: 1 },\n  fileFilter: (req, file, cb) => {\n    // First-pass check only; verify content after upload too.\n    cb(null, allowed.has(file.mimetype));\n  },\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is checking the file extension enough?",
        "a": "No. Extensions and client-supplied MIME types are attacker-controlled. Allowlist them as a first filter, then verify the actual content and store the file so it cannot execute."
      },
      {
        "q": "Where should uploaded files be stored?",
        "a": "Outside the web root, or in private object storage, under random names. Your application should authorize and serve downloads rather than exposing direct public URLs by default."
      },
      {
        "q": "Are SVG uploads safe if I check the extension?",
        "a": "SVG can contain script, so extension checks are not enough. Sanitize SVG with a dedicated library or serve it with headers and isolation that prevent script execution in your origin."
      }
    ]
  },
  {
    "slug": "input-validation-with-schemas",
    "title": "Input Validation with Schemas for Safer APIs",
    "metaTitle": "Input Validation with Schemas for Safer APIs | CheckMyAPK",
    "metaDescription": "Use schema-based input validation for your API: define types, limits, and allowed fields once, reject bad requests early, and prevent injection.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "input validation api",
      "schema validation",
      "request validation",
      "api security"
    ],
    "excerpt": "Schema validation gives every API endpoint a contract: expected fields, types, and limits, enforced before your business logic runs.",
    "summaryPoints": [
      "Input validation with schemas defines exactly what each API endpoint accepts and rejects everything else early.",
      "This article covers schema design, strict field handling, error responses, and how validation complements other defenses."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Every API endpoint accepts input from somewhere it does not control: request bodies, query parameters, headers, and path segments. Input validation api design is about deciding, explicitly and in advance, what valid input looks like for each endpoint — and rejecting everything else before it reaches your business logic, your database, or your downstream services. Schema-based validation is the most maintainable way to do this, because the rules live in one declarative definition instead of scattered if-statements.",
          "Without validation, malformed input causes a familiar catalogue of problems: crashes from unexpected types, oversized payloads exhausting memory, strings flowing into queries and commands, numbers outside sensible ranges corrupting calculations, and extra fields quietly changing records they should not touch. Validation does not replace parameterized queries, output encoding, or authorization checks, but it shrinks the surface those defenses must handle and turns vague failures into clear, early rejections.",
          "#### Define a schema for every endpoint For each endpoint, declare the fields you expect, their types, whether they are required, and their constraints: string length bounds, numeric ranges, allowed enum values, array size limits, and formats such as email addresses or UUIDs. Mature schema libraries exist for every major stack — JSON Schema, Zod, Joi, Pydantic, and framework-native validators among them. The specific library matters less than the discipline of having a schema for every input, including query parameters and headers you rely on, not just JSON bodies.",
          "Constraints should reflect real business rules. If a username is at most 30 characters in your database, the schema should say so. If a quantity must be a positive integer, reject zero, negatives, fractions, and strings that merely look numeric unless you deliberately coerce them. Tight constraints catch both attacks and honest client bugs, and they document your API's contract in code that tests can exercise.",
          "#### Reject unknown fields instead of ignoring them A crucial setting is how the validator treats fields that are not in the schema. Ignoring unknown fields is convenient but dangerous: it enables mass assignment problems when the validated object is passed to a model, and it hides client errors. Prefer strict mode, where unknown fields cause rejection, or at minimum strip unknown fields so only schema-defined properties survive validation. Stripping is a good middle ground for public APIs evolving over time, as long as the stripped result — not the raw body — is what your code uses afterwards.",
          "Apply the same thinking to nested objects and arrays. Each nested structure gets its own schema, arrays get maximum lengths, and deeply nested payloads get depth limits. Attackers probe parsers with pathological structures; explicit limits keep parsing cheap and predictable.",
          "#### Validate, then use the validated value A subtle but important rule: after validation, use the validator's output, not the original request data. Many libraries return a cleaned object with defaults applied, unknown fields removed, and types coerced where you allowed it. Passing the raw body onward reintroduces everything the schema excluded. Structure your handlers so the validated object is the only version available to business logic, and let your type system reinforce that where possible.",
          "Note what the schema forbids: a client cannot supply an id, an ownerId, or an isAdmin flag, because strict mode rejects fields that are not listed. Ownership comes from the authenticated session on the server, never from the request body.",
          "#### Return useful errors without leaking internals Validation errors should tell legitimate clients what to fix: which field failed and why, in a stable machine-readable format. They should not reveal stack traces, database errors, internal field names that differ from your public API, or details about your validation internals that help attackers map the system. Use a consistent error shape across endpoints, return a 400 status for malformed input, and log the details server-side for debugging. Also cap request body size at the server or framework level so validation is never asked to process an unbounded payload.",
          "#### Validation is one layer, not the whole defense Schema validation complements, rather than replaces, other controls. Use parameterized queries or an ORM safely so validated strings still cannot become SQL. Encode output for its context so stored content cannot become script in a browser. Check authorization separately: a perfectly valid request can still ask for another user's record. And validate on the server even if the client validates too, because requests can bypass your client entirely.",
          "Checklist:",
          "Schemas turn input handling from hopeful parsing into an explicit contract. Endpoints that enforce that contract are easier to test, easier to document, and far less likely to be surprised by the next malformed or malicious request."
        ],
        "bullets": [
          "Write a schema for every endpoint's body, query, and relevant headers.",
          "Constrain types, lengths, ranges, enums, and array sizes to real rules.",
          "Reject or strip unknown fields; use only the validated output.",
          "Set ownership and privileged fields from the server session, not input.",
          "Cap payload size and nesting depth before parsing.",
          "Return consistent 400 errors without internal details.",
          "Keep parameterized queries, output encoding, and authorization in place."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Building an API? See how its public surface looks from outside with a free CheckMyAPK scan for leaked keys, manifest flags, headers, and CORS issues on your website/API or APK. Free plan covers 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Express + Zod: strict schema, validated output only.\nimport { z } from \"zod\";\n\nconst createNoteSchema = z.object({\n  title: z.string().trim().min(1).max(200),\n  body: z.string().max(10000).default(\"\"),\n  tags: z.array(z.string().max(30)).max(10).default([]),\n}).strict(); // reject unknown fields\n\napp.post(\"/notes\", (req, res) => {\n  const result = createNoteSchema.safeParse(req.body);\n  if (!result.success) {\n    return res.status(400).json({\n      error: \"Invalid request\",\n      details: result.error.issues.map((i) => ({\n        path: i.path.join(\".\"),\n        message: i.message,\n      })),\n    });\n  }\n  const note = result.data; // cleaned, typed, no extra fields\n  // ... save note for the authenticated user\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should I reject unknown fields or ignore them?",
        "a": "Rejecting is stricter and catches client bugs early; stripping is acceptable if only the cleaned output is used. Ignoring unknown fields while passing the raw body onward is the dangerous option."
      },
      {
        "q": "Does schema validation prevent SQL injection?",
        "a": "It reduces risk by constraining input, but parameterized queries are the actual defense. Use both: validate shape with schemas and bind values safely in queries."
      },
      {
        "q": "Do I need validation if my frontend already validates?",
        "a": "Yes. Attackers and buggy clients can send requests directly to your API. Server-side validation is the enforcement point; client validation is only for user experience."
      }
    ]
  },
  {
    "slug": "mass-assignment-vulnerability",
    "title": "Mass Assignment Vulnerability: Causes and Prevention",
    "metaTitle": "Mass Assignment Vulnerability: Causes and Prevention | CheckMyAPK",
    "metaDescription": "Mass assignment lets attackers set fields they should never touch, like isAdmin. Learn how it happens and how allowlists and DTOs prevent it.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "mass assignment",
      "over-posting",
      "allowlist fields",
      "api authorization"
    ],
    "excerpt": "When an API binds request data straight onto a model, attackers can add fields like isAdmin or balance. Allowlist what clients may set — explicitly.",
    "summaryPoints": [
      "Mass assignment occurs when user-supplied fields are copied onto internal objects without an allowlist, letting attackers modify privileged properties.",
      "This article explains the pattern, gives examples, and shows prevention with DTOs and strict schemas."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Mass assignment is a vulnerability born from convenience. Many frameworks make it easy to take a request body and apply it directly to a database model: create a user from these parameters, update this record with those fields. The convenience is real, but so is the trap. If the model has fields the client should never control — an admin flag, an account balance, a verification status, another user's ID — an attacker simply includes those fields in the request, and the framework obediently sets them. The application never displayed those fields in a form; the attacker does not care, because the API accepts them anyway.",
          "The vulnerability is also called over-posting, and it appears in every stack: Rails, Laravel, Django, Spring, Express with ORMs, and hand-written code that spreads a request object into a database update. Wherever user input is merged into an internal object without an explicit list of permitted fields, mass assignment is waiting.",
          "#### How the attack works Imagine a profile update endpoint. The legitimate client sends a display name and a biography. The server loads the current user record and applies the request body to it. An attacker sends the same request with two extra fields: isAdmin set to true and emailVerified set to true. If the update applies all supplied fields, the attacker's account is now an administrator with a verified email. No injection, no broken cryptography — just a field the server should never have accepted from a client.",
          "Variations are endless because they depend on your data model. Order endpoints might accept a total or discount field that should be computed server-side. Account endpoints might accept plan or credits. Multi-tenant apps might accept organizationId, letting a user move their record into another tenant or attach data to someone else's workspace. The common thread is a field whose value must be decided by the server being accepted from the client.",
          "#### Why denylists fail A tempting fix is to block sensitive field names: delete isAdmin from the input before applying it. Denylists fail for predictable reasons. You must enumerate every sensitive field, including ones added later by teammates who do not know about the list. Naming variations, nested objects, and ORM-specific attribute names create gaps. And the list must be maintained in every endpoint that touches the model. Security that depends on remembering everything dangerous eventually forgets something.",
          "The robust approach inverts the logic: define the fields a client is allowed to set for each operation, and ignore or reject everything else. An allowlist fails safe — a new sensitive column added to the model is protected by default because no endpoint allows clients to set it until someone deliberately adds it to a list.",
          "#### Prevent it with DTOs and strict schemas The cleanest implementation is a data transfer object or input schema per endpoint that names exactly the client-writable fields, with types and constraints. Validate the request against that schema in strict mode so unknown fields are rejected or stripped, then copy only the validated fields onto your model. Server-controlled values — owner ID, role, status, totals, timestamps — are set by server code from the session and business logic, never taken from input.",
          "Different operations deserve different allowlists. Creating an account, updating a profile, and an admin editing a user are three operations with three different sets of writable fields. Sharing one permissive schema across them reintroduces the problem. Admin endpoints still need authorization checks, of course; an allowlist is not a substitute for verifying the caller may perform the operation at all.",
          "Frameworks offer built-in versions of the same idea: strong parameters in Rails, $fillable in Laravel, serializer field lists in Django REST framework. Use them, and review them whenever the model gains a new column. The framework feature only helps if the allowlist is kept deliberate and minimal.",
          "#### Audit your existing endpoints Finding mass assignment in an existing codebase means looking for places where request data flows into models. Search for patterns like spreading req.body into an update, passing request.POST or parameter hashes directly to constructors, and ORM calls that accept whole objects from the client. For each endpoint, list the model's fields and mark which ones a client may legitimately set; anything unmarked that the endpoint accepts is a finding. Pay special attention to nested updates, where a parent object embeds child records an attacker can also modify.",
          "Test your fixes the way an attacker would: send requests with extra privileged fields and confirm they are rejected or ignored, and that the stored record is unchanged in those fields. Add those tests to your suite so a future refactor cannot quietly reopen the hole.",
          "#### Checklist",
          "Mass assignment is not an exotic flaw; it is the natural result of helpful frameworks meeting unexamined trust in client input. Allowlisting writable fields per endpoint is a small, mechanical discipline that removes the entire class of bug — and it makes your API's contract clearer for legitimate clients at the same time."
        ],
        "bullets": [
          "Never bind raw request data directly onto models.",
          "Define a per-endpoint allowlist of client-writable fields.",
          "Reject or strip unknown fields with strict schema validation.",
          "Set roles, ownership, status, and totals on the server only.",
          "Use framework allowlist features and review them when models change.",
          "Audit existing endpoints for spread or bulk-assign patterns.",
          "Test with extra privileged fields and assert they have no effect."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want a quick external check of your app or site? CheckMyAPK offers a free scan of your website/API surface or APK for leaked keys, manifest flags, headers, and CORS issues, with 1 app or website slot on the Free plan."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Only displayName and bio are client-writable.\n// Everything else in the body is rejected.\nimport { z } from \"zod\";\n\nconst updateProfileSchema = z.object({\n  displayName: z.string().trim().min(1).max(80),\n  bio: z.string().max(500),\n}).strict();\n\napp.patch(\"/profile\", requireAuth, async (req, res) => {\n  const data = updateProfileSchema.parse(req.body);\n  // data can only contain displayName and bio.\n  // isAdmin, plan, ownerId etc. cannot pass validation.\n  const user = await db.user.update({\n    where: { id: req.session.userId },\n    data,\n  });\n  res.json({ displayName: user.displayName, bio: user.bio });\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the difference between mass assignment and over-posting?",
        "a": "They describe the same issue: a client supplies extra fields that the server applies to an internal object. Over-posting is the term often used in .NET contexts; mass assignment comes from Rails."
      },
      {
        "q": "Is hiding a field in the UI enough protection?",
        "a": "No. Attackers send requests directly to the API and can include any field name. Only a server-side allowlist of writable fields prevents the extra fields from being applied."
      },
      {
        "q": "My framework has a fillable/guarded feature — am I safe?",
        "a": "Only if the allowlist is minimal and reviewed. Check that privileged fields are not listed as fillable, and re-check whenever new columns are added to the model."
      }
    ]
  },
  {
    "slug": "excessive-data-exposure-in-apis",
    "title": "Excessive Data Exposure in APIs: Causes and Fixes",
    "metaTitle": "Excessive Data Exposure in APIs: Causes and Fixes | CheckMyAPK",
    "metaDescription": "Learn how excessive data exposure happens in APIs, why returning full objects is risky, and how to filter responses safely.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "excessive data exposure",
      "api data exposure",
      "api response filtering",
      "over-fetching api"
    ],
    "excerpt": "Returning a full database object because the frontend only displays part of it is a common API mistake. This guide shows how to expose only the fields each client actually needs.",
    "summaryPoints": [
      "Excessive data exposure occurs when an API returns more fields than the client requires, relying on the interface to hide the rest.",
      "Attackers can read the raw response and collect internal, personal, or security-sensitive data.",
      "The fix is explicit response shaping on the server, supported by tests and careful review of every endpoint."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Excessive data exposure is one of the simplest API security problems to understand and one of the easiest to introduce by accident. It happens when a server sends a complete record to a client, even though the screen, mobile view, or integration only needs a small part of that record. The extra fields might be hidden by CSS, ignored by JavaScript, or never rendered in an app, but they are still present in the network response. Anyone who can call the endpoint, inspect traffic from their own account, or use a proxy can read them. Security therefore cannot depend on what the interface chooses to display.",
          "This issue is different from a broken access control flaw, although the two often appear together. Broken access control asks whether a user should be allowed to reach a resource at all. Excessive data exposure asks, once access is allowed, how much information about that resource should be returned. A user may legitimately view their own profile while still having no reason to receive password hashes, internal risk scores, staff notes, payment provider identifiers, or flags used by administrators. Returning those fields expands the impact of a stolen token, a malicious insider, or a later vulnerability.",
          "#### How the problem starts",
          "Modern frameworks make it convenient to serialize an entire model. A developer writes a route that loads a user, order, or device and returns it as JSON. During early development this is fast and flexible, because the frontend team can pick whatever fields it needs without asking for backend changes. The risk grows as the model gains new columns. A field added for support, billing, fraud review, or debugging may automatically appear in an old endpoint, even though nobody reviewed that endpoint again. The same pattern appears with ORM relations, nested objects, GraphQL resolvers that return whole records, and generic admin serializers reused in public APIs.",
          "Mobile applications deserve special attention. Developers sometimes assume that because an app screen does not show a field, users will not notice it. In practice, API traffic from a person's own device can be inspected, and endpoints can be called directly with a valid token. Obfuscation, certificate pinning, or a polished interface does not turn extra data into protected data. If the server sends it, the client has it.",
          "#### What extra fields can reveal",
          "The sensitivity depends on context. Internal numeric IDs can help enumerate other resources. Email addresses, phone numbers, dates of birth, and precise locations create privacy risk. Account status, subscription details, credit limits, and discount codes can support fraud. Security fields are especially dangerous: password hashes should never be returned, and neither should reset tokens, multi-factor secrets, API keys, session identifiers, or answers to recovery questions. Even apparently harmless metadata can be useful when combined across many responses, such as creation timestamps, device names, IP addresses, and internal notes about how an account was reviewed.",
          "List endpoints multiply the effect. A single profile response may expose one person's extra fields, while a search, export, or directory endpoint may return the same fields for many records. Pagination does not solve the problem if an authorized caller can page through results. Rate limiting can slow collection, but it does not make unnecessary fields safe to disclose.",
          "#### Shape responses explicitly on the server",
          "The reliable fix is an allowlist for each use case. Define a response object, serializer, or data transfer object that contains only the fields intended for that audience. A public profile, a self-service account page, and an administrator view should usually have different shapes. Do not start from the full model and remove a few known secrets, because a newly added column will be included by default. Start from nothing and add fields deliberately.",
          "Validation should also apply to query parameters that request fields, includes, or expansions. Some APIs let clients ask for related records with parameters such as include=payments or fields=*. Those features need the same authorization and filtering as normal endpoints. A client should not be able to expand a safe summary into a full internal record by changing a parameter.",
          "The example below uses an explicit mapper in JavaScript. It returns a small public profile and deliberately leaves out private account data stored on the same record.",
          "Notice that the mapper does not spread the original object. A spread such as { ...user, passwordHash: undefined } is fragile because future fields pass through automatically. Explicit mapping makes code review easier: a reviewer can see the complete contract in one place.",
          "#### Review, test, and monitor the contract",
          "Treat API responses as published contracts. Document the fields for each endpoint, generate clients from a schema where practical, and write tests that assert both required fields and the absence of forbidden fields. A test that only checks for a successful status code will not catch a serializer change that adds sensitive data. Snapshot tests can help, but they must be reviewed rather than blindly updated when output changes.",
          "Logging needs the same care. If full response bodies are written to logs, analytics tools, error trackers, or support exports, filtering the API alone is incomplete. Redact secrets and personal data before logs leave the application. Also check error responses, webhooks, background job payloads, and file exports, because data exposure often hides outside the main REST routes.",
          "A practical review checklist is:",
          "Excessive data exposure rarely requires an exotic exploit. It is usually visible in an ordinary response. That makes it a good candidate for routine review: inspect your own API traffic, ask why each field is there, and remove anything the client does not need. The smaller and more deliberate the response, the less damage a compromised account or later bug can cause."
        ],
        "bullets": [
          "Inventory endpoints that return user, payment, device, or organization records.",
          "Compare each response with what the client actually uses.",
          "Replace full-model serialization with explicit allowlists.",
          "Separate public, owner, and administrator response shapes.",
          "Test that secret and internal fields are absent.",
          "Recheck serializers whenever a new database field is added."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want a quick outside view of your website or API surface? Run a free CheckMyAPK scan to review exposed surface signals such as headers and CORS configuration. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "function toPublicProfile(user) {\n  return {\n    id: user.publicId,\n    displayName: user.displayName,\n    avatarUrl: user.avatarUrl,\n    joinedAt: user.createdAt.toISOString()\n  };\n}\n\napp.get('/api/users/:publicId', async (req, res) => {\n  const user = await db.users.findByPublicId(req.params.publicId);\n  if (!user) return res.sendStatus(404);\n  return res.json(toPublicProfile(user));\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is hiding a field in the frontend enough to protect it?",
        "a": "No. If the API sends the field, anyone who can call the endpoint can read it in the raw response, regardless of what the interface displays."
      },
      {
        "q": "Should I use a denylist to remove sensitive fields?",
        "a": "An allowlist is safer. A denylist can miss a newly added field, while an allowlist includes only fields you deliberately chose for that audience."
      },
      {
        "q": "Does excessive data exposure only affect REST APIs?",
        "a": "No. It can affect GraphQL, WebSocket messages, webhooks, exports, and any other channel that sends more record data than the receiver needs."
      }
    ]
  },
  {
    "slug": "graphql-api-security-guide",
    "title": "GraphQL API Security: Practical Protections for Your Schema",
    "metaTitle": "GraphQL API Security: Practical Protections for Your Schema | CheckMyAPK",
    "metaDescription": "Improve GraphQL security with authorization per resolver, depth and complexity limits, disabled introspection in production, and safe errors.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "graphql security",
      "graphql api security",
      "graphql introspection",
      "graphql depth limiting"
    ],
    "excerpt": "GraphQL gives clients flexible queries, which means the server must control authorization, query cost, and information disclosure carefully. These are the core protections to put in place.",
    "summaryPoints": [
      "GraphQL security depends on treating every field and resolver as an entry point.",
      "Authenticate the request, authorize each object and field, limit query depth and complexity, and avoid leaking schema or error details in production.",
      "Batching, aliases, and file uploads also need deliberate controls."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "GraphQL changes the shape of API security. Instead of many fixed endpoints returning fixed responses, a client sends a query describing exactly which fields it wants, often traversing relationships between objects. That flexibility is useful for product development, but it also means a single endpoint can expose a large graph of data and computation. A secure GraphQL service therefore needs more than a login check at the door. It must decide, for each field and each object, whether this caller may see or change that data, and it must limit how expensive a query can become.",
          "Many GraphQL incidents are familiar web problems in a new form: broken object-level authorization, excessive data exposure, injection through resolver arguments, and denial of service through expensive queries. The GraphQL layer does not remove the need for secure database queries, input validation, or business-rule checks. It adds new places where those controls must be applied consistently.",
          "#### Authenticate once, authorize everywhere",
          "Authentication establishes who the caller is, usually through a session cookie or bearer token checked before execution. Authorization is separate and must happen inside resolvers or a service layer that resolvers call. Checking only that a user is logged in before running a query is not enough. If a query asks for an order by ID, the resolver must verify that the order belongs to the caller or that the caller has a staff role permitted to view it. The same applies to nested fields: access to a team does not automatically mean access to every member's private email address or billing record.",
          "Field-level rules matter for sensitive attributes. A public user type might expose a display name to everyone, an email address only to the owner, and internal notes only to administrators. Implement those rules close to the data, not only in the client. Also apply authorization to mutations with particular care, because a mutation can change ownership, prices, roles, or account state. Validate that the caller may perform the action on that specific object, not merely that they may call the mutation name in general.",
          "#### Control query depth, complexity, and cost",
          "A deeply nested query can force the server to traverse relationships repeatedly, for example from a user to friends, to their friends, and onward. Aliases can repeat the same expensive field many times in one request, and fragments can hide that repetition from a casual review. Without limits, a small request can create a large amount of database and CPU work.",
          "Use several complementary limits. Set a maximum query depth that matches real client needs. Assign complexity or cost scores to fields, with list fields costing more than scalar fields, and reject queries above a budget. Limit the size of list arguments such as first or limit, and paginate large collections. Timeouts at the server and database layers provide a final boundary, although they should not be the only defense. Persisted queries, where production clients send an identifier for a pre-approved query instead of arbitrary query text, can reduce flexibility for attackers when your clients are known.",
          "The following example shows a depth-limiting rule concept with a generic validation setup. Exact APIs vary by GraphQL server, so adapt the names to your library and test the limit with real queries.",
          "Tune limits from legitimate traffic rather than copying numbers blindly. A limit that is too low will break features; a limit that is far above real usage provides little protection.",
          "#### Introspection, errors, and schema disclosure",
          "Introspection lets clients ask the schema what types and fields exist. It is valuable during development and for public APIs that intentionally publish documentation. For a private production API, disabling introspection reduces easy reconnaissance, although it is not a substitute for authorization because field names can still be guessed or learned from client code. Decide based on whether the schema is meant to be public, and do not rely on secrecy alone.",
          "Error messages should help legitimate developers without revealing stack traces, SQL fragments, file paths, or internal service names. Return stable error codes and safe messages to clients, and log detailed diagnostics on the server with a correlation identifier. The same principle applies to validation errors for arguments: say that a value is invalid without describing internal database structure.",
          "#### Batching, uploads, and resolver input",
          "Query batching sends several operations in one HTTP request. If rate limiting counts requests rather than operations, batching can bypass limits intended for login attempts, password resets, or expensive searches. Either disable batching where it is not needed or count and limit each operation inside the batch. Aliases deserve similar attention when a sensitive mutation could be repeated under different names.",
          "File uploads through GraphQL need the same controls as any upload endpoint: size limits, type verification based on content rather than only the filename, malware handling where appropriate, storage outside the web root, and authorization for later download. Resolver arguments that reach databases, shell commands, URLs, or templates must be parameterized and validated; GraphQL type checking confirms shape, not safety.",
          "A practical hardening checklist is:",
          "GraphQL can be operated securely, but its flexibility must be bounded by server-side rules. When authorization is consistent, query cost is limited, and errors reveal little, clients keep the benefits of precise data fetching without giving every caller an unrestricted view of your data graph."
        ],
        "bullets": [
          "Require authentication where the API is private, and authorize objects and sensitive fields in resolvers.",
          "Set depth, complexity, list-size, and timeout limits based on real queries.",
          "Disable or restrict introspection for private production schemas.",
          "Return safe errors and log details server-side only.",
          "Count batched operations and aliased sensitive fields in rate limits.",
          "Validate and parameterize every resolver input that reaches another system."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Before you promote a new API, check its public surface with CheckMyAPK. A free scan reviews website and API surface signals, and the Free plan gives you 1 app or website slot to start."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "import depthLimit from 'graphql-depth-limit';\nimport { createComplexityLimitRule } from 'graphql-validation-complexity';\n\nconst server = createGraphQLServer({\n  schema,\n  validationRules: [\n    depthLimit(8),\n    createComplexityLimitRule(1000, {\n      scalarCost: 1,\n      objectCost: 2,\n      listFactor: 10\n    })\n  ]\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should introspection always be disabled in production?",
        "a": "Not always. Public APIs may intentionally publish their schema, but private APIs usually benefit from disabling it. Authorization remains necessary either way."
      },
      {
        "q": "Is a depth limit enough to prevent expensive GraphQL queries?",
        "a": "No. Wide queries, aliases, and large lists can be expensive without being deep, so combine depth limits with complexity scoring, pagination, and timeouts."
      },
      {
        "q": "Where should GraphQL authorization checks live?",
        "a": "In resolvers or the service layer they call, close to each object and sensitive field, rather than only in the client or at the HTTP entry point."
      }
    ]
  },
  {
    "slug": "websocket-security-guide",
    "title": "WebSocket Security: Authentication, Origin Checks and Limits",
    "metaTitle": "WebSocket Security: Authentication, Origin Checks and Limits | CheckMyAPK",
    "metaDescription": "Secure WebSocket connections with authentication, origin validation, per-message authorization, rate limits, and encrypted wss transport.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "websocket security",
      "websocket authentication",
      "wss security",
      "websocket origin check"
    ],
    "excerpt": "A WebSocket connection stays open and carries many messages, so a single handshake check is not enough. Learn how to authenticate, authorize, and limit real-time traffic.",
    "summaryPoints": [
      "WebSocket security starts with encrypted transport and authenticated handshakes, then continues with authorization for every subscription and message.",
      "Validate origins when cookies are used, limit message size and rate, and handle token expiry and disconnects deliberately."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "WebSockets provide a persistent, two-way connection between a client and a server, which makes them useful for chat, live dashboards, collaborative editing, notifications, and multiplayer features. That persistence also changes the security model. A normal HTTP request is authenticated, authorized, processed, and finished. A WebSocket connection may stay open for hours and carry many different actions. If the server only checks identity during the initial handshake and then trusts everything that arrives, a stolen session, a changed permission, or a malicious message type can have a long window in which to cause harm.",
          "Treat a WebSocket as a transport for many small requests, not as a trusted pipe. Each subscription, room join, and action message needs the same kind of validation and authorization that a comparable HTTP endpoint would require. The connection itself also needs protection against cross-site abuse, oversized messages, flooding, and unencrypted transport.",
          "#### Use encrypted transport and authenticate the handshake",
          "Production WebSockets should use wss://, which runs the protocol over TLS, rather than plain ws://. Encryption protects messages and credentials from network observers and reduces the risk of tampering in transit. It does not, by itself, prove that the client is authorized; that decision still belongs to your application.",
          "Authentication commonly uses the same session cookie as the website or a short-lived token obtained through an authenticated HTTP request. Avoid placing long-lived secrets in the WebSocket URL query string, because URLs are often recorded in server, proxy, and analytics logs. If a token must be presented during the handshake, prefer a header where the client supports it, or issue a brief, single-purpose ticket through HTTPS and expire it quickly. Browser WebSocket APIs do not allow arbitrary custom headers, so cookie-based authentication or a short-lived ticket is often used for web clients.",
          "When cookies authenticate the handshake, validate the Origin header against an allowlist of your own sites. Browsers send Origin on WebSocket handshakes, and checking it helps prevent a malicious website from opening a connection using a visitor's cookies, a pattern related to cross-site WebSocket hijacking. Origin checking is not a complete defense for non-browser clients, which can set headers freely, so it complements rather than replaces authentication and authorization.",
          "#### Authorize subscriptions and every message",
          "Joining a room or subscribing to a channel is an access decision. Before adding a connection to a private conversation, document, account feed, or admin stream, verify that the authenticated user may access that specific resource. Do not trust a room name supplied by the client as proof of permission. Unguessable identifiers can reduce casual probing, but they are not authorization.",
          "The same rule applies to action messages. A message such as deleteMessage, transferOwnership, or updateSettings should trigger server-side checks for the target object, the caller's role, and the validity of every field. Clients can send handcrafted messages outside your interface, so hidden buttons and disabled controls provide no protection. Validate message structure against a schema, reject unknown types, and constrain values such as lengths, numeric ranges, and enumerated options before they reach business logic or a database.",
          "The example below shows the shape of server-side handling: authenticate during connection setup, check origin, and authorize a room join before subscribing the socket.",
          "Adapt the details to your library, but keep the principle: identity is attached to the connection, and permission is checked again for the resource being requested.",
          "#### Limit size, rate, and connection abuse",
          "Persistent connections consume memory, file descriptors, and downstream subscriptions. Set maximum message or payload sizes appropriate to your features, and close or reject messages that exceed them. Rate-limit messages per connection and per user, especially for actions that write data, send notifications, or trigger expensive queries. Also limit concurrent connections per account or address where that fits your product, while allowing for legitimate multiple devices and shared networks.",
          "Slow or idle clients can hold resources. Use ping and pong heartbeats with timeouts to detect dead connections, and set a maximum connection lifetime after which the client reconnects and re-authenticates. When a password changes, an account is disabled, or a session is revoked, close related sockets or require re-authentication rather than letting an old connection continue indefinitely. Permission changes should also remove users from rooms they no longer may access.",
          "Input handling still matters after transport checks. If message content is later rendered in a browser, encode it for that context to prevent cross-site scripting. If it reaches a database, use parameterized queries. If it contains a URL the server will fetch, apply server-side request forgery protections. A WebSocket message is untrusted input in the same way as a form field.",
          "#### Log and test the real-time surface",
          "Log connection authentication failures, forbidden subscription attempts, oversized messages, and rate-limit events without recording sensitive message bodies by default. Test with a second account that tries to join the first account's room, send actions for objects it does not own, replay an expired ticket, and flood the server with large messages. These tests often reveal assumptions that ordinary interface testing misses.",
          "A concise checklist is:",
          "Real-time features do not need weaker security than the rest of the application. With encrypted transport, careful handshake checks, and per-message authorization, a WebSocket can stay responsive without becoming a bypass around your normal access controls."
        ],
        "bullets": [
          "Serve production sockets over wss:// with valid TLS.",
          "Authenticate the handshake and validate Origin for cookie-based web clients.",
          "Authorize every room, subscription, and action message on the server.",
          "Validate message schemas and reject unknown or oversized messages.",
          "Rate-limit messages and connections, and expire long-lived sockets.",
          "Revoke sockets when sessions end or permissions change."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Shipping a real-time feature? Check the public surface around it with a free CheckMyAPK scan of your website or API signals. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "const allowedOrigins = new Set(['https://app.example.com']);\n\nio.use(async (socket, next) => {\n  const origin = socket.handshake.headers.origin;\n  if (origin && !allowedOrigins.has(origin)) return next(new Error('bad origin'));\n  const user = await authenticateFromCookie(socket.handshake.headers.cookie);\n  if (!user) return next(new Error('unauthorized'));\n  socket.data.user = user;\n  return next();\n});\n\nio.on('connection', (socket) => {\n  socket.on('joinRoom', async ({ roomId }) => {\n    const allowed = await canAccessRoom(socket.data.user.id, roomId);\n    if (!allowed) return socket.emit('error', { code: 'FORBIDDEN' });\n    await socket.join(roomId);\n  });\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I rely on the WebSocket handshake login check alone?",
        "a": "No. The handshake establishes identity, but each subscription and action still needs authorization for the specific resource it touches."
      },
      {
        "q": "Why check the Origin header for WebSockets?",
        "a": "When cookies authenticate the connection, an Origin allowlist helps stop another website from opening a socket using a visitor's browser and cookies."
      },
      {
        "q": "Should tokens be placed in the WebSocket URL?",
        "a": "Avoid long-lived secrets in URLs because they may be logged. Prefer cookies with origin checks or a short-lived, single-purpose ticket obtained over HTTPS."
      }
    ]
  },
  {
    "slug": "https-tls-certificate-setup-guide",
    "title": "HTTPS and TLS Certificate Setup: A Practical Guide",
    "metaTitle": "HTTPS and TLS Certificate Setup: A Practical Guide | CheckMyAPK",
    "metaDescription": "Set up HTTPS correctly with a valid TLS certificate, full chain, HTTP redirect, HSTS, and checks for expiry and mixed content.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "ssl certificate checker",
      "https setup",
      "tls certificate",
      "ssl certificate expiry"
    ],
    "excerpt": "A padlock in the browser is only the visible part of HTTPS. Correct setup also means a complete certificate chain, safe redirects, modern protocols, and renewal monitoring.",
    "summaryPoints": [
      "HTTPS encrypts traffic between browsers and your server and authenticates the site through a TLS certificate.",
      "Install the certificate with its intermediate chain, redirect HTTP to HTTPS, fix mixed content, and consider HSTS after testing.",
      "Monitor expiry so renewal failures do not take the site offline."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "HTTPS is the secure form of HTTP, using Transport Layer Security, or TLS, to encrypt traffic and authenticate the server. People still say SSL certificate, and tools are often called an ssl certificate checker, but modern deployments use TLS rather than the old SSL protocols. A correctly configured site protects passwords, session cookies, payment details, and page content from network observers and tampering. It also prevents an intermediary from quietly modifying pages in transit, which matters even for sites that do not handle payments.",
          "Installing a certificate is only one step. Browsers also check that the certificate matches the hostname, is within its validity dates, chains to a trusted root, and is presented with the correct intermediate certificates. Redirects, mixed content, cookie flags, and protocol settings determine whether visitors actually receive the protection HTTPS promises. A site can have a valid certificate and still send users to insecure pages or load scripts over plain HTTP.",
          "#### Choose and obtain the right certificate",
          "A certificate authority issues a certificate after validating control of the domain. Domain-validated certificates are common for websites and can be automated. Wildcard certificates cover subdomains at one level, such as *.example.com, while a multi-name certificate lists specific hostnames. Choose based on the names you actually serve, including the bare domain and www if both are used. A certificate for only one name will produce a browser warning on the other.",
          "Automation through protocols such as ACME reduces the risk of forgotten renewal, but automation still needs monitoring. Renewal can fail because DNS changed, a validation file is blocked, a server was rebuilt, or credentials expired. Keep an inventory of certificates, where they are installed, and who receives alerts. Check expiry from outside the server as well as from internal tooling, because a load balancer or CDN may present a different certificate from the origin.",
          "Private keys must stay private. Generate them on the server or in a controlled key store, restrict file permissions, and do not commit them to source control or send them by email. If a private key is exposed, replace the certificate and key rather than continuing to use them.",
          "#### Install the full chain and configure protocols",
          "Servers usually need the site certificate plus intermediate certificates that link it to a trusted root. Missing intermediates may work on a browser that has cached them and fail on a fresh client, which makes the problem intermittent and confusing. Use an external checker after installation to confirm the chain, hostname coverage, expiry date, and protocol support from a visitor's point of view.",
          "Disable obsolete protocol versions and weak cipher suites according to current guidance for your platform, while keeping compatibility with the clients you must support. Prefer TLS 1.2 and TLS 1.3 for modern web services. Keep the server, TLS library, and operating system patched, because configuration cannot compensate for an unpatched implementation flaw.",
          "The Nginx example below shows a typical HTTPS server block with a full-chain certificate file, a private key kept outside the web root, and modern protocol settings. Paths and options should be adjusted to your environment.",
          "After changing configuration, test it before reloading the server, and verify both hostnames from an external network. Also confirm that the redirect preserves the path and query string so old links continue to work.",
          "#### Redirect, mixed content, and cookies",
          "Once HTTPS works, redirect HTTP requests to the HTTPS equivalent. Update internal links, canonical tags, sitemaps, API base URLs, and callback addresses so visitors and integrations do not depend on the redirect for every request. Redirecting a login form submission is not a substitute for serving the form over HTTPS in the first place.",
          "Mixed content occurs when an HTTPS page loads scripts, stylesheets, images, or frames over HTTP. Browsers may block active mixed content or warn about passive content, and insecure scripts undermine the page's security. Search templates, databases, and third-party embeds for http:// references and update them. A Content Security Policy directive such as upgrade-insecure-requests can help during migration, but fixing the source references is cleaner.",
          "Set the Secure attribute on session and other sensitive cookies so browsers send them only over HTTPS. Combine it with HttpOnly where JavaScript does not need access, and an appropriate SameSite value for your flows. These flags work alongside TLS rather than replacing it.",
          "#### HSTS and ongoing monitoring",
          "HTTP Strict Transport Security, or HSTS, tells browsers to use HTTPS for future visits to a host for a stated period. It reduces the chance that a first insecure request can be intercepted after a user has visited the secure site. Enable HSTS only after HTTPS and redirects are stable for the host, start with a modest max-age, and increase it after testing. Be especially careful with includeSubDomains and preload submission, because they can make a misconfigured subdomain inaccessible and are harder to reverse quickly.",
          "Monitor certificate expiry, chain validity, and hostname coverage on a schedule. Alert early enough to fix automation failures, and test renewal before the final days. Also watch for unexpected certificate changes if your deployment process allows it, and keep DNS and certificate authority account access protected with strong authentication.",
          "A setup checklist is:",
          "HTTPS is foundational rather than decorative. When the certificate, chain, redirects, and monitoring are all in place, visitors get encrypted and authenticated connections consistently instead of only on the pages someone remembered to test."
        ],
        "bullets": [
          "Cover every hostname visitors use, including bare and www names.",
          "Install the full intermediate chain and protect the private key.",
          "Enable modern TLS versions and patch the TLS stack.",
          "Redirect HTTP to HTTPS and fix mixed content at the source.",
          "Mark sensitive cookies Secure, and add HSTS after testing.",
          "Monitor expiry and renewal from outside the server."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Not sure how your site presents itself publicly? Run a free CheckMyAPK website scan to review surface signals including headers. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "nginx",
      "before": "// Before: apply the checks described in this guide",
      "after": "server {\n    listen 443 ssl;\n    server_name example.com www.example.com;\n\n    ssl_certificate     /etc/ssl/example.com/fullchain.pem;\n    ssl_certificate_key /etc/ssl/example.com/privkey.pem;\n    ssl_protocols TLSv1.2 TLSv1.3;\n\n    root /var/www/example;\n    index index.html;\n}\n\nserver {\n    listen 80;\n    server_name example.com www.example.com;\n    return 301 https://$host$request_uri;\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Why do people say SSL when modern sites use TLS?",
        "a": "SSL is the older name that remained in common use. Current HTTPS deployments use TLS, but certificate tools are still often labelled as SSL checkers."
      },
      {
        "q": "What happens if an intermediate certificate is missing?",
        "a": "Some clients may fail to build a trusted chain and show a warning, even if the site certificate itself is valid and unexpired."
      },
      {
        "q": "Should I enable HSTS immediately?",
        "a": "Enable it after HTTPS works reliably for the host. Start with a shorter duration, test subdomains carefully, and increase it once you are confident."
      }
    ]
  },
  {
    "slug": "spf-dkim-dmarc-setup-guide",
    "title": "SPF, DKIM and DMARC Setup: Authenticate Your Domain Email",
    "metaTitle": "SPF, DKIM and DMARC Setup: Authenticate Your Domain Email | CheckMyAPK",
    "metaDescription": "Set up SPF, DKIM, and DMARC to authenticate domain email, reduce spoofing, and read reports before enforcing a strict policy.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "spf dkim dmarc",
      "dmarc setup",
      "dkim record",
      "spf record"
    ],
    "excerpt": "SPF, DKIM, and DMARC work together to show receiving servers which systems may send mail for your domain. This guide explains each record and a safe rollout order.",
    "summaryPoints": [
      "SPF lists authorized sending sources, DKIM signs messages with a cryptographic key, and DMARC tells receivers how to handle mail that fails alignment and where to send reports.",
      "Inventory all senders first, publish records carefully, and move from monitoring to enforcement gradually."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Email was not originally designed with strong sender authentication, so a message can claim to come from a domain without proving it. SPF, DKIM, and DMARC are DNS-based mechanisms that help receiving servers evaluate that claim. Together, spf dkim dmarc setup can reduce direct domain spoofing, improve visibility into who sends mail using your domain, and support deliverability by making legitimate mail easier to recognize. None of the three is a complete anti-phishing solution on its own, and none proves that a message's content is honest. They authenticate aspects of the sending path and domain alignment.",
          "The three mechanisms answer different questions. SPF asks whether the connecting server is authorized to send for the envelope sender domain. DKIM asks whether a cryptographic signature validates against a public key published in DNS. DMARC asks whether the visible From domain aligns with SPF or DKIM results, tells receivers what to do when it does not, and provides reporting. A careful rollout starts with an inventory, because the most common failure is forgetting a legitimate service that sends invoices, password resets, marketing mail, or support replies.",
          "#### Inventory every sender first",
          "List every system that sends mail using your domain or subdomains: your mail provider, website forms, transactional email service, customer relationship platform, help desk, invoicing tool, and any server that sends alerts. Note the From addresses each system uses and whether it can sign DKIM with your domain. Services that send from their own domain with a reply-to address behave differently from services that send as your domain.",
          "Use separate subdomains for distinct streams where practical, such as transactional and marketing mail. Separation makes records easier to manage and limits the effect of a problem in one stream. Keep a change log for DNS records so a later deliverability issue can be traced to a specific edit.",
          "#### Publish an SPF record",
          "SPF is a TXT record at the domain that sends mail. It lists mechanisms that authorize sending hosts, often by including a provider's SPF record. A domain should have one SPF record; publishing multiple SPF TXT records can cause evaluation errors. Keep the record within lookup limits, because nested includes and mechanisms that require DNS lookups are counted, and exceeding the limit can produce a permanent error result.",
          "The example below is illustrative. Replace the provider include with the exact value your provider gives you, and do not copy an include for a service you do not use.",
          "The ending matters. -all states that sources not listed are not authorized, while ~all is a softer statement often used during transition. Avoid overly broad mechanisms that authorize large networks you do not control. After publishing, send test mail from each system and inspect authentication results in the received headers.",
          "#### Enable DKIM signing",
          "DKIM adds a signature header to outgoing messages. The receiving server retrieves the public key from DNS using the selector in the signature and verifies that signed parts of the message were not altered. Your provider usually generates the key pair and gives you either a TXT record to publish or a CNAME that delegates the selector to the provider. Publish exactly what the provider specifies, then enable signing in the provider console and confirm that test messages show a passing DKIM result with your domain.",
          "Use a distinct selector for each provider or stream so keys can be rotated or revoked independently. Rotate keys periodically according to your provider's guidance, and remove selectors for services you no longer use. A forgotten selector with a still-valid key can remain a way to sign mail as your domain if the old provider account or key is compromised.",
          "DKIM alignment is important for DMARC. A signature from a provider's own domain may pass DKIM in isolation but not align with your visible From domain. Prefer signing with your domain or an aligned subdomain so DMARC can use the result.",
          "#### Add DMARC in monitoring mode, then enforce",
          "DMARC is published as a TXT record at _dmarc for the organizational domain. Start with p=none and an aggregate report address you control. In monitoring mode, receivers send reports about sources sending mail that claims your domain, without changing delivery based on your policy. Review those reports to find legitimate services you missed, forwarding effects, and unauthorized sources. Reports can be voluminous and technical, so use a mailbox or analysis tool intended for them and protect the data they contain.",
          "Once legitimate senders pass aligned SPF or DKIM consistently, move to p=quarantine and later p=reject, often using the percentage tag to apply enforcement gradually. Set subdomain policy deliberately with sp if subdomains need different treatment, and remember that DMARC on the organizational domain can affect subdomains that do not publish their own record. Strict alignment settings can be appropriate, but test them against real sending patterns first, especially where providers sign with subdomains.",
          "Forwarding and mailing lists can break SPF because the forwarding server is not in the original domain's record. DKIM often survives forwarding if the message is not modified, which is one reason aligned DKIM is valuable. Authenticated Received Chain can help receivers evaluate forwarded mail, but it does not remove the need for correct SPF and DKIM.",
          "A safe rollout sequence is:",
          "Email authentication rewards patience. By discovering senders before enforcing policy, you reduce spoofing of your exact domain while avoiding the self-inflicted outage of blocking your own invoices, resets, and support mail."
        ],
        "bullets": [
          "Inventory all senders, From domains, and subdomains.",
          "Publish one accurate SPF record per sending domain.",
          "Enable aligned DKIM signing for every provider and verify test mail.",
          "Publish DMARC at p=none with aggregate reporting and review reports.",
          "Fix missing or misaligned legitimate sources.",
          "Move gradually to quarantine and then reject, monitoring results at each step."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "While you tighten email authentication, also review your public website surface. CheckMyAPK offers a free scan, and the Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "dns",
      "before": "// Before: apply the checks described in this guide",
      "after": "; SPF at example.com\nexample.com.  IN TXT  \"v=spf1 include:_spf.provider.example -all\"\n\n; DKIM public key published by your provider for selector s1\ns1._domainkey.example.com.  IN TXT  \"v=DKIM1; k=rsa; p=EXAMPLE_PUBLIC_KEY\"\n\n; DMARC monitoring policy with aggregate reports\n_dmarc.example.com.  IN TXT  \"v=DMARC1; p=none; rua=mailto:dmarc-reports@example.com; adkim=s; aspf=s\"",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Do I need all three: SPF, DKIM, and DMARC?",
        "a": "They are designed to work together. SPF and DKIM provide authentication results, while DMARC adds alignment, policy, and reporting for the visible From domain."
      },
      {
        "q": "Why start DMARC with p=none?",
        "a": "Monitoring mode collects reports without asking receivers to quarantine or reject failing mail, giving you time to find legitimate senders you missed."
      },
      {
        "q": "Can SPF, DKIM, and DMARC stop all phishing?",
        "a": "No. They help against spoofing of your authenticated domain, but attackers can use lookalike domains or compromised accounts, so user awareness and other controls remain important."
      }
    ]
  },
  {
    "slug": "subdomain-takeover-prevention",
    "title": "Subdomain Takeover Prevention: Find and Fix Dangling DNS",
    "metaTitle": "Subdomain Takeover Prevention: Find and Fix Dangling DNS | CheckMyAPK",
    "metaDescription": "Prevent subdomain takeover by auditing DNS records, removing dangling CNAMEs, claiming resources before DNS, and monitoring changes.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "subdomain takeover",
      "dangling dns",
      "dns cname takeover",
      "subdomain security"
    ],
    "excerpt": "A forgotten subdomain pointing at a deleted cloud resource can let someone else serve content under your trusted domain. Regular DNS hygiene prevents that takeover.",
    "summaryPoints": [
      "Subdomain takeover occurs when DNS still points to a third-party resource that no longer belongs to you, allowing another party to claim it.",
      "Audit DNS records, remove dangling entries, follow a safe decommissioning order, and monitor for changes."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "A subdomain takeover happens when a name under your domain, such as blog.example.com or support.example.com, still points through DNS to an external service that you no longer control. If that service allows another customer to claim the same resource name, the new claimant can serve content from your subdomain. Visitors, search engines, password managers, and security tools see a trusted domain, while the content is controlled by someone else. The result can be phishing, misleading downloads, cookie confusion, or damage to brand trust.",
          "This is usually a hygiene failure rather than a flaw in a particular application. A campaign site is deleted, a help desk is migrated, a cloud bucket is removed, or a staging environment is shut down, but the DNS record remains. Months later, nobody remembers why the record exists. Prevention depends on knowing what DNS you publish, why each record exists, and what must happen when a service is retired.",
          "#### How dangling DNS becomes a takeover",
          "The classic pattern involves a CNAME record. Your subdomain points to a hostname at a hosting, storage, or software-as-a-service provider. While your account owns that resource, traffic reaches your content. If you delete the resource but leave the CNAME, the provider hostname may become available for someone else to register under the same name. When they claim it, your subdomain begins serving their content without any change to your DNS.",
          "Similar risks can arise with other record types and delegated zones. A subdomain delegated with NS records to a provider you no longer use, an address record pointing to a released cloud IP that is reassigned, or a verification record left for an abandoned service can each create confusion or control problems depending on the provider. Not every dangling record is exploitable, and providers differ in how they handle name reuse, but an unexplained record pointing outside your control should be treated as a finding until verified.",
          "Wildcard DNS deserves attention as well. A wildcard record can cause names you never created to resolve to a service. If that service routes by hostname and allows tenant claims, unexpected subdomains may behave in ways you did not intend. Use wildcards only when the application truly needs them and understand how unknown hostnames are handled.",
          "#### Audit DNS against ownership",
          "Start with a complete export of DNS zones for every domain your organization owns, including parked, regional, and legacy domains. For each record, identify the owner, purpose, destination, and whether the destination resource still belongs to you. Pay special attention to CNAME, NS, A, and AAAA records pointing to third parties, and to names containing words such as staging, old, test, campaign, support, docs, or status that may belong to retired projects.",
          "Verify the destination, not just the record. A CNAME target resolving successfully does not prove you own the resource at the end of it. Check the provider account, the resource configuration, and whether the custom domain is still claimed there. Some providers require a verification token before a custom domain can be attached; where that feature exists, enable it, because it can prevent another tenant from attaching your hostname without proof of control.",
          "The commands below illustrate basic DNS inspection. They show where a name points, but ownership must still be confirmed in the provider account.",
          "Keep the audit output with dates and owners. A record without an owner is a candidate for removal after checking traffic, certificates, email dependencies, and business use.",
          "#### Decommission in the safe order",
          "Order matters when retiring a service. Remove or repoint the DNS record before deleting the external resource, or keep control of the resource until DNS changes have propagated and caches have expired. If you delete the resource first, there is a window in which the name still points to a claimable target. Lowering the TTL in advance can shorten propagation, but it does not help if nobody performs the steps in the right sequence.",
          "Build decommissioning into project closure. The checklist should include DNS records, provider custom-domain settings, TLS certificates, OAuth redirect URIs, webhook endpoints, email records, analytics properties, and monitoring. A subdomain used for a login callback or password reset link needs extra care, because old emails and bookmarks may continue to send users there.",
          "When a provider supports domain verification or reserved custom domains, leave those protections in place while the DNS record exists. If you migrate providers, claim and verify the hostname at the new provider in a planned sequence rather than releasing it casually during the move.",
          "#### Monitor continuously",
          "DNS changes over time as teams launch and retire services. Schedule periodic reviews of zone exports and alert on new records that point to external providers. External attack-surface monitoring can help discover subdomains from certificate transparency logs and public DNS data, but it should be reconciled with your authoritative zone and asset inventory. A discovered name that nobody recognizes is exactly the kind of record to investigate.",
          "Also monitor the content and certificate presented by important subdomains. A sudden change in page content, provider fingerprint, or certificate issuer for a forgotten name may indicate that control has shifted. Protect DNS registrar and provider accounts with strong authentication and least-privilege access, because an attacker who can edit DNS does not need a dangling record.",
          "A prevention checklist is:",
          "Subdomain takeover is preventable with inventory and discipline. If every record has an owner, every external target is verified, and retirement removes DNS first, a forgotten hostname is far less likely to become someone else's trusted-looking website."
        ],
        "bullets": [
          "Export every zone and assign an owner and purpose to each record.",
          "Verify that external CNAME, NS, and address targets still belong to you.",
          "Remove dangling records, or claim and verify the resource before DNS points to it.",
          "During retirement, remove DNS before deleting the external resource.",
          "Restrict wildcard DNS and protect DNS accounts with strong authentication.",
          "Review DNS and subdomain content on a regular schedule."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Review the public surface of a domain you manage with a free CheckMyAPK scan for website and API signals. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "# See the CNAME target for a subdomain\ndig +short CNAME blog.example.com\n\n# See address records if there is no CNAME\ndig +short A blog.example.com\ndig +short AAAA blog.example.com\n\n# Check delegation for a subdomain\ndig +short NS docs.example.com",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is a dangling DNS record?",
        "a": "It is a record that still points to a resource you no longer control, such as a deleted hosting site or storage bucket referenced by a CNAME."
      },
      {
        "q": "Is every dangling CNAME exploitable?",
        "a": "No. Exploitability depends on whether another party can claim the target resource, but the record should still be verified and removed if it is not needed."
      },
      {
        "q": "Which should I remove first when retiring a service, DNS or the resource?",
        "a": "Remove or repoint DNS first and allow propagation, then delete the external resource. Deleting the resource first can leave a claimable target."
      }
    ]
  },
  {
    "slug": "open-redirect-vulnerability-guide",
    "title": "Open Redirect Vulnerability: How to Validate Redirect URLs",
    "metaTitle": "Open Redirect Vulnerability: How to Validate Redirect URLs | CheckMyAPK",
    "metaDescription": "Fix open redirect flaws by allowlisting destinations, using relative paths, and validating return URLs after login and logout.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "open redirect",
      "unvalidated redirect",
      "redirect url validation",
      "phishing redirect"
    ],
    "excerpt": "A redirect parameter that accepts any URL lets attackers send victims from your trusted domain to a phishing site. Validate destinations with an allowlist instead.",
    "summaryPoints": [
      "An open redirect occurs when an application sends users to a destination taken from untrusted input without validation.",
      "Attackers use the trusted domain as a stepping stone to phishing or malware pages.",
      "Prefer fixed destinations or relative paths, and allowlist any external hosts that are genuinely required."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "An open redirect is a vulnerability in which an application redirects a visitor to a URL supplied by an attacker. The link begins on a trusted domain, often a login, logout, or tracking page, and then sends the victim somewhere else. Because the first domain looks familiar, the link can be more convincing in email, chat, and social messages. The destination may imitate a login page, offer a malicious download, or continue a chain of redirects that hides the final site.",
          "Open redirects are sometimes dismissed as low severity because the vulnerable site itself is not directly compromised. That view misses how trust is used in phishing. A user who checks a link and sees your domain may reasonably assume the destination is related to you. Redirect flaws can also interact with OAuth and single sign-on flows, where a manipulated return address may send authorization responses or tokens to the wrong place if related validation is weak. The fix is conceptually simple, but it must handle the many ways URLs can be encoded or disguised.",
          "#### Where redirect parameters appear",
          "Common locations include next, returnUrl, redirect, continue, and url parameters used after login, registration, logout, password reset, language selection, or outbound-link tracking. Applications add them for convenience so a user who was sent to sign in can return to the page they originally wanted. Marketing and support links may also use redirect endpoints to record clicks before sending users to a partner site.",
          "The danger appears when the server or client-side script takes that value and uses it without checking where it leads. A response with a Location header pointing to an attacker site, or JavaScript assigning an untrusted value to window.location, both create the same user-facing result. Validation must happen wherever the redirect is performed, including in frontend code that reads query parameters.",
          "#### Why simple string checks fail",
          "Checking that a value starts with your domain is not sufficient. URLs have structure, and attackers can exploit parsing differences. A value beginning with //evil.example is a protocol-relative URL that inherits the current scheme and goes to another host. Backslashes may be treated as slashes by some parsers, whitespace and control characters can be stripped, and a string such as https://example.com@evil.example places your domain in the userinfo portion while the actual host is the attacker's. Encoded characters may be decoded once by a framework and again by a browser or downstream service.",
          "For that reason, do not validate with a casual prefix test or a regular expression written from memory. Parse the URL with a well-tested parser, then inspect the parsed protocol, host, and path. Even then, an allowlist approach is safer than trying to enumerate dangerous patterns.",
          "#### Prefer relative paths and fixed destinations",
          "The safest design avoids accepting a full URL at all. After login, redirect to a fixed page, or accept only a relative path that begins with a single slash and stays on the current origin. A mapping approach is even clearer: the client sends a short key such as dashboard or billing, and the server maps that key to a known destination. Keys cannot be turned into arbitrary hosts.",
          "If external destinations are genuinely required, maintain an explicit allowlist of hosts and, where possible, paths. Partner redirects should be configured by administrators rather than accepted freely from the query string. Require HTTPS for external destinations, reject URLs with embedded credentials, and decide whether subdomains are allowed rather than assuming every subdomain is equally trusted.",
          "The Node.js example below accepts only a same-origin relative path. It rejects protocol-relative values, backslashes, and anything that parses to a different origin.",
          "Test the function with ordinary paths, absolute URLs, protocol-relative URLs, encoded characters, and values containing credentials. The fallback should be a safe default page rather than an error that reveals internal routing details.",
          "#### OAuth, warnings, and defense in depth",
          "OAuth and OpenID Connect redirect URIs require exact matching against pre-registered values. Do not allow wildcard redirect URIs or accept a redirect address merely because it shares a domain with a registered one. A small difference in path or host can send an authorization code to an endpoint an attacker controls. Follow your identity provider's guidance and review registered callbacks when applications or subdomains are retired.",
          "An interstitial warning page that tells users they are leaving your site can reduce surprise for legitimate outbound links, but it is not a substitute for validation. Users may click through warnings, and an attacker can still use your domain to lend credibility to the first step. Use warnings as a supplement for intentional external navigation, not as permission to redirect anywhere.",
          "Also review error pages, language switchers, and mobile deep-link handlers. A web redirect that is safe in a browser may become an open redirect into an app scheme if custom URL schemes are accepted without checks. Allow only the schemes your product needs, usually https for web destinations.",
          "A practical checklist is:",
          "An open redirect turns your domain into a signpost pointing wherever an attacker chooses. By deciding destinations on the server and treating return URLs as untrusted input, you keep that signpost under your control."
        ],
        "bullets": [
          "Inventory every redirect parameter and client-side navigation from query input.",
          "Replace full URLs with fixed destinations, keys, or relative paths.",
          "Parse URLs properly and allowlist external hosts when they are required.",
          "Reject protocol-relative, credential-bearing, and non-HTTPS external values.",
          "Use exact matching for OAuth redirect URIs.",
          "Add tests for encoded and parser-confusing inputs."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Check how your site looks from the outside with a free CheckMyAPK scan of website and API surface signals. The Free plan gives you 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "function safeReturnPath(value) {\n  if (typeof value !== 'string') return '/dashboard';\n  if (!value.startsWith('/') || value.startsWith('//')) return '/dashboard';\n  if (value.includes('\\\\')) return '/dashboard';\n\n  const parsed = new URL(value, 'https://app.example.com');\n  if (parsed.origin !== 'https://app.example.com') return '/dashboard';\n  return parsed.pathname + parsed.search + parsed.hash;\n}\n\napp.get('/login/complete', (req, res) => {\n  return res.redirect(safeReturnPath(req.query.next));\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Why is an open redirect useful for phishing?",
        "a": "The link starts on a trusted domain, so a victim may trust it, but the redirect then sends them to an attacker-controlled page."
      },
      {
        "q": "Is checking that a URL starts with my domain enough?",
        "a": "No. Parser tricks such as protocol-relative URLs and userinfo can make a string look safe while the actual host is different. Parse and allowlist instead."
      },
      {
        "q": "What is the safest value to accept after login?",
        "a": "A fixed destination, a server-side key mapped to a known page, or a validated relative path on the same origin."
      }
    ]
  },
  {
    "slug": "refresh-token-rotation-guide",
    "title": "Refresh Token Rotation: Detect Reuse and Protect Sessions",
    "metaTitle": "Refresh Token Rotation: Detect Reuse and Protect Sessions | CheckMyAPK",
    "metaDescription": "Implement refresh token rotation with reuse detection, token families, secure storage, and revocation to limit stolen session impact.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "refresh token rotation",
      "refresh token reuse",
      "token rotation security",
      "oauth refresh token"
    ],
    "excerpt": "Rotating refresh tokens means each use issues a new token and invalidates the old one. Reuse of an old token can then signal theft and trigger revocation.",
    "summaryPoints": [
      "Refresh token rotation replaces a refresh token every time it is used, so a stolen token has a limited window and reuse can be detected.",
      "Store only hashes on the server, group tokens into families, revoke the family on reuse, and protect tokens in transit and at rest."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Refresh tokens allow a client to obtain new access tokens without asking the user to sign in again. Because they are long-lived and powerful, a stolen refresh token can provide continuing access long after a short-lived access token expires. Refresh token rotation reduces that risk by issuing a new refresh token each time the current one is used and invalidating the previous token. If an old token appears again, the server has evidence that either the legitimate client lost synchronization or a copy of the token exists somewhere it should not.",
          "Rotation is widely recommended for public clients such as browser and mobile applications, and it can also benefit confidential clients. It is not magic: a token stolen and used before the legitimate client refreshes may still succeed once. The value is that theft becomes detectable, the useful life of a copied token shrinks, and the server gains a clear event at which to revoke the session family and require fresh authentication.",
          "#### How rotation and token families work",
          "When a user signs in, the authorization server creates a refresh token associated with the user, client, device or session, scopes, and an expiry. Each successful refresh returns a new access token and a new refresh token, and marks the presented token as used. Tokens descended from the same original sign-in form a family. If a previously used token is presented again, the server treats that reuse as a possible theft signal and revokes the whole family, including the most recent token. The legitimate user may need to sign in again, which is preferable to leaving a copied session active.",
          "Store a hash of each refresh token on the server rather than the token itself, similar to password reset tokens. If the token store is exposed, hashes are less directly usable than raw tokens. Use a strong random value for opaque tokens, or validate signed tokens carefully while still keeping server-side state needed for rotation and revocation. A purely stateless refresh token that the server cannot revoke or mark as used cannot provide reuse detection.",
          "Expiry still matters. Set an absolute lifetime for the family and an idle or per-token lifetime that fits the product's risk. Rotation should not create an endless session by extending the family forever without re-authentication, especially for sensitive applications. Scope refresh tokens to the client and permissions originally granted, and do not allow a refresh to silently gain broader scopes.",
          "#### Handle concurrency and network retries",
          "Real clients may send two refresh requests close together, or retry after a network failure without knowing whether the first request succeeded. Strict reuse detection can then revoke a legitimate session. Design the client to serialize refresh calls, share one in-flight refresh among components, and store the newest token atomically. On the server, a brief grace approach is sometimes used for the immediately previous token, but it weakens detection and must be chosen deliberately. If you implement any grace window, keep it short, log its use, and understand that an attacker may benefit from the same tolerance.",
          "Sender-constraining mechanisms can add protection where supported. Binding tokens to a client key, for example through Demonstrating Proof of Possession or mutual TLS for suitable clients, makes a copied token less useful without the corresponding private key. These mechanisms add complexity and client requirements, so evaluate support across your platforms rather than assuming every client can use them.",
          "#### Store and transmit tokens safely",
          "Refresh tokens must travel only over HTTPS and should be sent to the token endpoint, not placed in URLs. Browser applications face a storage trade-off: tokens accessible to JavaScript can be stolen by cross-site scripting, while cookies need protection against cross-site request forgery. A common pattern for web apps is a secure, HttpOnly, SameSite cookie handled by a backend or token service, with CSRF defenses appropriate to the flow. Mobile applications should use platform secure storage rather than plain preferences or files. Never log refresh tokens, and redact them from error reports and analytics.",
          "Bind refresh tokens to the client that received them. A token issued to one application should not be redeemable by another client, and a change in client, device posture, or risk signals may justify requiring sign-in again. When a user changes a password, disables an account, or revokes a device, invalidate the related token families. Provide users with a session or device list where the product supports it, so unfamiliar sessions can be removed.",
          "The pseudocode below shows the core server decision. It hashes the presented token, checks its state, rotates it in a transaction, and revokes the family on reuse.",
          "The transaction and locking details matter. Two simultaneous requests presenting the same token should not both succeed and create separate branches. Use database constraints or locking so one rotation wins and the other is handled according to your concurrency policy.",
          "#### Monitor reuse and communicate clearly",
          "Log reuse events, family revocations, client mismatches, and refresh failures with enough context to investigate, but without recording token values. Alert on patterns that suggest token theft or a broken client release. When a family is revoked, return a standard error such as invalid_grant and have the client send the user to sign in again rather than retrying endlessly.",
          "Test the full lifecycle: sign-in, normal refresh, reuse of the previous token, expired token, revoked device, password change, concurrent refresh, and a token presented by the wrong client. Also test that logs and error responses never contain raw tokens.",
          "A concise implementation checklist is:",
          "Refresh token rotation turns a silent, long-lived credential into a sequence of single-use credentials with a theft signal. Combined with secure storage, expiry, and revocation, it gives sessions a much smaller window for misuse."
        ],
        "bullets": [
          "Issue a new refresh token on every use and invalidate the old one.",
          "Group tokens into families and revoke the family when reuse is detected.",
          "Store token hashes server-side and generate tokens with secure randomness.",
          "Set absolute and idle lifetimes; do not rotate into an endless session.",
          "Serialize client refresh calls and handle retries deliberately.",
          "Protect storage, use HTTPS, and revoke families on password or device changes."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Building an app or API with sessions? Start with a free CheckMyAPK scan of your app or website surface signals. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "async function refresh(presentedToken, clientId) {\n  const tokenHash = sha256(presentedToken);\n  return db.transaction(async (tx) => {\n    const record = await tx.refreshTokens.findByHash(tokenHash);\n    if (!record || record.clientId !== clientId) throw new Error('invalid_grant');\n    if (record.usedAt || record.revokedAt) {\n      await tx.refreshTokens.revokeFamily(record.familyId);\n      throw new Error('invalid_grant');\n    }\n    if (record.expiresAt < new Date()) throw new Error('invalid_grant');\n\n    const nextToken = generateSecureRandomToken();\n    await tx.refreshTokens.markUsed(record.id);\n    await tx.refreshTokens.create({\n      familyId: record.familyId,\n      tokenHash: sha256(nextToken),\n      clientId,\n      expiresAt: nextExpiry(record)\n    });\n    return { accessToken: issueAccessToken(record), refreshToken: nextToken };\n  });\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What happens when an old refresh token is reused?",
        "a": "With reuse detection, the server treats it as possible theft, revokes the token family, and requires the user to sign in again."
      },
      {
        "q": "Does rotation make a stolen refresh token harmless?",
        "a": "No. A stolen token might be used once before the legitimate client refreshes, but rotation limits its life and makes later reuse detectable."
      },
      {
        "q": "Should refresh tokens be stored in plain text on the server?",
        "a": "No. Store a hash of each token so exposure of the token store does not directly reveal usable refresh tokens."
      }
    ]
  },
  {
    "slug": "brute-force-protection-for-login",
    "title": "Brute Force Protection for Login: Layered Defenses That Work",
    "metaTitle": "Brute Force Protection for Login: Layered Defenses That Work | CheckMyAPK",
    "metaDescription": "Protect login pages from brute force and credential stuffing with rate limits, MFA, breached-password checks, and careful lockout design.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "brute force protection",
      "login rate limiting",
      "credential stuffing protection",
      "account lockout"
    ],
    "excerpt": "Attackers automate password guessing and reuse leaked credentials at scale. Layered login defenses slow them down without locking out legitimate users too easily.",
    "summaryPoints": [
      "Brute force protection combines rate limiting, progressive delays, multi-factor authentication, and screening against known breached passwords.",
      "Account lockout must be designed carefully so attackers cannot deny service to victims.",
      "Monitoring and generic error messages complete the defense."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Login pages are a natural target for automation. Brute force attacks try many passwords against an account, password spraying tries a few common passwords against many accounts, and credential stuffing replays username and password pairs leaked from other services. These attacks differ in pattern, so a single counter on one account will not catch all of them. Effective brute force protection is layered: it slows automated attempts, reduces the value of a guessed password, notices unusual patterns, and avoids giving attackers a tool to lock legitimate users out of their own accounts.",
          "The goal is not to make guessing theoretically impossible with one control. It is to raise the cost and visibility of attacks while keeping sign-in usable for real people who mistype passwords, travel, share networks, or use password managers. Design decisions should be tested against those ordinary cases, not only against an attacker script.",
          "#### Rate-limit by account, address, and pattern",
          "Rate limiting should consider several dimensions. Limit attempts per account to slow focused guessing, per IP address to slow a single source, and across the service to detect distributed spraying. Shared addresses, such as offices, schools, and mobile carrier gateways, mean an IP-only limit can affect many legitimate users. Account-only limits can be bypassed by trying few passwords across many accounts. Combining signals gives a better picture.",
          "Use progressive delays or temporary restrictions rather than an immediate permanent lock. After a small number of failures, add delay; after more failures, require an additional challenge or a cooling-off period. CAPTCHA or similar challenges can help distinguish automation, but they create accessibility and usability costs and should be triggered by risk rather than shown to every user. Keep counters in a store shared by all application instances, and apply limits to every authentication path, including mobile APIs, legacy endpoints, and password-reset verification codes.",
          "Credential stuffing needs a different emphasis. Because the attacker may try only one correct-looking password per account, failure counters alone may not trigger. Screening new and existing passwords against known breached password data, encouraging unique passwords, and offering multi-factor authentication reduce the payoff. When a login succeeds with a password known to be breached, require a password change and notify the user through a trusted channel.",
          "#### Design lockout so it cannot be abused",
          "Hard account lockout after a fixed number of failures lets an attacker deny service to a victim by deliberately failing logins. That risk does not mean lockout should never be used, but it should be temporary, proportionate, and paired with a recovery path that does not weaken authentication. Notify the account owner of unusual lockouts, and allow successful authentication through a stronger method where appropriate.",
          "Be careful with error messages. Responses should not reveal whether an account exists, whether the password was close, or exactly how many attempts remain in a way that helps enumeration. Use a generic message such as an indication that the credentials were not accepted, while giving legitimate users a path to reset their password or contact support. Timing differences can also leak information, so password verification and account lookup should not produce obviously different response patterns for existing and non-existing accounts.",
          "The example below shows a simplified progressive delay check before password verification. Real systems should store counters centrally, expire them, and combine account and network signals.",
          "Thresholds must be tuned to your traffic and risk. A banking application, a consumer forum, and an internal admin console will make different trade-offs.",
          "#### Strengthen the credential itself",
          "Multi-factor authentication is one of the strongest defenses against a guessed or stuffed password, because the password alone is no longer enough. Offer authenticator apps, security keys, or passkeys where feasible, and protect account recovery so it does not become a weaker bypass. SMS codes can be better than a password alone in some contexts, but they carry SIM-swap and interception risks and should not be the only option for high-value accounts.",
          "Password policy should favor length and uniqueness over complicated composition rules that encourage predictable patterns. Allow password managers and pasting into password fields, accept long passphrases, and screen passwords against breached corpora using a privacy-preserving method where available. Store passwords with a modern, salted, computationally expensive hashing function designed for passwords, and keep the parameters current. Hashing protects stored passwords after a database leak; it does not replace online rate limiting.",
          "Session controls also matter after login. Alert users to sign-ins from new devices, show active sessions, and allow revocation. If many accounts show successful logins from unusual locations after a stuffing attempt, forced password resets and session invalidation may be necessary.",
          "#### Monitor, alert, and rehearse response",
          "Log authentication successes and failures with account identifiers, timestamps, network information, and outcome, while never logging passwords. Dashboards and alerts should highlight spikes in failures, many accounts attempted from related sources, high success rates after failures, and attempts against privileged accounts. Without monitoring, rate limits may silently absorb an attack while attackers adapt.",
          "Prepare a response plan for a credential stuffing wave: how to tighten limits, enable challenges, force resets for affected accounts, revoke sessions, and communicate with users. Test the login defenses with automated attempts in a staging environment and confirm that counters work across instances and that legitimate users can still recover access.",
          "A layered checklist is:",
          "No single login control stops every guessing strategy. Layered brute force protection makes automation slower, stolen passwords less useful, and attacks easier to see, while preserving a fair path back in for the account owner."
        ],
        "bullets": [
          "Rate-limit by account, network, and overall pattern, with progressive delays.",
          "Use risk-based challenges rather than permanent lockout as the first response.",
          "Offer MFA or passkeys and protect recovery flows equally.",
          "Screen passwords against breached data and allow long, unique passphrases.",
          "Return generic errors and avoid account enumeration.",
          "Monitor failure and success patterns and rehearse incident response."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want an outside check of your site before launch? Try a free CheckMyAPK scan for website and API surface signals. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "async function loginGuard(accountKey, ipKey) {\n  const failures = await limiter.getCount(`login:${accountKey}:${ipKey}`);\n  if (failures >= 10) {\n    return { allowed: false, retryAfterSeconds: 900 };\n  }\n  if (failures >= 5) {\n    await sleep(2000);\n    return { allowed: true, challenge: 'captcha' };\n  }\n  return { allowed: true };\n}\n\n// On failure: limiter.increment with an expiry window.\n// On success: clear the account failure counter and record the login.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is account lockout a good brute force defense?",
        "a": "Temporary, proportionate lockout can help, but hard lockout lets attackers deny service to victims. Progressive delays and risk-based challenges are usually safer."
      },
      {
        "q": "How does credential stuffing differ from brute force?",
        "a": "Brute force tries many passwords, while credential stuffing replays username and password pairs leaked from other services, often trying few passwords per account."
      },
      {
        "q": "Does MFA help if a password is guessed?",
        "a": "Yes. MFA means the password alone is not enough to sign in, provided account recovery is protected to a similar standard."
      }
    ]
  },
  {
    "slug": "secure-password-reset-flow",
    "title": "Secure Password Reset Flow: Tokens, Expiry and Recovery",
    "metaTitle": "Secure Password Reset Flow: Tokens, Expiry and Recovery | CheckMyAPK",
    "metaDescription": "Build a secure password reset flow with random single-use tokens, short expiry, generic responses, rate limits, and session revocation.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "password reset security",
      "secure password reset",
      "reset token security",
      "account recovery security"
    ],
    "excerpt": "Password reset is an alternative login path, so it needs login-level security. Random single-use tokens, generic responses, and session revocation keep recovery safe.",
    "summaryPoints": [
      "A secure password reset flow proves control of a trusted channel without revealing whether an account exists.",
      "Use long random tokens stored as hashes, short expiry, single use, and rate limiting.",
      "After a reset, revoke other sessions and notify the account owner."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Password reset is often treated as a convenience feature, but from a security perspective it is an alternative way to take over an account. Anyone who can complete the reset flow can set a new password, so the flow must be at least as carefully designed as login itself. Weak reset tokens, predictable links, account enumeration, and sessions that remain active after a reset can undo strong password and multi-factor policies.",
          "A good flow balances security with the reality that users forget passwords while stressed, on new devices, or without access to every factor. The design should prove control of a trusted channel, usually the email address on file, limit how long that proof remains valid, and make each reset link usable only once. It should also avoid telling an unauthenticated visitor whether an email address belongs to an account.",
          "#### Start with a generic request response",
          "When a visitor submits an email address or username for reset, return the same message whether or not an account exists. A suitable response says that if an account matches, instructions will be sent. Do not confirm registration, show a masked phone number to an unauthenticated requester, or change the response timing in an obvious way based on account existence. The same generic approach applies to registration and login errors where enumeration is a concern.",
          "Rate-limit reset requests by account identifier and network source, and consider a challenge when abuse is detected. Without limits, attackers can flood inboxes, enumerate accounts through side channels, or generate many tokens in the hope of guessing one. Rate limiting should not permanently block a legitimate owner, so use temporary limits and clear guidance to check spam folders or wait before requesting another message.",
          "Send reset instructions only to the contact method already on file. Do not let the requester supply a new email address for the reset link, because that would turn the form into an account-transfer mechanism. If the user has lost access to the email account as well, handle that through a separate, carefully verified support process rather than weakening the standard flow for everyone.",
          "#### Generate strong, single-use tokens",
          "A reset token should be generated with a cryptographically secure random generator and contain enough entropy that guessing is infeasible. Avoid sequential identifiers, timestamps, hashes of the email address, or tokens derived from predictable data. The token is a bearer credential: whoever presents it can reset the password, so treat it like a temporary password.",
          "Store only a hash of the token in the database, together with the account, creation time, expiry, and used status. If the database is exposed, hashed tokens cannot be used directly. Expire tokens after a short period appropriate to your product, commonly measured in minutes or a small number of hours rather than days. Invalidate a token after successful use, after a newer reset request replaces it, and after the password is changed through another path. Limit the number of active tokens per account, ideally to one.",
          "Deliver the link over HTTPS and ensure the reset page itself is served over HTTPS with appropriate security headers. Avoid placing tokens in pages that load third-party resources that could receive the URL through referrer headers. Set a referrer policy that prevents leaking the reset URL to external sites, and do not include analytics or advertising scripts on the reset page. Instruct users not to forward the link, while recognizing that design controls matter more than warnings.",
          "The example below shows token generation and hashed storage in Node.js. It uses random bytes and stores only the hash with an expiry.",
          "Verification should hash the presented token, compare it with the stored hash using a constant-time comparison where applicable, and check expiry and used status in a transaction so the same token cannot be redeemed twice in parallel.",
          "#### Complete the reset safely",
          "When the user opens a valid link, show a form for a new password without requiring the old password, since forgotten access is the point of the flow. Apply the same password length, breached-password screening, and hashing standards as registration. Do not email the new password to the user, and do not log it. If the token is invalid or expired, show a generic message and offer to request a new link without revealing whether the account exists.",
          "Consider whether multi-factor authentication should be required after a reset for sensitive accounts. If an attacker controls the email inbox, a reset plus no second factor may be enough for takeover. Requiring an existing second factor can protect the account, but it can also lock out a user who lost both password and factor. Decide based on account value, provide recovery codes during MFA setup, and design support recovery with strong identity checks rather than ad hoc exceptions.",
          "After a successful reset, revoke other sessions and refresh tokens, or at least require re-authentication on other devices. Otherwise an attacker who already has a session can remain signed in after the owner changes the password. Notify the account owner through email or another trusted channel that the password was changed, with guidance on what to do if they did not request it. Record the event in security logs without recording the token or password.",
          "#### Protect support and edge cases",
          "Support-assisted recovery is a frequent weak point. Train staff never to ask for passwords or reset tokens, verify identity through documented procedures, and log manual resets. Be cautious with security questions whose answers can be researched or guessed; they are generally weaker than control of an email account or a registered factor.",
          "Test the flow for enumeration, token reuse, expired tokens, parallel redemption, rate-limit behavior, session revocation, and notification delivery. Also test that reset links do not leak through referrer headers, logs, or third-party scripts, and that old tokens stop working after a new request.",
          "A secure reset checklist is:",
          "Password reset security protects the path users take when they are already locked out. With unpredictable single-use tokens, generic responses, and prompt session revocation, recovery can help the owner without becoming an easier door for an attacker."
        ],
        "bullets": [
          "Return a generic response whether or not the account exists.",
          "Rate-limit requests and send links only to the contact method on file.",
          "Use long random tokens, store hashes, and expire them quickly.",
          "Make each token single-use and invalidate older tokens.",
          "Apply normal password standards and hash the new password properly.",
          "Revoke other sessions and notify the owner after a successful reset."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Launching an account-based app or website? Run a free CheckMyAPK scan to review its public surface signals before you share it. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "import crypto from 'node:crypto';\n\nasync function createPasswordReset(user) {\n  const token = crypto.randomBytes(32).toString('base64url');\n  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');\n\n  await db.passwordResets.replaceForUser(user.id, {\n    tokenHash,\n    expiresAt: new Date(Date.now() + 30 * 60 * 1000),\n    usedAt: null\n  });\n\n  const link = `https://app.example.com/reset-password?token=${token}`;\n  await mailer.send(user.email, 'Reset your password', link);\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How long should a password reset token remain valid?",
        "a": "Keep expiry short for your product's needs, commonly minutes to a small number of hours, and invalidate the token after use or when a newer one is issued."
      },
      {
        "q": "Why store a hash of the reset token?",
        "a": "If the database is exposed, hashed tokens cannot be presented directly to reset passwords, unlike stored raw tokens."
      },
      {
        "q": "Should other sessions be revoked after a password reset?",
        "a": "Yes, revoking other sessions and refresh tokens prevents an existing attacker session from surviving the owner's password change."
      }
    ]
  },
  {
    "slug": "email-verification-flow-security",
    "title": "Email Verification Flow Security: Tokens, Expiry and Abuse Prevention",
    "metaTitle": "Email Verification Flow Security: Tokens, Expiry and Abuse Prevention | CheckMyAPK",
    "metaDescription": "Build a secure email verification flow with hashed tokens, expiry, rate limits and safe resend handling.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "email verification flow",
      "email verification token",
      "verify email securely",
      "account activation security"
    ],
    "excerpt": "Email verification looks simple, but weak tokens and unlimited resends turn it into an account-takeover and spam problem. Here is a practical, secure flow.",
    "summaryPoints": [
      "A secure email verification flow uses random, single-use, expiring tokens stored only as hashes.",
      "It also limits resends, avoids account enumeration, and decides carefully what an unverified account can do.",
      "This guide covers token design, endpoint behaviour, and common mistakes."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Email verification proves that the person who created an account can read mail sent to that address. It does not prove identity, and it should not be treated as strong authentication. Even so, a careless email verification flow can create real problems: predictable links let attackers activate or take over accounts, unlimited resend buttons become a spam cannon aimed at someone else's inbox, and error messages can reveal which email addresses are registered. Getting the basics right is not difficult, but each step needs a deliberate decision.",
          "#### Generate a token that cannot be guessed",
          "The verification token should come from a cryptographically secure random generator, with enough entropy that guessing is impractical. A common choice is 32 random bytes encoded as base64url or hex. Never derive the token from the user ID, email address, timestamp, or a sequential counter, and never use a short numeric code in a link unless you also enforce strict attempt limits. If you use a six-digit code typed by the user instead of a link, treat it like a password-reset code: limit attempts, expire it quickly, and invalidate it after a small number of failures.",
          "Store only a hash of the token in your database, the same way you would store a password reset token. If your database leaks, attackers should not be able to read live verification links from it. Store the hash together with the user ID, a purpose field such as email_verify, an expiry time, and a used-at timestamp. When a link is clicked, hash the presented token and look it up; compare in a way that does not leak timing information where your framework makes that practical.",
          "#### Set expiry and single-use rules",
          "Verification links should expire. A window of a few hours to a day is typical, depending on how your users sign up. Mobile users may register, switch apps, and only open email later, so an expiry that is too short creates support tickets. An expiry that never ends leaves old links valid forever, including links sitting in forwarded mail or old inboxes. Pick a window, document it in the email itself, and make requesting a fresh link easy.",
          "The token must also be single-use. Once verification succeeds, mark the token used and invalidate any other outstanding verification tokens for that account. If the user changes their email address later, that new address needs its own verification, and the old address should ideally receive a notification. Changing an email address is a sensitive action: require the current password or a recent re-authentication before allowing it, otherwise a hijacked session can quietly move the account to an attacker's inbox.",
          "#### Handle resends without enabling spam or enumeration",
          "The resend endpoint is where abuse usually appears. Anyone can type someone else's email address into a signup or resend form. If your system sends a message every time, an attacker can flood a victim's inbox or damage your sending reputation. Add rate limits per account, per email address, and per IP address, plus a cooldown between resends. A CAPTCHA or similar challenge after a few attempts can help on public forms.",
          "Responses should not reveal whether an address is registered or already verified. A neutral message such as \"If this address needs verification, we have sent a link\" avoids account enumeration. The same principle applies at signup: if the address already has an account, avoid a clear \"this email is taken\" response on public flows where enumeration matters, or accept that trade-off consciously for usability. Whichever you choose, be consistent across signup, resend, and password reset, because attackers probe the weakest endpoint.",
          "#### Decide what unverified accounts can do",
          "Verification only matters if something depends on it. Decide which actions require a verified email: posting publicly, sending messages, making purchases, inviting others, accessing billing, or recovering the account. Letting unverified users explore a product can be good for conversion, but letting them send email, create public content, or trigger costly operations invites abuse from throwaway signups. Also consider what happens to accounts that never verify: deleting or disabling them after a reasonable period reduces clutter and limits the value of squatted addresses.",
          "Be careful with the moment of verification itself. Clicking a link in an email is a GET request, and mail scanners and link prefetchers may open links automatically. If a single GET both verifies and logs the user in, a scanner can consume the token or create a session in an unexpected place. A safer pattern is to show a confirmation page and complete verification with a POST when the user clicks a button, or at minimum not create a full authenticated session from the link alone. If you do log the user in after verification, make sure the token is single-use and the session is created over HTTPS with secure cookie settings.",
          "#### Example implementation",
          "The example below shows the core server-side logic in Node.js style pseudocode. Adapt the storage calls to your framework, but keep the properties: secure randomness, hashed storage, expiry, and single use.",
          "Note that the raw token appears only in the email. Logs should never record full verification URLs, because log files then become a list of working links. The same applies to analytics tools that capture page URLs: strip token parameters before sending them anywhere.",
          "#### Checklist",
          "A verification flow built this way is boring in the best sense: links work once, expire on schedule, and cannot be abused to spam strangers or enumerate your user base. Review it whenever you change signup, because new social-login or invite flows often bypass the original checks."
        ],
        "bullets": [
          "Use at least 32 bytes of secure randomness for link tokens.",
          "Store only a hash of the token, with purpose, expiry, and used-at fields.",
          "Expire links and invalidate older tokens when a new one is issued or used.",
          "Rate-limit resends per account, address, and IP; add a cooldown.",
          "Return neutral responses that do not confirm whether an address is registered.",
          "Require re-authentication before changing an account's email address.",
          "Avoid creating a full session from a bare GET link click.",
          "Keep tokens out of logs and analytics URLs."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want a quick outside view of your site's public surface before launch? Run a free CheckMyAPK scan of your website or API — the Free plan includes 1 app or website slot, so you can check one project at no cost."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "import crypto from \"node:crypto\";\n\nfunction createVerificationToken() {\n  const token = crypto.randomBytes(32).toString(\"base64url\");\n  const tokenHash = crypto.createHash(\"sha256\").update(token).digest(\"hex\");\n  return { token, tokenHash };\n}\n\nasync function requestVerification(user) {\n  const { token, tokenHash } = createVerificationToken();\n  await db.tokens.insert({\n    userId: user.id,\n    purpose: \"email_verify\",\n    tokenHash,\n    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),\n    usedAt: null,\n  });\n  await mailer.send(user.email, `https://example.com/verify?token=${token}`);\n}\n\nasync function verifyEmail(presentedToken) {\n  const tokenHash = crypto.createHash(\"sha256\").update(presentedToken).digest(\"hex\");\n  const record = await db.tokens.findOne({ tokenHash, purpose: \"email_verify\" });\n  if (!record || record.usedAt || record.expiresAt < new Date()) {\n    throw new Error(\"Invalid or expired link\");\n  }\n  await db.tokens.update(record.id, { usedAt: new Date() });\n  await db.users.update(record.userId, { emailVerifiedAt: new Date() });\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How long should an email verification link stay valid?",
        "a": "A few hours to about a day suits most products. State the expiry in the email, and make resending easy so a short window does not lock real users out."
      },
      {
        "q": "Should clicking the verification link log the user in automatically?",
        "a": "It can, but it is safer to verify first and then ask the user to sign in, or to confirm with a POST. Mail scanners may open links automatically, and a bare GET should not create a full session."
      },
      {
        "q": "Can email verification replace other signup protections?",
        "a": "No. It proves control of an inbox, not identity or good intent. You still need rate limits, abuse controls, and sensible limits on what unverified accounts can do."
      }
    ]
  },
  {
    "slug": "totp-2fa-implementation",
    "title": "TOTP 2FA Implementation: Secrets, QR Codes, Recovery and Rate Limits",
    "metaTitle": "TOTP 2FA Implementation: Secrets, QR Codes, Recovery and Rate Limits | CheckMyAPK",
    "metaDescription": "Implement TOTP two-factor authentication correctly: secret generation, verification windows, recovery codes and replay protection.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "totp 2fa implementation",
      "two-factor authentication",
      "authenticator app setup",
      "totp secret storage"
    ],
    "excerpt": "TOTP adds strong protection when implemented carefully, but replayed codes, weak secret storage and missing rate limits quietly undo it.",
    "summaryPoints": [
      "A sound TOTP 2FA implementation generates a random secret per user, verifies codes with a small time window, and blocks replay of the same code.",
      "It also encrypts stored secrets, rate-limits attempts, and provides one-time recovery codes.",
      "This article walks through each decision."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Time-based one-time passwords, defined by RFC 6238, are the six-digit codes shown by authenticator apps. They are built on HOTP (RFC 4226): the app and your server share a secret, combine it with the current time step, usually 30 seconds, and derive a short numeric code using HMAC. Because the code changes constantly and requires the user's device, TOTP protects accounts even when a password is stolen. That protection depends on details that are easy to get wrong, so a careful totp 2fa implementation matters as much as offering the feature at all.",
          "#### Generate and enrol the secret correctly",
          "Each user gets their own randomly generated secret, typically 20 bytes or more from a cryptographically secure generator, encoded in base32 for the authenticator app. Never derive the secret from the user ID or email, and never reuse one secret across users. Enrolment usually shows a QR code containing an otpauth:// URL with the issuer, account name, and secret. The issuer should be your product name so users can tell entries apart in their app.",
          "Do not enable 2FA until the user proves they can generate a valid code. The standard flow is: create a pending secret, show the QR code, ask for a code, verify it, and only then mark 2FA as active. This prevents users locking themselves out with a secret they never saved. Offer a manual entry key as well, because some users cannot scan QR codes. Treat the enrolment page as sensitive: require a recent password confirmation before showing a new secret, and never send the secret by email.",
          "#### Verify codes with a small window and no replay",
          "Clocks drift, so verification usually accepts the code for the previous, current, and next time step. That window is a compromise: wider windows make guessing easier. Accepting one step on either side is a common choice. Use a constant-time comparison for the code check where your library supports it, and use a well-reviewed TOTP library rather than writing the HMAC and truncation logic yourself.",
          "Replay protection is frequently forgotten. Within its validity window, the same code could be submitted twice, for example by an attacker who observed it or by a phished user entering it into a fake page in real time. Record the last accepted time step (or a hash of the last accepted code) for each user and reject any code at or before that step. This ensures each code works once, which is the behaviour users expect from a one-time password.",
          "Rate limiting is equally important. A six-digit code has a limited search space, and without limits an attacker with a stolen password can keep guessing. Limit failed attempts per account, add progressive delays or temporary lockouts, and alert the user after repeated failures. Apply the same care to the login flow as a whole: the password step and the code step should both be throttled, and error messages should not reveal which step failed beyond what is necessary.",
          "#### Store secrets as if they were passwords",
          "A TOTP secret is a long-term credential. Anyone who reads it can generate valid codes forever, until the secret is rotated. Store secrets encrypted at rest with a key managed outside the database, for example in a secrets manager or KMS, so a database leak alone does not expose them. Restrict which services can decrypt them, log access, and never include secrets in analytics, error reports, or support tooling. Backups deserve the same protection as the live database.",
          "When a user disables 2FA or re-enrols a new device, delete the old secret rather than keeping it around. Require password confirmation, and ideally a current TOTP code, before disabling 2FA or regenerating the secret. Notify the user by email when 2FA settings change, so a hijacked session cannot silently remove the second factor.",
          "#### Recovery codes and account recovery",
          "Users lose phones, so recovery needs a plan that does not become the weakest link. The standard approach is a set of single-use recovery codes generated at enrolment, shown once, and stored only as hashes. Each code works once; using one should prompt the user to generate a fresh set. Rate-limit recovery code attempts just like TOTP attempts.",
          "Support-assisted recovery is where many systems fail. If your help desk can reset 2FA after a few easily answered questions, attackers will use that route instead of attacking TOTP. Define a strict policy: what proof is required, who can approve it, and what waiting period or notifications apply. For high-value accounts, a delay before the reset takes effect, with notifications to existing contact points, gives the real owner a chance to object.",
          "#### Example verification logic",
          "The sketch below shows the checks around a library call. The library handles the cryptography; your code handles window, replay, and throttling.",
          "Configure the library's window explicitly rather than relying on defaults you have not checked, and make sure server time is synchronised with NTP. A server clock that drifts will cause valid codes to fail and tempt someone to widen the window unsafely.",
          "#### Checklist",
          "TOTP is not phishing-proof, since a user can be tricked into typing a live code into a fake site, and passkeys address that weakness better. Still, a careful TOTP rollout is a major improvement over passwords alone, especially when the surrounding controls are done properly."
        ],
        "bullets": [
          "Generate a unique random secret per user; confirm enrolment with a valid code before enabling.",
          "Require recent password confirmation to view, replace, or disable 2FA.",
          "Accept a small time window, and reject replayed codes by tracking the last used step.",
          "Rate-limit failed code and recovery-code attempts per account.",
          "Encrypt secrets at rest with keys held outside the database.",
          "Issue hashed, single-use recovery codes and show them only once.",
          "Notify users when 2FA is enabled, disabled, or reset.",
          "Keep support recovery strict, logged, and hard to social-engineer."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Shipping account security features? Check what your public site and API expose with a free CheckMyAPK scan — the Free plan covers 1 app or website slot for your project."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "import { authenticator } from \"otplib\"; // example library\n\nasync function verifyTotp(user, submittedCode) {\n  await rateLimiter.check(`totp:${user.id}`, { maxFailures: 5, windowMinutes: 15 });\n\n  const secret = await decryptSecret(user.totpSecretEncrypted);\n  const isValid = authenticator.verify({ token: submittedCode, secret });\n  if (!isValid) {\n    await rateLimiter.recordFailure(`totp:${user.id}`);\n    return false;\n  }\n\n  const currentStep = Math.floor(Date.now() / 1000 / 30);\n  if (user.lastTotpStep !== null && currentStep <= user.lastTotpStep) {\n    return false; // replay of an already-used code\n  }\n  await db.users.update(user.id, { lastTotpStep: currentStep });\n  return true;\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How many time steps should verification accept?",
        "a": "One step before and after the current step is a common balance for clock drift. Wider windows increase the chance of a guessed code succeeding, so keep the window small and rate-limit attempts."
      },
      {
        "q": "What happens if a user loses their authenticator device?",
        "a": "They should use a single-use recovery code generated at enrolment, then re-enrol a new device. If recovery codes are also lost, follow a strict, documented support process rather than improvising."
      },
      {
        "q": "Should TOTP secrets be hashed like passwords?",
        "a": "They cannot be, because the server needs the original secret to verify codes. Instead, encrypt them at rest with keys stored outside the database and tightly control access."
      }
    ]
  },
  {
    "slug": "rbac-implementation-guide",
    "title": "RBAC Implementation: Roles, Permissions and Server-Side Enforcement",
    "metaTitle": "RBAC Implementation: Roles, Permissions and Server-Side Enforcement | CheckMyAPK",
    "metaDescription": "Design RBAC with clear roles and permissions, enforce checks on the server, and avoid common authorization mistakes.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "rbac implementation",
      "role-based access control",
      "permissions model",
      "authorization checks"
    ],
    "excerpt": "RBAC fails when roles are vague, checks live only in the UI, or every new feature invents its own rules. A small, explicit permission model prevents most of it.",
    "summaryPoints": [
      "A good rbac implementation separates roles from permissions, checks authorization on every server request, and defaults to deny.",
      "It also handles ownership, admin actions, and auditing.",
      "This guide shows how to model roles without creating a permission maze."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Role-based access control answers a simple question: what is this user allowed to do? Instead of attaching permissions to each user individually, you define roles such as viewer, editor, and admin, grant permissions to roles, and assign roles to users. Done well, RBAC makes access reviews and onboarding straightforward. Done poorly, it becomes a pile of special cases where nobody can say who can delete what. The difference is mostly discipline: a clear permission model, server-side enforcement, and a default of denying access.",
          "#### Model permissions, not just role names",
          "Start by listing actions in your product as permissions, using a consistent naming scheme such as project:read, project:update, project:delete, and billing:manage. Roles are then bundles of permissions. Code should check permissions, not role names. Checking if user.role === \"admin\" throughout the codebase means every new role requires hunting down conditionals, and subtle differences between roles get lost. Checking can(user, \"project:delete\") keeps the rule in one place: the role definition.",
          "Keep the number of roles small. Most products need only a handful per scope. If you find yourself creating roles like \"editor-but-not-billing\" and \"billing-but-not-editor\", that is a sign the permission bundles need rethinking, or that a few permissions should be grantable separately. Resist per-user permission overrides unless you truly need them; they make audits painful because effective access is no longer visible from role membership alone.",
          "Define scope carefully. In many apps, a user is an admin of one workspace and a viewer in another. Roles therefore belong to a membership record linking user, workspace, and role, not to the user record alone. A global role such as platform staff should be separate from workspace roles, granted rarely, and audited closely. Mixing the two is how a workspace admin ends up with platform-wide powers.",
          "#### Enforce on the server, every time",
          "Hiding a button in the UI is usability, not security. Every API endpoint and server action must check authorization before reading or changing data. The check has two parts: does the user's role include the required permission, and does the target resource belong to a scope the user is a member of? The second part prevents the classic insecure direct object reference, where a user changes an ID in a request and reaches another workspace's data because the endpoint only checked that they were logged in.",
          "Default to deny. New endpoints should require an explicit permission declaration, and your framework or middleware should reject requests that have none. This turns forgotten checks into visible failures during development instead of silent holes in production. Where possible, centralise enforcement in middleware or a policy layer so individual developers are not reimplementing the logic per route.",
          "Ownership rules sit alongside RBAC rather than inside it. \"Editors can edit any document\" and \"authors can edit their own documents\" are different rules. Model the second as an ownership check combined with a permission, for example document:update plus resource owner, or a separate document:update_own permission. Being explicit here avoids the common bug where a role check passes and ownership is never verified.",
          "#### Manage role changes safely",
          "Changing roles is a privileged action. Only users with a specific permission, such as member:manage_roles, should assign roles, and they should not be able to grant permissions beyond their own or promote themselves. Prevent removing the last owner of a workspace, or the workspace becomes unmanageable. When a role is downgraded or a member removed, existing sessions and API tokens should reflect the change promptly; if your tokens embed roles, keep their lifetime short or check membership server-side on each request.",
          "Audit logging matters for RBAC. Record who granted or revoked which role, when, and in which workspace. Also log sensitive actions taken under powerful permissions. When something goes wrong, these logs are how you answer \"who could do this, and who did?\" Without them, access reviews are guesswork.",
          "#### Example policy check",
          "The example below shows a small permission map and a guard used by an endpoint. The important parts are checking a permission, verifying workspace scope, and denying by default.",
          "Notice that membership is loaded for the project's workspace, not trusted from the request. A user who is an admin elsewhere gains nothing here.",
          "#### Test authorization like a feature",
          "Authorization bugs rarely show up in happy-path testing. Write tests for the negative cases: a viewer attempting a delete, an editor from another workspace attempting an update, a removed member using an old token, and an unauthenticated request. A simple matrix test that runs each role against each protected endpoint catches regressions when permissions change. Review the matrix whenever you add a role or permission, because that is when accidental grants creep in.",
          "Also think about read access, not only writes. Listing endpoints must filter by scope so users never see other workspaces' records, even in counts or search results. Export and reporting features deserve special attention because they often bypass the filters used by normal list views.",
          "#### Checklist",
          "RBAC will not fit every rule, and some products eventually add attribute-based checks for finer control. Starting with clean roles and permissions, enforced consistently, covers most needs and makes later extensions far safer."
        ],
        "bullets": [
          "Define permissions as actions; bundle them into a small set of roles.",
          "Check permissions in code, not role names.",
          "Scope roles to workspaces or teams; keep platform roles separate.",
          "Enforce authorization on the server for every endpoint; deny by default.",
          "Verify resource scope and ownership in addition to role permission.",
          "Restrict who can change roles; prevent self-promotion and last-owner removal.",
          "Reflect role changes quickly in sessions and tokens.",
          "Audit role changes and sensitive actions; test negative cases per role."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Before your next release, see your app the way an outsider does: run a free CheckMyAPK scan on your website or API. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "const ROLE_PERMISSIONS = {\n  viewer: [\"project:read\"],\n  editor: [\"project:read\", \"project:update\"],\n  admin: [\"project:read\", \"project:update\", \"project:delete\", \"member:manage_roles\"],\n  owner: [\"project:read\", \"project:update\", \"project:delete\", \"member:manage_roles\", \"billing:manage\"],\n};\n\nfunction requirePermission(membership, permission) {\n  const granted = ROLE_PERMISSIONS[membership?.role] ?? [];\n  if (!granted.includes(permission)) {\n    throw new HttpError(403, \"Forbidden\");\n  }\n}\n\nasync function deleteProject(req, projectId) {\n  const project = await db.projects.findById(projectId);\n  const membership = await db.memberships.find(req.user.id, project.workspaceId);\n  requirePermission(membership, \"project:delete\");\n  await db.projects.delete(projectId);\n  await auditLog.record(req.user.id, \"project:delete\", projectId);\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How many roles should an app have?",
        "a": "As few as cover real differences in access, often three to five per workspace. Many similar roles usually signal that permissions need restructuring rather than another role."
      },
      {
        "q": "Is checking roles in the frontend enough?",
        "a": "No. Frontend checks only improve usability. The server must verify permission and resource scope on every request, because API calls can bypass the UI entirely."
      },
      {
        "q": "When is RBAC not enough?",
        "a": "When access depends on resource attributes, relationships, or context such as time or approval state. In that case, keep RBAC for broad roles and add explicit policy checks for those rules."
      }
    ]
  },
  {
    "slug": "multi-tenant-security-data-isolation",
    "title": "Multi-Tenant Security: Data Isolation Patterns and Tenant Leak Prevention",
    "metaTitle": "Multi-Tenant Security: Data Isolation Patterns and Tenant Leak Prevention | CheckMyAPK",
    "metaDescription": "Prevent cross-tenant data leaks with scoped queries, row-level security, safe caching and tenant-aware background jobs.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "multi tenant security",
      "tenant data isolation",
      "row level security",
      "saas tenant isolation"
    ],
    "excerpt": "In a multi-tenant app, one missing tenant filter can expose every customer's data. Isolation has to be enforced by the system, not remembered by developers.",
    "summaryPoints": [
      "Strong multi tenant security scopes every query, cache key, file path, and background job to a tenant.",
      "Database row-level security and automated cross-tenant tests add defence in depth.",
      "This article covers the common leak paths and how to close them."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Multi-tenancy means many customers share the same application, and often the same database tables, separated only by a tenant identifier. That sharing is efficient, but it makes isolation the central security property of the product: tenant A must never see, modify, or infer tenant B's data. Most cross-tenant leaks are not exotic attacks. They are ordinary bugs, a query missing a tenant filter, a cache key that forgets the tenant, a background job that processes records without context. Good multi tenant security therefore relies on mechanisms that enforce isolation automatically, not on every developer remembering every time.",
          "#### Put the tenant context in one place",
          "Every request should resolve the tenant early, from the authenticated user's membership, a verified subdomain, or an API key, and store it in a request context that data-access code reads from. The tenant ID must come from server-side state, never directly from a client-supplied parameter that is trusted without checking membership. If a user belongs to several tenants, the selected tenant still needs a membership check on each request or session change.",
          "Once context exists, make the data layer use it by default. An ORM scope, query builder wrapper, or repository layer that automatically adds tenant_id = current_tenant to queries removes the most common failure mode. Developers should have to opt out explicitly, with a clear name and code review, for the rare legitimate cross-tenant query such as platform administration. Those opt-outs should be easy to search for in the codebase.",
          "#### Use database row-level security as a backstop",
          "Application-level filtering is necessary but fragile. Databases such as PostgreSQL offer row-level security (RLS), where policies restrict which rows a query can see based on a session variable. With RLS enabled, even if application code forgets a filter, the database refuses to return other tenants' rows. This defence in depth is valuable precisely because the application layer will eventually have a bug.",
          "RLS needs care to work as intended. The application must set the tenant variable on each connection or transaction, connection pooling must not leak that setting between requests, and the database role used by the app must not bypass policies. Admin and migration roles that bypass RLS should never be used by the running application. Test RLS directly: connect as the application role, set one tenant, and confirm another tenant's rows are invisible.",
          "#### Watch the leak paths beyond SQL",
          "Databases get the attention, but tenants leak through other systems too. Cache keys must include the tenant ID, or one tenant's cached dashboard can be served to another. Search indexes need tenant filtering on every query, and ideally per-tenant index separation for sensitive data. File storage paths and signed URLs should be scoped so a guessed or shared URL does not cross tenants. Queues and background jobs must carry the tenant context with the job and re-establish it before touching data; a job that runs \"for all tenants\" should iterate tenants explicitly and process each in isolation.",
          "Exports, reports, and analytics are frequent offenders because they are built later and query data differently. Apply the same tenant scoping there, and be careful with aggregate statistics: small cohorts can reveal another tenant's numbers through differences between queries. Logs and error reports also need thought. A stack trace or support screenshot containing another tenant's data is still a leak, so avoid logging full records and restrict who can view production logs.",
          "Identifiers deserve attention as well. Sequential IDs make it easy to guess other tenants' resources, so authorization checks must never rely on IDs being secret. Unguessable IDs such as UUIDs reduce casual probing but do not replace tenant checks. Error responses should not distinguish \"exists in another tenant\" from \"does not exist\"; return the same not-found response for both.",
          "#### Example: RLS policy plus scoped query",
          "The example shows a PostgreSQL policy and the application setting the tenant for the transaction. Both layers enforce the same boundary.",
          "Example:\nawait db.transaction(async (tx) => {\n  await tx.query(\"SELECT set_config('app.current_tenant', $1, true)\", [tenantId]);\n  const docs = await tx.query(\n    \"SELECT id, title FROM documents WHERE tenant_id = $1 ORDER BY created_at DESC\",\n    [tenantId]\n  );\n  return docs.rows;\n});",
          "The WITH CHECK clause matters: without it, a bug could insert or update rows into another tenant even if reads are filtered. Unique constraints should usually be composite with the tenant ID too, so one tenant cannot block or probe another through uniqueness errors, for example on slugs or external reference numbers.",
          "#### Test for cross-tenant access continuously",
          "Isolation needs tests that try to break it. Create two tenants with similar data, authenticate as each, and attempt to read, update, delete, export, and search for the other's resources by ID. Cover list endpoints, detail endpoints, file downloads, and background-job outputs. Run these tests in CI so a refactor that drops a filter fails the build. When you add a new resource type, adding it to the cross-tenant test matrix should be part of the definition of done.",
          "Operational practices complete the picture. Support and admin tools that can view tenant data should require explicit, logged access, ideally time-boxed and approved. Backups and restores must respect tenant boundaries, especially if you ever restore a single tenant's data. When a tenant offboards, delete or anonymise their data across primary storage, caches, indexes, files, and backups according to your retention policy.",
          "#### Checklist",
          "Tenant isolation is not a feature you finish; it is a property every new feature must preserve. Building it into the data layer, the database, and your tests keeps that property intact as the product grows."
        ],
        "bullets": [
          "Resolve tenant context server-side and verify membership on every request.",
          "Scope queries automatically in the data layer; make cross-tenant access explicit.",
          "Enable row-level security where available, with an app role that cannot bypass it.",
          "Include tenant ID in cache keys, search filters, file paths, and job payloads.",
          "Return identical not-found responses for other tenants' resources.",
          "Use composite unique constraints that include the tenant ID.",
          "Test cross-tenant read, write, export, and search attempts in CI.",
          "Log and time-box internal access to tenant data."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Building a SaaS product? Run a free CheckMyAPK scan against your public website or API to review its exposed surface — the Free plan gives you 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "sql",
      "before": "// Before: apply the checks described in this guide",
      "after": "ALTER TABLE documents ENABLE ROW LEVEL SECURITY;\n\nCREATE POLICY tenant_isolation ON documents\n  USING (tenant_id = current_setting('app.current_tenant')::uuid)\n  WITH CHECK (tenant_id = current_setting('app.current_tenant')::uuid);",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is a shared database safe for multi-tenant apps?",
        "a": "It can be, if tenant scoping is enforced in the data layer and backed by row-level security. Separate databases per tenant are another option, with higher operational cost and different trade-offs."
      },
      {
        "q": "Do UUIDs prevent cross-tenant access?",
        "a": "No. Unguessable IDs reduce probing but do not authorize anything. Every request still needs a tenant and permission check for the specific resource."
      },
      {
        "q": "Where do tenant leaks most often hide?",
        "a": "Beyond ordinary queries: caches, search indexes, exports, background jobs, signed file URLs, and admin tools. Each needs the same tenant scoping as the main database."
      }
    ]
  },
  {
    "slug": "npm-audit-fix-dependency-vulnerabilities",
    "title": "npm Audit Fix: How to Triage and Fix Dependency Vulnerabilities Safely",
    "metaTitle": "npm Audit Fix: How to Triage and Fix Dependency Vulnerabilities Safely | CheckMyAPK",
    "metaDescription": "Use npm audit fix without breaking your app: triage advisories, update safely, and manage transitive dependency risk.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "npm audit fix",
      "npm vulnerabilities",
      "dependency security",
      "package-lock audit"
    ],
    "excerpt": "Running npm audit fix blindly can break a build or miss the real issue. A calm triage process fixes what matters and documents the rest.",
    "summaryPoints": [
      "npm audit reports known vulnerabilities in your dependency tree, but severity alone does not tell you your actual risk.",
      "Triage by reachability and exposure, update with tests, and avoid force fixes that introduce breaking changes.",
      "This guide shows a repeatable workflow."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Every Node.js project depends on packages, and those packages depend on others. A vulnerability in any of them can become your vulnerability, especially if the affected code runs in production and handles untrusted input. npm audit compares your installed dependency tree against a database of known advisories and reports what it finds. The npm audit fix command then tries to update packages to patched versions. Used thoughtfully, this is a solid maintenance tool. Used blindly, especially with --force, it can break your application or create a false sense of security.",
          "#### Understand what the report is telling you",
          "An audit report lists each advisory with a severity, the affected package, the vulnerable version range, and the dependency path showing how the package entered your tree. That path matters. A vulnerability in a direct dependency you chose is different from one buried five levels deep in a build tool that never ships to production. npm distinguishes production dependencies from development dependencies, and npm audit --omit=dev focuses the report on what actually runs in production. Dev-only issues still matter, because build machines and CI hold credentials, but they usually rank below production exposure.",
          "Severity scores describe the vulnerability in general, not your specific risk. Ask three questions. Is the vulnerable code reachable in your app, or is it an unused feature of the package? Does it process attacker-controlled input? Is the affected component exposed to the network, or only run locally by developers? A critical advisory in an unreachable code path may be less urgent than a moderate one in your request parser. Record your reasoning so the decision can be reviewed later.",
          "#### Fix in the safest order",
          "Start with npm audit fix without --force. This updates packages within the version ranges your package.json already allows, which should be non-breaking by semantic versioning, though you should still run your test suite. Commit the updated package-lock.json so the fix is reproducible for everyone and for CI.",
          "If advisories remain, look at each one. Often the fix requires updating a direct dependency to a newer major version because the patched transitive package is only available there. Check that package's changelog, update it deliberately, and run tests. Sometimes the vulnerable package is abandoned or the maintainer has not released a fix; then consider replacing the dependency, or using npm overrides to force a patched version of the transitive package. Overrides are powerful but can create incompatibilities, so pin them narrowly, test thoroughly, and remove them once upstream catches up.",
          "Avoid npm audit fix --force as a routine step. It installs versions outside your declared ranges, including major upgrades with breaking changes, and can also downgrade packages in surprising ways. If you use it, do so on a branch, review every change in the lockfile diff, and run the full test suite before merging.",
          "#### Example workflow",
          "A practical sequence looks like this. The commands are ordinary, but the order and the review steps are what make it safe.",
          "If a specific advisory cannot be fixed yet, document it: the package, why it is not currently exploitable or why the fix is blocked, and a date to revisit. Some teams encode accepted risks in CI configuration with an expiry, so the exception cannot be forgotten forever. What you should not do is silence the audit entirely, because then new advisories stop surfacing.",
          "#### Prevent the next pile-up",
          "Dependency risk accumulates quietly, so make updates routine. Enable automated update pull requests, for example through Dependabot or Renovate, grouping minor and patch updates so they are easy to review. Run npm audit in CI and fail the build on new high or critical production advisories, with the documented-exception process above for cases that need time. Keep the lockfile committed and install with npm ci in CI and production builds so you deploy exactly the tree you tested.",
          "Reduce the tree itself where you can. Every dependency is code you ship and trust. Before adding a package, check whether the standard library or an existing dependency already covers the need, whether the package is maintained, and how many transitive dependencies it brings. Remove unused packages; npm prune and occasional dependency reviews keep the tree honest. For install-time safety, be aware that package install scripts run arbitrary code, which is why lockfile integrity and reviewing dependency changes in pull requests matter.",
          "Pinning strategy also helps. Exact versions or narrow ranges in package.json, combined with a committed lockfile, mean updates happen when you choose them, not silently during a fresh install. That predictability makes audit fixes smaller and easier to verify.",
          "#### Checklist",
          "Dependency maintenance is unglamorous, but it is one of the highest-value security habits for a Node.js project. Small, regular updates keep each fix boring, which is exactly what you want."
        ],
        "bullets": [
          "Run npm audit --omit=dev to see production exposure first.",
          "Triage by reachability and input exposure, not severity alone.",
          "Apply npm audit fix without --force; run tests and review the lockfile diff.",
          "Update direct dependencies deliberately when a major upgrade is required.",
          "Use overrides narrowly for stuck transitive packages, and remove them later.",
          "Document any accepted advisory with a reason and a revisit date.",
          "Automate update pull requests and audit checks in CI.",
          "Commit the lockfile, install with npm ci, and prune unused packages."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "After updating dependencies, check your deployed site's public surface too: a free CheckMyAPK scan covers your website or API, and the Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "# See production-relevant advisories first\nnpm audit --omit=dev\n\n# Apply non-breaking fixes\nnpm audit fix\n\n# Verify nothing broke\nnpm test\nnpm run build\n\n# Review exactly what changed before committing\ngit diff package.json package-lock.json",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does npm audit fix break applications?",
        "a": "Without --force, it stays within your declared version ranges and is usually safe, but you should still run tests. With --force, it can install breaking major versions, so review those changes on a branch."
      },
      {
        "q": "Should I fix vulnerabilities in devDependencies?",
        "a": "Yes, but prioritise production dependencies first. Dev tools run in CI and on developer machines where credentials exist, so they are not risk-free, just usually less exposed."
      },
      {
        "q": "What if no patched version exists?",
        "a": "Consider replacing the package, using an override to a fixed transitive version, or documenting the risk with mitigations and a revisit date. Do not ignore the advisory silently."
      }
    ]
  },
  {
    "slug": "s3-bucket-public-access-risk",
    "title": "S3 Bucket Public Access: How Buckets Leak and How to Lock Them Down",
    "metaTitle": "S3 Bucket Public Access: How Buckets Leak and How to Lock Them Down | CheckMyAPK",
    "metaDescription": "An s3 bucket public setting can expose backups and user files. Learn how buckets become public and how to prevent it.",
    "category": "Cloud & BaaS",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "s3 bucket public",
      "public cloud storage",
      "bucket policy security",
      "block public access"
    ],
    "excerpt": "Public storage buckets remain a common source of data exposure, usually from one policy or ACL change nobody noticed. Here is how to keep buckets private.",
    "summaryPoints": [
      "Buckets become public through policies, ACLs, or misconfigured static hosting, often during debugging.",
      "Blocking public access at the account level, using least-privilege policies, and serving files through signed URLs or a CDN prevents most leaks.",
      "This article explains each control."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Cloud object storage is where applications keep uploads, exports, backups, logs, and static assets. It is also where some of the most avoidable data exposures happen, because a single setting can make every object in a bucket readable by anyone on the internet. An s3 bucket public configuration is sometimes intentional, for example for public website assets, but far more often it is the leftover of a debugging session, a copied tutorial policy, or a tool that requested broad permissions. The same pattern exists on other clouds with equivalent settings, so the principles below apply broadly even though the examples use AWS terminology.",
          "#### How buckets become public",
          "There are several routes to public access, and you need to understand all of them to audit a bucket. A bucket policy can grant s3:GetObject to a principal of *, meaning everyone. Access control lists (ACLs) can grant read access to the \"AllUsers\" group, either on the bucket or on individual objects. Static website hosting configurations encourage public policies. Presigned URLs are not public access by themselves, but a long-lived presigned URL shared widely behaves like a public link.",
          "The dangerous part is how quietly these changes happen. A developer fixing an upload error may loosen a policy \"temporarily\". A migration script may copy objects with public ACLs. A third-party tool may ask for broad access and apply it. Because bucket names are often guessable or discoverable from website source code, mobile apps, or DNS records, a public bucket should be assumed findable. Listing permission is especially sensitive: if anyone can list the bucket, they can enumerate every file name, including backups and exports with predictable names.",
          "#### Block public access by default",
          "AWS provides S3 Block Public Access, which can be applied at the account level so that new and existing buckets cannot become public through policies or ACLs. Turning this on for the account, and leaving it on, is one of the highest-value settings in cloud security. If a specific bucket genuinely needs public content, handle that as a documented exception, ideally by serving public assets from a separate bucket that contains nothing else, or through a CDN distribution that reads from a private bucket.",
          "Separation is the key design principle. Public assets, private user uploads, backups, and logs belong in different buckets with different policies. When everything shares one bucket, every policy change risks everything, and it becomes impossible to say what is safe to expose. Separate buckets also make auditing and lifecycle rules simpler: backups can expire on one schedule, uploads on another.",
          "#### Write least-privilege bucket policies",
          "A bucket policy should name specific principals, specific actions, and specific resource paths. Grant your application role permission to read and write only the prefixes it needs. Deny non-TLS requests with a condition on aws:SecureTransport. Consider conditions restricting access to your VPC endpoint or organisation where appropriate. Avoid wildcard principals entirely on private buckets, and treat any policy containing \"Principal\": \"*\" as an incident until proven intentional.",
          "For user file downloads, keep objects private and hand out short-lived presigned URLs after checking authorization in your application. The URL grants time-limited access to one object, which is far safer than a public object. Keep expiry short, generate URLs only after permission checks, and remember that anyone holding the URL can use it until it expires, so do not put presigned URLs in logs or emails that may be forwarded.",
          "#### Example private bucket policy",
          "The policy below denies insecure transport and grants one application role access to a single prefix. It is a starting point to adapt, not a complete configuration for every case.",
          "Combine this with Block Public Access enabled, ACLs disabled through bucket owner enforced object ownership, default encryption, and versioning where recovery matters. Disable ACLs if you can; policies are easier to audit, and having two permission systems is how surprises happen.",
          "#### Detect exposure before someone else does",
          "Prevention needs detection behind it. Enable cloud configuration monitoring or use your provider's access analyser to flag buckets that grant public or cross-account access. Alert on policy changes to storage buckets, because the change itself is the event you want to review. Periodically list your buckets and check their policies and ACLs, including old buckets created for forgotten projects. Test from outside your account: request a known object URL without credentials and confirm you get an access-denied response.",
          "Also check what your applications reveal. Bucket names in client-side code, mobile apps, and error messages tell attackers where to look. That is not a problem if the bucket is private, but it raises the stakes of any misconfiguration. Uploaded files deserve content checks too: a private bucket can still store malicious files that later get served to users, so validate file types and serve downloads with safe content-type and disposition headers.",
          "#### Checklist",
          "A private-by-default posture turns bucket security into a small number of explicit decisions. Make those decisions deliberately, monitor them, and public exposure becomes unlikely rather than a matter of luck."
        ],
        "bullets": [
          "Enable Block Public Access at the account level; document any exception.",
          "Separate public assets, private uploads, backups, and logs into different buckets.",
          "Disable ACLs where possible and manage access with policies only.",
          "Grant specific principals specific actions on specific prefixes; avoid wildcards.",
          "Deny non-TLS access and enable default encryption.",
          "Serve private files through short-lived presigned URLs after authorization checks.",
          "Alert on bucket policy changes and audit old buckets regularly.",
          "Verify from outside the account that private objects return access denied."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Curious what your public website or API reveals? Start a free CheckMyAPK scan — the Free plan includes 1 app or website slot, enough to review one project."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "json",
      "before": "// Before: apply the checks described in this guide",
      "after": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"DenyInsecureTransport\",\n      \"Effect\": \"Deny\",\n      \"Principal\": \"*\",\n      \"Action\": \"s3:*\",\n      \"Resource\": [\n        \"arn:aws:s3:::example-private-uploads\",\n        \"arn:aws:s3:::example-private-uploads/*\"\n      ],\n      \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }\n    },\n    {\n      \"Sid\": \"AppAccessToUploadsPrefix\",\n      \"Effect\": \"Allow\",\n      \"Principal\": { \"AWS\": \"arn:aws:iam::123456789012:role/example-app-role\" },\n      \"Action\": [\"s3:GetObject\", \"s3:PutObject\"],\n      \"Resource\": \"arn:aws:s3:::example-private-uploads/uploads/*\"\n    }\n  ]\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How do I know if my bucket is public?",
        "a": "Check the bucket policy and ACLs for grants to everyone, review Block Public Access settings, and test an object URL without credentials. Cloud access analysers can flag public buckets across an account."
      },
      {
        "q": "Is it ever safe to make a bucket public?",
        "a": "For genuinely public assets in a dedicated bucket, it can be acceptable. Safer still is a private bucket behind a CDN, so the bucket itself never grants public access."
      },
      {
        "q": "Are presigned URLs a security risk?",
        "a": "They grant access to anyone holding the link until expiry. Keep expiry short, generate them only after authorization checks, and avoid logging them."
      }
    ]
  },
  {
    "slug": "redis-exposed-mongodb-database-security",
    "title": "Exposed Redis and MongoDB: Why Open Databases Get Attacked and How to Secure Them",
    "metaTitle": "Exposed Redis and MongoDB: Why Open Databases Get Attacked and How to Secure Them | CheckMyAPK",
    "metaDescription": "A redis exposed to the internet can be read or wiped in minutes. Secure Redis and MongoDB with binding, auth and network rules.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "redis exposed",
      "mongodb exposed",
      "database port security",
      "redis authentication"
    ],
    "excerpt": "Databases were designed for trusted networks. When Redis or MongoDB is reachable from the internet without authentication, automated scanners find it quickly.",
    "summaryPoints": [
      "Exposed Redis and MongoDB instances are routinely discovered by internet-wide scanning.",
      "Binding to private interfaces, enabling authentication, and restricting network access close the hole.",
      "This article explains the risk and the concrete configuration steps."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Redis and MongoDB are usually deployed as internal services, reachable only by your application servers. Problems begin when they are installed on a cloud server with default settings, bound to all network interfaces, and left without authentication while a firewall rule or security group allows traffic from anywhere. Internet-wide scanners continuously probe common database ports, so a redis exposed on its default port should be assumed discovered quickly. The same applies to MongoDB. Attackers do not need to know your company exists; they only need the port to answer.",
          "#### Why unauthenticated databases are so dangerous",
          "Redis was built for speed inside trusted networks, and historically its default configuration had no password. Anyone who can connect can read and write data, delete keys, and in some configurations use features such as replication or module loading to escalate further. Even without escalation, reading a cache can expose session tokens, password reset data, queues containing personal information, and application secrets. Deleting or poisoning cached data can take an application down or corrupt its behaviour.",
          "MongoDB similarly spent years with defaults that did not require authentication in some installation paths. An open MongoDB instance can expose entire application databases: user records, password hashes, orders, messages. Attackers also run automated extortion patterns against open databases, deleting data and leaving a note demanding payment. Whether the goal is theft, ransom, or using your server as a foothold, the entry point is the same: a database port reachable from the internet without strong authentication.",
          "It is worth emphasising that a non-default port is not protection. Scanners check wide port ranges and fingerprint services by their responses. Obscurity may reduce noise in logs, but it does not change whether an attacker can connect once found.",
          "#### Bind to private interfaces first",
          "The strongest control is network reachability. Databases should listen only on localhost or a private network interface, and firewall or security-group rules should allow connections only from application servers. In managed cloud environments, place databases in private subnets with no public IP address. If your application and database run on the same host, binding to 127.0.0.1 removes the exposure entirely.",
          "For Redis, the bind directive controls listening interfaces, and protected-mode yes adds a safeguard that rejects remote connections when no password is set and no explicit bind is configured. Keep protected mode on unless you fully understand why you are turning it off. For MongoDB, net.bindIp serves the same purpose. Review these settings after every install or container change, because Docker port publishing is a common way to accidentally expose a service that was meant to stay internal: publishing a port maps it on all host interfaces unless you specify a host IP.",
          "#### Enable authentication and least privilege",
          "Network controls can be misconfigured, so authentication is the second layer. Redis supports a default user password with requirepass and, in newer versions, ACLs that define per-user permissions. Create separate users for your application with only the commands and key patterns it needs, and disable or rename dangerous administrative commands for application users where practical. Use a long random password stored in a secrets manager, not in a committed configuration file.",
          "MongoDB should run with authorization enabled, with users scoped to specific databases and roles. The application user needs read and write on its own database, not cluster administration. Create a separate admin user, use it rarely, and protect it strongly. Where your deployment supports it, use TLS for database connections so credentials and data are not sent in clear text across the network, especially if traffic crosses hosts.",
          "#### Example hardened configuration",
          "These snippets show the essential settings for each database. Adapt paths and users to your deployment, and test connectivity from the application after changing them.",
          "Example:\n# mongod.conf (example values)\nnet:\n  bindIp: 127.0.0.1\n  port: 27017\nsecurity:\n  authorization: enabled",
          "After applying changes, verify from an external network that the ports do not answer, and from the application host that connections still work with authentication. Verification matters because configuration files, container settings, and cloud firewall rules can each override your intention.",
          "#### If a database was exposed, treat it as compromised",
          "Finding an exposed database is not only a configuration fix. Assume the data was read. Rotate credentials and secrets stored in or accessible through the database, invalidate sessions that may have been in a cache, and review logs for unfamiliar connections and commands. Check for persistence mechanisms, such as new database users, modified data, or scheduled jobs on the host. Restore from a known-good backup if data integrity is in doubt, and consider your obligations if personal data was involved.",
          "Prevention also includes inventory. Teams often expose databases during experiments and forget them. Maintain a list of servers and cloud resources, scan your own external surface regularly, and alert when a new public port appears. Managed database services reduce some of this risk by providing private networking and authentication by default, though their settings still need review.",
          "#### Checklist",
          "Databases hold the data your product exists to protect. Keeping them off the public internet, with authentication as a backstop, is basic hygiene that prevents a class of incidents that are still far too common."
        ],
        "bullets": [
          "Bind Redis and MongoDB to localhost or private interfaces only.",
          "Restrict firewall and security-group rules to application servers.",
          "Keep Redis protected mode on; enable MongoDB authorization.",
          "Use long random passwords and least-privilege database users.",
          "Use TLS for database traffic between hosts where supported.",
          "Be careful with Docker port publishing; specify a host IP when needed.",
          "Scan your external surface and alert on newly exposed ports.",
          "If exposure happened, rotate secrets and invalidate sessions."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want to review your site's public-facing surface for obvious exposure? Run a free CheckMyAPK scan on your website or API — the Free plan covers 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "conf",
      "before": "// Before: apply the checks described in this guide",
      "after": "# redis.conf (example values)\nbind 127.0.0.1 -::1\nprotected-mode yes\nport 6379\nrequirepass REPLACE_WITH_LONG_RANDOM_SECRET\n# Prefer ACL users for the application, limited to needed commands/keys\nuser app_user on >REPLACE_WITH_LONG_RANDOM_SECRET ~app:* +get +set +del +expire",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How quickly is an exposed database found?",
        "a": "Automated scanning of the internet is continuous, so an open database port can be discovered soon after it becomes reachable. Treat any exposure period as potential compromise."
      },
      {
        "q": "Is changing the default port enough?",
        "a": "No. Scanners fingerprint services on non-standard ports. Use private binding, firewall rules, and authentication instead of relying on obscurity."
      },
      {
        "q": "Should Redis require a password if it only listens on localhost?",
        "a": "It is still good practice, because any local process or compromised service could otherwise connect freely. Defence in depth applies inside the host as well."
      }
    ]
  },
  {
    "slug": "next-public-env-secret-leak",
    "title": "NEXT_PUBLIC Secret Leak: Which Next.js Env Vars Are Safe in the Browser",
    "metaTitle": "NEXT_PUBLIC Secret Leak: Which Next.js Env Vars Are Safe in the Browser | CheckMyAPK",
    "metaDescription": "A next_public env secret is shipped to every browser. Learn which Next.js variables are public and how to keep keys server-side.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "next_public env secret",
      "nextjs environment variables",
      "exposed api key nextjs",
      "server-only secrets"
    ],
    "excerpt": "Prefixing a variable with NEXT_PUBLIC_ publishes it to anyone who views your site. API keys placed there are not hidden by minification or obfuscation.",
    "summaryPoints": [
      "In Next.js, variables prefixed with NEXT_PUBLIC_ are embedded in the browser bundle at build time.",
      "Secrets such as private API keys must stay in server-only variables and be used from server code.",
      "This article explains the boundary and how to fix a leak."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Next.js environment variables have a simple rule with sharp consequences: variables whose names start with NEXT_PUBLIC_ are exposed to the browser, and all other variables stay on the server. The prefix is not a naming suggestion; it is the mechanism that decides whether a value is embedded into the JavaScript bundle sent to every visitor. A next_public env secret is therefore not a secret at all. Anyone can open developer tools, view the page source, or download the bundle and read the value. Minification does not hide it, and neither does splitting it across files.",
          "#### What is safe to make public",
          "Some values are designed to be public. A public analytics measurement ID, a publishable payment key that only identifies your account to a provider's client library, or a public API URL can safely carry the prefix, provided the provider designed that value for browser use. The test is simple: if a stranger using this value could spend your money, read private data, impersonate your server, or bypass a limit, it must not be public.",
          "Private API keys fail that test. Keys for AI providers, email sending services, databases, payment secret keys, signing secrets, and admin tokens all belong on the server. A common mistake happens during development: a fetch call in a client component needs a key, the framework complains the variable is undefined in the browser, and the quickest fix appears to be adding the prefix. That fix publishes the key. The correct fix is to move the call to server code, such as a route handler, server action, or server component, and have the browser call your own endpoint.",
          "#### How the leak happens in practice",
          "Because public variables are inlined at build time, the value is present in static JavaScript files that may be cached by CDNs and archived by third parties. Removing the variable later does not retract copies already downloaded, which is why a leaked key must be rotated, not just renamed. Leaks also happen through related paths: a server variable accidentally imported into a client component, a configuration object that serialises the whole environment into page props, or error messages that echo configuration. The server-only package can help by making a build fail if a server module is imported into client code.",
          "Mobile and desktop builds of shared code deserve the same scrutiny. Any value embedded in a shipped client, whether a web bundle or an app package, should be treated as public. If a feature needs a privileged key, the client must ask your server to perform the action, with authentication and authorization checks on that request.",
          "#### Keep secrets on the server",
          "Structure your code so the boundary is obvious. Read private keys only in server modules, validate at startup that required variables exist, and never pass them to client components as props. Your API route becomes the gatekeeper: it authenticates the user, checks permission and rate limits, calls the third-party service with the secret key, and returns only the data the client needs.",
          "Also apply least privilege at the provider. Many services let you create restricted keys scoped to specific operations or resources. A server key that can only send email, or only read one dataset, limits damage if it ever leaks through another path. Set spending alerts and usage limits where the provider supports them, so abuse is noticed early.",
          "#### Example: wrong and right",
          "The contrast below shows the mistake and the fix. The browser calls your own route; the secret never leaves the server.",
          "Example:\n// app/api/generate/route.js  (server-only)\nexport async function POST(request) {\n  const user = await requireUser(request); // your auth check\n  await rateLimit(user.id);\n  const { prompt } = await request.json();\n\n  const res = await fetch(\"https://api.example-provider.com/v1/generate\", {\n    method: \"POST\",\n    headers: {\n      Authorization: `Bearer ${process.env.EXAMPLE_AI_KEY}`, // no NEXT_PUBLIC_ prefix\n      \"Content-Type\": \"application/json\",\n    },\n    body: JSON.stringify({ prompt }),\n  });\n  const data = await res.json();\n  return Response.json({ result: data.result });\n}",
          "Note the variable name in the server example has no public prefix, and the route checks the user before spending quota. That second point matters: moving a key server-side without authentication turns your endpoint into a free public proxy for the paid service.",
          "#### Audit your project and respond to a leak",
          "Search your codebase and environment files for NEXT_PUBLIC_ and review every variable against the test above. Check your hosting platform's environment settings too, because values may be defined there rather than in files. Inspect the built bundle for known secret patterns during CI if you can, and use secret-scanning tools on the repository to catch committed keys. Remember that .env files containing secrets should not be committed; provide a .env.example with placeholder names only.",
          "If a secret was published, rotate it at the provider first, then deploy the fix. Review provider usage logs for unfamiliar activity and check billing for abuse. Search git history for the value, since removing it from the current code does not remove it from history; rotation is what actually closes the hole. Finally, figure out how the prefix was added and add a guard, such as a code-review rule or a CI check that fails when a new NEXT_PUBLIC_ variable name contains words like SECRET, PRIVATE, or KEY without an explicit allowlist entry.",
          "#### Checklist",
          "The prefix is a publishing decision. Making it deliberately, only for values designed to be public, keeps your keys where they belong: on the server."
        ],
        "bullets": [
          "Treat every NEXT_PUBLIC_ value as published to the world.",
          "Keep private API keys in server-only variables used by server code.",
          "Route privileged third-party calls through authenticated, rate-limited endpoints.",
          "Use server-only imports to catch accidental client-side use at build time.",
          "Apply least-privilege, restricted keys and spending alerts at providers.",
          "Never commit real .env secrets; ship placeholders in .env.example.",
          "Rotate any key that was ever public, then check usage logs.",
          "Add CI checks for suspicious new public variables."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Check your deployed site's public surface with a free CheckMyAPK scan of your website or API. The Free plan includes 1 app or website slot to get started."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// WRONG: this key is embedded in the browser bundle\nconst apiKey = process.env.NEXT_PUBLIC_EXAMPLE_AI_KEY;\nawait fetch(\"https://api.example-provider.com/v1/generate\", {\n  headers: { Authorization: `Bearer ${apiKey}` },\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I hide a NEXT_PUBLIC_ value with obfuscation or encoding?",
        "a": "No. The browser must be able to use the value, so anyone can extract it from the bundle or network traffic. Encoding only delays reading it by moments."
      },
      {
        "q": "Which keys are safe with NEXT_PUBLIC_?",
        "a": "Only values the provider designed for browser use, such as publishable keys or public IDs, where possession alone grants no privileged access. When in doubt, keep it server-side."
      },
      {
        "q": "I removed the variable; is the leak fixed?",
        "a": "Not until you rotate the key. The old value may exist in cached bundles, downloads, and git history, so treat it as compromised."
      }
    ]
  },
  {
    "slug": "llm-api-security-cost-abuse",
    "title": "LLM API Security: Preventing Key Theft, Prompt Abuse and Runaway Costs",
    "metaTitle": "LLM API Security: Preventing Key Theft, Prompt Abuse and Runaway Costs | CheckMyAPK",
    "metaDescription": "LLM API security covers key protection, per-user quotas, input limits and output handling to prevent abuse and surprise bills.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "llm api security",
      "ai api cost abuse",
      "llm rate limiting",
      "prompt injection defence"
    ],
    "excerpt": "An LLM feature without quotas is a meter running on your account. Key protection, rate limits and input controls keep costs and abuse in check.",
    "summaryPoints": [
      "Sound llm api security keeps provider keys server-side, authenticates users, and enforces per-user rate and token quotas.",
      "It also limits input size, treats model output as untrusted, and monitors spend.",
      "This guide covers the controls that matter most."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Adding a large language model to a product is easy; paying for everyone who finds the endpoint is the hard part. LLM calls are billed by usage, so an unprotected feature is both a security issue and a financial one. Attackers look for leaked provider keys and for public endpoints that will happily generate text on your account. Legitimate users can also create runaway costs through loops, retries, and very long inputs. Good llm api security therefore combines the usual API protections with cost-specific controls: authentication, quotas, input limits, and spend monitoring.",
          "#### Protect the provider key first",
          "Your provider API key must live only on the server. If it appears in a browser bundle, mobile app, or public repository, anyone can use it directly against the provider, bypassing every control you build. Route all model calls through your own backend, where you can authenticate the user and decide whether the request should happen at all. Use restricted keys if your provider supports them, set provider-side spending limits or alerts where available, and rotate keys on a schedule and immediately after any suspected exposure.",
          "Your backend endpoint then becomes the thing to protect. Require authentication for features that cost money. If you offer a free anonymous demo, treat it as a marketing expense with hard caps: strict rate limits by IP and fingerprint signals, small input and output limits, and a global daily budget that disables the demo when reached rather than letting it run indefinitely.",
          "#### Enforce per-user quotas and rate limits",
          "Rate limiting by request count alone is not enough, because one request with a huge input and a long output can cost far more than many small ones. Limit on multiple dimensions: requests per minute, tokens per day or month per user, maximum input length, and maximum output tokens per response. Tie quotas to the account, not just the IP address, so creating requests from many addresses does not multiply a free allowance. For paid plans, quotas should match what the plan promises, with clear behaviour when a user hits the limit.",
          "Concurrency limits matter too. A user, or a script using a stolen session, can open many parallel requests and burn through quota before your counters catch up. Cap simultaneous in-flight requests per user, and reserve estimated cost before calling the provider when your billing model needs precision. Timeouts and cancellation handling prevent abandoned requests from continuing to generate billable output.",
          "Caching and model choice are cost controls as well. Cache responses for identical, non-personalised prompts where appropriate. Route simple tasks to smaller, cheaper models and reserve large models for work that needs them. Set sensible defaults for output length instead of letting every request generate the maximum.",
          "#### Treat input and output as untrusted",
          "Prompt injection is the distinctive risk of LLM features: user input, or content the model reads such as web pages and documents, may contain instructions that try to override your system prompt, extract data, or trigger actions. There is no complete fix, so design for containment. Do not give the model access to secrets or data the requesting user cannot already see. If the model can call tools or functions, validate every tool call server-side, enforce the user's permissions on each action, and require confirmation for irreversible or expensive operations. The model proposes; your code decides.",
          "Output needs the same scepticism. Model responses can contain HTML, scripts, links, or confident falsehoods. Render output with proper escaping or sanitisation, never inject it into a page as raw HTML, and do not execute code the model produced without a sandbox and review. If output feeds another system, such as a database query or shell command, treat it as untrusted input and validate it against an allowlist. Also consider data leakage through the model: do not place other users' private data, internal prompts containing secrets, or credentials into context and then hope the model keeps them confidential.",
          "Privacy and retention deserve explicit decisions. Know what your provider does with submitted data, whether it is retained or used for training under your plan, and what you tell users. Minimise personal data in prompts, redact where practical, and log prompts and responses only as much as you need for debugging and abuse investigation, with access controls on those logs.",
          "#### Example quota check before calling the model",
          "The sketch below shows the gatekeeping that should happen before any provider call: authentication, input limits, and a token budget check.",
          "Record actual usage from the provider response for accurate accounting, and reconcile it with provider billing regularly. Discrepancies can reveal abuse, a leaked key, or a bug in your metering.",
          "#### Monitor spend and abuse continuously",
          "Dashboards should show spend and token usage by user, feature, and model, with alerts on unusual spikes. A sudden increase from one account, one IP range, or one feature is often the first sign of abuse. Build a kill switch: a configuration flag that disables the LLM feature or switches it to a cheaper model without a deploy. Test it before you need it during an incident.",
          "Review abuse patterns periodically. Free tiers attract account farming, so consider email verification, payment method requirements for higher quotas, and velocity checks on signups. Content policies still apply: provide reporting and moderation paths for generated content, and keep enough logging to investigate complaints without retaining more user data than necessary.",
          "#### Checklist",
          "An LLM feature is a metered resource attached to your product. With quotas, monitoring, and untrusted-input discipline, it stays a feature instead of becoming an open tab on your account."
        ],
        "bullets": [
          "Keep provider keys server-side; set provider spending limits and alerts.",
          "Authenticate users before paid model calls; hard-cap anonymous demos.",
          "Limit requests, tokens, input length, output length, and concurrency per user.",
          "Cache where appropriate and route simple tasks to smaller models.",
          "Contain prompt injection: least-privilege context, validated tool calls, confirmations.",
          "Sanitise model output; never render or execute it raw.",
          "Minimise personal data in prompts and control prompt/response logs.",
          "Monitor spend by user and feature; keep a tested kill switch."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Launching an AI feature? Review your public website or API surface with a free CheckMyAPK scan — the Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "async function handleGenerate(req) {\n  const user = await requireUser(req);\n  const { prompt } = await req.json();\n\n  if (typeof prompt !== \"string\" || prompt.length > 4000) {\n    throw new HttpError(400, \"Prompt too long\");\n  }\n  await rateLimit(`llm:${user.id}`, { perMinute: 10 });\n\n  const estimatedTokens = estimateTokens(prompt) + 800; // input + max output\n  const usedToday = await usage.getTokensToday(user.id);\n  if (usedToday + estimatedTokens > user.plan.dailyTokenQuota) {\n    throw new HttpError(429, \"Daily quota reached\");\n  }\n\n  const result = await callModel({\n    prompt,\n    maxOutputTokens: 800,\n    apiKey: process.env.EXAMPLE_LLM_KEY, // server-only\n  });\n  await usage.record(user.id, result.usage.totalTokens);\n  return { text: result.text };\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the biggest LLM API cost risk?",
        "a": "An exposed provider key or an unauthenticated endpoint that anyone can call. Both let strangers spend your quota directly, so server-side keys and authentication come first."
      },
      {
        "q": "How do I limit costs per user?",
        "a": "Enforce request rate limits plus daily or monthly token quotas tied to the account, cap input and output size, and record actual provider usage for accounting."
      },
      {
        "q": "Can prompt injection be fully prevented?",
        "a": "No reliable complete prevention exists. Contain it by limiting the data and tools the model can reach, validating actions server-side, and requiring confirmation for sensitive operations."
      }
    ]
  },
  {
    "slug": "swagger-exposed-openapi-docs",
    "title": "Exposed Swagger and OpenAPI Docs: Risks and How to Restrict API Documentation",
    "metaTitle": "Exposed Swagger and OpenAPI Docs: Risks and How to Restrict API Documentation | CheckMyAPK",
    "metaDescription": "A swagger exposed in production maps your API for attackers. Learn when to restrict docs and what they should never reveal.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "swagger exposed",
      "openapi docs security",
      "swagger ui production",
      "api documentation exposure"
    ],
    "excerpt": "Interactive API docs are wonderful in development and a gift to attackers in production, especially with internal endpoints and example credentials.",
    "summaryPoints": [
      "Public Swagger UI reveals endpoints, parameters, and data models, and its try-it-out feature can be used to probe your API.",
      "Restrict documentation in production, separate internal APIs, and scrub examples.",
      "This article explains the trade-offs and safer options."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Swagger UI and other OpenAPI renderers turn an API specification into interactive documentation: every endpoint, parameter, request body, and response model, with a form to try requests directly from the browser. During development this is extremely useful. In production, a swagger exposed to the public hands attackers a detailed map of your API, including endpoints you never linked from your website. The documentation itself is rarely the vulnerability, but it removes the reconnaissance work and often reveals admin, internal, or unfinished endpoints that were relying on obscurity.",
          "#### What exposed docs reveal",
          "An OpenAPI specification describes paths, methods, parameters, authentication schemes, and schemas. From it, an attacker learns which resources exist, how IDs are structured, which fields an object has, and which operations are available, such as user management, exports, password reset variants, or billing actions. Error responses and examples can reveal internal naming, validation rules, and sometimes real-looking data. If examples contain actual tokens, internal hostnames, or customer details copied from a real response, the docs become a direct information leak.",
          "The interactive element adds risk. Swagger UI's \"try it out\" feature sends requests with whatever credentials the visitor supplies, and if your docs are served from the same origin as your app, a logged-in administrator visiting the page may have their session used in requests they trigger while exploring. Even without that, the UI makes probing convenient: an attacker can test authorization on each endpoint systematically instead of guessing routes. Endpoints that lack proper authentication or authorization are found much faster when they are listed in a menu.",
          "None of this means documentation is bad. Public APIs often publish documentation deliberately, and for a genuinely public API, clear docs are a feature. The question is whether your production docs match what you intend to publish: only the public endpoints, with sanitised examples, and no internal operations. Many teams discover their docs include everything the framework generated, including health, metrics, debug, and admin routes.",
          "#### Decide who the docs are for",
          "Start by classifying your API. If it is a public developer API, publish curated documentation, ideally generated from a specification that contains only public endpoints. Keep internal and admin APIs in separate services or specifications that are never published. Version the public spec and review changes to it like code, because adding an endpoint to the spec is a publishing decision.",
          "If the API exists only to serve your own frontend or mobile apps, there is usually no reason for public interactive docs in production. Disable Swagger UI in production, or place it behind authentication and network restrictions such as a VPN or IP allowlist, with access limited to staff. The raw OpenAPI JSON needs the same protection as the UI; disabling the page while leaving /openapi.json or /swagger.json reachable protects nothing. Check the common paths your framework uses and confirm what responds in production.",
          "Remember that hiding docs is not a substitute for authorization. Attackers can discover endpoints from your frontend JavaScript, mobile app traffic, and brute-force probing. Every endpoint still needs authentication, authorization, and rate limiting. Restricting docs reduces easy reconnaissance and accidental disclosure; it does not secure a weak endpoint.",
          "#### Scrub specifications and examples",
          "Whether docs are public or internal, treat the specification as published material. Use generic example values, never real credentials, tokens, or customer data. Remove internal hostnames, staging URLs, and comments about implementation details. Avoid describing security mechanisms in more detail than integrators need. If your framework auto-generates examples from real data or test fixtures, review that output before it reaches production.",
          "Also check error documentation and default responses. Stack traces, framework version details, and verbose validation errors in examples teach attackers how your stack behaves. Production error responses themselves should be generic, with detail kept in server logs.",
          "#### Example: disable docs in production",
          "Many frameworks expose a simple switch. The pattern below shows the intent: documentation routes exist only outside production, or behind an authenticated admin check.",
          "Whatever your framework, verify the result from outside your network. Request the UI path and the specification JSON path without credentials and confirm they return not found or an authentication challenge. Repeat the check after framework upgrades, because defaults and route names change between versions, and a previously disabled route can reappear.",
          "#### Keep documentation useful for your team",
          "Restricting production docs does not mean abandoning documentation. Generate docs in staging with realistic but fake data, publish internal docs on an authenticated portal, and keep the specification in version control so changes are reviewed. Contract tests can verify that the specification matches the implementation, preventing the drift that makes developers distrust docs. For public APIs, a polished public reference plus a changelog serves integrators better than a raw auto-generated UI pointed at production.",
          "Include documentation exposure in your release checklist and your external surface reviews. When you add a new service, decide its documentation posture before launch rather than after someone finds the page. Periodically scan your own domains for common documentation paths, just as you would check for exposed admin panels or debug endpoints.",
          "#### Checklist",
          "API documentation should be a deliberate publication, not a framework default. Making that decision explicitly keeps the convenience for your team without mapping your API for everyone else."
        ],
        "bullets": [
          "Decide whether your API docs are public, staff-only, or disabled in production.",
          "Protect both the Swagger UI and the raw OpenAPI JSON paths.",
          "Publish only public endpoints; keep internal and admin APIs in separate specs.",
          "Use generic examples; never include real tokens, hosts, or customer data.",
          "Keep authentication, authorization, and rate limits on every endpoint regardless of docs.",
          "Verify from outside the network that restricted docs are unreachable.",
          "Review specification changes in version control like code changes.",
          "Recheck documentation routes after framework upgrades."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "See what your public API surface looks like from outside: run a free CheckMyAPK scan on your website or API. The Free plan includes 1 app or website slot."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Express-style example\nconst isProduction = process.env.NODE_ENV === \"production\";\n\nif (!isProduction) {\n  app.use(\"/api-docs\", swaggerUi.serve, swaggerUi.setup(openApiSpec));\n} else {\n  // Optional: staff-only docs behind auth and an allowlist\n  app.use(\"/internal/api-docs\", requireStaff, ipAllowlist, swaggerUi.serve, swaggerUi.setup(openApiSpec));\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is it dangerous to have Swagger UI in production?",
        "a": "It reveals your endpoint map and makes probing easier, especially if internal or admin routes are included. For non-public APIs, disable it or restrict it to authenticated staff."
      },
      {
        "q": "If I hide the docs, is my API secure?",
        "a": "No. Endpoints can be found through client code and probing. Hiding docs reduces reconnaissance, but every endpoint still needs authentication, authorization, and rate limiting."
      },
      {
        "q": "What about the OpenAPI JSON file?",
        "a": "It needs the same protection as the UI. Leaving the specification reachable while disabling the page still exposes the full API description."
      }
    ]
  }
];
