import type { BlogPost } from './blogPostsApk';

export const SUPPORT_REPLACEMENTS_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "account-enumeration-prevention",
    "title": "Account Enumeration Prevention: Stop Attackers From Checking Which Emails Exist",
    "metaTitle": "Account Enumeration Prevention Guide for Login and Signup | CheckMyApk",
    "metaDescription": "Stop account enumeration on login, signup and password reset with generic responses, rate limits, timing-safe checks and monitoring that protect users.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "account enumeration prevention"
    ],
    "excerpt": "If your login says \"email not found\" but \"wrong password\" for real users, attackers can map your user base. Generic responses and rate limits close that leak.",
    "summaryPoints": [
      "Account enumeration lets an attacker confirm which emails or usernames have accounts, which feeds credential stuffing, phishing, and targeted password attacks.",
      "Login, signup, password reset, and OTP endpoints must return the same message, status code, and roughly the same timing whether the account exists or not.",
      "Rate limiting, CAPTCHA or device checks after repeated failures, and monitoring for probing patterns are needed because generic messages alone do not stop automated testing."
    ],
    "sections": [
      {
        "heading": "What Account Enumeration Is and Why It Matters",
        "body": [
          "Account enumeration is an information leak in your authentication flow. The attacker submits an email address or username and learns, from the response, whether an account exists for it. One request reveals almost nothing. Ten thousand automated requests reveal a verified list of your real users. That list is valuable: it can be combined with passwords leaked from other breaches for credential stuffing, used for convincing phishing that names your service, or sold onward. For services where membership itself is sensitive — health, finance, dating, internal tools — merely confirming that a person has an account is already a privacy problem.",
          "The leak usually comes from helpful error messages. A login form that says \"No account found for this email\" in one case and \"Incorrect password\" in another is an oracle: it answers the attacker's question directly. The same problem appears in signup (\"This email is already registered\"), password reset (\"We could not find that email\"), and OTP flows (\"This number is not registered\"). Each message feels user-friendly in isolation, but together they let anyone test addresses at scale without ever logging in."
        ]
      },
      {
        "heading": "Where the Leak Hides Beyond the Message Text",
        "body": [
          "Fixing the visible message is necessary but not sufficient, because attackers read more than text. Three side channels commonly give the answer away. First, HTTP status codes: returning 404 for unknown users and 401 for wrong passwords is the same oracle in machine-readable form. Second, response size and redirects: a reset flow that redirects to a \"check your inbox\" page only for real accounts, or returns extra JSON fields for existing users, leaks just as clearly. Third, timing: if your server only runs the expensive password-hash comparison when the user exists, responses for real accounts take noticeably longer. With enough samples, an attacker can measure that difference reliably, even over a network.",
          "Mobile APIs leak in their own ways. Different error codes in JSON (USER_NOT_FOUND versus INVALID_PASSWORD), different push-notification behaviour, or a \"resend code\" button that only activates for registered numbers all answer the same question. Review every authentication-adjacent endpoint — login, signup, reset, OTP request, OTP verify, magic-link request, and username availability checks — as one surface, because the attacker only needs the weakest one."
        ]
      },
      {
        "heading": "The Core Fix: One Generic Response for Every Case",
        "body": [
          "For login, return one message for both unknown account and wrong password: \"Invalid email or password.\" Use the same status code, the same response shape, and no extra fields. For password reset and magic links, always answer the same way: \"If an account exists for this email, we have sent reset instructions.\" Then actually send the email only when the account exists. For signup, the honest tension is usability: people do need to know if they already have an account. A safer pattern is to accept the signup, then email the address owner — either a verification link for a new account or a notice that an account already exists with a reset link — while the web response stays identical either way. That way only the inbox owner learns the truth.",
          "Username availability checks are the deliberate exception: if usernames are public profile URLs, existence is already public. But never apply that logic to email addresses or phone numbers, which users reasonably expect to be private."
        ]
      },
      {
        "heading": "Correct Implementation Example",
        "body": [
          "The example below shows a Node.js login handler that returns an identical response and does the same expensive work in both cases. Comparing against a precomputed dummy hash when the user is missing keeps timing similar, because bcrypt-style verification dominates the response time.",
          "Note what the code does not do: it never branches the response on user existing, it never returns distinct error codes, and it performs the costly hash comparison unconditionally. Keep the dummy hash at the same cost factor as real hashes; if you raise your bcrypt cost later, regenerate it."
        ]
      },
      {
        "heading": "Rate Limiting, Challenges, and Monitoring",
        "body": [
          "Generic responses stop the oracle, but attackers can still guess passwords or flood reset emails, so throttling is the second layer. Rate-limit by account identifier and by IP together: limiting only by IP fails against distributed attacks, and limiting only by account lets one attacker lock out a victim. Prefer progressive delays and step-up challenges — after several failures, require a CAPTCHA or a verified device signal — over hard account lockout, which attackers abuse to deny service to real users. Apply the same thinking to reset and OTP endpoints, with a cooldown on resending so your service cannot be used to spam someone's inbox or run up SMS costs.",
          "Monitoring closes the loop. Log authentication failures with the identifier hashed or truncated, and alert on patterns: many distinct emails from one source, a high failure rate with occasional successes, or reset requests sweeping a dictionary of addresses. These signals also catch credential stuffing early, which is the attack enumeration usually prepares for. Finally, encourage or require multi-factor authentication for sensitive accounts, because a known email plus a reused password should never be enough on its own."
        ]
      },
      {
        "heading": "Testing Your Own Flow",
        "body": [
          "Test like an attacker, with accounts you own. Submit a real email with a wrong password and a fake email with any password, then compare status code, body, headers, and response time over several attempts. Repeat for signup, reset, and OTP. Check the mobile API responses too, not only the web pages, and check error responses from your identity provider if you use one — hosted login pages have their own enumeration settings that may need enabling. Re-test after framework or provider upgrades, because default error messages have a habit of returning.",
          "Before release, scan the public side of your product as well. You can scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to catch exposed endpoints, weak headers, and other common issues alongside your authentication review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "const bcrypt = require('bcrypt');\n\n// Precompute once at startup: a valid hash of a random string.\n// Verifying against it costs the same time as a real check.\nconst DUMMY_HASH = bcrypt.hashSync(require('crypto').randomBytes(32).toString('hex'), 12);\n\napp.post('/login', loginRateLimiter, async (req, res) => {\n  const { email, password } = req.body ?? {};\n  const user = await db.users.findByEmail(normaliseEmail(email));\n\n  // Always run one password comparison, real or dummy.\n  const hashToCheck = user ? user.passwordHash : DUMMY_HASH;\n  const passwordOk = await bcrypt.compare(String(password ?? ''), hashToCheck);\n\n  if (!user || !passwordOk) {\n    // Identical status, message and shape for both failure cases.\n    return res.status(401).json({ error: 'Invalid email or password.' });\n  }\n\n  // Success path only after both checks pass.\n  req.session.regenerate(() => {\n    req.session.userId = user.id;\n    res.json({ ok: true });\n  });\n});\n\napp.post('/password-reset', resetRateLimiter, async (req, res) => {\n  const user = await db.users.findByEmail(normaliseEmail(req.body?.email));\n  if (user) {\n    await sendResetEmail(user); // Only the inbox owner learns anything.\n  }\n  // Same response whether or not the account exists.\n  return res.json({\n    message: 'If an account exists for this email, reset instructions have been sent.'\n  });\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is \"email already registered\" on signup always a vulnerability?",
        "a": "It is an enumeration leak for email addresses. A safer pattern keeps the web response identical and emails the address owner either a verification link or a notice that an account already exists, so only the inbox owner learns which case applied."
      },
      {
        "q": "2. Do generic messages alone stop account enumeration?",
        "a": "No. Attackers also use status codes, response shape, and timing differences. Return identical responses, run the password comparison against a dummy hash for unknown users, and add rate limiting plus monitoring."
      },
      {
        "q": "3. Should I lock an account after repeated failed logins?",
        "a": "Hard lockout lets an attacker deny service to the real user. Prefer progressive delays, CAPTCHA or device checks after repeated failures, and alerts, reserving stronger steps for clear abuse."
      }
    ]
  },
  {
    "slug": "session-fixation-prevention",
    "title": "Session Fixation Prevention: Regenerate Session IDs at Login and Privilege Changes",
    "metaTitle": "Session Fixation Prevention: Regenerate IDs at Login | CheckMyApk",
    "metaDescription": "Prevent session fixation by regenerating session IDs after login and privilege changes, setting secure cookies and invalidating old sessions safely.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "session fixation prevention"
    ],
    "excerpt": "If a session ID chosen before login is still valid after login, an attacker who planted it can ride the authenticated session. Regenerating IDs closes the hole.",
    "summaryPoints": [
      "Session fixation lets an attacker set a victim's session ID before login, then reuse that same ID after the victim authenticates.",
      "Regenerate the session ID on login, logout, password change, and any privilege escalation, and invalidate the old ID on the server.",
      "Secure cookie flags, refusing session IDs from URLs, and binding sessions to sensible server-side records reduce the ways an ID can be planted or stolen."
    ],
    "sections": [
      {
        "heading": "How Session Fixation Works",
        "body": [
          "A session ID is a bearer credential: whoever presents it is treated as the session owner. In a fixation attack, the attacker obtains or invents a session ID, tricks the victim's browser into using it, and waits. When the victim logs in, the application upgrades that same session from anonymous to authenticated without changing its ID. The attacker then presents the ID they already know and is inside the victim's account — no password needed, and the victim sees nothing unusual.",
          "The planting step has several variants. If the application accepts a session ID from the URL, the attacker simply sends the victim a link like https://example.com/login?sessionid=attacker-chosen-value. If a subdomain or a related application can set cookies for the parent domain, the attacker may plant the cookie from a weaker sibling site. Cross-site scripting, an insecure HTTP page on the same domain, or a misconfigured reverse proxy can also let an attacker fix the cookie value. The common thread is that the application trusts a session ID it did not freshly issue to an authenticated user.",
          "This is different from session hijacking, where the attacker steals an ID that is already authenticated. Fixation is quieter: the ID is known to the attacker from the start, so defences aimed only at theft — such as encrypting transport — do not address it. The fix is to make the pre-login ID worthless the moment authentication happens."
        ]
      },
      {
        "heading": "The Core Fix: Regenerate on Every Trust Change",
        "body": [
          "Whenever the trust level of a session changes, issue a new session ID and invalidate the old one on the server. The mandatory moments are: successful login, logout, password change or reset, enabling or disabling multi-factor authentication, and any privilege escalation such as switching into an admin mode or completing a step-up verification for payments. Regeneration means a genuinely new, unpredictable ID from a cryptographically secure random source, with the session data copied over deliberately — not the old ID with a flag flipped.",
          "Invalidating the old ID server-side matters as much as issuing the new one. If the old record remains valid, the attacker can still use the planted ID. In frameworks with server-side session stores, regeneration usually destroys the old record; verify that behaviour in your stack rather than assuming it, and confirm the old cookie no longer authenticates after login. For token-based designs, the equivalent is issuing a fresh token at login and revoking or rotating refresh tokens on privilege changes, instead of upgrading a pre-auth token in place.",
          "Also refuse to accept session IDs from anywhere except the cookie. IDs in URLs leak through browser history, logs, referrer headers, and shared links, and they make planting trivial. If your framework has a URL-rewriting fallback for cookies, disable it."
        ]
      },
      {
        "heading": "Correct Implementation Example",
        "body": [
          "The example below uses Express with express-session. It regenerates the session at login before storing the user ID, destroys the session at logout, and sets cookie flags that limit planting and theft. The same pattern applies in other stacks: Django's login() cycles the session key automatically, and Laravel's session()->regenerate() does the equivalent — use your framework's built-in method rather than hand-rolling IDs.",
          "Two details in this code carry most of the weight. First, regenerate runs before userId is stored, so the authenticated state only ever exists under the fresh ID. Second, logout destroys the server-side record; clearing the cookie alone would leave a copied ID valid until expiry. Apply the same regenerate-and-invalidate step after password changes and privilege escalation, and consider invalidating the user's other sessions when the password changes, with a notice to the account email."
        ]
      },
      {
        "heading": "Cookie Scope and Planting Defences",
        "body": [
          "Regeneration is the primary defence, but cookie scope decides how easily an ID can be planted in the first place. Avoid setting session cookies on a broad parent domain (Domain=.example.com) unless you truly need cross-subdomain sessions; a host-only cookie cannot be planted by a compromised or less-trusted subdomain. Where supported, the __Host- cookie name prefix enforces exactly this: it requires Secure, Path=/, and no Domain attribute, so browsers reject attempts to set it from sibling subdomains. Keep HttpOnly on, serve everything over HTTPS with HSTS so a network attacker cannot inject cookies over plain HTTP, and fix cross-site scripting promptly, because script access to the page can still act within the session even when it cannot read the cookie.",
          "Session lifetime is the other half of exposure. Set both an idle timeout and an absolute maximum lifetime, and store creation and authentication timestamps server-side so you can enforce step-up authentication for sensitive actions even inside a valid session. Binding a session rigidly to an IP address usually breaks mobile users; if you use network signals at all, use them as a risk signal for re-authentication, not a hard lock."
        ]
      },
      {
        "heading": "Testing Your Own Application",
        "body": [
          "Test with two browsers or a browser and a private window. First, visit the login page and note the session cookie value, then log in and confirm the value changed. Second, replay the pre-login cookie manually and confirm it does not authenticate. Third, try planting: set the session cookie to a value you chose, log in, and confirm the application replaced it and the chosen value is rejected afterwards. Repeat the check after password change and after entering any admin or elevated mode. Finally, confirm the session ID never appears in URLs, redirects, or page content.",
          "Before release, review the surrounding surface too — cookie flags, headers, and exposed paths are quick wins. You can scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to spot common website and Android security issues before users do."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "const session = require('express-session');\n\napp.use(session({\n  secret: process.env.SESSION_SECRET, // Long random value from the environment.\n  resave: false,\n  saveUninitialized: false, // Do not issue sessions to anonymous visitors needlessly.\n  cookie: {\n    httpOnly: true,        // JavaScript cannot read the cookie (limits XSS theft).\n    secure: true,          // HTTPS only.\n    sameSite: 'lax',       // Limits cross-site sending; use 'strict' if your flow allows.\n    maxAge: 1000 * 60 * 60 * 8 // Absolute lifetime; add idle timeout server-side too.\n  }\n}));\n\napp.post('/login', async (req, res) => {\n  const user = await verifyCredentials(req.body?.email, req.body?.password);\n  if (!user) {\n    return res.status(401).json({ error: 'Invalid email or password.' });\n  }\n\n  // New session ID at the trust boundary; the old (possibly planted)\n  // ID is destroyed by regenerate(), so it can never become authenticated.\n  req.session.regenerate((err) => {\n    if (err) return res.status(500).json({ error: 'Login failed. Please retry.' });\n    req.session.userId = user.id;\n    req.session.authenticatedAt = Date.now();\n    req.session.save(() => res.json({ ok: true }));\n  });\n});\n\napp.post('/logout', (req, res) => {\n  // Destroy server-side, not just the cookie, so the ID dies everywhere.\n  req.session.destroy(() => {\n    res.clearCookie('connect.sid');\n    res.json({ ok: true });\n  });\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. What is the difference between session fixation and session hijacking?",
        "a": "In fixation, the attacker chooses or plants the session ID before the victim logs in, then reuses it. In hijacking, the attacker steals an ID that is already authenticated. Regenerating IDs at login prevents fixation; secure cookies and HTTPS help against hijacking."
      },
      {
        "q": "2. When exactly should the session ID be regenerated?",
        "a": "At login, logout, password change or reset, multi-factor changes, and any privilege escalation such as entering admin mode or completing step-up verification. The old ID must be invalidated on the server, not just replaced in the browser."
      },
      {
        "q": "3. Does using JWTs remove the session fixation risk?",
        "a": "Not automatically. If a pre-authentication token is upgraded in place or a refresh token survives login unchanged, a planted token can still become authenticated. Issue fresh tokens at login and rotate refresh tokens on privilege changes."
      }
    ]
  },
  {
    "slug": "android-sms-retriever-api-otp-security",
    "title": "Android SMS Retriever API: OTP Security Without READ_SMS Permission",
    "metaTitle": "Android SMS Retriever API OTP Security Guide | CheckMyApk",
    "metaDescription": "Use Android SMS Retriever API for OTP autofill without READ_SMS permission, with app hash, timeout handling, and safer verification flow for users.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android sms retriever api otp security"
    ],
    "excerpt": "SMS Retriever lets your app read one verification SMS automatically without broad SMS permission, reducing privacy risk and Play policy friction.",
    "summaryPoints": [
      "SMS Retriever delivers a single app-targeted SMS to your app without READ_SMS or RECEIVE_SMS permission.",
      "The server message must contain the one-time code and your 11-character app hash, and must stay within the format limits.",
      "OTP security still depends on server-side expiry, attempt limits, rate limiting, and not trusting the client alone."
    ],
    "sections": [
      {
        "heading": "Why Broad SMS Permission Is a Security and Policy Problem",
        "body": [
          "Many Android apps ask for READ_SMS just to autofill a one-time password. That permission is far broader than the task. It can expose private conversations, banking alerts, delivery codes, and password-reset messages from other services. Users rightly hesitate, and Google Play restricts SMS and Call Log permissions to a small set of core use cases. An OTP screen is usually not a reason to read a person's whole inbox.",
          "Android offers a narrower tool for this job: the SMS Retriever API, part of Google Play services. Your app asks Play services to listen for one incoming SMS that is addressed to your app. When a matching message arrives within the listening window, Play services delivers its text to your app through a broadcast. The user does not type the code, and your app never gains general access to the SMS database. That is a better privacy boundary and a simpler permission story.",
          "SMS User Consent is a related API for cases where you cannot control the message format, for example when a third party sends the code. It shows a consent prompt and lets the user share one message. SMS Retriever is preferable when you control the server template, because it is automatic and does not need a prompt."
        ]
      },
      {
        "heading": "How SMS Retriever Works",
        "body": [
          "The flow has four parts. First, your app starts the retriever task. Second, your server sends an SMS containing the code and a hash that identifies your app signing certificate and package. Third, Play services matches the incoming message to the hash and delivers it to your app. Fourth, your app extracts the code and sends it to your server for verification.",
          "The listening window is five minutes. If no matching SMS arrives in that time, Play services sends a timeout status and your app should fall back to manual entry. The message must be no longer than 140 bytes, must contain a one-time code, and must include the 11-character app hash string. A typical message looks like this: <#> Your ExampleApp code is 482913 followed on the last line by the app hash. The <#> prefix is recommended so some carriers and devices handle the message correctly, but the essential requirement is the hash and code format your parser expects.",
          "The app hash is not a secret and it is not the OTP. It identifies which app should receive the message. Different signing keys produce different hashes, so debug, internal testing, and production builds can have different values. Generate the hash for the exact signing certificate used in the build your users install, including the Play App Signing certificate if Play re-signs your release. A mismatch here is the most common reason the API appears to do nothing."
        ]
      },
      {
        "heading": "Correct Implementation Example",
        "body": [
          "Register a broadcast receiver for SmsRetriever.SMS_RETRIEVED_ACTION. On Android 12 and above, declare the exported state explicitly. This receiver receives a broadcast from Play services, so it is exported, but you should still validate the status and parse only the expected code pattern.",
          "In the manifest, declare the receiver with an intent filter for com.google.android.gms.auth.api.phone.SMS_RETRIEVED and set android:exported=\"true\" because the sender is outside your app. Do not add READ_SMS or RECEIVE_SMS for this flow. Keep manual entry available for users whose carrier delays the message, who use a second device, or who decline autofill for any reason."
        ]
      },
      {
        "heading": "Server-Side OTP Controls That Still Matter",
        "body": [
          "Autofill improves usability; it does not make the OTP itself strong. A six-digit code has only one million possibilities, so the server must make guessing impractical. Expire codes quickly, commonly within five to ten minutes. Allow only a small number of attempts per code, then invalidate it. Rate-limit code requests per phone number, per account, and per IP or device signal where appropriate, and add a resend cooldown so attackers cannot use your service to spam a victim with messages or run up SMS costs.",
          "Store a hash of the code on the server rather than the plain code when your design allows it, bind the code to the intended phone number and purpose, and invalidate it after successful use. A code issued for login should not also authorize a password change or a payment. Log verification failures for abuse detection, but never log the OTP itself. If the account is high value, consider stronger factors after OTP, because SMS delivery can be affected by SIM swap, number recycling, and carrier-level attacks outside your control.",
          "Also protect the request endpoint. Attackers may enumerate phone numbers, trigger costly SMS messages, or test whether an account exists. Return neutral responses, apply CAPTCHA or device attestation where abuse is observed, and monitor SMS spend. The client should never decide that a code is correct; it only forwards the code to the server over TLS."
        ]
      },
      {
        "heading": "Testing and Common Mistakes",
        "body": [
          "Test with the same signing key users receive. If you use Play App Signing, compute the hash from the Play signing certificate, not only from your upload key. Google provides sample code to compute the hash; run it in a release-like build and confirm the value your server sends. Test timeout, wrong code, expired code, resend, and manual entry, not only the happy path.",
          "Avoid parsing the whole SMS as trusted input. Extract the narrow code pattern, ignore links and other text, and never open a URL from the message automatically. Do not request SMS permission as a fallback if Retriever fails; that reintroduces the broad access you were trying to avoid and may create a Play policy problem. A clean manual-entry fallback is safer.",
          "Finally, review the rest of the app before release. Check exported components, cleartext traffic, embedded keys, and excessive permissions alongside the OTP flow. You can scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to spot common Android and website security issues before users find them."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "class SmsOtpReceiver(\n    private val onCode: (String) -> Unit,\n    private val onTimeout: () -> Unit\n) : BroadcastReceiver() {\n\n    override fun onReceive(context: Context, intent: Intent) {\n        if (intent.action != SmsRetriever.SMS_RETRIEVED_ACTION) return\n\n        val extras = intent.extras ?: return\n        val status = extras.get(SmsRetriever.EXTRA_STATUS) as? Status ?: return\n\n        when (status.statusCode) {\n            CommonStatusCodes.SUCCESS -> {\n                val message = extras.getString(SmsRetriever.EXTRA_SMS_MESSAGE)\n                    ?: return\n                // Extract only the expected 6-digit code; ignore the rest.\n                val code = Regex(\"\"\"\\b\\d{6}\\b\"\"\").find(message)?.value ?: return\n                onCode(code)\n            }\n            CommonStatusCodes.TIMEOUT -> onTimeout()\n        }\n    }\n}\n\n// Start listening before asking the server to send the SMS.\nval client = SmsRetriever.getClient(context)\nclient.startSmsRetriever()\n    .addOnSuccessListener { /* Now request the OTP from your server. */ }\n    .addOnFailureListener { /* Fall back to manual entry. */ }",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Does SMS Retriever need READ_SMS permission?",
        "a": "No. SMS Retriever uses Google Play services to deliver one matching verification SMS to your app, so it does not require READ_SMS or RECEIVE_SMS."
      },
      {
        "q": "2. Why does SMS Retriever work in debug but not in production?",
        "a": "The app hash is usually different because the signing certificate changed. Compute the hash for the production or Play App Signing certificate and update the server message template."
      },
      {
        "q": "3. Is SMS OTP enough for high-value accounts?",
        "a": "SMS OTP is convenient but can be affected by SIM swap and number recycling. For sensitive actions, add rate limits, short expiry, and consider a stronger second factor."
      }
    ]
  },
  {
    "slug": "android-workmanager-background-work-security",
    "title": "Android WorkManager Security: Safe Background Work Without Leaking Data",
    "metaTitle": "Android WorkManager Security Best Practices | CheckMyApk",
    "metaDescription": "Secure Android WorkManager tasks with safe input data, constraints, expedited work limits, encrypted storage, and careful handling of sensitive jobs.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android workmanager background work security"
    ],
    "excerpt": "WorkManager is reliable for deferrable background work, but sensitive data in input, logs, or unconstrained network jobs can create avoidable risk.",
    "summaryPoints": [
      "WorkManager persists work requests, so do not place secrets or large sensitive payloads in Data.",
      "Use constraints, backoff, unique work, and the right worker type instead of foreground services for deferrable tasks.",
      "Validate server responses inside the worker and treat retries as a normal, repeated execution path."
    ],
    "sections": [
      {
        "heading": "What WorkManager Is For",
        "body": [
          "WorkManager is Android's recommended library for deferrable background work that is designed to run reliably: uploading logs, syncing data, processing images, or sending queued requests when network returns. It chooses an appropriate underlying mechanism based on Android version and app state, respects battery policies such as Doze and App Standby, and persists requests across process death and device restarts.",
          "That persistence is exactly why security thinking matters. A work request is not a fleeting function call. Its input data is stored by the library, its execution may happen much later, and it may run more than once after retries or process interruption. If you place a password, refresh token, private message, or full personal record into work input, you have created another stored copy of sensitive data with its own lifetime.",
          "WorkManager is also not a real-time scheduler and not a replacement for a foreground service when the user is actively expecting immediate work, such as ongoing navigation or a call. Choosing the right tool matters for both reliability and policy compliance. Expedited work exists for important short tasks, but it has quota and Android version considerations, and on newer versions it may require a foreground service type and notification in some cases."
        ]
      },
      {
        "heading": "Keep Secrets Out of Input Data",
        "body": [
          "androidx.work.Data is a small key-value container, limited to about 10 KB. It is meant for identifiers and simple parameters, not payloads or credentials. Pass a record ID, then load the record from your encrypted database or secure storage inside the worker. Pass a job type, not an access token. If the worker needs authentication, obtain a fresh token through your normal auth layer at execution time, and handle expiry or logout cleanly.",
          "The same rule applies to tags and unique work names. Tags help querying and cancellation, but a tag containing an email address, phone number, or account identifier can leak into logs and diagnostics. Use opaque identifiers. Avoid logging input data, server responses, or file paths that contain user information. Release builds should not print sensitive debug logs, and crash reports should be scrubbed before upload.",
          "For files, store pending uploads in app-private storage, not shared storage, unless sharing is the explicit feature. Validate file type and size again in the worker, because time has passed and another component may have changed the file. If the data is sensitive at rest, use encrypted storage appropriate to the threat model, and delete temporary copies after successful upload."
        ]
      },
      {
        "heading": "A Safer Worker Example",
        "body": [
          "The example below passes only an ID, requires network, uses exponential backoff, and enqueues unique work so repeated taps do not create duplicate uploads. The worker loads data from the app's repository, checks that the user is still signed in, and returns retry only for transient failures.",
          "Notice what is absent: no token, no personal data, no raw file bytes in Data. The unique work name uses an internal record ID, not a user identifier. ExistingWorkPolicy.KEEP prevents duplicates when the same upload is requested again while pending. For periodic sync, remember the minimum periodic interval is 15 minutes, and periodic work is inexact by design."
        ]
      },
      {
        "heading": "Constraints, Retries, and Idempotency",
        "body": [
          "Constraints are both a battery feature and a safety feature. Require network for uploads, charging for heavy processing, and unmetered network for large transfers where appropriate. Do not demand constraints that make important work never run, and give users a clear status when work is waiting.",
          "Retries mean your worker must be idempotent. If the server processed an upload but the response was lost, the worker may send it again. Use client-generated idempotency keys or server-side deduplication for operations that must not repeat, such as payments, messages, or order creation. Mark local state carefully so a crash between server success and local update does not cause visible duplicates.",
          "Set a sensible maximum run attempt strategy in your own logic for permanent failures. WorkManager backoff helps with transient errors, but retrying a malformed request forever wastes battery and can hammer your backend. Distinguish client errors, authentication failures, and server errors. On logout, cancel user-specific work and clear pending sensitive data so the next account on the device does not inherit the previous user's queue."
        ]
      },
      {
        "heading": "Expedited Work and Foreground Services",
        "body": [
          "Expedited work is for tasks that should start soon, such as sending a user-initiated message. It is subject to quota based on app standby bucket, and behavior differs across Android versions. Do not mark every job expedited to defeat battery policy; the system may defer it, and users may see confusing notifications where a foreground service is used.",
          "If you use setForeground() inside a worker, provide a clear notification, choose the correct foreground service type, and declare required permissions and types in the manifest for target SDK versions that require them. A vague notification for invisible data collection is a trust problem and may be a policy problem. The user should understand why work is running now."
        ]
      },
      {
        "heading": "Review Checklist Before Release",
        "body": [
          "List every worker in the app and ask four questions: what data does it touch, where is that data stored while waiting, what happens on retry, and what happens on logout or account switch. Check that no secret is in input data, tags, logs, or notifications. Confirm network calls use HTTPS, validate server responses, and do not follow untrusted URLs supplied in input.",
          "Also check the manifest and merged dependencies, because libraries can add workers, receivers, and permissions. A background component you did not write still runs with your app's identity. Before publishing, scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to review permissions, exported components, and common configuration risks."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "class UploadWorker(\n    context: Context,\n    params: WorkerParameters\n) : CoroutineWorker(context, params) {\n\n    override suspend fun doWork(): Result {\n        val recordId = inputData.getString(KEY_RECORD_ID)\n            ?: return Result.failure()\n\n        val repository = (applicationContext as App).repository\n        val record = repository.findPendingUpload(recordId)\n            ?: return Result.success() // Already handled or deleted.\n\n        if (!repository.isSignedIn()) return Result.failure()\n\n        return try {\n            repository.upload(record) // Uses TLS and fresh auth internally.\n            repository.markUploaded(recordId)\n            Result.success()\n        } catch (e: IOException) {\n            Result.retry() // Transient network problem.\n        } catch (e: HttpException) {\n            if (e.code() in 500..599) Result.retry() else Result.failure()\n        }\n    }\n\n    companion object { const val KEY_RECORD_ID = \"record_id\" }\n}\n\nval request = OneTimeWorkRequestBuilder<UploadWorker>()\n    .setInputData(workDataOf(UploadWorker.KEY_RECORD_ID to recordId))\n    .setConstraints(\n        Constraints.Builder()\n            .setRequiredNetworkType(NetworkType.CONNECTED)\n            .build()\n    )\n    .setBackoffCriteria(BackoffPolicy.EXPONENTIAL, 30, TimeUnit.SECONDS)\n    .build()\n\nWorkManager.getInstance(context).enqueueUniqueWork(\n    \"upload-$recordId\",\n    ExistingWorkPolicy.KEEP,\n    request\n)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Can I pass an access token in WorkManager input data?",
        "a": "Avoid it. Work input is persisted and may run later. Pass an ID and obtain fresh authentication inside the worker through your normal auth layer."
      },
      {
        "q": "2. Why did my worker run more than once?",
        "a": "Retries, process death, and lost network responses can cause repeated execution. Design workers to be idempotent and use unique work where duplicates matter."
      },
      {
        "q": "3. Should every important job be expedited work?",
        "a": "No. Expedited work has quota and version-specific behavior. Use regular work with constraints for deferrable tasks and reserve expedited work for genuinely urgent user-facing jobs."
      }
    ]
  },
  {
    "slug": "android-pendingintent-mutability-security",
    "title": "Android PendingIntent Mutability: FLAG_IMMUTABLE and Intent Hijacking Risks",
    "metaTitle": "Android PendingIntent Mutability Security Guide | CheckMyApk",
    "metaDescription": "Learn when to use FLAG_IMMUTABLE or FLAG_MUTABLE for Android PendingIntent, prevent intent hijacking, and fix Android 12 mutability crashes safely.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "android pendingintent mutability security"
    ],
    "excerpt": "A mutable PendingIntent can let another app fill in missing intent fields. Choosing immutability deliberately prevents a subtle hijacking class.",
    "summaryPoints": [
      "Apps targeting Android 12 or higher must specify FLAG_IMMUTABLE or FLAG_MUTABLE for each PendingIntent.",
      "Prefer FLAG_IMMUTABLE unless another app or system feature must fill in part of the intent.",
      "Mutable PendingIntents with implicit or incomplete intents can be redirected to unintended components."
    ],
    "sections": [
      {
        "heading": "What a PendingIntent Really Grants",
        "body": [
          "A PendingIntent is a token that lets another process perform an action as if it were your app. Notifications, alarms, widgets, and some system APIs use them because the action happens later, outside your process. When the holder sends the PendingIntent, Android uses your app's identity and permissions for the underlying intent.",
          "That power is useful and dangerous. If the underlying intent is incomplete, for example it has an action but no explicit component, a mutable PendingIntent allows the holder to fill in unspecified fields before sending. This is called fill-in behavior. In the wrong design, an attacker who obtains the PendingIntent can point it at a component you did not intend, add extras, or change data, while the action still runs with your app's identity.",
          "Android 12 made mutability explicit. If your app targets Android 12 (API 31) or higher and creates a PendingIntent without either FLAG_IMMUTABLE or FLAG_MUTABLE, the system throws an IllegalArgumentException. The crash is annoying, but the requirement forces a security decision that many apps previously made by accident."
        ]
      },
      {
        "heading": "Immutable by Default",
        "body": [
          "For most notifications and alarms, the intent is fully specified by your app and nobody else needs to modify it. Use FLAG_IMMUTABLE. Combine it with FLAG_UPDATE_CURRENT when you want to update extras for an existing PendingIntent with the same identity, or FLAG_CANCEL_CURRENT when the old one should be invalidated. Remember that PendingIntent identity is based on the underlying intent's action, data, type, categories, and component, plus the request code; extras alone do not make a new PendingIntent. That detail causes stale-extra bugs when developers expect a new notification action but reuse the same request code and intent shape.",
          "Make the intent explicit where possible by setting the component or package to your own app. Validate extras when the target activity or receiver handles them, because deep links and exported components may also receive untrusted input through other paths. Do not place secrets in PendingIntent extras; notifications can be visible, logged by system components, or exposed through accessibility and notification listener features the user has enabled."
        ]
      },
      {
        "heading": "Correct Notification Example",
        "body": [
          "The following example opens an explicit activity with an immutable PendingIntent. It uses a unique request code per conversation or item where separate actions are needed, and it does not rely on another app filling in fields.",
          "When MessageActivity starts, it should still check that the signed-in user is allowed to view that conversation. A notification tap is not proof of authorization, especially on a shared device or after account switching. Treat the conversation ID as a locator, not as a credential."
        ]
      },
      {
        "heading": "When Mutable Is Actually Required",
        "body": [
          "Some features need fill-in behavior. Inline reply actions in notifications use RemoteInput, and the system needs to add the user's typed reply to the intent. That requires FLAG_MUTABLE on the relevant PendingIntent. Certain widget, bubble, or system integration flows may also require mutability. The rule is not \"never mutable\"; the rule is \"mutable only for a named reason, with a tightly specified base intent.\"",
          "If you must use FLAG_MUTABLE, make the base intent explicit, set the component or package, and keep the action narrow. Avoid implicit intents that another app could resolve. In the receiving component, validate every extra as untrusted input, because the filler may have changed values. Do not let a mutable PendingIntent launch arbitrary activities, open arbitrary URLs, or perform privileged actions based solely on extras.",
          "Example:\nval replyIntent = Intent(context, ReplyReceiver::class.java).apply {\n    action = ACTION_REPLY\n    putExtra(EXTRA_CONVERSATION_ID, conversationId)\n}\n\nval replyPendingIntent = PendingIntent.getBroadcast(\n    context,\n    requestCode,\n    replyIntent,\n    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_MUTABLE\n)",
          "Here the component is explicit and the receiver should verify the conversation, the current account, and the reply text length before sending anything. Mutability is limited to the feature that needs it, rather than applied to every notification in the app."
        ]
      },
      {
        "heading": "Alarms, Widgets, and Broadcasts",
        "body": [
          "AlarmManager, App Widgets, and geofencing or activity recognition APIs also use PendingIntents. Apply the same decision each time. A widget click that opens your app should normally be immutable. A broadcast PendingIntent that triggers a private receiver should target an explicit component and the receiver should not be exported unless another app truly needs to send to it.",
          "Check libraries as well as your own code. A dependency may create PendingIntents for notifications, media controls, or background work. Update libraries that crash on Android 12 or use unsafe defaults, and inspect the merged manifest for exported receivers that handle sensitive actions. Search the codebase for PendingIntent.getActivity, getBroadcast, getService, and getForegroundService, then review each call site instead of doing a blind replace. Blindly adding FLAG_MUTABLE everywhere to stop crashes preserves the old risk."
        ]
      },
      {
        "heading": "Testing the Fix",
        "body": [
          "Test on Android 12 or higher with target SDK set as in production. Tap notifications after process death, after account switch, and when multiple items exist, to catch request-code collisions. Test inline reply separately if you use it. Confirm that old notifications created by a previous app version still behave sensibly after upgrade.",
          "Before release, review exported activities and receivers that PendingIntents point to, and make sure sensitive screens require authentication. You can scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to catch common manifest and component exposure issues."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "val intent = Intent(context, MessageActivity::class.java).apply {\n    flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP\n    putExtra(MessageActivity.EXTRA_CONVERSATION_ID, conversationId)\n}\n\nval pendingIntent = PendingIntent.getActivity(\n    context,\n    conversationId.hashCode(), // Stable, distinct request code per item.\n    intent,\n    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE\n)\n\nval notification = NotificationCompat.Builder(context, CHANNEL_ID)\n    .setSmallIcon(R.drawable.ic_notification)\n    .setContentTitle(title)\n    .setContentText(body)\n    .setContentIntent(pendingIntent)\n    .setAutoCancel(true)\n    .build()",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Why does my app crash on Android 12 when creating a notification?",
        "a": "Apps targeting API 31 or higher must specify FLAG_IMMUTABLE or FLAG_MUTABLE for every PendingIntent. Add the correct flag instead of defaulting to mutable everywhere."
      },
      {
        "q": "2. When should I use FLAG_MUTABLE?",
        "a": "Use it only when the system or another app must fill in intent data, such as inline notification replies with RemoteInput. Keep the base intent explicit and validate extras."
      },
      {
        "q": "3. Does FLAG_IMMUTABLE protect sensitive extras?",
        "a": "It prevents modification through fill-in, but extras can still be visible through notifications or other surfaces. Do not put secrets in PendingIntent extras."
      }
    ]
  },
  {
    "slug": "android-broadcast-receiver-security-dynamic",
    "title": "Android Broadcast Receiver Security: Dynamic Receivers and Exported Flags",
    "metaTitle": "Android Broadcast Receiver Security Guide | CheckMyApk",
    "metaDescription": "Secure Android broadcast receivers with exported flags, runtime registration, permission checks, and validation to stop spoofed intents from other apps.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android broadcast receiver security dynamic"
    ],
    "excerpt": "Dynamic broadcast receivers are easy to register and easy to expose. Explicit exported flags and input validation keep spoofed broadcasts out.",
    "summaryPoints": [
      "A receiver that other apps can trigger must treat every extra as untrusted input.",
      "On Android 13 and higher, context-registered receivers for non-system broadcasts must declare exported or not exported.",
      "Prefer RECEIVER_NOT_EXPORTED for app-internal events and use permissions for trusted senders."
    ],
    "sections": [
      {
        "heading": "Why Broadcast Receivers Are an Attack Surface",
        "body": [
          "Broadcasts are Android's publish-and-subscribe mechanism for system and app events: battery changes, connectivity changes, boot completion, SMS arrival in narrow cases, or custom actions between components. A BroadcastReceiver listens for matching intents and runs code when one arrives. That convenience creates a clear security question: who is allowed to send this broadcast, and what happens if a malicious app sends a fake one?",
          "If your receiver performs a sensitive action based only on an action string and extras, another app may be able to trigger it. Examples include marking an order as paid, unlocking a feature, deleting data, starting a download, changing settings, or opening a privileged screen. The attacker does not need your permission if the receiver is exported and the broadcast is not protected. They only need to know or guess the action name, which may be visible in the APK, logs, or documentation.",
          "Manifest-declared receivers have long had an android:exported attribute. If an intent filter is present and exported is not specified, older Android versions defaulted to exported in many cases, which surprised developers. Apps targeting Android 12 or higher must specify exported explicitly for components with intent filters. Dynamic, context-registered receivers had a similar gap: before Android 13, registering a receiver at runtime generally made it reachable by other apps unless protected by a permission. Android 13 and 14 tightened this by requiring flags for many runtime registrations."
        ]
      },
      {
        "heading": "Exported or Not Exported: Choose Deliberately",
        "body": [
          "For app-internal events, use Context.RECEIVER_NOT_EXPORTED. This is the right choice for broadcasts sent by your own components, libraries acting inside your app, or callbacks that should never come from another app. If you only need communication within your process, consider whether a broadcast is needed at all; a callback, flow, or local event mechanism may be simpler and avoids inter-process exposure entirely. The old LocalBroadcastManager is deprecated, so do not build new features on it.",
          "Use Context.RECEIVER_EXPORTED only when another app or a system component outside the exempt system broadcast list must deliver the intent. In that case, protect the receiver with a signature-level permission where the sender is your own app or a trusted partner with the same signing key, and validate the payload as untrusted. For system broadcasts, Android maintains exemptions because the system itself sends them and other apps cannot spoof protected system actions. Still, validate extras and do not assume a system event proves a security-sensitive fact without checking current state.",
          "When targeting Android 14, apps must specify exported or not exported for context-registered receivers that listen for non-system broadcasts; failing to do so can throw a SecurityException. Even if your minimum SDK is lower, write the flag explicitly using AndroidX ContextCompat.registerReceiver so behavior is clear across versions."
        ]
      },
      {
        "heading": "Safer Dynamic Registration Example",
        "body": [
          "The example registers a receiver for an internal download-complete event, marks it not exported, unregisters it in the matching lifecycle callback, and validates the identifier before acting.",
          "Use a fully qualified custom action name with your package prefix to reduce collisions, but do not treat an obscure action string as a security control. Obscurity may slow discovery; exported flags and permissions provide the actual boundary."
        ]
      },
      {
        "heading": "Protecting Receivers That Must Be Exported",
        "body": [
          "Some integrations genuinely need exported receivers, such as receiving intents from a companion app or a system feature. In that case, define a custom permission with protectionLevel=\"signature\" if only apps signed with your key should send the broadcast. Require that permission on the receiver, and when you send sensitive broadcasts, specify the receiver permission so only holders can receive them.",
          "Example:\n<permission\n    android:name=\"com.example.app.permission.SEND_INTERNAL_EVENT\"\n    android:protectionLevel=\"signature\" />\n\n<receiver\n    android:name=\".InternalEventReceiver\"\n    android:exported=\"true\"\n    android:permission=\"com.example.app.permission.SEND_INTERNAL_EVENT\">\n    <intent-filter>\n        <action android:name=\"com.example.app.INTERNAL_EVENT\" />\n    </intent-filter>\n</receiver>",
          "Signature permissions work when sender and receiver share a signing certificate. They are not a general partner-authentication system for differently signed apps. For cross-app communication with untrusted partners, design an explicit API with authentication, authorization, and input validation, rather than trusting broadcast extras.",
          "Also consider ordered broadcasts and result data. If your receiver sets result codes or data that other receivers consume, a malicious receiver with higher priority may interfere when broadcasts are not protected. Avoid ordered broadcasts for sensitive decisions. Use explicit intents to a known component where possible, and set the package or component on outgoing intents so they are not delivered to unintended apps."
        ]
      },
      {
        "heading": "Validation Inside onReceive",
        "body": [
          "Keep onReceive short. It runs on the main thread by default and has a limited time before the system considers it unresponsive. Extract identifiers, validate ranges and formats, then hand work to a repository, WorkManager, or a coroutine scope with proper lifecycle handling. If you use goAsync(), finish the pending result reliably and still respect the broadcast time limit.",
          "Never open arbitrary URLs, file paths, or activity class names supplied in extras. Never deserialize complex objects from untrusted broadcasts without strict type checks; Android parcelable and serializable handling has a history of class-loading pitfalls when apps accept unexpected types. Prefer primitive extras such as IDs and status codes, then load authoritative state from your database or server.",
          "Check the current account and permission state inside the handler. A broadcast that was legitimate when sent may arrive after logout, account switch, or permission revocation. Security decisions should use current state, not stale extras."
        ]
      },
      {
        "heading": "Audit Checklist",
        "body": [
          "Search the codebase and merged manifest for every receiver, including library receivers. For each one, record who may send to it, whether it is exported, what action it performs, and how extras are validated. Remove receivers that are no longer used, especially old boot, SMS, or connectivity receivers that keep sensitive code paths alive.",
          "Test by sending a fake broadcast from a separate test app or with adb where appropriate, and confirm that internal receivers ignore it. Before release, scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to review exported components and permission exposure."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "class DownloadActivity : AppCompatActivity() {\n\n    private val receiver = object : BroadcastReceiver() {\n        override fun onReceive(context: Context, intent: Intent) {\n            if (intent.action != ACTION_DOWNLOAD_DONE) return\n            val downloadId = intent.getLongExtra(EXTRA_DOWNLOAD_ID, -1L)\n            if (downloadId <= 0) return\n            // Confirm state from your repository; do not trust extras alone.\n            viewModel.refreshDownload(downloadId)\n        }\n    }\n\n    override fun onStart() {\n        super.onStart()\n        val filter = IntentFilter(ACTION_DOWNLOAD_DONE)\n        ContextCompat.registerReceiver(\n            this,\n            receiver,\n            filter,\n            ContextCompat.RECEIVER_NOT_EXPORTED\n        )\n    }\n\n    override fun onStop() {\n        unregisterReceiver(receiver)\n        super.onStop()\n    }\n\n    companion object {\n        const val ACTION_DOWNLOAD_DONE = \"com.example.app.DOWNLOAD_DONE\"\n        const val EXTRA_DOWNLOAD_ID = \"download_id\"\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. What is the safest default for a dynamic broadcast receiver?",
        "a": "Use RECEIVER_NOT_EXPORTED for app-internal events. Choose exported only when an outside sender truly must deliver the broadcast, and then add permission checks and validation."
      },
      {
        "q": "2. Does a custom action name protect my receiver?",
        "a": "No. A package-prefixed action reduces collisions but is not a security boundary. Exported flags and signature permissions provide the protection."
      },
      {
        "q": "3. Why did my receiver crash on Android 14?",
        "a": "Apps targeting Android 14 must specify exported or not exported for context-registered receivers listening to non-system broadcasts. Register with the correct flag using AndroidX where needed."
      }
    ]
  },
  {
    "slug": "android-download-manager-file-security",
    "title": "Android Download Manager Security: Safe Files, URLs, and MIME Types",
    "metaTitle": "Android Download Manager File Security Guide | CheckMyApk",
    "metaDescription": "Use Android DownloadManager safely with HTTPS URLs, private destinations, MIME validation, completion checks, and protection against malicious files.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android download manager file security"
    ],
    "excerpt": "DownloadManager handles large downloads reliably, but unsafe URLs, public destinations, and blind file opening can turn a download into a risk.",
    "summaryPoints": [
      "Download only from trusted HTTPS URLs and never let untrusted input choose the destination path or file name.",
      "Prefer app-private storage for sensitive files and validate type, size, and integrity before opening.",
      "A completion broadcast is a signal to verify, not proof that the file is safe."
    ],
    "sections": [
      {
        "heading": "What DownloadManager Does Well",
        "body": [
          "Android's DownloadManager is a system service for long-running HTTP downloads. It handles network changes, retries, notifications, and large files better than a hand-written background thread, and it continues while your app process is not running. For PDFs, media, updates to app content, and other sizable files, it is often the right tool.",
          "The security risks come from what you ask it to download, where you tell it to put the file, and what your app does after completion. If a server response, deep link, QR code, or user-pasted link can control the URL, file name, or MIME type without validation, an attacker may cause your app to fetch malicious content, overwrite or clutter storage, fill the device, or present a dangerous file as if it were trusted app content.",
          "DownloadManager itself does not scan files for malware, verify that a PDF is really a PDF, or confirm that the content matches what your server intended. Your app remains responsible for those checks before opening, parsing, installing, or sharing the result."
        ]
      },
      {
        "heading": "Control the URL and Destination",
        "body": [
          "Build download URLs from your own trusted base URL and validated identifiers. Do not accept a complete arbitrary URL from an intent extra, web page, or remote config value and pass it straight to DownloadManager.Request. If user-supplied URLs are a core feature, warn clearly, restrict schemes to HTTPS, block private network destinations where relevant, and treat the result as untrusted.",
          "Use HTTPS and keep certificate validation at the platform default. DownloadManager follows redirects according to its implementation, so the initial URL being trusted matters, and your server should not redirect sensitive downloads to untrusted hosts. For authenticated downloads, adding headers through addRequestHeader is possible, but remember that tokens in headers must be short-lived and scoped; do not embed long-lived API keys in the app or in a download URL that may be logged.",
          "Choose the destination deliberately. For private app files, use app-specific storage through setDestinationInExternalFilesDir or internal storage patterns appropriate to your design, rather than the public Downloads folder. Public storage makes files visible to other apps and users, which may be desired for a user-requested document but is wrong for private reports, backups, or tokens. Sanitize the file name: strip path separators, leading dots, and control characters, and generate your own name with a known extension instead of trusting a server-provided name."
        ]
      },
      {
        "heading": "Safer Download Request Example",
        "body": [
          "This example downloads a report by ID from a fixed HTTPS host, stores it in an app-specific directory, limits it to Wi-Fi if that fits the product, and sets a notification title that does not expose private details.",
          "Store the returned download ID in your own database with the report ID and expected user account. When completion arrives, look up that mapping instead of trusting extras. If the user logs out before completion, decide whether the file should be deleted or kept inaccessible until the same account returns."
        ]
      },
      {
        "heading": "Verify Completion, Type, and Integrity",
        "body": [
          "Register for DownloadManager.ACTION_DOWNLOAD_COMPLETE with the correct exported flag for your target SDK, or query the DownloadManager when your screen resumes. Query by download ID and check COLUMN_STATUS. Only STATUS_SUCCESSFUL means the transfer completed; it does not mean the content is valid.",
          "Before opening the file, verify size limits and file signature. A PDF should start with %PDF-, a ZIP-based format with the expected container structure, and an image should decode through a safe image pipeline with bounds checking. Do not rely only on the file extension or the server Content-Type, because both can lie. If your server provides a SHA-256 checksum through an authenticated API response, compute and compare it before use. For app content updates, verify a digital signature with a key your app trusts; a checksum fetched from the same untrusted location as the file adds little protection.",
          "Set maximum sizes in your product logic. DownloadManager can download very large files, and a malicious or mistaken server response can consume storage and data. Check COLUMN_TOTAL_SIZE_BYTES during progress where available, cancel downloads that exceed policy, and clean up failed or partial files. Also handle STATUS_FAILED reasons without exposing raw server errors to the user."
        ]
      },
      {
        "heading": "Opening and Sharing Downloaded Files",
        "body": [
          "Opening a downloaded file with an implicit intent can hand it to another app. That may be intended for a user document, but the receiving app will parse untrusted content. Use FileProvider to share app-private files with temporary URI grants instead of exposing file:// paths, grant only read permission, and revoke grants when no longer needed. Set the MIME type accurately after validation; a wrong type can cause a viewer to interpret the file in an unexpected way.",
          "Never download and install an APK from your app unless you are building a legitimate app-distribution feature that complies with Play policy and Android install permission rules. Sideloading prompts train users to bypass protections and can violate policy. Similarly, do not download executable code, scripts, or native libraries and run them dynamically unless you have a carefully reviewed, policy-compliant design; dynamic code loading from the network is a major security and policy risk.",
          "If the file is a document the user requested in public Downloads, make that clear in the UI. Private and public destinations have different privacy expectations, and users should not discover later that a sensitive report was visible to every app with storage access on an older Android version."
        ]
      },
      {
        "heading": "Cleanup and Account Changes",
        "body": [
          "Downloads outlive screens and sometimes sessions. Cancel pending downloads on logout if they belong to the account, delete private files when the account is removed, and avoid notification text containing names, amounts, or medical or financial details. Notifications can appear on a lock screen.",
          "Audit old download code for setDestinationUri values built from untrusted input, public directory use, missing MIME checks, and completion receivers that open files automatically. Auto-opening is especially risky: the user may not be present, and a spoofed or unexpected completion event should never launch a viewer with attacker-chosen content. Before release, scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to check permissions, exported receivers, and network configuration."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "fun enqueueReportDownload(context: Context, reportId: String): Long {\n    require(reportId.matches(Regex(\"[A-Za-z0-9_-]{1,64}\"))) {\n        \"Invalid report id\"\n    }\n\n    val url = \"https://api.example.com/reports/$reportId.pdf\"\n    val request = DownloadManager.Request(Uri.parse(url))\n        .setTitle(\"Report download\")\n        .setDescription(\"Downloading your report\")\n        .setNotificationVisibility(\n            DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED\n        )\n        .setAllowedNetworkTypes(DownloadManager.Request.NETWORK_WIFI)\n        .setMimeType(\"application/pdf\")\n        .setDestinationInExternalFilesDir(\n            context,\n            Environment.DIRECTORY_DOCUMENTS,\n            \"report-$reportId.pdf\"\n        )\n\n    val manager = context.getSystemService(DownloadManager::class.java)\n    return manager.enqueue(request)\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Does DownloadManager scan files for malware?",
        "a": "No. It transfers files reliably but does not prove content is safe. Validate type, size, and integrity before opening or parsing the file."
      },
      {
        "q": "2. Should downloads go to the public Downloads folder?",
        "a": "Only when the user expects a public document. For private app content, use app-specific storage and share through FileProvider with temporary grants."
      },
      {
        "q": "3. Can I download an APK and install it from my app?",
        "a": "That is high risk and may violate Play policy unless you have a legitimate distribution use case. Avoid training users to sideload or bypass install protections."
      }
    ]
  },
  {
    "slug": "android-usb-debugging-adb-risk-developer-options",
    "title": "USB Debugging and ADB Risk: Developer Options Security Explained",
    "metaTitle": "USB Debugging and ADB Risk Explained | CheckMyApk",
    "metaDescription": "Understand USB debugging and ADB risks, RSA authorization, wireless debugging, and how developers and users can reduce Android device exposure safely.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android usb debugging adb risk developer options"
    ],
    "excerpt": "USB debugging is powerful for development and risky when left enabled, because an authorized computer can access far more than a charging cable should.",
    "summaryPoints": [
      "ADB access can install apps, read logs, copy files, forward ports, and interact with debuggable apps.",
      "Android requires RSA key authorization for a computer, but users can be tricked into approving prompts.",
      "Turn off USB debugging when not developing, revoke authorizations, and never approve unknown computers."
    ],
    "sections": [
      {
        "heading": "What USB Debugging Actually Enables",
        "body": [
          "USB debugging is a Developer Options setting that allows a computer to communicate with an Android device through ADB, the Android Debug Bridge. Developers use it to install test builds, view logs, run shell commands, capture bug reports, forward network ports, and inspect debuggable applications. Those capabilities are normal in a development environment and excessive for everyday use.",
          "With an authorized ADB connection, a computer may install or uninstall packages, list installed apps, copy files from shared storage, read device logs, change some settings, simulate input in certain contexts, and access app-private data for apps that are debuggable. Production apps should not be debuggable, but logs, notifications, screenshots, and shared files can still reveal sensitive information. On a device with an unlocked bootloader or a custom recovery, the risk profile is different again and generally higher.",
          "The danger is not that every charging cable instantly compromises a phone. Modern Android requires authorization before a computer gets ADB access. The danger is a combination of left-on settings, social engineering, untrusted computers, public charging setups with data capability, lost devices, and users approving prompts they do not understand. Security guidance should be precise about that chain rather than claiming magic."
        ]
      },
      {
        "heading": "RSA Authorization and the Approval Prompt",
        "body": [
          "When a computer connects over ADB for the first time, Android shows a prompt with the computer's RSA key fingerprint and asks whether to allow USB debugging. If the user approves and chooses to always allow from that computer, the device stores that key as trusted. Later connections from the same computer can proceed without the same prompt, as long as the device state allows it.",
          "That prompt is the critical control. A user who is told by a stranger, a fake support agent, or a malicious tutorial to enable Developer Options and tap Allow may hand over powerful access. The fingerprint is meaningful only if the user can compare it with a known computer. For most users, the safe rule is simple: if you did not intentionally connect your own development computer, do not approve the prompt.",
          "Revoking authorizations matters after using a shared or work computer, selling a device, or suspecting misuse. In Developer Options, use the option to revoke USB debugging authorizations, then turn USB debugging off. Also remove trusted computers from any device management or file-transfer settings your manufacturer provides. Factory reset before selling or giving away a device, after backing up and signing out of accounts according to manufacturer guidance."
        ]
      },
      {
        "heading": "Wireless Debugging Adds Network Exposure",
        "body": [
          "Android 11 and higher support wireless debugging, which pairs a device with a development computer over Wi-Fi using a pairing code or QR code. This is convenient and avoids cables, but it moves ADB exposure onto the local network. Pairing still requires user action, and the connection is protected, yet leaving wireless debugging enabled on untrusted networks increases the chance of confusion, unwanted pairing prompts, or misuse of an already paired computer.",
          "Enable wireless debugging only on a trusted network, only while developing, and turn it off afterward. Do not pair with a computer you do not control. If a pairing prompt appears unexpectedly, decline it and check Developer Options. Developers working in shared offices, classrooms, or conferences should be especially careful about which device they pair with and which computer holds trusted keys.",
          "ADB over TCP/IP on older workflows, sometimes enabled with adb tcpip, can expose a listening port without the modern pairing flow. Avoid leaving such a setup active. If a tutorial instructs you to enable it for a consumer app or game modification, treat that as a warning sign and understand exactly what access you are granting."
        ]
      },
      {
        "heading": "Guidance for App Developers",
        "body": [
          "Your production app must not be debuggable. Ensure android:debuggable is not set to true in the release manifest, and check the merged manifest and final APK rather than trusting build settings alone. A debuggable production app can allow inspection of private data and runtime behavior through ADB, which is a serious release mistake.",
          "Reduce what logs reveal. Remove tokens, OTPs, personal data, full URLs with query secrets, and payment details from logcat output. Logs that seem harmless during development can be collected through bug reports or ADB access later. Use release logging policies and test the release build, not only debug.",
          "Consider whether your app should respond to debugging or tampering signals. Banking and high-risk apps sometimes warn or restrict features when USB debugging is enabled, a debugger is attached, or the device appears rooted. Those checks can be bypassed and can frustrate legitimate users, so treat them as risk signals rather than proof of compromise. Do not build a false sense of safety on client-side detection while leaving server authorization weak.",
          "You can check the global setting in code for a warning flow, but read it as one signal only:",
          "Do not block ordinary users without a clear product reason, and never use such checks to collect extra personal data. The server must still authenticate, authorize, rate-limit, and validate every sensitive request."
        ]
      },
      {
        "heading": "Guidance for Users and Support Teams",
        "body": [
          "If you are not developing Android apps, you probably do not need Developer Options enabled. Turn off USB debugging, and consider turning Developer Options off entirely. When charging in public, a charge-only cable or a reputable power source reduces data exposure, but the approval prompt remains the key defense: do not approve debugging, file transfer, or pairing requests you did not initiate.",
          "Support teams should never ask a customer to enable USB debugging, install an APK from a link, or approve an unknown computer to fix an account problem. That pattern is used in fraud. Legitimate support can work through official app settings and account recovery flows.",
          "For developers, keep trusted computers patched, protect ADB keys in the user profile, and revoke authorizations when a laptop is lost or replaced. The private key on the computer is effectively a credential for paired devices. Treat build machines and test devices as part of your security boundary, especially if they contain signing keys, production data, or customer information.",
          "Before publishing an app, verify the release build is not debuggable and review permissions and exported components. You can scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to spot common Android configuration risks."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "val adbEnabled = Settings.Global.getInt(\n    context.contentResolver,\n    Settings.Global.ADB_ENABLED,\n    0\n) == 1\n\nif (adbEnabled) {\n    // Show a clear warning for sensitive flows; do not rely on this alone.\n    showDeveloperOptionsWarning()\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is USB debugging dangerous if I never approve a computer?",
        "a": "The risk is much lower because Android requires RSA authorization, but leaving it enabled increases exposure to trick prompts and mistakes. Turn it off when not developing."
      },
      {
        "q": "2. What can an authorized ADB computer access?",
        "a": "It can install apps, read logs, copy shared files, forward ports, and access private data of debuggable apps. Production apps should never be debuggable."
      },
      {
        "q": "3. Should I use wireless debugging on public Wi-Fi?",
        "a": "Avoid it. Use wireless debugging only on trusted networks while developing, pair only with your own computer, and turn it off afterward."
      }
    ]
  },
  {
    "slug": "google-play-developer-account-security-2fa",
    "title": "Google Play Developer Account Security: 2FA, Roles, and Recovery",
    "metaTitle": "Google Play Developer Account Security and 2FA | CheckMyApk",
    "metaDescription": "Protect your Google Play developer account with 2-Step Verification, least-privilege roles, recovery options, and checks against account takeover risks.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "google play developer account security 2fa"
    ],
    "excerpt": "Your Play developer account controls releases, signing, payouts, and user trust. Strong 2FA and careful roles reduce takeover and insider risk.",
    "summaryPoints": [
      "Enable 2-Step Verification with strong methods and protect recovery email, phone, and backup codes.",
      "Give each person only the Play Console permissions they need and remove access promptly when roles change.",
      "Review account activity, payout details, API access, and release permissions before every major launch."
    ],
    "sections": [
      {
        "heading": "Why the Developer Account Is a High-Value Target",
        "body": [
          "A Google Play developer account is more than a login. It can publish updates to installed users, change store listings, manage pricing and subscriptions, view financial reports, configure payout information, and affect the reputation of every app under the account. If an attacker takes it over, they may push a malicious update, change links, lock out the owner, or use the account's trust to harm users before the compromise is noticed.",
          "Google requires developer accounts to use 2-Step Verification, but the strength of that protection depends on the methods enrolled and the recovery paths around them. A weak recovery email, a reused password, an old phone number, or a team member with unnecessary admin rights can undermine an otherwise careful setup. Treat the developer account like a banking and production deployment account combined, because functionally it is both.",
          "This is especially important for small teams and solo developers. The same Google account may be used for Gmail, Drive, YouTube, AdSense, Firebase, and Play Console. A compromise in one place can cascade. Separating duties, using strong authentication, and reviewing access regularly are practical steps that do not require a large security team."
        ]
      },
      {
        "heading": "Set Up Strong 2-Step Verification",
        "body": [
          "Use a unique, long password stored in a password manager. Enable 2-Step Verification on the Google account that owns or administers the developer account, and prefer phishing-resistant methods where available, such as passkeys or hardware security keys, over SMS codes. Authenticator apps are stronger than SMS in many threat models, but passkeys and security keys provide better protection against fake login pages.",
          "Generate backup codes and store them offline in a safe place, not in the same cloud drive protected by the account they recover. Review recovery email and phone number, and make sure they belong to the account owner and are still controlled. An old recovery address that a former contractor controls is a silent takeover path.",
          "Check signed-in devices and third-party access in the Google account. Remove sessions you do not recognize, revoke app passwords you no longer use, and review OAuth grants. If a device is lost, revoke its session and change the password from a trusted device. Do not approve unexpected sign-in prompts; repeated prompts may indicate an attacker already has the password."
        ]
      },
      {
        "heading": "Least-Privilege Roles in Play Console",
        "body": [
          "Play Console allows inviting users with specific permissions at account and app level. Use that granularity. A designer updating screenshots does not need financial data or release management. A support agent replying to reviews does not need to change payout details or manage users. A release manager may need production release permission for one app, not admin rights over the whole account.",
          "Avoid sharing the owner login. Each person should sign in with their own Google account, with their own 2-Step Verification, so actions are attributable and access can be removed individually. Shared credentials make offboarding almost impossible and hide who made a change.",
          "Review the user list on a schedule and whenever someone leaves, changes role, or finishes a contract. Remove access the same day. Check pending invitations as well; an old invite to an email address that is later reassigned can become an entry point. For organization accounts, align Play Console access with your identity provider and joiner-leaver process where possible."
        ]
      },
      {
        "heading": "Protect Release, Signing, and API Access",
        "body": [
          "Release permission is production deployment permission. Limit who can promote to production, use staged rollouts for major updates, and require a second person to review release notes, permissions changes, and signing information for sensitive apps. Play App Signing reduces the impact of losing an upload key, but the upload key and keystore passwords still need protection. Store them in a secrets manager or encrypted backup with limited access, never in a public repository or chat message.",
          "Review Play Developer API service accounts and linked Google Cloud projects. A service account key with broad permissions can automate publishing or read data outside the console UI. Prefer short-lived credentials and narrow roles, rotate keys when staff change, and delete unused service accounts. Check Firebase, Google Cloud, and AdMob access connected to the same apps, because attackers look for the weakest linked console.",
          "Payout and tax information deserve special attention. Changes should trigger an internal alert and a second-person check. If payout details change unexpectedly, treat it as a possible compromise until proven otherwise. The same applies to developer contact email, website, and privacy policy URL changes that could redirect users."
        ]
      },
      {
        "heading": "A Practical Hardening Checklist",
        "body": [
          "Work through this list for the owner account and every admin:",
          "Repeat the review before a major launch, after a team change, and at least quarterly for active accounts. Keep a short incident plan: who can revoke access, who contacts Google Play support, how users are informed if a bad release goes out, and how you halt a rollout. Knowing the halt-rollout path before an incident saves time when minutes matter."
        ]
      },
      {
        "heading": "If You Suspect Compromise",
        "body": [
          "Act quickly and in order. From a trusted device, change the Google account password, revoke sessions, review 2-Step Verification methods and recovery options, and remove unknown Play Console users and API keys. Halt any suspicious rollout if you still have access, and contact Google Play developer support through official channels. Preserve evidence such as timestamps, user lists, and release details for support and for your own review.",
          "Do not pay a stranger who promises account recovery, and do not share verification codes with anyone claiming to be support. Google will not ask for your password or backup codes. After access is restored, rotate upload keys if exposure is possible, review store listings and app bundles, and check linked Firebase and cloud projects.",
          "Account security and app security reinforce each other. Before a release, scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to review the build you are about to publish."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "[ ] Unique password in a password manager\n[ ] 2-Step Verification on, passkey or security key enrolled\n[ ] Backup codes stored offline\n[ ] Recovery email and phone reviewed and controlled by owner\n[ ] Signed-in devices and third-party access reviewed\n[ ] Play Console users reviewed; least-privilege roles only\n[ ] No shared owner login; former team access removed\n[ ] Upload key and keystore passwords backed up securely\n[ ] API service accounts reviewed; unused keys deleted\n[ ] Payout, tax, and contact details verified",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is SMS 2-Step Verification enough for a Play developer account?",
        "a": "It is better than password-only, but passkeys or hardware security keys resist phishing more strongly. Use the strongest method available and protect recovery options."
      },
      {
        "q": "2. Should my team share the owner login?",
        "a": "No. Invite each person with their own Google account and least-privilege Play Console permissions so access can be audited and removed individually."
      },
      {
        "q": "3. What should I check after a team member leaves?",
        "a": "Remove Play Console access, review Google account sessions, rotate shared secrets and API keys they could access, and verify payout and contact details."
      }
    ]
  },
  {
    "slug": "google-play-internal-testing-track-security",
    "title": "Google Play Internal Testing Track Security: Testers, Links, and Leaks",
    "metaTitle": "Google Play Internal Testing Track Security | CheckMyApk",
    "metaDescription": "Secure Google Play internal testing tracks with careful tester lists, opt-in links, build hygiene, and controls that prevent early build leaks.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "google play internal testing track security"
    ],
    "excerpt": "Internal testing is fast and convenient, but tester lists, opt-in links, and debug features in test builds can leak unfinished or sensitive functionality.",
    "summaryPoints": [
      "Internal testing is for trusted testers; anyone with access can install the build and inspect its behavior.",
      "Keep tester lists current, use separate tracks for different trust levels, and remove people who no longer need access.",
      "Test builds must not contain production secrets, hidden admin tools, or relaxed security controls."
    ],
    "sections": [
      {
        "heading": "How Internal Testing Works and Why It Matters",
        "body": [
          "Google Play internal testing lets you distribute a build to a limited list of testers quickly, without the full review timeline of a production release. It is ideal for smoke tests, device checks, and verifying a release candidate with your own team. Closed testing supports larger, more structured groups, and open testing is closer to a public beta. Each track has a different trust level, and treating them as interchangeable creates risk.",
          "An internal test build is still a real APK or app bundle delivered to real devices. Testers can run it, observe network behavior with their own tools, extract strings and resources, and share screenshots or recordings. If the build contains a production API key, a hidden debug menu, an admin bypass, or an unreleased feature that reveals business plans, internal distribution does not keep it secret. It only limits the initial audience.",
          "The security goal is not to make testing slow. It is to match the build and the tester list to the trust you actually have, and to keep production protections intact even in pre-release builds."
        ]
      },
      {
        "heading": "Manage Tester Lists Like Access Control",
        "body": [
          "Internal testing uses email lists of Google accounts. Review those lists as carefully as Play Console users. Remove former employees, contractors whose work ended, personal addresses that are no longer controlled, and test accounts with weak passwords. A tester account compromise gives an attacker early builds and possibly access to feedback channels or linked services.",
          "Use separate lists for separate purposes. Your core team, external QA vendor, and friendly beta users do not need the same build at the same time. Closed tracks can segment by app or feature, and each track's testers should be intentional. Avoid adding a whole company domain or a large mailing list to an internal track for convenience.",
          "Opt-in links deserve care. A tester must be on the list and opt in with the correct Google account, but links can be forwarded and create confusion or social engineering opportunities. Share links through known channels, tell testers which account to use, and do not post internal links publicly. If a link leaks, removing unauthorized testers from the list is the control that matters; changing where you post the link is not enough."
        ]
      },
      {
        "heading": "Build Hygiene for Test Releases",
        "body": [
          "Never ship a debuggable build to a testing track that leaves your immediate development devices. Confirm the release or release-candidate build type disables debugging, removes verbose logging, and uses the intended signing and Play App Signing setup. A debuggable internal build in a tester's hands can expose app-private data and make reverse engineering easier.",
          "Remove or protect debug features. Hidden menus that switch environments, bypass login, grant premium access, or display tokens must be gated by build type and, where they exist in release candidates, by strong authentication and server-side authorization. A long-press gesture is not a security control. If a feature is not ready for users, server-side feature flags should keep it off for production accounts even if the code is present in the bundle.",
          "Environment separation is critical. Internal builds should usually point to staging backends with test data, not production databases. If a release candidate must test against production, use dedicated test accounts with limited permissions and clean up test data. Do not embed production secrets in any client build; mobile apps cannot keep embedded secrets confidential from a determined holder of the binary. Use server-side authorization, short-lived tokens, and API restrictions instead."
        ]
      },
      {
        "heading": "A Release-Candidate Checklist",
        "body": [
          "Before promoting or sharing an internal build, verify the basics in the actual artifact:",
          "Automate what you can in CI: fail the build if android:debuggable is true in a release variant, scan for committed secrets, and run lint and manifest checks. Manual checklists work better when the pipeline already catches routine mistakes."
        ]
      },
      {
        "heading": "Feedback, Crashes, and Test Data",
        "body": [
          "Tester feedback and crash reports can contain personal data, screenshots, device identifiers, and free-text descriptions of account problems. Limit who can view them, set retention expectations, and remind testers not to include passwords, OTPs, payment details, or customer data in feedback. If you use third-party crash or analytics tools in test builds, confirm their data collection matches your privacy disclosures and that test data is separated from production metrics where needed.",
          "Test accounts should be clearly marked, use synthetic data, and be disabled when testing ends. Do not create test accounts with admin rights in production for convenience. If testers need elevated access, grant it in staging or through a time-limited, audited mechanism.",
          "Also plan for build leaks. If an internal build appears outside the tester group, assess what it contains: new features, endpoints, keys, or vulnerabilities. Rotate exposed credentials, disable unsafe server features, and decide whether to accelerate or change the release. A calm plan is better than hoping nobody notices."
        ]
      },
      {
        "heading": "Promoting From Internal to Production",
        "body": [
          "Promotion should be a deliberate step, not a reflex. Confirm the exact version code tested is the version promoted, review permissions and data safety changes, and use staged rollout for production when the change is significant. Keep internal, closed, and production tracks aligned with your release process so an old test build does not linger with outdated security fixes.",
          "Before promotion, scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to check the release candidate for common configuration and permission issues."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "[ ] Build is not debuggable and uses release signing path\n[ ] Version code and name match the intended release candidate\n[ ] Backend environment is correct (staging vs production)\n[ ] No production secrets, tokens, or private keys in resources\n[ ] Debug menus and bypasses removed or properly gated\n[ ] Logging does not expose personal data or credentials\n[ ] Tester list reviewed; former testers removed\n[ ] Permissions and exported components match release expectations\n[ ] Privacy policy and data safety answers still match behavior",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Can internal testers extract secrets from a test build?",
        "a": "Yes, a determined tester can inspect the binary and observe behavior. Do not embed production secrets or debuggable settings in builds that leave your control."
      },
      {
        "q": "2. What should I do when a tester leaves the team?",
        "a": "Remove them from internal and closed tester lists, disable test accounts they used, and review any shared links or feedback access."
      },
      {
        "q": "3. Should internal builds use the production backend?",
        "a": "Prefer staging with synthetic data. If production testing is necessary, use limited test accounts, clean up data, and keep server-side authorization strict."
      }
    ]
  },
  {
    "slug": "jwt-key-rotation-jwks-guide",
    "title": "JWT Key Rotation and JWKS Guide: Rotate Signing Keys Safely",
    "metaTitle": "JWT Key Rotation and JWKS Guide for Developers | CheckMyApk",
    "metaDescription": "Rotate JWT signing keys safely with JWKS, kid headers, overlapping keys, cache handling, and a rollback plan that avoids breaking active sessions.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "jwt key rotation jwks guide"
    ],
    "excerpt": "JWT key rotation fails when verifiers cache old keys or issuers remove keys too early. A JWKS overlap window keeps tokens valid during changeover.",
    "summaryPoints": [
      "Publish new public keys in JWKS before signing with the new private key, and keep old keys until tokens expire.",
      "Use the kid header to select the correct key and validate issuer, audience, algorithm, and expiry on every token.",
      "Plan cache lifetimes, emergency rotation, and rollback before a key compromise forces the issue."
    ],
    "sections": [
      {
        "heading": "Why JWT Signing Keys Must Rotate",
        "body": [
          "JSON Web Tokens are often signed with an asymmetric key pair: the issuer signs with a private key, and resource servers verify with the corresponding public key. If that private key is exposed, anyone holding it can forge tokens that verifiers will accept until the key is removed and caches expire. Even without a compromise, keys should rotate on a schedule to limit the impact of undetected exposure, staff changes, and aging algorithms or key sizes.",
          "Rotation sounds simple: create a new key, sign with it, publish the new public key. In production, the hard part is timing. Tokens signed with the old key may still be valid. Verifiers cache public keys. Multiple services deploy at different speeds. Mobile clients and partner systems may fetch keys infrequently. Removing the old public key too early breaks valid sessions; keeping it too long extends the window for a compromised key.",
          "A JSON Web Key Set, or JWKS, solves the distribution problem. The issuer publishes public keys at a well-known HTTPS endpoint, commonly discovered through OpenID Connect metadata. Each key has a key ID, kid, and tokens carry that kid in the header so verifiers can select the right key during overlap."
        ]
      },
      {
        "heading": "The Safe Rotation Sequence",
        "body": [
          "A planned rotation has five stages. First, generate the new key pair in your key management system or HSM where possible, with a unique kid. Second, publish the new public key in JWKS alongside the current key, while still signing with the old key. Third, wait long enough for verifiers to refresh caches; this wait should exceed your JWKS cache lifetime and any known partner refresh interval. Fourth, switch signing to the new private key. Fifth, keep the old public key published until every token signed with it has expired, plus a safety margin for clock skew and cache delays. Only then remove the old key.",
          "The overlap window is the core idea. At any moment, JWKS should contain every public key needed to verify unexpired tokens. Signing uses one active private key at a time, but verification accepts the published set, subject to your algorithm and key-use restrictions.",
          "Choose token lifetimes with rotation in mind. Short-lived access tokens, often minutes to an hour, make rotation and revocation easier. Long-lived tokens force long overlap windows and increase the damage from key compromise. Refresh tokens should be opaque, revocable, and stored securely rather than being long-lived JWTs that cannot be withdrawn."
        ]
      },
      {
        "heading": "JWKS and Verification Example",
        "body": [
          "A JWKS document contains public parameters only. Never publish private key material, symmetric secrets, or unnecessary metadata. For an RSA key, the public exponent and modulus are included; for elliptic curve keys, the curve and coordinates are included.",
          "Verifier code should fetch JWKS over HTTPS, cache it according to HTTP cache headers, and refresh when it sees an unknown kid, with rate limiting so attackers cannot force constant fetching by sending random key IDs. Use a maintained JOSE library rather than writing signature verification yourself.",
          "Example:\nimport { createRemoteJWKSet, jwtVerify } from \"jose\";\n\nconst JWKS = createRemoteJWKSet(\n  new URL(\"https://auth.example.com/.well-known/jwks.json\")\n);\n\nasync function verifyAccessToken(token) {\n  const { payload } = await jwtVerify(token, JWKS, {\n    issuer: \"https://auth.example.com/\",\n    audience: \"api.example.com\",\n    algorithms: [\"RS256\"], // Allowlist; never accept \"none\".\n    clockTolerance: 30 // seconds, for small clock skew only\n  });\n  return payload;\n}",
          "Validation must include signature, issuer, audience, expiry, and algorithm allowlist. Check nbf and iat where your policy requires them. Do not accept a token merely because it decodes, and do not let the token header choose an unexpected algorithm or an external key URL. Ignore or reject jku and x5u headers unless you have a strict allowlist design; accepting attacker-supplied key locations defeats the purpose of your JWKS."
        ]
      },
      {
        "heading": "Caching, Clock Skew, and Failure Modes",
        "body": [
          "Cache behavior decides whether rotation is smooth. If verifiers cache JWKS for 24 hours and you remove the old key one hour after switching signing, some services may fail in confusing ways depending on when they refreshed. Publish cache headers that balance load and agility, commonly minutes to an hour for JWKS, and make verifiers refresh on unknown kid with a cooldown.",
          "Clock skew causes borderline expiry failures. Synchronize server time with NTP and allow only a small tolerance, such as 30 to 60 seconds. A large tolerance quietly extends token lifetime and can keep compromised-key tokens usable longer than intended.",
          "Plan for JWKS endpoint availability. If the endpoint is down and caches expire, verification may fail closed and users cannot access the API. That is safer than accepting unverified tokens, but it is an availability risk. Serve JWKS from reliable infrastructure, monitor it, and ensure verifiers keep a last-known-good cache during brief outages according to your risk policy.",
          "Test rotation in staging with real verifier libraries. Issue tokens before, during, and after the switch; confirm old tokens verify during overlap and fail after old key removal and expiry. Test unknown kid, wrong audience, expired token, and algorithm confusion attempts as negative cases."
        ]
      },
      {
        "heading": "Emergency Rotation After Compromise",
        "body": [
          "If a private signing key may be compromised, speed matters more than session continuity. Generate a new key, publish it, switch signing, and remove the compromised public key as quickly as verifier caches allow. Expect some valid tokens to fail; that is preferable to accepting forged tokens. Force re-authentication for sensitive sessions, revoke refresh tokens where appropriate, and review logs for tokens with unusual claims, audiences, or issuance patterns.",
          "Communicate with partner verifiers if they pin keys manually. Manual pinning without a refresh process turns rotation into an outage. Encourage partners to use JWKS discovery and cache refresh on unknown kid.",
          "After the incident, find how the key was exposed: repository commit, backup, log, developer laptop, or overly broad cloud permissions. Rotate related credentials, tighten key access, and consider HSM-backed keys where private material cannot be exported. Audit who can create, use, and delete signing keys; those permissions are equivalent to minting identities."
        ]
      },
      {
        "heading": "Operational Checklist",
        "body": [
          "Document the rotation schedule, owner, overlap duration, cache lifetime, and rollback steps. Rollback during a planned rotation usually means signing with the previous key again while its public key remains published, not resurrecting a removed or compromised key. Automate key generation and JWKS publication where possible, alert on signing failures and unknown-kid spikes, and rehearse emergency rotation before you need it.",
          "JWT security also depends on the app and website around it. Before launch, scan 1 app or website free at checkmyapk.com — the Free plan covers 1 app or website — to review common web and Android security configuration issues."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "json",
      "before": "// Before: apply the checks described in this guide",
      "after": "{\n  \"keys\": [\n    {\n      \"kty\": \"RSA\",\n      \"use\": \"sig\",\n      \"alg\": \"RS256\",\n      \"kid\": \"2026-12-key-1\",\n      \"n\": \"base64url-encoded-modulus\",\n      \"e\": \"AQAB\"\n    },\n    {\n      \"kty\": \"RSA\",\n      \"use\": \"sig\",\n      \"alg\": \"RS256\",\n      \"kid\": \"2026-06-key-1\",\n      \"n\": \"base64url-encoded-older-modulus\",\n      \"e\": \"AQAB\"\n    }\n  ]\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. How long should old and new JWT keys overlap?",
        "a": "Keep the old public key in JWKS until all tokens signed with it have expired, plus margin for cache refresh and clock skew. Publish the new key before signing with it."
      },
      {
        "q": "2. What does the kid header do?",
        "a": "The kid identifies which key signed the token so verifiers can select the matching public key from JWKS during rotation. Verifiers should refresh JWKS on unknown kid with rate limiting."
      },
      {
        "q": "3. What changes during emergency key rotation?",
        "a": "Remove the compromised key quickly, switch signing to a new key, revoke refresh tokens where needed, and accept that some valid sessions may need to sign in again."
      }
    ]
  },
  {
    "slug": "oauth-token-introspection-revocation-guide",
    "title": "OAuth Token Introspection and Revocation: A Practical Guide",
    "metaTitle": "OAuth Token Introspection and Revocation Guide | CheckMyApk",
    "metaDescription": "Learn how OAuth token introspection and revocation work, when to check tokens server-side, and how to revoke access safely without breaking your API.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "oauth token introspection revocation"
    ],
    "excerpt": "Self-contained JWTs are fast to verify but hard to revoke. Token introspection lets resource servers ask the authorization server whether a token is still active, and revocation gives you a clean way to kill access early.",
    "summaryPoints": [
      "Token introspection (RFC 7662) lets a resource server check if an access token is active, who it belongs to, and what scopes it carries.",
      "Token revocation (RFC 7009) lets a client or user invalidate a token before it expires, which matters after logout, password change, or suspected compromise.",
      "Short token lifetimes, refresh token rotation, and caching introspection results carefully give you revocation control without adding heavy latency to every request."
    ],
    "sections": [
      {
        "heading": "Why Revocation Is Hard with Self-Contained Tokens",
        "body": [
          "OAuth 2.0 access tokens come in two broad shapes. An opaque token is a random reference string; it means nothing on its own, so the resource server must ask the authorization server what it represents. A self-contained token, usually a JWT, carries its claims inside a signed payload, so any service with the public key can verify it locally without a network call. That local verification is fast and scales well, but it creates a well-known problem: once a JWT is issued, it normally stays valid until its expiry time, even if the user logs out, changes their password, is disabled by an admin, or the token is stolen. There is no built-in way for the issuer to reach into every service and cancel a token that verifies correctly on its own.",
          "Teams usually manage this risk in one of three ways. First, keep access token lifetimes short, often five to fifteen minutes, so a leaked token has a small window of use, and rely on refresh tokens to get new ones. Second, maintain a denylist of revoked token IDs and check it on each request, which reintroduces state. Third, use token introspection so the authorization server remains the single source of truth about whether a token is currently active. In practice, many production systems combine short lifetimes with introspection or a denylist for sensitive operations, rather than treating it as an either-or choice."
        ]
      },
      {
        "heading": "How Token Introspection Works",
        "body": [
          "Token introspection is defined in RFC 7662. The resource server sends the token to the authorization server's introspection endpoint, authenticating itself with its own client credentials, and receives a JSON response. The most important field is active, a boolean. If it is false, the token is expired, revoked, unknown, or otherwise not usable, and the resource server should reject the request. If it is true, the response can also include scope, client_id, username or sub, exp, iat, and token_type, which the resource server uses for authorization decisions instead of trusting values supplied by the caller.",
          "Two details matter for security. First, the introspection endpoint must require authentication; otherwise anyone could probe whether guessed tokens are valid and learn metadata about them. Second, the response should not leak more than the calling resource server needs. A service that only needs to know whether a token is active and which scopes it has should not automatically receive unnecessary personal data. Transport must be HTTPS, because the request contains the very token being checked, and responses should not be cached by shared intermediaries."
        ]
      },
      {
        "heading": "How Token Revocation Works",
        "body": [
          "Token revocation is defined in RFC 7009. A client sends the token to the revocation endpoint, again authenticating itself, and the authorization server invalidates that token. Revoking a refresh token should normally also invalidate access tokens issued from it, because otherwise the client could simply keep using existing access tokens until they expire. Revocation is the right tool for user-initiated logout on a device, \"sign out everywhere\" features, password resets, account suspension, and incident response when a token is suspected to be compromised.",
          "Note the asymmetry: revocation is easy for opaque tokens because the server stores them and can delete or flag the record. For JWTs, revocation only has an immediate effect if resource servers actually check something server-side, either through introspection, a denylist keyed by the token's jti claim, or a per-user \"tokens valid after\" timestamp compared against the token's iat. If your services only verify the JWT signature and expiry locally, calling the revocation endpoint changes nothing they will observe. Be honest about which model you run before promising users that logout instantly ends access everywhere."
        ]
      },
      {
        "heading": "A Correct Introspection Example",
        "body": [
          "The example below shows a resource server validating a bearer token by introspection, failing closed on errors, and checking scope before serving the request. Failing closed means that if the introspection call times out or returns an error, the request is rejected rather than allowed through, which is the safer default for protected resources.",
          "Revocation from the client side is a similarly small call: POST the refresh token to the revocation endpoint with client authentication when the user logs out, then delete local copies of both tokens. Deleting local copies matters because a token left in storage on a shared device can be replayed even after a well-behaved logout flow."
        ]
      },
      {
        "heading": "Performance, Caching, and Lifetime Trade-Offs",
        "body": [
          "Introspection adds a network hop to requests, so teams worry about latency and about the authorization server becoming a bottleneck or single point of failure. Reasonable mitigations include keeping the authorization server close to resource servers, using connection pooling and short timeouts, and caching positive introspection results for a few seconds keyed by a hash of the token. Caching is a trade-off, not a free win: every second of cache lifetime is a second during which a revoked token may still be accepted. For low-risk read endpoints a short cache is often acceptable; for payment, account recovery, or admin actions, checking fresh or using very short-lived tokens is the safer choice. Document the choice so support and security teams give users accurate answers about how quickly revocation takes effect.",
          "Refresh token handling deserves equal attention. Use rotation, where each refresh issues a new refresh token and invalidates the old one, and reuse detection, where presenting an already-rotated token revokes the whole token family. That turns a stolen refresh token into a detectable event instead of silent long-term access. Store refresh tokens hashed at rest on the server, bind them to the client and user, and set an absolute maximum session lifetime so sessions cannot be extended forever."
        ]
      },
      {
        "heading": "Common Mistakes to Avoid",
        "body": [
          "Frequent mistakes include issuing access tokens that live for hours or days because refresh logic was never built, accepting tokens without checking audience so a token minted for one API works on another, skipping scope checks after authentication succeeds, and logging full tokens in application logs where they become a new credential store. Another common error is treating introspection responses as trustworthy over plain HTTP inside a network; internal traffic still needs protection, because a compromised host on the same network should not be able to forge \"active: true\" answers. Finally, test the unhappy paths: expired token, revoked token, wrong scope, authorization server down, and malformed header should each produce a deliberate, logged, non-500 response.",
          "If you ship an Android app or a website with OAuth login, checking how tokens are stored and whether endpoints enforce authorization is part of a basic security review. You can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) to get an initial view of common configuration and exposure issues before a deeper manual review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Resource server: validate an opaque or JWT access token by introspection.\nconst INTRO_ENDPOINT = \"https://auth.example.com/oauth2/introspect\";\n\nasync function requireScope(req, res, next) {\n  const header = req.get(\"authorization\") || \"\";\n  const token = header.startsWith(\"Bearer \") ? header.slice(7) : null;\n  if (!token) return res.status(401).json({ error: \"missing_token\" });\n\n  let data;\n  try {\n    const resp = await fetch(INTRO_ENDPOINT, {\n      method: \"POST\",\n      headers: {\n        \"content-type\": \"application/x-www-form-urlencoded\",\n        // Resource server authenticates itself; credentials come from a secret store.\n        authorization: \"Basic \" + Buffer.from(\n          `${process.env.RS_CLIENT_ID}:${process.env.RS_CLIENT_SECRET}`\n        ).toString(\"base64\"),\n      },\n      body: new URLSearchParams({ token, token_type_hint: \"access_token\" }),\n      signal: AbortSignal.timeout(2000),\n    });\n    if (!resp.ok) throw new Error(\"introspection_failed\");\n    data = await resp.json();\n  } catch {\n    return res.status(503).json({ error: \"auth_unavailable\" }); // fail closed\n  }\n\n  if (!data.active) return res.status(401).json({ error: \"invalid_token\" });\n  const scopes = (data.scope || \"\").split(\" \");\n  if (!scopes.includes(\"orders:read\")) {\n    return res.status(403).json({ error: \"insufficient_scope\" });\n  }\n  req.auth = { subject: data.sub, clientId: data.client_id, scopes };\n  next();\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is token introspection required if I use JWTs?",
        "a": "No. JWTs can be verified locally with the issuer's public keys, which is faster. Introspection or a denylist becomes valuable when you need revocation to take effect before the JWT expires, for example after logout or account suspension."
      },
      {
        "q": "2. What is the difference between revoking an access token and a refresh token?",
        "a": "Revoking an access token stops that specific token. Revoking a refresh token should also stop new access tokens from being minted and, in most implementations, invalidate access tokens already issued from it. For logout, revoke the refresh token and delete local copies."
      },
      {
        "q": "3. How long should access tokens live?",
        "a": "Many APIs use five to fifteen minutes for access tokens, paired with rotating refresh tokens. The right value depends on risk: sensitive operations justify shorter lifetimes and fresh checks, while low-risk reads can tolerate slightly longer ones."
      }
    ]
  },
  {
    "slug": "idempotency-keys-payment-api-safety",
    "title": "Idempotency Keys: How to Make Payment APIs Safe to Retry",
    "metaTitle": "Idempotency Keys for Payment API Safety | CheckMyApk",
    "metaDescription": "Learn how idempotency keys stop duplicate charges when payment requests are retried, how to store and expire them, and how to handle conflicts safely.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "idempotency keys payment api"
    ],
    "excerpt": "Networks fail at the worst moment: after the charge succeeds but before the response arrives. Idempotency keys let clients retry safely so one intended payment is processed exactly once.",
    "summaryPoints": [
      "An idempotency key is a unique client-generated value sent with a request so the server can recognise retries of the same operation.",
      "The server stores the key with a fingerprint of the request and the final response, then replays that response instead of charging again.",
      "Keys must be scoped per account, expire after a defined window, and return a conflict error if reused with different parameters."
    ],
    "sections": [
      {
        "heading": "The Duplicate Charge Problem",
        "body": [
          "Consider a checkout request that creates a payment. The server charges the card, writes the order, and sends a response, but the connection drops before the client receives it. The client now faces an impossible question: did the payment go through or not? If it does not retry, the customer may have paid for an order the app thinks failed. If it retries naively, the customer may be charged twice for one purchase. This ambiguity is not a rare edge case; mobile networks, timeouts, load balancer restarts, and users double-tapping a pay button all produce it regularly. Payment APIs therefore need a mechanism that makes retrying safe by design rather than relying on clients to guess.",
          "Idempotency is that mechanism. An operation is idempotent if performing it more than once has the same effect as performing it once. Reading data with GET is naturally idempotent, but creating a charge is not. Idempotency keys add idempotency to such operations artificially: the client attaches a unique key to one logical operation, and the server ensures that repeated requests carrying the same key produce one effect and, normally, the same response."
        ]
      },
      {
        "heading": "How Idempotency Keys Work",
        "body": [
          "The client generates a high-entropy unique value, typically a UUID, for each logical operation, and sends it in a header such as Idempotency-Key. Crucially, retries of the same operation reuse the same key, while a genuinely new payment uses a new key. On the server, the first request with a given key is processed and its outcome stored. If the same key arrives again, the server does not process the payment again; it returns the stored response, including the same payment ID and status, so the client can reconcile its state. Well-known payment providers such as Stripe popularised this pattern, and it is now expected behaviour for serious payment and order APIs.",
          "Three storage details decide whether the pattern actually works. First, scope keys to the authenticated account or merchant, so one customer's key cannot collide with or probe another's. Second, store a fingerprint, such as a hash of the normalised request parameters, alongside the key. If the same key arrives with different parameters, for example a different amount, that is a client bug or an attack, and the server should return a conflict error, commonly HTTP 409 or 422, rather than silently returning the first payment or processing a second one. Third, record the state of processing, not only the final result, so a retry that arrives while the first attempt is still running can be told to wait or retry shortly instead of starting a parallel charge."
        ]
      },
      {
        "heading": "A Correct Server-Side Example",
        "body": [
          "The example below sketches the core logic in Node.js with a database table that has a unique constraint on (account_id, idempotency_key). The unique constraint is the real guard against races: two concurrent requests with the same key cannot both insert, so only one proceeds to charge. Application-level checks alone, without that constraint, leave a race window between checking and inserting.",
          "Notice what is stored: the response status and body needed to replay the result. Avoid storing sensitive card data in the idempotency record; store references and the safe response payload only, and apply the same access controls and retention rules as other payment metadata."
        ]
      },
      {
        "heading": "Expiry, Errors, and Edge Cases",
        "body": [
          "Idempotency keys should not live forever. A retention window of at least 24 hours is common, because clients may retry after long outages, and some providers keep keys longer. After expiry, the same key may be treated as new, which is acceptable only because a legitimate retry after that window is unlikely; document the window clearly so integrators generate fresh keys per operation and never reuse keys across different purchases. Also decide which responses are stored. A validation error caused by malformed input can usually be returned without storing, since fixing the input and retrying with the same key should be allowed, whereas a completed charge or a definitive decline from the payment processor should be stored and replayed. Be consistent and document it, because inconsistent behaviour confuses integrators into unsafe retry logic of their own.",
          "Client behaviour matters just as much. Generate the key when the user confirms the purchase, persist it with the pending order, and reuse it across app restarts and network retries until the outcome is known. Generating a fresh key on every retry defeats the entire mechanism. Equally, do not derive the key from predictable data such as the order total or timestamp alone, because collisions between different purchases would then block or merge legitimate payments."
        ]
      },
      {
        "heading": "Beyond Payments",
        "body": [
          "The same pattern protects any non-idempotent operation where duplicates are harmful: creating orders, sending money between wallets, provisioning resources, issuing refunds, and triggering payouts. Refunds deserve special care, because a retried refund that pays out twice is a direct loss, and refund idempotency keys should be distinct from the original charge keys. Webhook consumers face the mirror-image problem: providers may deliver the same event more than once, so handlers should record processed event IDs and skip duplicates, which is idempotency applied on the receiving side.",
          "Finally, test the failure modes deliberately. Simulate a timeout after the charge, a double submit, two concurrent requests with the same key, the same key with a changed amount, and a retry after the retention window. Each should produce one charge and a predictable response. If your Android app or website takes payments, you can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) for an initial check of common security and configuration issues alongside your payment-flow testing."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// POST /payments  with header: Idempotency-Key: <uuid>\napp.post(\"/payments\", requireAuth, async (req, res) => {\n  const key = req.get(\"idempotency-key\");\n  if (!key || key.length > 255) {\n    return res.status(400).json({ error: \"idempotency_key_required\" });\n  }\n  const fingerprint = hashRequest(req.body); // amount, currency, method, etc.\n\n  // Atomically claim the key. Unique (account_id, key) prevents double-charge races.\n  const claim = await db.query(\n    `INSERT INTO idempotency_keys (account_id, key, fingerprint, state)\n     VALUES ($1, $2, $3, 'processing')\n     ON CONFLICT (account_id, key) DO NOTHING\n     RETURNING *`,\n    [req.account.id, key, fingerprint]\n  );\n\n  if (claim.rows.length === 0) {\n    const existing = await getKey(req.account.id, key);\n    if (existing.fingerprint !== fingerprint) {\n      return res.status(409).json({ error: \"key_reused_with_different_params\" });\n    }\n    if (existing.state === \"processing\") {\n      return res.status(409).json({ error: \"request_in_progress\" });\n    }\n    // Replay the original response; do not charge again.\n    return res.status(existing.response_status).json(existing.response_body);\n  }\n\n  const result = await chargeCard(req.body); // the one real charge\n  await db.query(\n    `UPDATE idempotency_keys\n     SET state = 'completed', response_status = $3, response_body = $4\n     WHERE account_id = $1 AND key = $2`,\n    [req.account.id, key, result.status, result.body]\n  );\n  return res.status(result.status).json(result.body);\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Who should generate the idempotency key, client or server?",
        "a": "The client generates it, because only the client knows which retries belong to the same logical operation. The server validates, scopes, and stores it. A UUID per purchase attempt is the usual choice."
      },
      {
        "q": "2. What should happen if the same key is sent with a different amount?",
        "a": "The server should reject it with a conflict error such as 409 or 422 and process nothing. Returning the first response would hide a bug, and processing a second charge would break the protection the key exists to provide."
      },
      {
        "q": "3. How long should idempotency keys be stored?",
        "a": "At least 24 hours is a common minimum, and longer windows are fine if storage allows. Whatever you choose, document it so clients know how long a retry remains safe and when a key may be treated as new."
      }
    ]
  },
  {
    "slug": "race-condition-double-spend-prevention",
    "title": "Race Conditions and Double-Spend Prevention in Web Apps",
    "metaTitle": "Race Condition and Double-Spend Prevention | CheckMyApk",
    "metaDescription": "Learn how race conditions let users double-spend balances, redeem coupons twice, and bypass limits, and how atomic updates and locking prevent it.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "race condition double spend prevention"
    ],
    "excerpt": "Check-then-act logic breaks under concurrency. When two requests read the same balance at the same time, both can pass the check and spend the same money twice.",
    "summaryPoints": [
      "Double-spend bugs come from non-atomic check-then-act sequences, such as reading a balance, deciding it is enough, and deducting in a separate step.",
      "Atomic conditional updates, database transactions with proper isolation, unique constraints, and row locks close the race window.",
      "Idempotency keys, rate limits, and reconciliation jobs add defence in depth, but they do not replace atomicity at the point of spending."
    ],
    "sections": [
      {
        "heading": "What a Race Condition Looks Like in Practice",
        "body": [
          "A race condition occurs when the correctness of an operation depends on the timing of concurrent operations. In web applications the classic shape is check-then-act: the code checks a condition, then acts on the assumption that the condition still holds. If two requests run at the same time, both can pass the check before either performs the act. The result is that a limit meant to apply once is applied twice, or a balance meant to be spent once is spent twice.",
          "Concrete examples are everywhere. A wallet with 100 units receives two simultaneous withdrawal requests of 100; both read the balance as 100, both decide the withdrawal is allowed, and both deduct, leaving a negative balance or two payouts for one deposit. A one-time coupon is redeemed in two parallel checkouts, giving the discount twice. A free trial or referral bonus is claimed repeatedly by firing many requests at once. Inventory shows one item left, yet two orders confirm. None of these require sophisticated attacks; a script sending parallel requests, or even an impatient user with two browser tabs, can trigger them if the server logic is not atomic."
        ]
      },
      {
        "heading": "Why Application-Level Checks Fail",
        "body": [
          "The tempting fix is to add more checks in application code, but that does not remove the window between checking and acting. Two server processes, or two threads in one process, can interleave at any point, and network and database latency make the window wider, not narrower. Disabling the button in the frontend helps honest users but does nothing against direct API calls. Similarly, checking a flag in a cache before updating the database introduces two sources of truth that can disagree under concurrency.",
          "The reliable place to enforce the invariant is the data store itself, using operations that are atomic: a single statement that both checks and updates, a transaction that locks the relevant rows, or a unique constraint that makes the second insert fail. The principle is simple to state: the decision and the mutation must happen as one indivisible step, or under a lock that prevents interleaving for the specific resource being spent."
        ]
      },
      {
        "heading": "Atomic Conditional Updates",
        "body": [
          "For balance spending, the cleanest pattern is a conditional update that only succeeds if sufficient funds remain, and then checking how many rows were affected. The database evaluates the condition and performs the deduction atomically for that row, so concurrent updates serialise on the row and the second one sees the reduced balance.",
          "The same shape works for inventory (WHERE stock >= 1), coupon redemption (WHERE redeemed_at IS NULL), and usage limits (WHERE used_count < limit). Wrapping the conditional update and the related inserts, such as the ledger entry and the order row, in one transaction keeps them consistent: either all commit or none do. Recording an immutable ledger entry for every balance change also makes later reconciliation possible, because you can recompute the balance from entries and detect discrepancies instead of trusting a single mutable number."
        ]
      },
      {
        "heading": "Transactions, Locking, and Isolation Levels",
        "body": [
          "Some operations are too complex for a single conditional update, for example transferring funds between two accounts while applying fees and limits. There, an explicit transaction with row locks is appropriate: select the rows FOR UPDATE in a consistent order, perform checks and updates, then commit. Consistent lock ordering matters because two transactions locking the same rows in opposite orders can deadlock; the database will abort one, and the application should retry aborted transactions a bounded number of times rather than surfacing a raw error or, worse, retrying non-idempotent side effects blindly.",
          "Isolation levels also matter. Under the common read-committed level, a transaction sees data committed by others between statements, so a balance read at the start may be stale by the time of the update unless rows are locked or the update is conditional. Serializable isolation prevents many anomalies but increases aborts under contention. For most spending paths, conditional updates or SELECT ... FOR UPDATE on the specific rows give predictable behaviour without serialising the whole system. Avoid holding locks across slow external calls, such as payment provider requests; reserve funds atomically first, call the provider, then finalise or release the reservation in a short transaction."
        ]
      },
      {
        "heading": "Unique Constraints and Idempotency as Backstops",
        "body": [
          "Some invariants are naturally expressed as uniqueness: one redemption per coupon per user, one bonus per referral, one payout per withdrawal request. A unique index enforces these even if application code has a bug, turning a double-spend into a harmless constraint error on the second attempt. Pair this with idempotency keys on client-initiated operations so that a legitimate retry returns the original result instead of erroring or duplicating. The two mechanisms solve different problems: uniqueness stops two different operations from claiming the same resource, while idempotency recognises that two requests are actually the same operation.",
          "Defence in depth still helps. Rate limiting slows brute-force parallel attempts and reduces load during an attack. Monitoring for negative balances, duplicate ledger entries, and redemption anomalies catches bugs that slip through. A periodic reconciliation job comparing balances against ledger sums gives early warning. None of these replace atomicity, but together they shrink both the likelihood and the impact of a race."
        ]
      },
      {
        "heading": "Testing for Races",
        "body": [
          "Race bugs hide from sequential tests, so test concurrently on purpose. Fire many parallel requests at the spend, redeem, and claim endpoints with a balance or stock that only allows one success, then assert exactly one succeeded and the final state is consistent. Repeat under realistic latency, because races that never appear on a fast local database appear quickly in production. Include the retry paths in the test: the same idempotency key twice concurrently, and a timeout followed by a retry.",
          "If you run a wallet, store, or rewards feature in an Android app or website, concurrency handling is worth reviewing before launch. You can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) for an initial view of common security issues, then follow up with targeted concurrency tests on your money-moving endpoints."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "sql",
      "before": "// Before: apply the checks described in this guide",
      "after": "-- Spend 100 from wallet 42 only if the balance covers it.\nUPDATE wallets\nSET balance = balance - 100\nWHERE id = 42 AND balance >= 100;\n-- Application checks affected rows:\n-- 1 row  -> spend succeeded, continue with payout/order in same transaction.\n-- 0 rows -> insufficient funds (or wallet missing); reject, do not pay out.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is disabling the pay button enough to prevent double spending?",
        "a": "No. It helps honest users avoid accidental double clicks, but direct API requests, retries, and parallel tabs bypass the frontend entirely. Enforcement must be atomic on the server and in the database."
      },
      {
        "q": "2. What is the simplest fix for a balance double-spend?",
        "a": "Use a single conditional update that deducts only if the balance is sufficient, inside a transaction with the ledger entry, and check the affected row count. Zero rows means the spend must be rejected."
      },
      {
        "q": "3. Do idempotency keys alone stop race conditions?",
        "a": "No. They stop the same operation from being processed twice when the client reuses a key. Two different operations racing for the same balance still need atomic updates, locks, or unique constraints."
      }
    ]
  },
  {
    "slug": "timing-attack-constant-time-comparison",
    "title": "Timing Attacks and Constant-Time Comparison Explained",
    "metaTitle": "Timing Attacks and Constant-Time Comparison | CheckMyApk",
    "metaDescription": "Learn how timing attacks leak secrets through response time, why normal string comparison is unsafe for tokens, and how constant-time comparison fixes it.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "timing attack constant time comparison"
    ],
    "excerpt": "If your server compares a secret token character by character and stops at the first mismatch, response timing can reveal the correct value one character at a time.",
    "summaryPoints": [
      "Early-exit string comparison leaks how many leading characters were correct through measurable timing differences.",
      "Constant-time comparison functions examine all bytes regardless of where a mismatch occurs, removing that signal.",
      "Hashing both values first, handling length safely, and rate limiting verification attempts provide additional protection for tokens and signatures."
    ],
    "sections": [
      {
        "heading": "How a Timing Attack Works",
        "body": [
          "A timing attack extracts secret information from how long an operation takes. The classic target is secret comparison. Most programming languages compare strings by walking through them character by character and returning false at the first difference. That is efficient, but it means a guess with the first character correct takes slightly longer to reject than a guess with the first character wrong, because one more comparison happens. An attacker who can submit many guesses and measure response times precisely can exploit this: try every possible first character, keep the one that responds slowest, then repeat for the second character, and so on until the whole secret is recovered. The search cost grows linearly with secret length instead of exponentially, which turns an infeasible brute force into a practical one.",
          "The measured differences are tiny, often nanoseconds per character, and network jitter adds noise. That does not make the attack theoretical. Attackers average many samples to pull the signal out of the noise, attack from nearby network positions, and target endpoints where the comparison dominates the response. Timing leaks have been demonstrated against real systems over local networks and, with enough samples and statistical care, over wider networks too. The safe engineering position is simple: never compare secrets with early-exit comparison, because constant-time alternatives are cheap and well supported."
        ]
      },
      {
        "heading": "Where This Matters in Real Applications",
        "body": [
          "Any place your code compares a user-supplied value against a secret is a candidate: API keys, webhook signatures, password reset tokens, email verification codes, session identifiers, HMAC digests, and one-time codes. Webhook verification is a frequent offender because developers compute the expected HMAC and compare it to the header value with a normal equality operator. Password verification is usually handled by dedicated password hashing functions that already compare in constant time internally, but custom token checks written by hand often are not.",
          "There is a related leak through length. Many constant-time helpers return immediately if lengths differ, which reveals the secret's length. Length is usually far less sensitive than content, and for fixed-format tokens such as hex digests it is public knowledge anyway. Where length itself must be hidden, hashing both inputs to a fixed-size digest before comparison removes both the length signal and content-dependent timing, as shown below."
        ]
      },
      {
        "heading": "Constant-Time Comparison in Practice",
        "body": [
          "Every major platform provides a vetted function: crypto.timingSafeEqual in Node.js, hmac.compare_digest in Python, MessageDigest.isEqual in Java, subtle.ConstantTimeCompare in Go, and hash_equals in PHP. Use these instead of writing your own loop, because compilers and interpreters can optimise hand-written loops in ways that reintroduce early exits or data-dependent branches. The vetted functions are designed and reviewed to run in time independent of where the inputs differ.",
          "In Node.js the equivalent is crypto.timingSafeEqual(a, b), which requires equal-length buffers and throws otherwise, so hashing both sides first, or checking length before calling it when length is not secret, is the standard approach. Whichever language you use, make sure the comparison covers the full value: comparing only a prefix of a signature for convenience weakens security far more than any timing issue."
        ]
      },
      {
        "heading": "Beyond Comparison: Reducing the Attack Surface",
        "body": [
          "Constant-time comparison removes the per-character signal, but good design reduces how much an attacker can probe in the first place. Rate limit verification attempts per account, IP, and token, and add progressive delays or lockouts after repeated failures, especially for short codes. Use long, high-entropy tokens so that even without timing information guessing is infeasible; a six-digit code needs strict attempt limits precisely because its space is small. Expire reset and verification tokens quickly and invalidate them after first successful use, so a leaked or guessed value has a short useful life. Store token hashes rather than raw tokens in the database, so a database leak does not hand attackers ready-to-use values, and compare the hash of the presented token against the stored hash in constant time.",
          "Also watch for timing leaks outside comparison. An endpoint that returns quickly for a non-existent username but slowly for an existing one, because it only runs password hashing in the second case, leaks account existence through timing. The standard mitigation is to perform equivalent work, such as verifying against a dummy hash, when the account does not exist, and to return identical error messages either way. Similar patterns appear in token lookup, where early database exits create distinguishable timings; designing responses to be uniform in content and approximate timing is part of careful authentication engineering."
        ]
      },
      {
        "heading": "Common Mistakes to Avoid",
        "body": [
          "The most common mistake is assuming network noise makes timing attacks impossible and therefore skipping the fix; the fix costs almost nothing, so the risk-reward calculation is one-sided. Another is implementing a hand-rolled constant-time loop that a compiler optimises back into an early exit, or that uses a language-level equality inside the loop. A third is comparing secrets after transformations that throw or return early on malformed input in ways that leak structure, such as base64 decoding errors that only occur for certain inputs. Handle malformed input by falling through to the same failure response, ideally after comparable work. Finally, do not log provided or expected secrets during debugging of verification failures; logs become an easier target than the timing channel ever was.",
          "If your Android app or website verifies webhooks, API keys, or reset tokens, this is a quick code review item with real impact. You can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) for an initial check of common security issues, then audit secret-comparison code paths in your backend directly."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "python",
      "before": "// Before: apply the checks described in this guide",
      "after": "import hashlib\nimport hmac\n\ndef verify_webhook_signature(secret: bytes, payload: bytes, provided_hex: str) -> bool:\n    expected = hmac.new(secret, payload, hashlib.sha256).hexdigest()\n    # Hash both sides to fixed length so length differences leak nothing,\n    # then compare digests in constant time.\n    expected_digest = hashlib.sha256(expected.encode()).digest()\n    provided_digest = hashlib.sha256(provided_hex.encode()).digest()\n    return hmac.compare_digest(expected_digest, provided_digest)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Are timing attacks realistic over the internet?",
        "a": "They are harder over noisy networks but have been demonstrated with statistical averaging and many samples. Because constant-time comparison is cheap and built into standard libraries, there is no good reason to leave the leak in place."
      },
      {
        "q": "2. Does hashing both values before comparison help?",
        "a": "Yes. Hashing produces fixed-length digests, so the comparison leaks neither the secret's length nor where the first mismatch occurs. It is a common pattern when the comparison function requires equal-length inputs."
      },
      {
        "q": "3. Do I need constant-time comparison for passwords?",
        "a": "Use a dedicated password hashing library such as bcrypt, scrypt, or Argon2, whose verification already handles comparison safely. The risk is mainly in hand-written comparisons of tokens, API keys, and signatures."
      }
    ]
  },
  {
    "slug": "insecure-random-number-generation-security",
    "title": "Insecure Random Number Generation: Why Math.random Is Not Enough",
    "metaTitle": "Insecure Random Number Generation Risks | CheckMyApk",
    "metaDescription": "Learn why predictable random numbers break tokens, OTPs, and session IDs, and how to use cryptographically secure randomness in your app and backend.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "insecure random number generation security"
    ],
    "excerpt": "Session IDs, reset tokens, and OTPs are only as strong as the randomness behind them. Predictable generators let attackers guess values that were meant to be unguessable.",
    "summaryPoints": [
      "General-purpose random functions such as Math.random are designed for simulation and games, not security, and their output can be predicted.",
      "Security values must come from a cryptographically secure random number generator provided by the operating system or standard library.",
      "Entropy, token length, expiry, and rate limiting work together; a long token from a weak generator is still guessable."
    ],
    "sections": [
      {
        "heading": "Predictable Randomness Breaks Security Tokens",
        "body": [
          "Many security mechanisms rest on one assumption: a value the attacker cannot guess. Session identifiers, password reset tokens, email verification links, API keys, CSRF tokens, one-time codes, and password salts all depend on it. If those values are produced by a predictable random number generator, the assumption collapses. An attacker who observes a few outputs, or who can estimate when a token was generated, may be able to compute past and future values and impersonate users or reset their passwords without ever seeing the token itself.",
          "The root cause is a mismatch of tools. General-purpose generators such as JavaScript's Math.random(), Java's java.util.Random, and C's rand() are built for speed and statistical quality in simulations, games, and shuffling. They are typically seeded with a small amount of entropy, sometimes just the current time, and their internal state can be reconstructed from observed outputs. Math.random() in particular is explicitly documented as not cryptographically secure, and its state in common engines can be recovered from a handful of values. Using it for anything security-related is a well-known vulnerability class, flagged by scanners and auditors for good reason."
        ]
      },
      {
        "heading": "What Cryptographically Secure Randomness Means",
        "body": [
          "A cryptographically secure pseudorandom number generator, or CSPRNG, is designed so that observing its output does not let an attacker predict other outputs, even with substantial computing power. Operating systems maintain entropy pools fed by hardware and system events and expose them through interfaces such as getrandom on Linux, and standard libraries wrap these safely: crypto.randomBytes and crypto.randomUUID in Node.js, the secrets module in Python, SecureRandom in Java, and crypto/rand in Go. In browsers, crypto.getRandomValues() and crypto.randomUUID() provide secure values on the client, though server-issued tokens should still be generated on the server where you control storage and expiry.",
          "The practical rule is short: if guessing the value would compromise an account, a session, money, or data, generate it with the platform CSPRNG. If the value only affects presentation, such as shuffling a playlist or jittering a retry delay, a general-purpose generator is fine. When in doubt, the secure generator is rarely a performance problem for token-sized outputs, so defaulting to it is reasonable."
        ]
      },
      {
        "heading": "Generating Tokens Correctly",
        "body": [
          "Length and encoding matter alongside the generator. A reset token should carry at least 128 bits of entropy, which is 16 random bytes, and many systems use 32 bytes for API keys and session identifiers. Encode bytes as hex or base64url for safe transport in URLs and headers. Avoid deriving tokens from timestamps, user IDs, or counters hashed together; hashing predictable inputs produces predictable outputs, because the attacker can hash the same guesses. The example below shows the correct pattern in Node.js and Python.",
          "Example:\n# Python: use the secrets module, not the random module, for tokens and OTPs.\nimport secrets\n\nreset_token = secrets.token_urlsafe(32)   # URL-safe, 256 bits of entropy\notp = f\"{secrets.randbelow(1_000_000):06d}\"  # uniform 6-digit code",
          "Note the OTP example: secrets.randbelow returns a uniformly distributed value, whereas taking a random number modulo 1,000,000 can bias some codes to appear more often than others. Modulo bias is subtle but real, and secure library helpers exist precisely to avoid it. The same care applies when picking characters from an alphabet; use library functions designed for the purpose rather than hand-rolled modulo arithmetic."
        ]
      },
      {
        "heading": "OTPs, Salts, and Other Sensitive Values",
        "body": [
          "Short one-time codes deserve special mention because their small space makes generation quality and attempt limiting equally important. A six-digit code has only a million possibilities, so it must expire in minutes, allow only a handful of attempts, and be bound to the specific account and action it authorises. Generating it with a weak generator seeded by time can shrink that space dramatically, letting an attacker who knows roughly when the code was issued try a tiny set of candidates. Salts for password hashing must also be unique and unpredictable per password; modern password hashing libraries generate them internally with a CSPRNG, which is another reason to use those libraries rather than hand-rolling password storage.",
          "Randomness also underpins encryption. Initialisation vectors, nonces, and keys must come from a CSPRNG, and nonce reuse rules for algorithms such as AES-GCM are strict enough that generating nonces with a weak or repeating source can break confidentiality. If you are not using a high-level encryption library that manages these values for you, that itself is a design smell worth fixing."
        ]
      },
      {
        "heading": "Auditing Your Codebase",
        "body": [
          "Search your code for known weak generators in security contexts: Math.random, java.util.Random, rand(), srand(time(...)), Python's random module used for tokens, and hand-rolled generators based on timestamps. Check mobile apps as well as backends; an Android app generating session or device identifiers with java.util.Random instead of SecureRandom has the same flaw, and values generated on the client should generally not be trusted by the server for security decisions anyway. Also verify that tokens are long enough, expire appropriately, are invalidated after use where applicable, and are stored hashed. Fixing the generator while leaving tokens valid forever only solves half the problem.",
          "If you ship an Android app or website with login, OTP, or reset flows, randomness quality is a core part of account security. You can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) for an initial view of common issues, then review token generation code in your backend and app directly."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Node.js: generate a password reset token with a CSPRNG.\nconst crypto = require(\"crypto\");\n\nfunction generateResetToken() {\n  // 32 bytes = 256 bits of entropy from the OS-backed CSPRNG.\n  return crypto.randomBytes(32).toString(\"base64url\");\n}\n\n// Store only a hash of the token in the database, with an expiry time,\n// so a database leak does not expose usable tokens.\nfunction hashToken(token) {\n  return crypto.createHash(\"sha256\").update(token).digest(\"hex\");\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is Math.random ever acceptable?",
        "a": "Yes, for non-security purposes such as games, animations, shuffling content, and retry jitter. It must not be used for session IDs, tokens, OTPs, API keys, salts, or anything an attacker benefits from predicting."
      },
      {
        "q": "2. How long should a password reset token be?",
        "a": "At least 128 bits of entropy from a CSPRNG, commonly 32 random bytes encoded as hex or base64url. It should also expire quickly, work once, and be stored hashed in the database."
      },
      {
        "q": "3. Can a long token from a weak generator still be guessed?",
        "a": "Yes. If the generator's state or seed can be reconstructed, the attacker computes the token directly regardless of its length. Entropy quality matters more than output size."
      }
    ]
  },
  {
    "slug": "email-header-injection-prevention",
    "title": "Email Header Injection: How It Works and How to Prevent It",
    "metaTitle": "Email Header Injection Prevention Guide | CheckMyApk",
    "metaDescription": "Learn how email header injection lets attackers add recipients and spoof messages through contact forms, and how validation and safe libraries prevent it.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "email header injection prevention"
    ],
    "excerpt": "If user input flows into email headers without filtering carriage returns and line feeds, attackers can inject extra recipients, subjects, and even whole message bodies.",
    "summaryPoints": [
      "Email headers are separated by CRLF line breaks, so unfiltered user input containing those characters can create entirely new headers.",
      "Injected Bcc or Cc headers turn contact and feedback forms into spam relays and can leak form contents to attackers.",
      "Validate and encode header values, use well-maintained mail libraries, and never place raw user input in headers."
    ],
    "sections": [
      {
        "heading": "How Email Headers Can Be Injected",
        "body": [
          "An email message consists of headers, a blank line, and a body. Headers such as From, To, Cc, Bcc, Subject, and Reply-To each occupy their own line, separated by carriage return and line feed characters, written as CRLF. This simple structure creates an injection vulnerability whenever an application builds headers by concatenating user input. If a contact form takes the visitor's email address and places it in a Reply-To header without checking for line breaks, an attacker can submit a value containing CRLF followed by a new header, for example an address followed by a line break and Bcc: victim@example.com. The mail server then parses the injected line as a genuine header, because at the protocol level it is indistinguishable from one the application intended to send.",
          "This is the email analogue of other injection flaws: data crosses into a control structure because delimiters were not neutralised. The attacker is not breaking the mail protocol; they are using it exactly as specified, through an application that failed to keep user data inside the field it belonged to."
        ]
      },
      {
        "heading": "What Attackers Do with It",
        "body": [
          "The most common abuse is spam relaying. A feedback or \"email this page to a friend\" form that can be made to Bcc arbitrary recipients becomes a tool for sending bulk unsolicited mail from your server and domain, damaging your sender reputation and potentially getting your domain blocklisted, which then harms legitimate mail such as password resets and receipts. Injected headers can also change the subject, add a misleading From display, or, by injecting a blank line followed by content, replace the message body entirely, turning your form into a phishing sender that appears to come from your infrastructure.",
          "A subtler variant targets the form's own contents. If a support form emails the submitted details to your team, an injected Bcc copies that submission, which may contain personal information the visitor typed, to an attacker-controlled address. Header injection can also be combined with other weaknesses, for example placing malicious links in a body that recipients trust because it genuinely originates from your server. Even when no data is stolen, the reputational and deliverability damage from being flagged as a spam source is a real operational cost."
        ]
      },
      {
        "heading": "Where the Vulnerability Hides",
        "body": [
          "Any feature that puts user-controlled values into headers is a candidate: contact forms using the visitor's address as From or Reply-To, name fields used in display names, subject lines built from form selections or free text, \"share by email\" features, and notification systems that include usernames in subjects. The name field is often overlooked because developers validate the email address format but not the display name, yet a name containing CRLF and a new header is just as effective. Values arriving from other systems, such as a CRM or a user profile edited elsewhere, can carry the payload into a mail-sending job later, so validation at the point of sending matters, not only at the original form.",
          "Modern mail libraries reduce but do not automatically eliminate the risk. A library that properly encodes header values will neutralise line breaks, but if application code assembles raw header strings itself, or passes pre-built header blocks to a low-level API, the protection is bypassed. Knowing which layer is responsible for encoding in your stack is essential."
        ]
      },
      {
        "heading": "Preventing Header Injection",
        "body": [
          "The defence has three parts. First, validate inputs that belong in headers against strict formats: an email address field should contain exactly one valid address and nothing else, and names and subjects should reject carriage returns and line feeds outright. Rejecting is better than silently stripping in most cases, because a submission containing line breaks in a name field is not legitimate input, and rejection makes attacks visible in logs. Second, use a maintained mail library's structured API, setting sender, recipients, subject, and body as separate fields and letting the library encode them, rather than concatenating header text manually. Third, keep user input out of headers where possible: send from a fixed address on your domain, put the visitor's address in Reply-To only after validation, and place free-text content in the body, where line breaks are harmless.",
          "Note that Python's email package itself raises an error if a header value contains raw line breaks in recent versions, which is defence in depth; your own validation still matters for clear error handling and for other languages whose libraries may be more permissive. Apply the same checks in every language and framework you use, including PHP's mail() era code, where header injection was historically rampant because headers were assembled as raw strings."
        ]
      },
      {
        "heading": "Additional Hardening",
        "body": [
          "Rate limit form submissions and add bot controls such as CAPTCHA where appropriate, because even without injection, open forms attract spam. Authenticate your domain's mail with SPF, DKIM, and DMARC so that receivers can verify legitimate messages and so abuse is easier to detect and contain. Monitor outbound mail volume and bounce rates for sudden changes that suggest a form is being abused. Finally, test your forms deliberately: submit values containing encoded line breaks, such as %0d%0a sequences and literal newlines in name, email, and subject fields, and confirm the resulting message has exactly the headers you intended and no extras.",
          "If your website or Android app includes contact, feedback, or share-by-email features, header handling is worth a quick audit. You can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) for an initial check of common security issues, then test your mail-sending forms with injection payloads in a staging environment."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "python",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Python: validate before placing user input in headers, and use EmailMessage.\nimport re\nfrom email.message import EmailMessage\n\nEMAIL_RE = re.compile(r\"^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$\")\n\ndef build_contact_email(visitor_email: str, visitor_name: str, message: str) -> EmailMessage:\n    # Reject CR/LF anywhere a header value is built from user input.\n    for value in (visitor_email, visitor_name):\n        if \"\\r\" in value or \"\\n\" in value:\n            raise ValueError(\"Invalid characters in header field\")\n    if not EMAIL_RE.match(visitor_email):\n        raise ValueError(\"Invalid email address\")\n\n    msg = EmailMessage()\n    msg[\"From\"] = \"no-reply@example.com\"          # fixed sender on your domain\n    msg[\"To\"] = \"support@example.com\"\n    msg[\"Reply-To\"] = visitor_email               # validated single address\n    msg[\"Subject\"] = \"New contact form submission\"  # fixed subject\n    # Free text goes in the body, where line breaks are safe.\n    msg.set_content(f\"From: {visitor_name} <{visitor_email}>\\n\\n{message}\")\n    return msg",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Which form fields are most at risk of header injection?",
        "a": "Email address, name, and subject fields that are placed into headers such as Reply-To, From display name, or Subject. Any user-controlled value used in a header must reject carriage returns and line feeds."
      },
      {
        "q": "2. Does using a mail library automatically prevent this?",
        "a": "A maintained library with a structured API encodes header values safely, but manually assembled header strings bypass that protection. Validate inputs yourself as well, and keep free text in the message body."
      },
      {
        "q": "3. What damage can header injection cause?",
        "a": "Attackers can add hidden recipients, turn your form into a spam or phishing relay, copy form submissions to themselves, and damage your domain's sender reputation and email deliverability."
      }
    ]
  },
  {
    "slug": "csv-injection-formula-injection-export",
    "title": "CSV Injection: Formula Injection in Spreadsheet Exports",
    "metaTitle": "CSV Injection and Formula Injection Prevention | CheckMyApk",
    "metaDescription": "Learn how CSV injection turns exported spreadsheets into attack tools, which characters trigger formulas, and how to sanitize cells safely on export.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "csv injection formula injection"
    ],
    "excerpt": "When user data is exported to CSV and opened in a spreadsheet, cells starting with =, +, -, or @ can execute as formulas. Sanitizing exports prevents that surprise.",
    "summaryPoints": [
      "Spreadsheet applications treat cells beginning with characters such as =, +, -, and @ as formulas, including in CSV files.",
      "Attackers store payloads in names, comments, or profile fields, then wait for staff to export and open the data.",
      "Prefixing dangerous cells, quoting correctly, and validating on export neutralise formulas while keeping data readable."
    ],
    "sections": [
      {
        "heading": "How a Harmless Export Becomes an Attack",
        "body": [
          "CSV export feels like a safe, boring feature: take rows from a database, write them comma-separated, and let staff open the file in Excel, LibreOffice Calc, or Google Sheets. The danger is that spreadsheet applications do not treat every cell as plain text. A cell whose content begins with = is a formula. Cells beginning with +, -, or @ can also be interpreted as formulas in some applications, and leading tab or carriage return characters can be used to smuggle a formula past naive checks. If any exported field contains attacker-controlled text, the attacker effectively gets to place formulas into a spreadsheet that your own team will open, often with the trust that internal data is safe.",
          "This is CSV injection, also called formula injection. The payload is typically stored first: a username, company name, support ticket subject, address line, or comment containing something like =2+5+cmd|' /C calc'!A0 in older spreadsheet contexts, or more commonly formulas that make external requests, leak data through hyperlink functions, or mislead staff with fabricated values. Modern spreadsheet versions warn about or block some dangerous functions and external links, but warnings can be clicked through, behaviour varies by application and settings, and even a formula that only displays a convincing fake number or a clickable malicious link can cause harm. Defence belongs at export time, not in hoping every recipient's spreadsheet is configured safely."
        ]
      },
      {
        "heading": "Why Stored Data Is the Delivery Mechanism",
        "body": [
          "CSV injection is a stored attack with a human trigger. The attacker registers an account or submits a form with a crafted name, and nothing happens until an admin exports users, orders, or leads and opens the file. That delay makes the bug easy to miss in testing, because the input looks harmless in the web UI, where it is correctly escaped as HTML, and only becomes active in a completely different application. It also means the victim is typically an employee with access to internal systems, which raises the value of the attack.",
          "Data exfiltration through formulas is a realistic concern. Functions that fetch external resources or build hyperlinks can encode neighbouring cell values into a URL, so opening the file or clicking a link sends exported data, such as email addresses or order details, to an attacker server. Even without exfiltration, formula cells can corrupt reporting by replacing real values with computed ones, undermining trust in the export itself."
        ]
      },
      {
        "heading": "Sanitizing Cells on Export",
        "body": [
          "The standard defence is to ensure no exported cell can be interpreted as a formula. OWASP guidance recommends checking whether a cell, after trimming leading spaces, begins with one of =, +, -, @, tab, or carriage return, and if so prefixing it with a single quote or a tab so the spreadsheet treats it as text. Prefixing with a single quote is widely used because spreadsheets display the value without the quote in most cases, while the underlying content remains visible for staff who need the original text. Apply the check to every text cell in the export, not only fields you expect to be user-controlled, because data provenance changes over time and imports or integrations can introduce crafted values into supposedly trusted columns.",
          "Correct CSV quoting is a separate, equally necessary step. Fields containing commas, quotes, or newlines must be quoted with internal quotes doubled, following RFC 4180, ideally by using your language's CSV library rather than manual string joining. Quoting alone does not prevent formula execution, because a properly quoted cell beginning with = is still a formula once parsed. You need both: structural quoting for the CSV format, and formula neutralisation for the spreadsheet layer.",
          "Be careful with numeric fields. A legitimate negative number exported as -42 begins with a dangerous character, and prefixing it with a quote turns it into text, which can break sums in the spreadsheet. The clean approach is to export true numbers as numbers from typed values, applying formula sanitisation only to text fields, and to ensure text fields that merely look numeric are still sanitised. Similarly, phone numbers beginning with + are common in exports; prefixing them preserves them as text, which is usually what you want, since spreadsheets otherwise mangle phone numbers anyway. Decide these cases deliberately and document them for the team consuming the export."
        ]
      },
      {
        "heading": "Input Validation Is Not Enough",
        "body": [
          "It is tempting to block = and similar characters at input time, but that breaks legitimate names and text, and it fails when data arrives through imports, APIs, or other systems that do not share your validation. Export-time sanitisation is the reliable control because it sits at the boundary where data enters the spreadsheet context, exactly like output encoding for HTML. Input validation can complement it for fields with strict formats, such as email addresses, but should not be the only defence.",
          "The same thinking applies to other export formats. Excel files generated with libraries can contain formula cells if user text is written as a formula type; write user data explicitly as strings. TSV exports opened in spreadsheets carry the same risk as CSV. Even copying data from a web admin panel and pasting into a spreadsheet can trigger formula interpretation, which is a reason to train staff to be cautious with untrusted values, though the primary fix remains safe exports."
        ]
      },
      {
        "heading": "Testing Your Exports",
        "body": [
          "Create test records with payloads in every text field: values starting with =, +, -, @, a space followed by =, and a tab followed by =, including a harmless formula such as =1+1 that visibly computes if the defence fails. Export, open in the spreadsheet applications your team actually uses, and confirm the cells display as literal text. Repeat after changes to export code, because adding a new column without sanitisation quietly reopens the hole; a shared export helper that sanitises by default is safer than remembering per column.",
          "If your website or Android app offers CSV or spreadsheet exports of user data, this is a quick win for staff safety. You can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) for an initial check of common security issues, then audit your export code paths directly."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "python",
      "before": "// Before: apply the checks described in this guide",
      "after": "import csv\nimport io\n\nDANGEROUS_PREFIXES = (\"=\", \"+\", \"-\", \"@\", \"\\t\", \"\\r\")\n\ndef sanitize_cell(value):\n    if value is None:\n        return \"\"\n    text = str(value)\n    # Check after stripping leading spaces, which spreadsheets may ignore.\n    stripped = text.lstrip(\" \")\n    if stripped.startswith(DANGEROUS_PREFIXES):\n        # Prefix with a single quote so the cell is treated as text.\n        return \"'\" + text\n    return text\n\ndef export_users_csv(users) -> str:\n    output = io.StringIO()\n    writer = csv.writer(output, quoting=csv.QUOTE_MINIMAL)\n    writer.writerow([\"id\", \"name\", \"email\", \"company\"])\n    for user in users:\n        writer.writerow([\n            user[\"id\"],\n            sanitize_cell(user[\"name\"]),\n            sanitize_cell(user[\"email\"]),\n            sanitize_cell(user[\"company\"]),\n        ])\n    return output.getvalue()",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Which characters can start a formula in a CSV cell?",
        "a": "Equals, plus, minus, and at-sign are the main triggers, and leading tabs, carriage returns, or spaces can be used to bypass simple checks. Sanitisation should account for all of them."
      },
      {
        "q": "2. Does quoting CSV fields prevent formula injection?",
        "a": "No. Quoting protects the CSV structure, but a quoted cell beginning with = is still parsed as a formula by the spreadsheet. You also need to prefix dangerous cells so they are treated as text."
      },
      {
        "q": "3. Should I block these characters when users enter data?",
        "a": "Not as the only defence. Blocking breaks legitimate text and misses imported data. Sanitise at export time, where data crosses into the spreadsheet context, and use input validation only for strictly formatted fields."
      }
    ]
  },
  {
    "slug": "zip-slip-archive-extraction-vulnerability",
    "title": "Zip Slip: Archive Extraction Path Traversal Explained",
    "metaTitle": "Zip Slip Archive Extraction Vulnerability | CheckMyApk",
    "metaDescription": "Learn how Zip Slip lets crafted archives write files outside the extraction folder, and how to validate entry paths safely in your app or backend.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "zip slip archive extraction vulnerability"
    ],
    "excerpt": "Archive entries carry their own file paths. If extraction trusts those paths, a crafted entry like ../../config can overwrite files far outside the target folder.",
    "summaryPoints": [
      "Zip Slip is a path traversal flaw in archive extraction: entry names containing ../ escape the destination directory.",
      "Overwriting configuration, code, or startup files can lead to code execution or full application compromise.",
      "Canonicalise each entry path, verify it stays inside the target directory, and reject absolute paths and dangerous links."
    ],
    "sections": [
      {
        "heading": "How Zip Slip Works",
        "body": [
          "When an application extracts a ZIP, TAR, or similar archive, each entry inside carries a name that is really a relative path, such as images/logo.png. Safe extraction joins that path to a chosen destination folder and writes the file there. The vulnerability appears when the application trusts the entry name without checking where it actually points. An attacker crafts an archive containing an entry named ../../config/settings.php or ../../../etc/cron.d/evil, and a naive extractor happily writes the attacker's content to that location, outside the intended folder. This class of flaw was popularised under the name Zip Slip after researchers found it across many libraries and languages, but the underlying issue is generic path traversal during extraction, and it affects TAR, JAR, WAR, and other archive formats as well.",
          "The reason it recurs is that extraction code looks deceptively simple. Joining paths and writing files is a few lines, and the dangerous input is not the archive file itself but the names inside it, which developers may not think of as user input at all. Yet any feature that accepts archives from users, imports themes or plugins, processes uploaded backups, or unpacks documents is handling attacker-controlled paths."
        ]
      },
      {
        "heading": "Impact: From File Overwrite to Code Execution",
        "body": [
          "What an attacker gains depends on where files can be written and what the application does with them. Overwriting configuration files can change database credentials, disable security settings, or point the application at attacker infrastructure. Writing a script file into a web-accessible directory can give direct remote code execution when the file is requested. Overwriting application code, templates, or scheduled task definitions achieves similar results on next load or run. Even without code execution, overwriting data files, other users' uploads, or system files within the process's permissions can cause serious integrity and availability damage.",
          "The extraction process often runs with the application's privileges, which may be broad, especially in container setups running as root or on servers where the web process can write to its own code directory. Reducing those privileges limits impact but does not fix the flaw; a traversal that can only write inside a data directory can still overwrite other tenants' files in a multi-user system."
        ]
      },
      {
        "heading": "Safe Extraction: Validate Every Entry Path",
        "body": [
          "The core defence is to resolve each entry's final destination and verify it remains inside the intended extraction directory before writing anything. In practice: take the canonical, absolute path of the destination folder, join the entry name, normalise the result to remove . and .. segments, and check that the normalised path starts with the destination folder path followed by a directory separator. If it does not, reject the entry, and preferably abort the whole extraction, since a crafted archive is not legitimate input. Also reject absolute entry paths outright rather than letting path-joining semantics silently discard the destination folder, which happens in some languages when the second path is absolute.",
          "Using realpath also resolves symbolic links in existing path components, which matters for the link-based variant described next. Note that Python's own zipfile.extractall already strips drive letters, leading slashes, and .. components, and tarfile gained extraction filters in recent versions, but relying on library behaviour without understanding your version's defaults is risky. Explicit validation, as above, makes the protection visible in your code and portable across formats and languages. Equivalent checks exist in Java, where the canonical path of the target file must start with the canonical destination directory, and in Node.js, where path.resolve plus a prefix check serves the same purpose."
        ]
      },
      {
        "heading": "Symlinks, Hard Links, and Other Archive Tricks",
        "body": [
          "Path traversal is not the only extraction trap. TAR archives can contain symbolic link entries: an entry creates a link inside the destination pointing outside it, and a later entry writes through that link to the external location, even though its own path looks safe. Hard links can similarly reference files outside the destination. Defences include refusing to create links from untrusted archives entirely, which is appropriate for most upload features, or resolving and validating link targets with the same inside-the-destination check, and re-validating file paths after links are created. Checking each entry in order, as the example does with realpath, catches writes through previously created links because the resolved path will escape the root.",
          "Resource exhaustion is the neighbouring risk. Archives can expand enormously, the classic zip bomb, or contain huge numbers of entries, filling disks and stalling workers. Enforce limits on total extracted size, per-file size, entry count, and compression ratio, and extract in a worker with disk quotas where possible. Also scan extracted content according to your application's needs, and never execute or include extracted files automatically just because they arrived in an archive a user uploaded."
        ]
      },
      {
        "heading": "Where to Apply This",
        "body": [
          "Audit every place archives are unpacked: user uploads, import and restore features, plugin and theme installation, document processing pipelines, build systems handling artifacts, and mobile apps extracting downloaded content or updates. Android apps that extract archives into app storage should apply the same path validation, because a malicious file shared to the app should not be able to overwrite other app data. Prefer maintained libraries with safe defaults, keep them updated, and add a regression test with a crafted archive containing ../ entries and a symlink escape, asserting that extraction fails and no file appears outside the destination.",
          "If your website or Android app accepts uploads or archive imports, extraction safety is worth verifying. You can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) for an initial check of common security issues, then test your extraction code with crafted archives in a staging environment."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "python",
      "before": "// Before: apply the checks described in this guide",
      "after": "import os\nimport zipfile\n\ndef safe_extract(zip_path: str, dest_dir: str) -> None:\n    dest_root = os.path.realpath(dest_dir)\n    os.makedirs(dest_root, exist_ok=True)\n\n    with zipfile.ZipFile(zip_path) as archive:\n        for entry in archive.infolist():\n            # Resolve where this entry would actually be written.\n            target = os.path.realpath(os.path.join(dest_root, entry.filename))\n\n            # The target must stay inside the destination directory.\n            if target != dest_root and not target.startswith(dest_root + os.sep):\n                raise ValueError(f\"Unsafe archive entry: {entry.filename!r}\")\n\n            if entry.is_dir():\n                os.makedirs(target, exist_ok=True)\n                continue\n\n            os.makedirs(os.path.dirname(target), exist_ok=True)\n            with archive.open(entry) as src, open(target, \"wb\") as dst:\n                # Copy in chunks; also enforce a maximum extracted size here.\n                while chunk := src.read(1024 * 64):\n                    dst.write(chunk)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is Zip Slip only a problem with ZIP files?",
        "a": "No. Any archive format whose entries carry paths, including TAR, JAR, and WAR, can be abused the same way if extraction does not validate where entries will be written."
      },
      {
        "q": "2. What is the essential check during extraction?",
        "a": "Resolve each entry's normalised absolute destination and confirm it stays inside the extraction directory before writing. Reject absolute paths, and abort extraction if any entry escapes."
      },
      {
        "q": "3. Can symlinks inside an archive bypass path checks?",
        "a": "Yes. A symlink entry can point outside the destination and a later file entry can write through it. Refuse links from untrusted archives or validate link targets and re-resolve paths before writing."
      }
    ]
  },
  {
    "slug": "ldap-injection-prevention-guide",
    "title": "LDAP Injection Prevention: Escaping Filters and DNs Safely",
    "metaTitle": "LDAP Injection Prevention Guide | CheckMyApk",
    "metaDescription": "Learn how LDAP injection manipulates directory searches through unescaped input, and how proper filter and DN escaping plus least privilege prevent it.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "ldap injection prevention"
    ],
    "excerpt": "When user input is placed into LDAP search filters without escaping, attackers can alter the query logic, bypass authentication checks, and enumerate directory data.",
    "summaryPoints": [
      "LDAP filters use special characters such as parentheses, asterisks, and backslashes that attackers abuse when input is not escaped.",
      "Escape user input for the specific context, filter values and distinguished names have different rules, and use library functions rather than hand-rolled replacements.",
      "Bind with least-privilege service accounts, avoid constructing filters from raw input, and never rely on LDAP results alone for authentication decisions."
    ],
    "sections": [
      {
        "heading": "How LDAP Injection Works",
        "body": [
          "Many organisations store users and groups in an LDAP directory such as Active Directory or OpenLDAP, and applications query it to authenticate users, look up profiles, and check group membership. Queries are expressed as search filters, for example (&(uid=alice)(objectClass=person)), where parentheses group conditions, & means AND, | means OR, ! means NOT, and * is a wildcard. LDAP injection occurs when an application builds a filter by concatenating user input without escaping those special characters. The attacker then stops being a value inside the query and becomes part of the query logic itself, exactly as in SQL injection but with LDAP syntax.",
          "A classic authentication example shows the stakes. Suppose login code searches with a filter built from the supplied username and password, or searches for the username and then checks the result in a way that assumes exactly one entry matched. An attacker supplying a username such as *)(uid=*))(|(uid=* can transform the filter into a tautology that matches entries regardless of the intended condition. Depending on how the application handles multiple results and binds, this can bypass authentication, log the attacker in as the first matching user, often an administrator, or at minimum enumerate which usernames exist. Even where full bypass is not possible, wildcard injection turns exact lookups into directory enumeration, leaking names, emails, group memberships, and organisational structure that aid further attacks."
        ]
      },
      {
        "heading": "Filter Escaping Versus DN Escaping",
        "body": [
          "LDAP has two distinct contexts where user input appears, and they have different escaping rules, a detail that causes real bugs when developers apply one set of rules to both. In search filter values, the characters that must be escaped are *, (, ), backslash, and the null character, encoded as backslash followed by two hex digits, for example \\2a for an asterisk. In distinguished names, the DN that identifies an entry such as uid=alice,ou=people,dc=example,dc=com, a larger set is special, including commas, equals signs, plus signs, angle brackets, hash, semicolon, quotes, and leading or trailing spaces. Escaping a filter value with DN rules, or the reverse, leaves gaps an attacker can use.",
          "The reliable approach is to use your LDAP library's escaping functions for each context rather than writing your own replacement list. Libraries in most languages provide these, and where they do not, implement escaping strictly from the RFCs: RFC 4515 for filter values and RFC 4514 for DN string representation. Also validate input format where the field has one; a username that should match a known pattern of letters, digits, and a few separators can be rejected if it contains filter metacharacters at all, providing defence in depth behind correct escaping."
        ]
      },
      {
        "heading": "A Correct Example",
        "body": [
          "The Python example below uses ldap3 utilities to escape a username before placing it in a filter, and separately escapes a value used in a DN. The important habit is that raw input never touches the filter string; only the escaped form does, and the filter structure itself is fixed in code.",
          "In Java, use the escaping utilities provided by your LDAP SDK, such as those in the UnboundID or Apache Directory APIs, rather than string concatenation. In .NET and PHP, apply equivalent library escaping; PHP's ldap_escape function takes a flag distinguishing filter from DN context, which exists precisely because the rules differ. Whichever stack you use, write a unit test with payloads containing *, parentheses, backslashes, and commas, and assert the resulting filter treats them as literal characters."
        ]
      },
      {
        "heading": "Authentication Design and Least Privilege",
        "body": [
          "Escaping is necessary but not sufficient; how you authenticate matters too. A sound pattern is to search for the user entry with a least-privilege service account, require exactly one match, then attempt to bind as that user's DN with the supplied password, letting the directory itself verify the credential. Avoid designs that fetch a stored password or hash and compare it in application code, and never treat a successful search alone as proof of identity. Reject empty passwords explicitly before binding, because some directory configurations treat an empty-password bind as an unauthenticated bind that succeeds without proving anything, a notorious historical pitfall.",
          "The service account used for searches should have read access only to the attributes and subtrees the application needs, not broad directory read or write rights. If injection or another bug does occur, least privilege bounds what can be enumerated or modified. Use LDAPS or StartTLS so credentials and directory data are encrypted in transit, and validate the directory server's certificate rather than disabling verification for convenience. Rate limit login attempts and log authentication failures, since directory-backed login endpoints are attractive password-guessing targets."
        ]
      },
      {
        "heading": "Enumeration and Error Handling",
        "body": [
          "Injection is not the only way directories leak. Error messages that distinguish \"user not found\" from \"wrong password\", search features that accept wildcards from anonymous users, and overly broad attribute returns all help attackers map the organisation. Return generic authentication errors, restrict which attributes your searches request, and require authentication for directory lookup features unless there is a deliberate reason to expose them. Review anonymous bind permissions on the directory itself; an application-level fix does not help if the directory answers unauthenticated queries from the network.",
          "Finally, test like an attacker in a staging environment with a test directory: submit filter metacharacters in username and search fields, attempt wildcard enumeration, try empty passwords, and confirm each is handled safely and logged. Directory integration code is often old and rarely revisited, which makes it a worthwhile audit target.",
          "If your website or Android app signs users in against a company directory, LDAP handling deserves a review. You can scan 1 app or website free at checkmyapk.com (Free = 1 app or website) for an initial check of common security issues, then audit your directory query code and service account permissions directly."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "python",
      "before": "// Before: apply the checks described in this guide",
      "after": "from ldap3.utils.conv import escape_filter_chars\nfrom ldap3.utils.dn import escape_rdn\n\ndef find_user(conn, username: str):\n    # Escape user input for the FILTER context before interpolation.\n    safe_uid = escape_filter_chars(username)\n    search_filter = f\"(&(objectClass=person)(uid={safe_uid}))\"\n    conn.search(\n        search_base=\"ou=people,dc=example,dc=com\",\n        search_filter=search_filter,\n        attributes=[\"uid\", \"mail\", \"memberOf\"],\n    )\n    # Require exactly one match; zero or many is a failure, not a login.\n    if len(conn.entries) != 1:\n        return None\n    return conn.entries[0]\n\ndef user_dn(username: str) -> str:\n    # DN context has different rules; use the DN escaping function.\n    return f\"uid={escape_rdn(username)},ou=people,dc=example,dc=com\"",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. What characters are dangerous in LDAP search filters?",
        "a": "Asterisk, parentheses, backslash, and the null character have special meaning in filters. User input containing them must be escaped with hex encoding, ideally by your LDAP library's escaping function."
      },
      {
        "q": "2. Is escaping for a DN the same as escaping for a filter?",
        "a": "No. Distinguished names treat additional characters such as commas, equals signs, and plus signs as special. Use the DN-specific escaping function for DNs and the filter-specific one for filter values."
      },
      {
        "q": "3. Can LDAP injection bypass login?",
        "a": "Yes, if filters are built from unescaped input and the application mishandles the results. Correct escaping, requiring exactly one matching entry, binding with the supplied password, and rejecting empty passwords prevent the known bypass patterns."
      }
    ]
  },
  {
    "slug": "server-side-template-injection-ssti-prevention",
    "title": "Server-Side Template Injection (SSTI): Causes and Prevention",
    "metaTitle": "Server-Side Template Injection (SSTI) Prevention | CheckMyApk",
    "metaDescription": "Learn how server-side template injection happens, how attackers escalate it to code execution, and how to prevent SSTI with safe rendering patterns.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "server-side template injection ssti prevention"
    ],
    "excerpt": "SSTI occurs when user input is rendered as template code instead of data. Keeping templates fixed, passing values as context, and using sandboxed engines prevents it.",
    "summaryPoints": [
      "SSTI happens when an application builds a template string from user input and renders it on the server.",
      "Depending on the engine and its configuration, SSTI can expose data, read files, or lead to remote code execution.",
      "The reliable fix is simple: never let users supply template syntax; render a fixed template and pass user values as escaped data."
    ],
    "sections": [
      {
        "heading": "What Server-Side Template Injection Is",
        "body": [
          "Template engines such as Jinja2, Twig, Freemarker, Velocity, Handlebars, and ERB separate presentation from logic. A developer writes a template with placeholders, and the engine fills those placeholders with values at render time. Server-side template injection occurs when attacker-controlled input becomes part of the template itself, rather than a value passed into it. The engine then parses and evaluates the attacker's syntax with the same privileges as the application's own templates.",
          "A classic vulnerable pattern is building a greeting, email subject, invoice, or error page by concatenating user input into a template string and rendering the result. If a user can submit an expression such as {{ 7*7 }} and the response shows 49, the input was evaluated as code-like template syntax, not displayed as text. That small arithmetic test is only a probe. Real payloads differ by engine, but they typically try to reach objects, filters, helper functions, configuration, environment variables, or operating-system functions exposed through the template context.",
          "SSTI is often confused with cross-site scripting. XSS runs script in a victim's browser. SSTI is evaluated on the server, inside the application process or its rendering environment. That difference matters for impact: a successful SSTI may disclose server-side data, bypass intended page logic, read local files where the engine permits it, or in the worst configurations execute commands. Not every SSTI leads to code execution, and the reachable impact depends on the engine, sandbox settings, available objects, and the permissions of the server process. It should still be treated as a serious injection flaw."
        ]
      },
      {
        "heading": "How the Vulnerability Is Introduced",
        "body": [
          "The root cause is almost always dynamic template construction. Examples include rendering a user-supplied email template without isolation, letting users customize report layouts with raw template syntax, using a name or search term inside a template string, or passing an entire request parameter to a function that compiles templates. Another risky pattern is \"preview\" features: an admin or customer edits a notification template, and the server renders it with full access to application objects because the feature was designed for trusted staff but later exposed to lower-privileged users.",
          "Escaping does not solve this problem by itself. HTML escaping protects against markup injection in output, but if the input is compiled as a template before output, the engine evaluates expressions first. Likewise, blocking a few characters such as braces or dollar signs is fragile. Engines have multiple syntaxes, filters, whitespace tricks, and alternate ways to reach the same objects. A blocklist may stop a simple probe while leaving other payloads available, and it can break legitimate text that contains those characters."
        ]
      },
      {
        "heading": "The Safe Rendering Pattern",
        "body": [
          "The safe pattern is to keep the template fixed and pass user input only as data in the rendering context. Autoescaping should stay enabled for HTML output, and values should be validated for type and length before use. The example below uses Python with Jinja2. The vulnerable version formats user input into the template source. The safe version loads a fixed template and passes the name as a variable, so template syntax in the name is displayed as text rather than evaluated.",
          "In a larger application, prefer template files loaded from a controlled directory over inline strings, because file-based templates make it clearer which content is developer-authored. Keep the context small: pass only the fields the template needs, not whole database objects, settings modules, request objects, or service classes. The less the template can reach, the less damage a mistake can do. Remove dangerous filters and helpers from user-facing rendering, and never expose functions that read files, run commands, or change state to a template context."
        ]
      },
      {
        "heading": "When Users Really Need Custom Templates",
        "body": [
          "Some products legitimately let customers customize emails, invoices, or reports. In that case, do not give them a full server-side template engine with access to application internals. Use a logic-less or heavily restricted templating language, render in a sandbox with no file, network, or environment access, impose CPU and memory limits, and test with malicious templates before release. Jinja2 offers a sandboxed environment, and similar restrictions exist in other ecosystems, but a sandbox is a layer of defense, not a substitute for a safe design. Sandboxes have had bypasses historically, so keep the engine updated and isolate rendering in a low-privilege process where the risk justifies it.",
          "Define an explicit allowlist of placeholders, such as customer name, order total, and delivery date, and validate submitted templates against that list. Reject unknown variables and functions at save time, show a preview with sample data, and log who changed a template. If customization is only about wording, consider structured fields — heading, greeting, footer text — rendered into a fixed layout. That gives users flexibility without handing them a programming language."
        ]
      },
      {
        "heading": "Testing and Defense in Depth",
        "body": [
          "Test every place where user-controlled text is rendered: profile names, search pages, error messages, PDFs, emails, notifications, and admin previews. Use harmless probes appropriate to your engine in a test environment, and confirm that expressions appear literally in the output instead of being evaluated. Add regression tests so a future refactor cannot reintroduce dynamic template construction. Static analysis and code review should flag calls that compile or render strings built from request data.",
          "Finally, run the application with least privilege, keep secrets out of template contexts, and monitor for template errors that may indicate probing. Before you ship a rendering change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own code review and tests."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "python",
      "before": "// Before: apply the checks described in this guide",
      "after": "from flask import Flask, request, render_template_string\n\napp = Flask(__name__)\n\n# Vulnerable: user input becomes part of the template source.\n@app.route(\"/hello-vulnerable\")\ndef hello_vulnerable():\n    name = request.args.get(\"name\", \"guest\")\n    template = f\"<h1>Hello {name}</h1>\"\n    return render_template_string(template)\n\n# Safe: the template is fixed; user input is only a context value.\n@app.route(\"/hello\")\ndef hello():\n    name = request.args.get(\"name\", \"guest\")\n    return render_template_string(\"<h1>Hello {{ name }}</h1>\", name=name)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is SSTI the same as XSS?",
        "a": "No. XSS executes in the browser of a user who views a page. SSTI is evaluated by a template engine on the server, so it can expose server-side data and, in some configurations, lead to code execution."
      },
      {
        "q": "2. Does HTML escaping prevent SSTI?",
        "a": "Not by itself. If user input is compiled as template source, the engine evaluates it before output escaping matters. Keep templates fixed and pass user input only as context values."
      },
      {
        "q": "3. Can I safely let customers edit email templates?",
        "a": "Only with strong restrictions: an allowlist of placeholders, a sandboxed or logic-less engine, resource limits, and no access to files, secrets, or application objects. Structured text fields in a fixed layout are safer where they meet the need."
      }
    ]
  },
  {
    "slug": "http-host-header-injection-password-reset",
    "title": "HTTP Host Header Injection and Password Reset Poisoning",
    "metaTitle": "HTTP Host Header Injection in Password Resets | CheckMyApk",
    "metaDescription": "See how Host header injection poisons password reset links, and how allowlists, canonical URLs, and proxy rules stop reset-token theft attacks.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "http host header injection password reset"
    ],
    "excerpt": "If a password reset email builds its link from the request Host header, an attacker can point a victim's reset token to a domain they control. Canonical URLs prevent it.",
    "summaryPoints": [
      "Many frameworks expose the request Host header, and applications sometimes use it to build absolute URLs in emails.",
      "If that value is not validated, an attacker can request a reset for a victim and have the token link point to an attacker domain.",
      "Build reset links from a configured canonical domain, validate Host against an allowlist, and configure proxies to pass only trusted host values."
    ],
    "sections": [
      {
        "heading": "Why the Host Header Is Attacker-Controlled",
        "body": [
          "Every HTTP request to a website includes a Host header that tells the server which site the client wants. In shared hosting and behind load balancers, one server may serve many domains, so the Host value is used for routing. The problem is that the client chooses this value. A browser visiting your real domain sends your real host, but an attacker using a script or an intercepting proxy can send almost any Host value they like, including a domain they own, while still connecting to your server's IP address or load balancer.",
          "Applications get into trouble when they trust that value for security-sensitive output. The most damaging case is password reset email. A typical implementation generates a reset token, then builds the link as https:// plus the request host plus /reset?token=.... If the attacker requests a password reset for a victim's email address while supplying a poisoned Host header, the application may send the victim an email whose link points to the attacker's domain, with a valid token in the query string. If the victim clicks, the attacker's server logs the full URL, including the token, and the attacker can use that token on the real site before it expires.",
          "The same flaw can poison other absolute URLs: email verification links, magic login links, invitation links, canonical tags, cached pages, and redirects. Web cache poisoning is a related variant: if a poisoned response containing attacker URLs is stored in a shared cache under the real URL, later visitors may receive the attacker's links or scripts. The root cause is identical — unvalidated host data flowing into trusted output."
        ]
      },
      {
        "heading": "How the Attack Works Step by Step",
        "body": [
          "First, the attacker learns or guesses the victim's email address, which is often public or easy to enumerate. Second, the attacker submits the forgot-password form for that address, but modifies the request so the Host header, or a related header such as X-Forwarded-Host, contains the attacker's domain. Third, the application generates a genuine reset token and emails a link built from the poisoned host. The email itself comes from the real service, so it looks legitimate. Fourth, if the victim clicks, the browser visits the attacker's site and the token appears in the attacker's server logs or analytics. Finally, the attacker opens the real reset page with that token and sets a new password.",
          "Several conditions affect success. The server must accept requests with an unknown Host instead of rejecting them or routing them to a default site. The application must use the host value when building the link. The victim must click before the token expires, and the token must be usable without additional proof. Short token lifetimes and single-use tokens reduce the window but do not remove the flaw, because the attacker can act immediately after the click. Rate limiting reset requests also helps, but the correct fix is to stop trusting the header."
        ]
      },
      {
        "heading": "The Correct Fix: Canonical URLs and Host Allowlists",
        "body": [
          "Password reset and other account emails should be built from a configured canonical base URL stored in server configuration, never from request data. Your production domain is known in advance; there is no need to ask the request where the site lives. The example below shows the vulnerable pattern and the safe pattern in a Node.js style handler. The same principle applies in every framework: Django's ALLOWED_HOSTS, Rails' config.hosts, and similar settings exist precisely to validate host values.",
          "In addition, validate the Host header against an allowlist of domains your application actually serves, and reject or safely handle anything else at the web server, load balancer, or framework level. If you serve multiple legitimate domains, map each allowed host to its configured canonical URL rather than echoing the header. Be equally careful with X-Forwarded-Host and similar forwarding headers: only trust them when they come from your own proxy, and configure the proxy to overwrite, not append, client-supplied values. Many real incidents came from an application that validated Host correctly but trusted a forwarded header that any client could set."
        ]
      },
      {
        "heading": "Related Hardening for Reset Flows",
        "body": [
          "Host validation is the core fix, but reset flows deserve layered protection. Tokens should be long, randomly generated, single-use, and short-lived, and they should be stored hashed so a database leak does not expose usable tokens. After a successful reset, invalidate other sessions and notify the account owner. The reset page should not leak the token to third parties through referrer headers or external resources; keep the page free of third-party scripts and set a strict Referrer-Policy. Avoid putting tokens in URLs where possible for other flows, and never log full reset URLs.",
          "Also review every other place absolute URLs are generated: verification emails, team invitations, billing portals, webhook callbacks, Open Graph tags, and sitemap generation. Search the codebase for uses of the Host header and forwarded-host headers, and check framework helpers that build absolute URIs from the request. Test by sending requests with a foreign Host value to a staging environment and confirming that emails, redirects, and cached pages still reference only your real domains."
        ]
      },
      {
        "heading": "Checking Your Own Application",
        "body": [
          "A practical test is simple: request a password reset for an account you control while sending a modified Host header, then inspect the email you receive. If the link points anywhere other than your canonical domain, the flaw is present. Repeat the test with X-Forwarded-Host and duplicate Host headers, because proxies and frameworks handle those cases differently. Fix at the configuration and code level, then retest.",
          "Before you ship an authentication change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own manual testing of reset and verification flows."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Vulnerable: link host comes from the request.\nconst resetUrl = `https://${req.headers.host}/reset?token=${token}`;\n\n// Safe: link host comes from server configuration only.\nconst CANONICAL_BASE_URL = process.env.PUBLIC_BASE_URL; // e.g. https://app.example.com\nconst resetUrlSafe = `${CANONICAL_BASE_URL}/reset?token=${token}`;",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Can Host header injection steal a password directly?",
        "a": "It steals the reset token, not the current password. If the victim clicks the poisoned link, the attacker receives a valid token and can set a new password on the real site before the token expires or is used."
      },
      {
        "q": "2. Does HTTPS prevent this attack?",
        "a": "No. The email link points to the attacker's domain, which can have its own valid certificate. HTTPS protects the connection to whichever domain is in the link; it does not verify that the link should have pointed to your site."
      },
      {
        "q": "3. What if my app legitimately serves many domains?",
        "a": "Keep an allowlist of those domains and map each one to a configured canonical URL. Never echo an unvalidated Host or X-Forwarded-Host value into emails, redirects, or cached pages."
      }
    ]
  },
  {
    "slug": "dom-clobbering-javascript-security",
    "title": "DOM Clobbering: How Named HTML Elements Hijack JavaScript",
    "metaTitle": "DOM Clobbering in JavaScript Security | CheckMyApk",
    "metaDescription": "Understand DOM clobbering, where named HTML elements overwrite JavaScript globals, and learn coding patterns that keep config and checks trustworthy.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "dom clobbering javascript security"
    ],
    "excerpt": "Browsers expose elements with id or name attributes as properties of window and document. If attackers inject such elements, they can overwrite values your code trusts.",
    "summaryPoints": [
      "DOM clobbering uses HTML elements with id or name attributes to overwrite global JavaScript variables and properties.",
      "It matters where applications inject user HTML and later read globals for configuration, feature flags, or security decisions.",
      "Defend with strict sanitization, explicit variable declarations, type checks, and avoiding reliance on undeclared globals."
    ],
    "sections": [
      {
        "heading": "The Browser Behavior Behind DOM Clobbering",
        "body": [
          "Browsers have a long-standing behavior called named access on the window object. When an element in a page has an id or name attribute, the browser exposes that element as a property of window under that name. A form field named config, an image with id=\"isAdmin\", or an anchor with id=\"settings\" can therefore become reachable as window.config, window.isAdmin, or simply config in scripts that reference undeclared globals. Similar named access exists on document for certain elements, and forms expose their fields as properties of the form element.",
          "This behavior was designed for convenience in early web pages, but it creates a collision between markup and code. If an attacker can inject HTML into a page — through a comment field, profile bio, rich-text editor, advertisement slot, or any stored or reflected HTML injection that falls short of full script execution — they may not need to run JavaScript directly. They only need to insert an element whose name matches a global variable the application reads. From that point, the application's own trusted code may behave as if the attacker supplied its configuration.",
          "DOM clobbering is therefore best understood as a second-order flaw. It usually needs two ingredients: an HTML injection point, even a limited one where script tags are stripped, and application code that reads a global or object property without verifying its type or origin. Either ingredient alone may look harmless. Together, they can change URLs, disable checks, or redirect data."
        ]
      },
      {
        "heading": "How an Attack Unfolds",
        "body": [
          "Consider an application that loads configuration in a separate script and reads it defensively, or so the developer believes. Code such as const apiUrl = window.apiUrl || \"/api\"; assumes that if window.apiUrl exists, the application set it. If an attacker injects an anchor element with id=\"apiUrl\" and an href pointing to an attacker server, then window.apiUrl refers to that anchor element. When the element is converted to a string, an anchor stringifies to its href value. The application may then send API requests, including tokens or personal data, to the attacker's origin.",
          "Other patterns are equally fragile. A check such as if (window.isAdmin) { showAdminTools(); } becomes true if any element with that id exists, because an element object is truthy. Code that reads document.domain settings, feature flags, upload endpoints, or script URLs from globals can be steered in similar ways. Nested clobbering is also possible: a form with a named field can create a structure such as window.config.url, where config is the form and url is an input whose value the attacker controls. That lets attackers imitate nested configuration objects, not just single values.",
          "The impact depends entirely on what the clobbered value controls. In research and real bug reports, DOM clobbering has led to XSS when a clobbered URL was later inserted into a script source or HTML sink, to open redirects, to bypassed client-side checks, and to data exfiltration. Client-side checks should never be the only authorization control, because users can modify their own browser anyway, but clobbering is dangerous precisely because it can affect other users when the injected HTML is stored and served to victims."
        ]
      },
      {
        "heading": "Writing Code That Cannot Be Clobbered",
        "body": [
          "The first defense is to declare variables properly and keep configuration inside module scope or closures instead of on window. A value declared with const or let in a module cannot be overwritten by a named element, because lexical declarations are not properties of the global object. Avoid reading undeclared identifiers, and enable strict mode and lint rules such as no-undef so accidental globals are caught during development.",
          "The second defense is to validate types before trusting values. If configuration must come from the page, check that it is the expected primitive type and shape. An element is an object, so a strict check such as typeof value === \"string\" rejects a clobbered anchor where a string URL was expected. For URLs, parse them and verify the origin against an allowlist. The example below shows a fragile pattern and a hardened version.",
          "Note that even window.APP_CONFIG could be clobbered if the real configuration script fails to load, which is why the type and origin checks matter. Better still, deliver configuration as JSON in a data attribute or a dedicated script element with a fixed id that your code parses explicitly, and validate the parsed result against a schema."
        ]
      },
      {
        "heading": "Sanitization and HTML Injection Control",
        "body": [
          "Because clobbering starts with HTML injection, sanitization remains essential. When user HTML must be rendered, use a maintained sanitizer such as DOMPurify with a restrictive configuration, and consider removing id and name attributes from user-supplied markup unless they are genuinely required. DOMPurify has protections related to clobbering in its default behavior, but configurations that allow more tags and attributes can reopen the hole, so test your exact configuration with clobbering payloads. Trusted Types and a strict Content Security Policy reduce the chance that injected markup escalates to script execution, although they do not by themselves stop named-element collisions.",
          "Also review places where HTML is injected by design: markdown renderers, email templates previewed in the browser, support widgets, and third-party embeds. Ask what globals exist on those pages and whether an injected element name could collide with them. Renaming sensitive globals to unpredictable, application-specific names lowers risk, but it is obscurity, not a fix; combine it with the structural defenses above."
        ]
      },
      {
        "heading": "Testing for DOM Clobbering",
        "body": [
          "In a test environment, inject elements with ids matching your application's globals and observe whether behavior changes. Check configuration objects, feature flags, and URL settings, and try form-based nested payloads where a field name imitates a nested property. Add these cases to your security regression tests, especially after changing sanitizer settings or adding rich-text features.",
          "Before you ship a frontend change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own testing of HTML rendering and configuration handling."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Fragile: an injected <a id=\"apiUrl\" href=\"https://evil.example\"> clobbers this.\nconst apiUrl = window.apiUrl || \"/api\";\n\n// Hardened: module-scoped constant plus strict validation of any page-supplied value.\nconst DEFAULT_API_URL = \"/api\";\nfunction resolveApiUrl(candidate) {\n  if (typeof candidate !== \"string\") return DEFAULT_API_URL;\n  try {\n    const url = new URL(candidate, location.origin);\n    return url.origin === location.origin ? url.pathname : DEFAULT_API_URL;\n  } catch {\n    return DEFAULT_API_URL;\n  }\n}\nconst safeApiUrl = resolveApiUrl(window.APP_CONFIG?.apiUrl);",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Does DOM clobbering require XSS?",
        "a": "No. It typically requires HTML injection, which may exist even where script execution is blocked. The injected element overwrites a global, and the application's own code then acts on the attacker's value."
      },
      {
        "q": "2. Can a sanitizer fully prevent DOM clobbering?",
        "a": "A well-configured, maintained sanitizer that strips or controls id and name attributes greatly reduces the risk, but configuration mistakes can reopen it. Combine sanitization with module-scoped variables and strict type checks."
      },
      {
        "q": "3. Why is checking typeof value === \"string\" effective?",
        "a": "A clobbered global is an HTML element object, not a string. Strict type validation rejects it, so the application falls back to a safe default instead of trusting attacker markup."
      }
    ]
  },
  {
    "slug": "fetch-metadata-resource-isolation-policy",
    "title": "Fetch Metadata and Resource Isolation Policy Explained",
    "metaTitle": "Fetch Metadata and Resource Isolation Policy | CheckMyApk",
    "metaDescription": "Learn how Fetch Metadata headers and a Resource Isolation Policy block cross-site request forgery and data leaks while allowing legitimate traffic.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "fetch metadata resource isolation policy"
    ],
    "excerpt": "Fetch Metadata headers tell your server how a request was initiated. A Resource Isolation Policy uses them to reject suspicious cross-site requests by default.",
    "summaryPoints": [
      "Browsers send Sec-Fetch-Site, Sec-Fetch-Mode, Sec-Fetch-Dest, and Sec-Fetch-User headers describing how each request was triggered.",
      "A Resource Isolation Policy rejects cross-site requests to sensitive endpoints unless they are explicitly meant to be embedded or shared.",
      "Fetch Metadata complements CSRF tokens and SameSite cookies; it does not replace authentication or authorization checks."
    ],
    "sections": [
      {
        "heading": "The Problem: Servers Cannot See Request Intent",
        "body": [
          "When a request arrives at your server, it is hard to tell whether the user meant to make it. A form submission from your own page, an image tag on an attacker's page pointing at your API, and a top-level navigation from a search result can look similar at the HTTP level. Cross-site request forgery exploits exactly this ambiguity: the victim's browser attaches cookies automatically, and the server cannot easily distinguish a genuine action from one triggered by another site.",
          "Traditional defenses each cover part of the problem. CSRF tokens prove a form was rendered by your application, but they require changes to every form and endpoint. SameSite cookies limit when cookies are sent cross-site, but Lax mode still sends cookies on top-level GET navigations, and some flows need cross-site cookies. Origin and Referer checks help but headers can be absent. Fetch Metadata was designed to give servers a direct, browser-generated signal about the context of each request, so policy decisions do not have to guess."
        ]
      },
      {
        "heading": "What the Fetch Metadata Headers Mean",
        "body": [
          "Modern browsers attach four headers to requests. Sec-Fetch-Site describes the relationship between the request initiator and the target: same-origin, same-site, cross-site, or none for browser-initiated navigations such as typing a URL. Sec-Fetch-Mode describes the request mode, such as navigate, cors, no-cors, or same-origin. Sec-Fetch-Dest describes the destination, such as document, image, script, style, or empty for fetch and XMLHttpRequest calls. Sec-Fetch-User is sent on navigations and indicates whether the user activated the navigation, for example by clicking a link.",
          "These headers are forbidden headers in the Fetch specification, meaning page JavaScript cannot set or spoof them; the browser generates them based on the actual request context. That property is what makes them trustworthy for policy. An attacker's page cannot make a cross-site request claim to be same-origin. Support is broad in current Chromium, Firefox, and Safari versions, but older browsers may not send the headers, so your policy needs a deliberate fallback for missing values rather than assuming absence means safety."
        ]
      },
      {
        "heading": "Designing a Resource Isolation Policy",
        "body": [
          "A Resource Isolation Policy is a server-side rule set built on Fetch Metadata. The core idea is default-deny for sensitive resources: if a request is cross-site and is not a simple top-level navigation, reject it unless the endpoint is intentionally public or embeddable. The commonly recommended starting logic is to allow requests where Sec-Fetch-Site is same-origin, same-site, or none; allow cross-site top-level GET navigations (Sec-Fetch-Mode: navigate with a safe method) so links from other sites still work; and reject other cross-site requests to protected endpoints.",
          "You then carve out explicit exceptions. Public images, embeddable widgets, webhooks from payment providers, and APIs designed for third-party use may legitimately receive cross-site requests. Those endpoints should not rely on ambient cookie authentication; they should use their own authentication, such as signed payloads or bearer tokens, and they should be listed deliberately rather than exempted by accident. Everything else — account settings, state-changing actions, private JSON APIs — stays behind the isolation policy.",
          "The example below shows middleware-style logic in Node.js. It allows same-origin and browser-initiated requests, allows cross-site navigations with safe methods, and blocks the rest. In production, log blocked requests first in a report-only phase so you can discover legitimate cross-site uses before enforcing.",
          "Apply this middleware to authenticated and state-changing routes, not blindly to every asset. Static public files usually do not need it, and blocking them can break legitimate embedding. For JSON APIs, the policy is especially effective because legitimate browser calls from your own frontend are same-origin, while an attacker's page attempting a no-cors request or form post is cross-site and gets rejected before your handler runs."
        ]
      },
      {
        "heading": "How It Fits With CSRF Tokens and SameSite Cookies",
        "body": [
          "Fetch Metadata is a layer, not a replacement. Keep CSRF tokens on sensitive forms, because they also protect against same-site attackers, such as a compromised subdomain, where Sec-Fetch-Site may say same-site even though the request did not come from your application. Keep SameSite cookies as another layer, and keep authentication and authorization checks on every endpoint; an isolation policy decides whether a request context is acceptable, not whether the user is allowed to perform an action.",
          "The combination is stronger than any single control. SameSite reduces cookie exposure, Fetch Metadata rejects suspicious request contexts early, and CSRF tokens prove intent for the requests that remain. If one layer has a gap — an old browser, a misconfigured cookie, a missing token on a new endpoint — the others still stand."
        ]
      },
      {
        "heading": "Rollout and Common Mistakes",
        "body": [
          "Roll out in stages. First, log the Fetch Metadata values your real traffic sends, grouped by endpoint. Identify legitimate cross-site flows such as payment redirects, identity-provider callbacks, and embedded content, and design explicit exceptions for them. Then enforce on the most sensitive endpoints, monitor 403 responses, and expand. Common mistakes include blocking cross-site navigations and breaking inbound links, trusting the headers when a proxy strips or rewrites them, and exempting whole path prefixes that later gain sensitive endpoints.",
          "Also remember that non-browser clients do not send these headers. Mobile apps and server-to-server calls should authenticate with tokens, and your fallback for missing headers should route them through that authentication rather than waving them through. Before you ship an API or authentication change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own request-logging and CSRF testing."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "function resourceIsolationPolicy(req, res, next) {\n  const site = req.get(\"sec-fetch-site\");\n  const mode = req.get(\"sec-fetch-mode\");\n  const method = req.method.toUpperCase();\n\n  // Older browsers may not send Fetch Metadata; fall back to other CSRF defenses.\n  if (!site) return next();\n\n  if (site === \"same-origin\" || site === \"same-site\" || site === \"none\") {\n    return next();\n  }\n\n  // Allow cross-site top-level navigations with safe methods (normal links).\n  if (mode === \"navigate\" && (method === \"GET\" || method === \"HEAD\")) {\n    return next();\n  }\n\n  // Block other cross-site requests to protected resources.\n  return res.status(403).send(\"Cross-site request blocked\");\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Can an attacker spoof Sec-Fetch headers?",
        "a": "Not from a web page. They are forbidden headers generated by the browser based on the real request context, so JavaScript cannot set them to fake a same-origin request."
      },
      {
        "q": "2. Does a Resource Isolation Policy replace CSRF tokens?",
        "a": "No. It is an additional layer. Same-site attacks, such as from a compromised subdomain, can pass Fetch Metadata checks, so keep CSRF tokens and SameSite cookies in place."
      },
      {
        "q": "3. What should happen when the headers are missing?",
        "a": "Older browsers and non-browser clients may not send them. Fall back to your other defenses — CSRF tokens, SameSite cookies, and token authentication — rather than treating missing headers as proof of safety."
      }
    ]
  },
  {
    "slug": "cross-origin-opener-policy-coop-coep-corp",
    "title": "COOP, COEP, and CORP: Cross-Origin Isolation Headers Guide",
    "metaTitle": "COOP, COEP, and CORP Headers Explained | CheckMyApk",
    "metaDescription": "Learn how COOP, COEP, and CORP isolate your pages from cross-origin attacks, enable powerful browser features, and avoid breaking embeds and popups.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "cross-origin opener policy coop coep corp"
    ],
    "excerpt": "Cross-Origin-Opener-Policy, Embedder-Policy, and Resource-Policy work together to isolate your pages, limit Spectre-style leaks, and unlock features like SharedArrayBuffer.",
    "summaryPoints": [
      "COOP controls whether your page shares a browsing context group with cross-origin windows that open it or that it opens.",
      "COEP requires cross-origin resources to explicitly opt in before your page can embed them, and CORP is how resources grant that permission.",
      "Together they provide cross-origin isolation, which reduces side-channel risk and enables features such as SharedArrayBuffer and high-resolution timers."
    ],
    "sections": [
      {
        "heading": "Why Cross-Origin Isolation Exists",
        "body": [
          "The same-origin policy prevents a page from reading another origin's DOM or responses, but historically pages from different origins could still share a process and hold references to each other's windows. After Spectre-class side-channel attacks showed that shared processes could leak data through timing measurements, browsers moved toward site isolation and gave developers headers to isolate their pages more strictly. Cross-origin isolation is the state a page reaches when COOP and COEP are set correctly; in that state, the page is separated from cross-origin content and gains access to powerful features that browsers otherwise withhold, such as SharedArrayBuffer, performance.measureUserAgentSpecificMemory(), and high-resolution timers.",
          "Three headers are involved, and they are often confused. Cross-Origin-Opener-Policy (COOP) governs window relationships. Cross-Origin-Embedder-Policy (COEP) governs which cross-origin resources your page may embed. Cross-Origin-Resource-Policy (CORP) is sent by a resource to declare which origins may embed it. Understanding which side of the relationship each header sits on is the key to configuring them without breaking your site."
        ]
      },
      {
        "heading": "Cross-Origin-Opener-Policy: Separating Windows",
        "body": [
          "When a page opens a popup, or is opened by another page, the two windows can reference each other through window.opener and related mechanisms, even cross-origin, within limits. That relationship enables attacks such as reverse tabnabbing, where a malicious page navigates its opener to a phishing page, and it keeps both pages in the same browsing context group. COOP lets your page opt out of that sharing.",
          "The strictest value, Cross-Origin-Opener-Policy: same-origin, isolates your page: cross-origin windows cannot hold a usable reference to it, and windows your page opens cross-origin are separated as well. A middle value, same-origin-allow-popups, keeps isolation from pages that open yours while still allowing your page to interact with popups it opens, which matters for payment and login flows that communicate with a popup through window.opener. The default, unsafe-none, provides no isolation. For most applications that do not depend on cross-origin popup communication, same-origin is the right choice; where OAuth or payment popups must post messages back, test same-origin-allow-popups carefully and use postMessage with strict origin checks."
        ]
      },
      {
        "heading": "Cross-Origin-Embedder-Policy and Resource-Policy",
        "body": [
          "COEP controls embedding in the other direction: which cross-origin subresources your page is allowed to load. With Cross-Origin-Embedder-Policy: require-corp, every cross-origin resource your page embeds — images, scripts, styles, iframes, workers — must explicitly permit embedding, either through CORS or through a CORP header. Resources that do not opt in are blocked. A newer value, credentialless, loads cross-origin resources without credentials instead of requiring CORP, which can ease adoption, though browser support and behavior should be verified for your audience.",
          "CORP is the permission slip a resource sends about itself. Cross-Origin-Resource-Policy: same-origin means only same-origin pages may embed the resource; same-site allows same-site embedding; and cross-origin allows any origin to embed it. CORP also protects your own resources even without COEP: marking private API responses, images, or scripts as same-origin prevents other sites from embedding them in ways that could leak information through timing or error events, sometimes called cross-origin resource inclusion attacks.",
          "The headers below show a typical isolated application page, plus CORP choices for resources it serves. Note that COOP and COEP go on the document response, while CORP goes on each resource response."
        ]
      },
      {
        "heading": "Reaching Cross-Origin Isolation",
        "body": [
          "A page is cross-origin isolated when it is served with COOP same-origin and COEP require-corp (or credentialless where supported), and all of its embedded cross-origin resources opt in. You can check the state in JavaScript through window.crossOriginIsolated, which returns a boolean. If it is false, inspect the browser console: it usually names the resource that blocked isolation, such as a third-party image without CORP or CORS headers, or an iframe that does not send COEP itself.",
          "This is where real deployments get difficult. Analytics scripts, advertisement iframes, social embeds, fonts, and images hosted on CDNs without CORP headers will break under require-corp. The practical approach is to inventory every cross-origin subresource, serve what you can from your own origin, ask vendors for CORP or CORS support, and consider credentialless mode if the blocked resources do not need cookies. Pages that genuinely need arbitrary third-party embeds may not be able to isolate fully; in that case, still set COOP and CORP where possible, because partial isolation is better than none."
        ]
      },
      {
        "heading": "Rollout Advice and Common Mistakes",
        "body": [
          "Use the report-only variants first: Cross-Origin-Opener-Policy-Report-Only and Cross-Origin-Embedder-Policy-Report-Only with a reporting endpoint let you see what would break without breaking it. Roll out on a staging environment that mirrors production embeds, then enforce on the most sensitive pages, such as account and checkout flows, before expanding.",
          "Common mistakes include setting COEP without COOP and expecting isolation, forgetting that iframes need their own COEP to be embedded in an isolated page, breaking login popups with strict COOP, and marking shared CDN assets same-origin in CORP so other properties cannot load them. Test popup flows, embedded media, and workers after every change. Before you ship a header change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own browser console and reporting data."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "http",
      "before": "// Before: apply the checks described in this guide",
      "after": "# On HTML document responses (cross-origin isolation):\nCross-Origin-Opener-Policy: same-origin\nCross-Origin-Embedder-Policy: require-corp\n\n# On private resources that only your origin should embed:\nCross-Origin-Resource-Policy: same-origin\n\n# On public assets intentionally embeddable anywhere:\nCross-Origin-Resource-Policy: cross-origin",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. What is the difference between COEP and CORP?",
        "a": "COEP is sent by your page and declares that it will only embed cross-origin resources that opt in. CORP is sent by a resource and declares which origins may embed it. They are two sides of the same permission check."
      },
      {
        "q": "2. Will COOP break my login or payment popup?",
        "a": "Strict COOP same-origin severs the opener relationship with cross-origin popups, which can break flows that message back through window.opener. Test those flows, and consider same-origin-allow-popups with strict postMessage origin checks if needed."
      },
      {
        "q": "3. How do I know if my page is cross-origin isolated?",
        "a": "Check window.crossOriginIsolated in the browser console. If it returns false, the console usually identifies the header or resource preventing isolation."
      }
    ]
  },
  {
    "slug": "private-network-access-browser-security",
    "title": "Private Network Access: Protecting Localhost and Intranets from Websites",
    "metaTitle": "Private Network Access Browser Security | CheckMyApk",
    "metaDescription": "Learn how Private Network Access stops public websites from reaching localhost and intranet services, and how to configure preflights correctly.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "private network access browser security"
    ],
    "excerpt": "A public website should not be able to probe your router, localhost dev server, or office intranet. Private Network Access adds browser checks and preflights to stop it.",
    "summaryPoints": [
      "Public websites have historically been able to send requests to localhost and private-network addresses from a visitor's browser.",
      "Private Network Access classifies addresses as public, private, or local, and requires a preflight for requests from more public to less public contexts.",
      "Local services should also require authentication and validate Host and Origin, because browser protections are one layer among several."
    ],
    "sections": [
      {
        "heading": "The Problem: The Browser as a Bridge Into Private Networks",
        "body": [
          "Your browser sits in a privileged position. It can reach public websites, and it can also reach your router's admin page, a development server on localhost, a printer, a NAS device, and internal company tools that are not exposed to the internet. For years, a public website could exploit that position by making the visitor's browser send requests to those private addresses. Even when the same-origin policy prevented the site from reading responses, the requests themselves could trigger actions on poorly protected local services, and timing or error differences could reveal which internal addresses and ports existed.",
          "This class of attack is sometimes called a drive-by localhost or intranet attack. Real incidents have involved websites scanning visitors' local networks, attacking home routers through their web interfaces, and reaching development tools that assumed \"only I can access localhost, so authentication is unnecessary.\" That assumption fails when any website the developer visits can ask the browser to talk to localhost on the attacker's behalf."
        ]
      },
      {
        "heading": "How Private Network Access Works",
        "body": [
          "Private Network Access, developed in the W3C Web Application Security Working Group and implemented progressively in Chromium-based browsers, divides IP addresses into three spaces: public, private (such as typical home and office LAN ranges), and local (loopback addresses such as 127.0.0.1 and ::1). A request is subject to checks when it goes from a more public context to a less public one — for example, a public website requesting a private address, or a private-network page requesting localhost.",
          "For subresource requests such as fetch, images, and scripts, the browser sends a preflight request before the real one. This preflight includes headers such as Access-Control-Request-Private-Network: true, and the target server must explicitly opt in by returning Access-Control-Allow-Private-Network: true along with the usual CORS approvals. If the server does not opt in, the browser blocks the request. The design intent is that a local service must consciously agree to be reachable from public websites; silence means no.",
          "Navigations are treated more carefully because people legitimately click links to internal tools. Browsers have been tightening rules around public-to-private navigations and embedded frames as well, but the exact enforcement timeline has shifted over time, and behavior differs between browsers. Treat Private Network Access as a growing browser defense rather than proof that every browser blocks every path today, and check current browser documentation before relying on a specific behavior."
        ]
      },
      {
        "heading": "What This Means for Local and Internal Services",
        "body": [
          "If you build a local agent, desktop companion service, development tool, or intranet application, do not assume the network location is a security boundary. Require authentication even on localhost, because other software and websites may attempt to reach the service. Validate the Host header to defend against DNS rebinding, where an attacker's domain resolves first to a public address and then to a private one so the browser treats requests as same-origin. Check Origin and Referer on state-changing endpoints, and apply CSRF defenses as you would on a public site.",
          "Only opt in to Private Network Access preflights if your product genuinely needs public websites to talk to the local service, and scope that opt-in narrowly. A blanket Access-Control-Allow-Private-Network: true combined with permissive CORS effectively reopens the door the feature is trying to close. Where a public web app must connect to a local companion — some hardware, printing, and development tools work this way — authenticate the connection with a per-installation token, confirm pairing with the user, and allow only the specific origins that need access.",
          "The example below shows a small local service responding to a private-network preflight only for one trusted origin, and rejecting others. Adapt the origin to your own product and keep the default deny posture."
        ]
      },
      {
        "heading": "What This Means for Public Websites",
        "body": [
          "If you run a public website, Private Network Access mostly works in your favor: it reduces the chance that your visitors' browsers are abused through third-party scripts or injected content to attack their own networks. You may notice console warnings if your site legitimately embeds resources from private addresses — for example, an internal dashboard loading assets from an intranet host. The fix is to serve those resources from a properly configured origin and, where the private server must respond, implement the preflight opt-in deliberately rather than disabling protections.",
          "Also review your content security policy and third-party scripts. A compromised tag or advertisement that tries to probe local networks is exactly the kind of behavior these browser checks are meant to frustrate, but reducing unnecessary third-party code remains worthwhile."
        ]
      },
      {
        "heading": "Defense in Depth for Developers",
        "body": [
          "Combine browser protections with sound service design: bind local services to loopback only when they do not need LAN access, use random ports or tokens where practical, keep router and device firmware updated, and segment internal tools behind authenticated access rather than trusting network position. Test your local service by attempting requests from a public test page and confirming they are blocked or challenged.",
          "Before you ship a local agent or internal tool, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own network-level testing."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "const ALLOWED_ORIGIN = \"https://app.example.com\";\n\napp.use((req, res, next) => {\n  const isPrivatePreflight =\n    req.method === \"OPTIONS\" &&\n    req.get(\"access-control-request-private-network\") === \"true\";\n\n  if (isPrivatePreflight) {\n    if (req.get(\"origin\") !== ALLOWED_ORIGIN) {\n      return res.status(403).end();\n    }\n    res.set(\"Access-Control-Allow-Origin\", ALLOWED_ORIGIN);\n    res.set(\"Access-Control-Allow-Private-Network\", \"true\");\n    res.set(\"Access-Control-Allow-Methods\", \"GET, POST\");\n    return res.status(204).end();\n  }\n  next();\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Does Private Network Access block all requests to localhost?",
        "a": "No. It focuses on requests from more public contexts to less public ones, and a local server can explicitly opt in through the preflight response. Requests you make directly, such as typing a localhost URL, are treated differently from a public site probing your machine."
      },
      {
        "q": "2. Is my localhost dev server safe without authentication?",
        "a": "Not necessarily. Websites you visit may attempt to reach it, and DNS rebinding can bypass naive checks. Require authentication or a token, validate Host and Origin, and bind to loopback only."
      },
      {
        "q": "3. Should I add Access-Control-Allow-Private-Network to my API?",
        "a": "Only if public websites genuinely need to reach that private service, and only for specific trusted origins with authentication. A blanket opt-in removes the protection the preflight is designed to provide."
      }
    ]
  },
  {
    "slug": "webassembly-security-sandbox-limits",
    "title": "WebAssembly Security: Sandbox Strengths and Real Limits",
    "metaTitle": "WebAssembly Security and Sandbox Limits | CheckMyApk",
    "metaDescription": "Explore WebAssembly security: its memory-safe sandbox, capability-based imports, and the limits around XSS, supply chain, and side channels.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "webassembly security sandbox limits"
    ],
    "excerpt": "WebAssembly runs in a memory-safe sandbox with no direct system access, but it inherits the page's privileges and cannot fix unsafe code or compromised dependencies.",
    "summaryPoints": [
      "WebAssembly modules run in a sandboxed virtual machine with linear memory and no direct access to the DOM, files, or network.",
      "A module can only use capabilities the host explicitly imports into it, so the import surface defines its real power.",
      "Wasm does not prevent XSS, logic flaws, supply-chain compromise, or all side-channel leaks, and it should not be treated as a secrecy mechanism."
    ],
    "sections": [
      {
        "heading": "How the WebAssembly Sandbox Works",
        "body": [
          "WebAssembly, or Wasm, is a binary instruction format that browsers and other runtimes execute in a virtual machine. A module operates on its own linear memory — a contiguous, bounds-checked array of bytes — and on typed values passed through its functions. It has no pointers into the host's memory, no direct access to the DOM, and no built-in ability to open files, sockets, or system calls. Every interaction with the outside world must go through functions the host environment explicitly imports into the module.",
          "This design gives Wasm strong memory-safety properties at the module boundary. Memory accesses are checked against the module's own memory, control flow follows structured constructs rather than arbitrary jumps, and the module cannot forge references to host objects. A bug inside a Wasm module, such as an out-of-bounds write in the original C or Rust code, is contained within the module's linear memory instead of corrupting the browser process. That containment is a genuine improvement over native plugins and is one reason Wasm is used for media codecs, games, design tools, and cryptography in the browser.",
          "It is important to be precise about what the sandbox promises. It promises isolation of the module's execution and memory. It does not promise that the module's logic is correct, that its outputs are safe to insert into a page, or that data given to the module stays secret from the user running the browser."
        ]
      },
      {
        "heading": "Capabilities Come From Imports",
        "body": [
          "Because a module can only call imported host functions, the import object is effectively its permission list. If you import only a logging function and a math helper, the module can do little else. If you import functions that fetch URLs with the user's credentials, write to local storage, evaluate JavaScript, or manipulate the DOM, the module can do all of those things. In a browser page, Wasm code runs with the same origin privileges as the page's JavaScript for anything the host exposes to it, so a malicious or compromised module is roughly as dangerous as malicious JavaScript from the same origin.",
          "This has practical consequences. Review the imports of every module you ship, especially third-party ones, and expose narrow, purpose-built functions instead of general-purpose bridges. Avoid importing eval-like capabilities or generic DOM access. Validate data crossing the boundary in both directions: strings and buffers returned by a module should be treated as untrusted input by the host, length-checked and encoded before use. If a module processes user files, such as images or documents, assume those files may be crafted to exploit parser bugs inside the module; the sandbox limits the blast radius, but the module may still return malicious output or consume excessive resources.",
          "Resource exhaustion deserves explicit limits. A module can loop forever or allocate memory up to its configured maximum. In the browser, a runaway module on the main thread can freeze the page, so heavy Wasm work belongs in a Web Worker that can be terminated. On servers and edge runtimes, set CPU, memory, and execution-time limits per invocation, particularly when running tenant-supplied modules."
        ]
      },
      {
        "heading": "What WebAssembly Does Not Protect Against",
        "body": [
          "Wasm does not prevent cross-site scripting. If your JavaScript takes a string produced by a module and assigns it to innerHTML, the browser will parse it as markup exactly as it would any other string. Output encoding, sanitization, Trusted Types, and a strict Content Security Policy remain necessary. Note that CSP interacts with Wasm: compiling WebAssembly may require the wasm-unsafe-eval source in script-src in Chromium-based browsers, which is narrower than unsafe-eval but should still be added deliberately and only where Wasm is used.",
          "Wasm also does not hide code or secrets. A .wasm file delivered to the browser can be downloaded, inspected, and decompiled to a readable form. Obfuscation may raise the effort slightly, but API keys, private keys, and proprietary algorithms placed in a module should be considered exposed to anyone who loads the page. Keep secrets on the server and treat client-side Wasm as public code.",
          "Supply-chain risk applies as it does to JavaScript. A compromised dependency compiled into your module ships with your origin's privileges. Pin dependency versions, verify build reproducibility where feasible, scan dependencies, and prefer building modules from source you control over accepting opaque binaries. Subresource Integrity can protect modules loaded from a CDN, though many Wasm loading patterns fetch the binary manually, in which case you must implement integrity checks yourself if you need them.",
          "Finally, side channels are reduced but not eliminated. Wasm code can measure time and, in cross-origin isolated contexts, may access higher-resolution timers or shared memory features that make some attacks easier. That is why browsers gate SharedArrayBuffer behind cross-origin isolation headers. If your module handles sensitive data alongside untrusted content, consider the isolation posture of the page as part of the design."
        ]
      },
      {
        "heading": "A Safer Loading Pattern",
        "body": [
          "The example below loads a module with a minimal import surface: a single logging function. It also validates the module's output before using it, rather than trusting returned values blindly. The pattern to copy is the discipline — few imports, explicit validation — not the specific function names.",
          "Where possible, run modules in workers, set memory maximums at instantiation, and handle compilation and runtime errors without falling back to unsafe alternatives. Keep the toolchain and runtime dependencies updated, because sandbox escapes, while uncommon, are patched through browser and runtime updates."
        ]
      },
      {
        "heading": "Deciding Where Wasm Fits",
        "body": [
          "WebAssembly is a good fit for performance-sensitive, self-contained computation: codecs, image processing, games, simulations, and ported libraries. Its sandbox is a real security benefit compared with native code, and its capability model rewards careful host design. It is not a substitute for application security: authentication, authorization, output encoding, dependency hygiene, and server-side secret management still decide whether the overall product is safe.",
          "Before you ship a feature that loads WebAssembly, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own review of module imports and data flows."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "const importObject = {\n  env: {\n    // Only capability granted: logging a numeric code. No DOM, no network, no eval.\n    logCode(code) {\n      if (Number.isInteger(code)) console.debug(\"wasm code:\", code);\n    },\n  },\n};\n\nconst { instance } = await WebAssembly.instantiateStreaming(\n  fetch(\"/modules/processor.wasm\"),\n  importObject\n);\n\n// Treat module output as untrusted data.\nconst result = instance.exports.process(inputValue);\nif (!Number.isFinite(result) || result < 0 || result > 1_000_000) {\n  throw new Error(\"Unexpected result from module\");\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Can WebAssembly code access the DOM or cookies directly?",
        "a": "No. A module has no built-in DOM or cookie access. It can only use host functions you import into it, so the import surface defines what it can reach."
      },
      {
        "q": "2. Is it safe to hide an API key inside a .wasm file?",
        "a": "No. Anyone can download and inspect the module. Treat client-side Wasm as public code and keep secrets on the server."
      },
      {
        "q": "3. Does the Wasm sandbox prevent XSS?",
        "a": "No. If host JavaScript inserts module output into the page as HTML without encoding or sanitization, XSS is still possible. Validate and encode all data crossing the boundary."
      }
    ]
  },
  {
    "slug": "browser-extension-security-permissions-guide",
    "title": "Browser Extension Security: Permissions, Content Scripts, and Review",
    "metaTitle": "Browser Extension Security and Permissions | CheckMyApk",
    "metaDescription": "A practical guide to browser extension security: least-privilege permissions, safe content scripts, message validation, and supply-chain review.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "browser extension security permissions guide"
    ],
    "excerpt": "Extensions run with powerful browser privileges. Least-privilege permissions, careful content-script design, and validated messaging keep users and data safe.",
    "summaryPoints": [
      "Extension permissions such as broad host access and tab reading grant deep visibility into browsing activity and page content.",
      "Content scripts run in page contexts and must treat page data and messages as untrusted input.",
      "Users and developers should review permissions, publisher history, update behavior, and data practices before installing or shipping an extension."
    ],
    "sections": [
      {
        "heading": "Why Extensions Are a High-Trust Surface",
        "body": [
          "Browser extensions are not ordinary websites. Depending on their permissions, they can read and modify pages you visit, observe URLs and tab activity, intercept or redirect network requests, access cookies, and run code across many sites automatically. That power is what makes extensions useful — password managers, ad blockers, and accessibility tools depend on it — and also what makes a malicious or compromised extension so damaging. A bad extension can steal session data, inject advertisements, track browsing history, or alter banking and email pages in real time.",
          "The risk is not only from obviously malicious extensions. Popular extensions have been sold to new owners who added tracking or ad injection in updates. Legitimate developers have had accounts compromised, pushing malicious updates to large user bases. Others simply request far broader permissions than their features need, so a single vulnerability exposes far more data than necessary. Whether you build extensions or install them for a team, permission review is the core security habit."
        ]
      },
      {
        "heading": "Understanding the Permissions That Matter",
        "body": [
          "Manifest V3, the current extension platform in Chromium browsers, structures permissions more tightly than its predecessor, but the choices still matter. Host permissions determine which sites the extension can access; a pattern matching all URLs grants access to every page, while a narrow pattern limits exposure to the sites the feature actually serves. The activeTab permission is often the safer alternative: it grants temporary access to the current tab only after the user invokes the extension, which suits tools that act on demand rather than continuously.",
          "API permissions each carry weight. tabs can reveal tab URLs and titles. cookies exposes cookie data for permitted hosts. webRequest and its declarative successor relate to observing or modifying network traffic. scripting allows injecting code into pages. storage and unlimitedStorage concern retained data. None of these is inherently wrong, but each should map to a visible feature. If a simple formatting tool asks for all-sites host access plus cookies, the request deserves scrutiny regardless of its store rating.",
          "Optional permissions improve the model further: an extension can request sensitive access only when the user enables the feature that needs it, making the trade-off explicit at the moment of use. Developers should prefer optional and narrow permissions, and users should be more comfortable with extensions that ask for less up front."
        ]
      },
      {
        "heading": "Content Scripts and Message Passing",
        "body": [
          "Content scripts are injected into web pages and can read and modify the page DOM. They run in an isolated JavaScript world in Chromium browsers, meaning page scripts cannot directly access content-script variables, but they share the DOM, and that shared surface is where many bugs live. A content script that takes page content — a title, a form value, a URL parameter — and inserts it into the page as HTML can create XSS in the context of that site. Treat everything read from the page as untrusted input, use textContent instead of innerHTML for text, and sanitize rigorously where markup is unavoidable.",
          "Message passing between content scripts, background service workers, and extension pages is another trust boundary. A background script often holds the powerful APIs, while content scripts operate in attacker-influenced page contexts. If the background blindly acts on messages — fetching arbitrary URLs, returning stored data, changing settings — a malicious page that can trigger those messages may gain extension privileges. Validate every message: check the sender, verify the message type against an allowlist, and validate each field's type and range before acting.",
          "The example below shows a background message handler that only accepts one known action from the extension's own pages and validates its payload. The pattern matters more than the specific API: never let a message name an arbitrary operation or URL.",
          "Also be careful with externally connectable extensions, where websites can message the extension directly. Restrict which origins may connect, and apply the same validation. Remote code execution is prohibited under Manifest V3 store policies for good reason: all logic should ship in the reviewed package, not be fetched and evaluated at runtime."
        ]
      },
      {
        "heading": "Supply Chain and Update Risk",
        "body": [
          "An extension is only as trustworthy as its update channel. Review who publishes it, how long it has existed, whether ownership has changed, and whether its privacy policy matches its permissions. For organizations, consider allowlisting approved extensions through managed browser policies and blocking unapproved installs, because one employee's convenience tool can become a data-loss channel. Developers should protect store accounts with strong authentication, because a compromised developer account turns the trusted update mechanism into the attack vector.",
          "Data practices deserve direct questions. Does the extension send page content or browsing history to a server? Is that necessary for the feature, disclosed clearly, and protected in transit and at rest? An extension that processes data locally presents a different risk profile from one that uploads every visited URL for analysis, even if both request similar permissions."
        ]
      },
      {
        "heading": "A Practical Review Checklist",
        "body": [
          "Before installing or approving an extension, check that each permission maps to a feature you understand, prefer activeTab and narrow host patterns, read recent reviews for behavior changes after updates, and confirm the publisher's identity and privacy disclosures. Before shipping one, request the minimum permissions, move sensitive access to optional permissions, validate all messages and page data, avoid remote code, and test content scripts against hostile page content.",
          "Extensions will remain powerful by design; the goal is to make that power proportional to the job. Before you publish an extension or a companion website, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own permission and code review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {\n  // Only accept messages from this extension's own contexts.\n  if (sender.id !== chrome.runtime.id) return;\n\n  if (message?.type !== \"saveBookmark\") return;\n\n  const { url, title } = message;\n  if (typeof url !== \"string\" || typeof title !== \"string\") return;\n\n  let parsed;\n  try {\n    parsed = new URL(url);\n  } catch {\n    return;\n  }\n  if (parsed.protocol !== \"https:\" && parsed.protocol !== \"http:\") return;\n\n  saveBookmark({ url: parsed.href, title: title.slice(0, 200) })\n    .then(() => sendResponse({ ok: true }));\n  return true; // Keep the message channel open for the async response.\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is an extension with all-sites host permission always unsafe?",
        "a": "Not always — some tools genuinely need broad access. But it is a high-trust request that deserves scrutiny: check the publisher, privacy policy, and whether the feature truly requires access to every site."
      },
      {
        "q": "2. Why is activeTab safer than broad host permissions?",
        "a": "activeTab grants temporary access to the current tab only after the user invokes the extension. That limits continuous exposure compared with permanent access to all sites."
      },
      {
        "q": "3. Can a website attack an extension through messages?",
        "a": "Yes, if the extension accepts messages from page contexts or external origins without validating the sender and payload. Background scripts should allowlist message types and validate every field before acting."
      }
    ]
  },
  {
    "slug": "terraform-state-secrets-security-guide",
    "title": "Terraform State Secrets: How to Protect State Files Safely",
    "metaTitle": "Terraform State Secrets Security Guide | CheckMyApk",
    "metaDescription": "Learn how to protect Terraform state files that contain secrets, using encrypted remote backends, locking, least-privilege access, and safer workflows.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "terraform state secrets security"
    ],
    "excerpt": "Terraform state often stores passwords, tokens, and private keys in plain text, so the state backend must be encrypted, locked, access-controlled, and never committed to Git.",
    "summaryPoints": [
      "Terraform state is a snapshot of real infrastructure and frequently contains sensitive attribute values in plain text, even when variables are marked sensitive.",
      "A remote backend with encryption at rest, state locking, versioning, and least-privilege IAM access is the baseline protection.",
      "Marking values sensitive only hides them from CLI output; it does not encrypt state, so backend security and secret rotation still matter."
    ],
    "sections": [
      {
        "heading": "Why Terraform State Is Sensitive",
        "body": [
          "Terraform state maps your configuration to real resources. To do that, it records resource attributes exactly as the provider returns them. That includes database passwords, generated private keys, access tokens, connection strings, and other values you would never paste into a public repository. Developers are often surprised by this because the configuration itself may reference a secret manager and contain no literal secret. The state file, however, is where Terraform remembers what it created, and for many resources that memory includes the secret value itself.",
          "Marking a variable or output as sensitive = true is useful, but its scope is narrow. It redacts the value from plan and apply output in the terminal and in logs. It does not remove the value from state, and it does not encrypt the state file. Anyone who can read the state can usually read those values with a text editor or with terraform state pull. Treat state access as equivalent to access to the secrets inside it, and design permissions accordingly."
        ]
      },
      {
        "heading": "Use an Encrypted Remote Backend With Locking",
        "body": [
          "Local state on a laptop or CI runner is fragile and hard to protect. A remote backend such as Amazon S3 with DynamoDB locking, Azure Blob Storage, or Google Cloud Storage gives you encryption at rest, versioning, access logging, and concurrent-write protection. Locking matters for security as well as reliability: two simultaneous applies can corrupt state or create inconsistent resources, and a corrupted state often leads to rushed manual edits with broad credentials.",
          "The example below uses S3 with server-side encryption using a KMS key, a DynamoDB lock table, and explicit settings. The bucket itself should also have versioning enabled, public access blocked, TLS-only bucket policies, and access logging turned on.",
          "Note that encrypt = true with a customer-managed KMS key lets you control who can decrypt state through KMS key policies, separate from S3 permissions. That separation is valuable: a developer who can list the bucket should not automatically be able to decrypt production state."
        ]
      },
      {
        "heading": "Restrict Who Can Read or Write State",
        "body": [
          "Apply least privilege to the backend. Human users rarely need direct state access in production; CI roles that run terraform plan need read access, and only the apply role needs write access. Separate state files per environment and per component, so a compromise of a staging pipeline does not expose production secrets. Use short-lived credentials through OIDC federation for CI instead of long-lived access keys stored as CI secrets.",
          "Also protect state in transit and in adjacent systems. Plan files can contain sensitive values too, so treat saved plan artifacts like state: encrypt them, restrict artifact access, and expire them quickly. Never commit terraform.tfstate, .tfvars files with secrets, or crash logs to Git. Add them to .gitignore, and add a pre-commit or CI secret scanner as a backstop, because one accidental commit copies secrets into every clone of the repository."
        ]
      },
      {
        "heading": "Reduce Secrets Stored in State",
        "body": [
          "Where possible, avoid generating long-lived secrets through Terraform at all. Prefer cloud-native authentication such as IAM roles for workloads, managed identity, or short-lived tokens issued at runtime. If a password must exist, generate it in a secret manager, rotate it automatically, and let applications fetch it at runtime rather than baking it into infrastructure attributes. Some providers support write-only attributes or ephemeral values in newer Terraform versions, which keep values out of state; check provider documentation before relying on them, because support varies by resource.",
          "Rotation is the other half of the plan. If state was ever exposed — committed to Git, emailed, stored in an unencrypted bucket, or read by someone who left the team — assume the secrets inside are compromised and rotate them. Deleting the file from Git history does not undo copies that were already cloned."
        ]
      },
      {
        "heading": "Audit and Recovery",
        "body": [
          "Enable bucket versioning so an accidental or malicious overwrite can be rolled back, and alert on state reads outside the normal CI roles. Review backend access logs periodically, and test restoring a previous state version in a sandbox so recovery is a known procedure rather than an experiment during an incident. Backups of state deserve the same encryption and access control as the live backend; an unprotected backup quietly cancels the rest of your controls.",
          "Before you ship an infrastructure change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your backend permissions and secret-handling checks."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "hcl",
      "before": "// Before: apply the checks described in this guide",
      "after": "terraform {\n  required_version = \">= 1.5.0\"\n\n  backend \"s3\" {\n    bucket         = \"company-terraform-state-prod\"\n    key            = \"network/terraform.tfstate\"\n    region         = \"ap-south-1\"\n    encrypt        = true\n    kms_key_id     = \"arn:aws:kms:ap-south-1:123456789012:key/abcd1234-5678-90ab-cdef-1234567890ab\"\n    dynamodb_table = \"terraform-state-lock\"\n  }\n}\n\nvariable \"db_password\" {\n  type      = string\n  sensitive = true\n  # Supplied from a secret manager or CI secret store, never hard-coded.\n}\n\nresource \"aws_db_instance\" \"main\" {\n  identifier     = \"app-prod\"\n  engine         = \"postgres\"\n  instance_class = \"db.t3.micro\"\n  username       = \"app_admin\"\n  password       = var.db_password\n  # Remaining arguments omitted for brevity.\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Does marking a variable sensitive encrypt it in state?",
        "a": "No. The sensitive flag only redacts values from Terraform CLI output and logs. The value is still stored in state, so the backend must provide encryption and access control."
      },
      {
        "q": "2. Can I commit Terraform state to a private Git repository?",
        "a": "It is strongly discouraged. State contains secrets in plain text, Git copies it to every clone, and concurrent edits cause conflicts. Use an encrypted remote backend with locking instead."
      },
      {
        "q": "3. What should I do if state was accidentally exposed?",
        "a": "Treat every secret in that state as compromised. Rotate passwords, tokens, and keys, review access logs for misuse, move state to a protected backend, and purge the exposed copy where you can."
      }
    ]
  },
  {
    "slug": "github-actions-workflow-security-oidc",
    "title": "GitHub Actions Workflow Security With OIDC and Least Privilege",
    "metaTitle": "GitHub Actions Security With OIDC | CheckMyApk",
    "metaDescription": "Secure GitHub Actions workflows with OIDC short-lived cloud credentials, pinned actions, least-privilege permissions, and protection against script injection.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "github actions workflow security oidc"
    ],
    "excerpt": "Long-lived cloud keys in GitHub secrets are a common breach path; OIDC federation, pinned actions, and minimal workflow permissions remove most of that risk.",
    "summaryPoints": [
      "OIDC lets GitHub Actions exchange a short-lived signed token for temporary cloud credentials, so no static cloud access key needs to be stored.",
      "Workflow permissions should default to read-only, and third-party actions should be pinned to full commit SHAs.",
      "Untrusted input from issues, pull requests, and branch names must never be interpolated directly into shell commands."
    ],
    "sections": [
      {
        "heading": "The Problem With Stored Cloud Keys",
        "body": [
          "Many pipelines start by creating a cloud access key and pasting it into GitHub repository secrets. That key usually works from anywhere, does not expire on its own, and often has far more permission than the workflow needs. If it leaks through a compromised action, a careless log, or a forked workflow, an attacker can use it until someone notices and revokes it. Rotating such keys is manual, so in practice they live for years.",
          "OpenID Connect federation removes the stored key. GitHub acts as an identity provider and issues a short-lived JSON Web Token for each workflow run. Your cloud provider verifies that token against conditions you define — repository, branch, environment — and returns temporary credentials that expire in minutes to hours. There is nothing long-lived to steal from the repository."
        ]
      },
      {
        "heading": "Configuring OIDC for AWS",
        "body": [
          "On the AWS side, you create an OIDC identity provider for token.actions.githubusercontent.com and an IAM role whose trust policy only accepts tokens from your repository and branch. The condition keys are the security boundary, so be specific: pin the audience to sts.amazonaws.com and the subject to your repository and ref or environment, rather than allowing any GitHub repository to assume the role.",
          "The workflow then requests an ID token and exchanges it for credentials. Notice the explicit permissions block: the job can read repository contents and request an OIDC token, and nothing else.",
          "Example:\nname: deploy\non:\n  push:\n    branches: [main]\n\npermissions:\n  contents: read\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n      id-token: write\n    steps:\n      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2\n      - name: Configure AWS credentials\n        uses: aws-actions/configure-aws-credentials@e3dd6a429d7300a6a4c196c26e4616087abfdb8f # v4.0.2\n        with:\n          role-to-assume: arn:aws:iam::123456789012:role/github-actions-deploy\n          aws-region: ap-south-1\n      - name: Deploy\n        run: ./scripts/deploy.sh",
          "The same pattern works with Google Cloud workload identity federation and Azure federated credentials. In each case the principle is identical: verify the token claims tightly and grant the resulting role only the permissions the job needs."
        ]
      },
      {
        "heading": "Pin Actions and Limit Permissions",
        "body": [
          "A workflow that references an action by a mutable tag such as @v4 trusts whoever controls that tag at run time. Pinning to a full 40-character commit SHA makes the code immutable, and a comment records the human-readable version. Dependabot can propose SHA updates so pinning does not mean falling behind on patches. Prefer actions from verified publishers, and review the source of smaller actions before granting them access to your build.",
          "Set top-level permissions: contents: read and widen them per job only where required, such as pull-requests: write for a commenting job or packages: write for publishing. The default permissive token has surprised many teams: a compromised step in a test job should not be able to push code or publish releases."
        ]
      },
      {
        "heading": "Prevent Script Injection From Untrusted Input",
        "body": [
          "Workflow triggers carry attacker-controlled text: issue titles, pull request titles, branch names, and comment bodies. Interpolating them directly into a run: script lets a crafted title break out of the command and execute arbitrary shell code with your workflow's credentials. The safe pattern is to pass the value through an environment variable and reference it as data, never as code.",
          "Example:\n      - name: Show PR title safely\n        env:\n          PR_TITLE: ${{ github.event.pull_request.title }}\n        run: echo \"Title is: $PR_TITLE\"",
          "Also treat pull_request_target with care. It runs in the context of the base repository with access to secrets, so checking out and executing code from a fork under that trigger is dangerous. Prefer pull_request for untrusted code, and keep privileged automation separate from code execution."
        ]
      },
      {
        "heading": "Protect Environments and Review Changes",
        "body": [
          "Use GitHub Environments with required reviewers for production deployments, and bind OIDC trust conditions to the environment subject claim so only approved deployments can assume the production role. Require code-owner review for changes under .github/workflows/, because editing a workflow is equivalent to editing your deployment credentials. Enable secret scanning and push protection so keys are blocked before they land.",
          "Before you ship a pipeline change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your workflow permissions and credential setup."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "json",
      "before": "// Before: apply the checks described in this guide",
      "after": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Principal\": {\n        \"Federated\": \"arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com\"\n      },\n      \"Action\": \"sts:AssumeRoleWithWebIdentity\",\n      \"Condition\": {\n        \"StringEquals\": {\n          \"token.actions.githubusercontent.com:aud\": \"sts.amazonaws.com\",\n          \"token.actions.githubusercontent.com:sub\": \"repo:my-org/my-app:ref:refs/heads/main\"\n        }\n      }\n    }\n  ]\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is OIDC safer than storing cloud keys in GitHub secrets?",
        "a": "Yes, in most setups. OIDC credentials are short-lived, scoped by token conditions such as repository and branch, and leave no static key to leak or rotate manually."
      },
      {
        "q": "2. Why pin actions to a commit SHA instead of a version tag?",
        "a": "Tags can be moved to different code. A full SHA is immutable, so the action code you reviewed is exactly what runs, and updates arrive as reviewable pull requests."
      },
      {
        "q": "3. Can a pull request title really attack a workflow?",
        "a": "Yes, if the title is interpolated directly into a shell command. Passing untrusted values through environment variables treats them as data and prevents script injection."
      }
    ]
  },
  {
    "slug": "container-image-signing-cosign-guide",
    "title": "Container Image Signing With Cosign: A Practical Guide",
    "metaTitle": "Container Image Signing With Cosign | CheckMyApk",
    "metaDescription": "Sign container images with Cosign, verify signatures in Kubernetes admission, use keyless signing with Fulcio and Rekor, and block unsigned images safely.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "container image signing cosign guide"
    ],
    "excerpt": "Signing container images with Cosign and verifying them before deployment proves an image came from your pipeline and was not swapped in the registry.",
    "summaryPoints": [
      "Cosign signs image digests, so the signature is tied to exact image content rather than a movable tag.",
      "Keyless signing uses OIDC identity plus the Fulcio certificate authority and Rekor transparency log, avoiding long-lived private keys.",
      "Verification must be enforced at deployment time, for example with a Kubernetes admission policy, or signing alone changes nothing."
    ],
    "sections": [
      {
        "heading": "Why Sign Container Images",
        "body": [
          "A container registry tag such as my-app:latest is just a pointer. Anyone or anything with push access — a leaked registry credential, a compromised CI job, a misconfigured repository policy — can point that tag at different content. If your cluster pulls by tag without verification, it will happily run the replacement. Image signing closes that gap: the build pipeline signs the image digest, and the deployment platform verifies the signature before running it. A swapped image fails verification because its digest does not match any signature from your identity.",
          "Signing also supports supply-chain accountability. When an incident occurs, signatures and transparency-log entries help answer which pipeline built an image, from which repository and commit, and when. That provenance is increasingly requested by customers and auditors, and it is far easier to produce continuously than to reconstruct later."
        ]
      },
      {
        "heading": "Keyless Signing With Cosign",
        "body": [
          "Cosign, part of the Sigstore project, supports two modes. Traditional mode uses a key pair you generate and protect. Keyless mode uses an OIDC identity — for example, a GitHub Actions workflow — to obtain a short-lived certificate from Fulcio, signs the image, and records the event in the Rekor transparency log. No private key is stored, so there is no signing key to leak. The identity in the certificate, such as the workflow reference, becomes what verifiers check.",
          "In CI, signing is a few commands after pushing the image. Always sign the digest returned by the push, not the tag, so the signature binds to exact content.",
          "The job needs id-token: write permission for keyless signing and packages: write to push to the registry. Keep those permissions on the release job only, not on every test workflow."
        ]
      },
      {
        "heading": "Verifying Signatures",
        "body": [
          "Verification checks three things: the signature is valid for the digest, the certificate identity matches who you expect, and the certificate was issued by the expected authority. For keyless signatures from GitHub Actions, that means pinning the certificate identity to your repository workflow and the OIDC issuer to GitHub's token service.",
          "Example:\ncosign verify \\\n  --certificate-identity \"https://github.com/my-org/my-app/.github/workflows/release.yml@refs/heads/main\" \\\n  --certificate-oidc-issuer \"https://token.actions.githubusercontent.com\" \\\n  ghcr.io/my-org/my-app@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
          "Being loose here defeats the purpose. Accepting any valid Sigstore signature means accepting images signed by anyone with any OIDC identity. Pin the identity as narrowly as your release process allows, and update it deliberately when workflows are renamed."
        ]
      },
      {
        "heading": "Enforcing Verification in Kubernetes",
        "body": [
          "Manual verification in a script helps, but enforcement belongs at admission time, so unsigned or wrongly signed images cannot start even if someone applies a manifest directly. Tools such as Sigstore Policy Controller, Kyverno, or OPA Gatekeeper can require a valid Cosign signature from your identity for images in production namespaces. Start in audit or warn mode to discover unsigned workloads — sidecars, third-party images, and forgotten test deployments — then switch to enforce mode namespace by namespace.",
          "Deploy by digest as well as verifying signatures. Pinning image: ghcr.io/my-org/my-app@sha256:... in manifests makes rollouts reproducible and ensures the verified digest is the digest that runs. Automation such as Dependabot or Renovate can update digests through pull requests, keeping the review trail intact."
        ]
      },
      {
        "heading": "Attestations and Practical Limits",
        "body": [
          "Beyond signatures, Cosign can attach attestations such as SLSA provenance or an SBOM, signed the same way, so verifiers can check not only who built the image but how. That is valuable, but adopt it after basic signing and enforcement work reliably; a complex policy nobody understands gets disabled during the first urgent deploy.",
          "Remember what signing does not do. It does not scan for vulnerabilities, fix a compromised build machine, or make a malicious-but-genuinely-signed image safe. If your pipeline itself is compromised, it will sign bad output with a valid identity. Combine signing with least-privilege CI, pinned actions, dependency review, and image scanning so each layer covers a different failure.",
          "Before you ship a release pipeline change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your image signing and admission policies."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "yaml",
      "before": "// Before: apply the checks described in this guide",
      "after": "      - name: Install Cosign\n        uses: sigstore/cosign-installer@59acb6260d9c0ba8f4c1e82d9debe62dca5b0995 # v3.7.0\n      - name: Build and push\n        id: build\n        uses: docker/build-push-action@263435318d21b8e681c14492fe198413f4029330 # v6.10.0\n        with:\n          context: .\n          push: true\n          tags: ghcr.io/my-org/my-app:${{ github.sha }}\n      - name: Sign the image digest\n        env:\n          DIGEST: ${{ steps.build.outputs.digest }}\n        run: cosign sign --yes \"ghcr.io/my-org/my-app@${DIGEST}\"",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Should I sign the image tag or the digest?",
        "a": "Sign the digest. Tags can be repointed to different content, while a digest identifies exact image content, so the signature cannot be reused for a swapped image."
      },
      {
        "q": "2. What is keyless signing and why use it?",
        "a": "Keyless signing uses a short-lived certificate tied to an OIDC identity such as a CI workflow, issued by Fulcio and logged in Rekor. It avoids storing a long-lived private signing key."
      },
      {
        "q": "3. Does signing an image mean it has no vulnerabilities?",
        "a": "No. Signing proves origin and integrity, not safety. Keep vulnerability scanning, dependency updates, and runtime controls in place alongside signature verification."
      }
    ]
  },
  {
    "slug": "kubernetes-rbac-least-privilege-guide",
    "title": "Kubernetes RBAC Least Privilege: Roles Without the Risk",
    "metaTitle": "Kubernetes RBAC Least Privilege Guide | CheckMyApk",
    "metaDescription": "Apply Kubernetes RBAC least privilege with scoped Roles, no cluster-admin bindings, service account hygiene, audit checks, and safe permission reviews.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "kubernetes rbac least privilege"
    ],
    "excerpt": "Overly broad Kubernetes RBAC turns one compromised pod into cluster-wide access; scoped Roles, careful bindings, and regular audits keep blast radius small.",
    "summaryPoints": [
      "Prefer namespace-scoped Roles over ClusterRoles, and grant specific verbs on specific resources instead of wildcards.",
      "Every workload should run under its own service account with only the permissions it truly needs, and unused token automounting should be disabled.",
      "Regularly audit bindings for cluster-admin, secret access, and escalation verbs such as bind, escalate, and impersonate."
    ],
    "sections": [
      {
        "heading": "How Kubernetes RBAC Works",
        "body": [
          "Kubernetes role-based access control answers one question: can this subject perform this verb on this resource? Subjects are users, groups, and service accounts. A Role grants permissions inside one namespace; a ClusterRole grants them cluster-wide or for cluster-scoped resources. RoleBindings and ClusterRoleBindings attach those roles to subjects. RBAC is purely additive — there are no deny rules — so every extra binding only widens access, and removing a permission means removing or narrowing the grant that provided it.",
          "The risk pattern is familiar. A team grants cluster-admin to make a deployment work, intending to tighten it later. Months pass, more workloads copy the pattern, and now a single compromised pod token can read every secret in every namespace, create privileged pods, or modify the very bindings that were supposed to constrain it. Least privilege is mostly about resisting that first shortcut."
        ]
      },
      {
        "heading": "Write Scoped Roles With Specific Verbs",
        "body": [
          "Start from what the workload actually does. An application that reads its own ConfigMap and lists pods in its namespace needs exactly that, in that namespace, and nothing else. Avoid wildcard verbs and resources, because * quietly includes future resources and dangerous verbs you did not intend to grant.",
          "Where a workload needs only one named object, resourceNames can narrow get and update access further, though it does not work for list or watch. Test permissions with kubectl auth can-i using the service account identity before and after changes, so tightening is verified rather than assumed."
        ]
      },
      {
        "heading": "Service Account Hygiene",
        "body": [
          "Give each workload its own service account instead of sharing the namespace default account. Shared accounts make permissions accumulate: every new need adds a grant that every pod in the namespace inherits. Disable automatic token mounting for pods that never call the Kubernetes API, which is most application pods; a token that does not exist in the container cannot be stolen from it. Where a pod does need API access, use projected tokens with a short expiry and a specific audience rather than legacy long-lived secret tokens.",
          "Also be careful with the permissions that enable escalation. The verbs bind, escalate, and impersonate, plus write access to rolebindings, service accounts, or pods with privileged settings, can let a subject grant itself far more than it started with. Creating pods is itself powerful, because a pod can mount secrets and service account tokens from its namespace. Treat these grants like admin access and review them individually."
        ]
      },
      {
        "heading": "Audit What Exists Today",
        "body": [
          "Most clusters accumulate bindings nobody remembers creating. List ClusterRoleBindings and look for cluster-admin subjects, check who can read secrets in production namespaces, and find bindings to the default service account or to broad groups such as system:authenticated. Tools such as kubectl-who-can, rbac-lookup, or policy engines can speed this up, but even plain kubectl get clusterrolebindings -o wide reveals the worst offenders.",
          "Example:\n# Who holds cluster-admin?\nkubectl get clusterrolebindings -o json | \\\n  jq -r '.items[] | select(.roleRef.name==\"cluster-admin\") | .metadata.name'\n\n# Can this service account read secrets in production?\nkubectl auth can-i get secrets \\\n  --as=system:serviceaccount:production:my-app -n production",
          "Repeat the audit on a schedule and after incidents or team changes. Pair it with admission policies that block new cluster-admin bindings or wildcard roles outside an allowlist, so the cleaned-up state does not quietly regress."
        ]
      },
      {
        "heading": "Human Access and Break-Glass",
        "body": [
          "Human users should authenticate through your identity provider with group claims mapped to scoped roles — view access in most namespaces, edit access only where their team operates. Keep a documented break-glass path for genuine emergencies, with strong authentication and alerting when it is used, rather than giving everyone permanent admin just in case. Log API server audit events so permission changes and secret reads are visible after the fact.",
          "Before you ship a cluster change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your RBAC bindings and service account setup."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "yaml",
      "before": "// Before: apply the checks described in this guide",
      "after": "apiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: app-reader\n  namespace: production\nrules:\n  - apiGroups: [\"\"]\n    resources: [\"configmaps\"]\n    verbs: [\"get\", \"list\", \"watch\"]\n  - apiGroups: [\"\"]\n    resources: [\"pods\"]\n    verbs: [\"get\", \"list\"]\n    resourceNames: []  # omit to allow all pods in this namespace\n---\napiVersion: v1\nkind: ServiceAccount\nmetadata:\n  name: my-app\n  namespace: production\nautomountServiceAccountToken: false\n---\napiVersion: rbac.authorization.k8s.io/v1\nkind: RoleBinding\nmetadata:\n  name: my-app-reader\n  namespace: production\nsubjects:\n  - kind: ServiceAccount\n    name: my-app\n    namespace: production\nroleRef:\n  kind: Role\n  name: app-reader\n  apiGroup: rbac.authorization.k8s.io",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Why is cluster-admin so dangerous for workloads?",
        "a": "Cluster-admin can read all secrets, modify RBAC itself, and create privileged pods in any namespace, so one compromised pod token can become full cluster compromise."
      },
      {
        "q": "2. Should every pod have a Kubernetes API token?",
        "a": "No. Most application pods never call the Kubernetes API. Disable token automounting for them, and give API access only to workloads that genuinely need it, with scoped roles."
      },
      {
        "q": "3. How often should RBAC be audited?",
        "a": "Audit after team or architecture changes and on a regular schedule, checking for cluster-admin bindings, secret access, wildcard rules, and stale service accounts."
      }
    ]
  },
  {
    "slug": "cloud-iam-privilege-escalation-prevention",
    "title": "Cloud IAM Privilege Escalation: How to Prevent It",
    "metaTitle": "Cloud IAM Privilege Escalation Prevention | CheckMyApk",
    "metaDescription": "Prevent cloud IAM privilege escalation by removing dangerous permissions, using permission boundaries, SCPs, access analysis, and continuous monitoring.",
    "category": "Cloud & BaaS",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "cloud iam privilege escalation prevention"
    ],
    "excerpt": "A low-privilege cloud identity with the wrong IAM permissions can grant itself admin; boundaries, guardrails, and access analysis close those paths.",
    "summaryPoints": [
      "Privilege escalation usually comes from permissions that modify identities or policies, such as iam:AttachUserPolicy, iam:PassRole combined with compute creation, or sts:AssumeRole on powerful roles.",
      "Permission boundaries and organization policies cap the maximum permissions any identity can obtain, even if a policy is attached by mistake.",
      "Continuous access analysis and alerting on policy changes catch escalation paths before or as they are used."
    ],
    "sections": [
      {
        "heading": "What Privilege Escalation Looks Like in the Cloud",
        "body": [
          "In traditional systems, escalation meant exploiting a bug to gain root. In cloud IAM, escalation is often a feature working as designed: an identity holds a permission that lets it change its own or another identity's permissions. A developer role that can attach policies to users can attach an administrator policy to itself. A CI role that can pass a powerful role to a new compute instance, and launch that instance, can then act with the powerful role's permissions. Nothing was hacked; the permissions simply composed into admin.",
          "This is why reviewing IAM by looking at single policies in isolation fails. Each grant may look reasonable — deploy functions, manage a bucket, update a role for a service — while the combination forms a path to full control. Prevention means knowing the dangerous permissions, capping maximum privilege with guardrails, and continuously analysing who can reach what."
        ]
      },
      {
        "heading": "Know the Dangerous Permissions",
        "body": [
          "In AWS, well-known escalation permissions include iam:CreatePolicyVersion and iam:SetDefaultPolicyVersion (rewrite an existing policy), iam:AttachUserPolicy, iam:AttachRolePolicy, and iam:PutUserPolicy (grant new permissions directly), iam:CreateAccessKey for another user, iam:UpdateAssumeRolePolicy (change who can assume a role), and iam:PassRole combined with services such as EC2, Lambda, or CloudFormation that run code with the passed role. Similar patterns exist in other clouds: Azure role assignment write permissions, and Google Cloud iam.serviceAccounts.actAs combined with compute creation, are classic examples.",
          "The practical rule is that identity-modifying permissions belong to a small number of administrators and automation roles, never to general developer or application roles. Application workloads almost never need to modify IAM at all. If a deployment pipeline creates roles, scope it to specific role name prefixes and require a permission boundary on every role it creates."
        ]
      },
      {
        "heading": "Cap Privilege With Boundaries and Guardrails",
        "body": [
          "Permission boundaries set the maximum permissions an identity can ever have, regardless of attached policies. If a boundary excludes IAM modification and organization-level actions, even attaching an administrator policy does not produce those permissions. Service control policies at the organization level provide a similar ceiling for whole accounts, which is where guardrails such as \"deny disabling CloudTrail\" or \"deny leaving the organization\" belong.",
          "Used as a permission boundary, this policy means roles created for the application can never exceed those actions. Note that a boundary grants nothing by itself; the identity still needs an identity policy allowing the action, and both must allow it. That intersection is exactly what makes boundaries effective as a ceiling."
        ]
      },
      {
        "heading": "Analyse Access Continuously",
        "body": [
          "Use access analysis tooling to find external access, unused permissions, and escalation paths. AWS IAM Access Analyzer can flag policies granting public or cross-account access and generate least-privilege policies from actual usage. Equivalent capabilities exist in other clouds, and open-source graph tools can model who can assume or modify whom. Review findings as part of routine operations, not only during audits, because new roles and policies appear daily in active accounts.",
          "Remove unused permissions aggressively. A permission unused for ninety days is rarely needed tomorrow, and every standing permission is available to an attacker who compromises that identity. Prefer short-lived credentials everywhere — SSO for humans, OIDC federation for CI, instance roles for workloads — so stolen credentials expire quickly and there are no static keys to copy."
        ]
      },
      {
        "heading": "Monitor and Respond",
        "body": [
          "Alert on high-risk API calls: policy attachment, role trust changes, access key creation, and boundary removal. Send cloud audit logs to an account that workload administrators cannot modify, so an attacker who escalates cannot erase the evidence. Test your detection by performing a harmless policy change in a sandbox account and confirming the alert fires and reaches a human.",
          "Finally, separate accounts or projects by environment and sensitivity. Escalation inside a development account should not yield production data. Account boundaries remain one of the strongest blast-radius controls available, stronger than any single policy.",
          "Before you ship a cloud change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your IAM policies, boundaries, and access analysis reports."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "json",
      "before": "// Before: apply the checks described in this guide",
      "after": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"AllowAppWork\",\n      \"Effect\": \"Allow\",\n      \"Action\": [\n        \"s3:GetObject\",\n        \"s3:PutObject\",\n        \"dynamodb:GetItem\",\n        \"dynamodb:PutItem\"\n      ],\n      \"Resource\": \"*\"\n    },\n    {\n      \"Sid\": \"DenyIdentityChanges\",\n      \"Effect\": \"Deny\",\n      \"Action\": [\n        \"iam:*\",\n        \"organizations:*\",\n        \"account:*\"\n      ],\n      \"Resource\": \"*\"\n    }\n  ]\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Which IAM permissions most often enable privilege escalation?",
        "a": "Permissions that modify identities or policies — attaching policies, creating policy versions, updating role trust, creating access keys for others — and iam:PassRole combined with launching compute."
      },
      {
        "q": "2. What does a permission boundary actually do?",
        "a": "It caps the maximum permissions an identity can have. Actions must be allowed by both the identity policy and the boundary, so an over-broad attached policy cannot exceed the boundary."
      },
      {
        "q": "3. How do I find escalation paths in an existing account?",
        "a": "Use access analysis tools to review external and unused access, graph who can assume or modify each role, and alert on identity-changing API calls in audit logs."
      }
    ]
  },
  {
    "slug": "backup-encryption-ransomware-recovery-testing",
    "title": "Backup Encryption and Ransomware Recovery Testing",
    "metaTitle": "Backup Encryption and Ransomware Recovery | CheckMyApk",
    "metaDescription": "Encrypt backups, make them immutable and offline, protect keys separately, and test ransomware recovery restores regularly so recovery actually works.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "backup encryption ransomware recovery testing"
    ],
    "excerpt": "Encrypted, immutable, and regularly restore-tested backups are what turn a ransomware incident from a business-ending event into a recoverable one.",
    "summaryPoints": [
      "Backups must be encrypted in transit and at rest, with keys stored separately from the backup data and from production credentials.",
      "Immutability and an offline or logically air-gapped copy prevent ransomware from deleting or encrypting every restore point.",
      "A backup that has never been restored is a hope, not a plan; scheduled restore tests verify integrity, timing, and runbooks."
    ],
    "sections": [
      {
        "heading": "Why Backups Are a Ransomware Target",
        "body": [
          "Modern ransomware groups know that backups decide whether a victim pays. Before encrypting production systems, attackers commonly search for backup servers, snapshot schedules, and cloud storage, then delete or encrypt restore points first. If backups share the same credentials, network, and admin accounts as production, one compromised identity can destroy both. Backup security is therefore not only about confidentiality; it is about ensuring at least one clean, restorable copy survives an attacker who already controls part of your environment.",
          "Encryption plays two roles. It protects backup contents — which often include entire databases with personal and financial data — if backup media or storage is stolen or exposed. It also ensures that only holders of the keys can restore, which is why key management deserves as much attention as the backup job itself. An encrypted backup whose only key lived on the encrypted production server is not a recovery plan."
        ]
      },
      {
        "heading": "Encrypt Backups and Separate the Keys",
        "body": [
          "Encrypt in transit with TLS and at rest with strong, standard algorithms provided by your platform, such as AES-256 through a managed key service or your backup tool's built-in encryption. Avoid inventing your own cryptography. Store encryption keys or passphrases in a dedicated secret manager or offline location, under different credentials from both production and backup storage. Document who can access keys during an incident, including what happens if the usual administrator is unavailable.",
          "The example below shows a restic backup to S3-compatible storage. Restic encrypts repository data client-side with a password-derived key, so the storage provider sees only ciphertext. The password comes from a file with restricted permissions, sourced from a secret manager, and the storage credentials belong to a backup-only identity.",
          "Whatever tool you use, the pattern is the same: client-side or platform encryption, keys held separately, and integrity checks that detect silent corruption before you need the data."
        ]
      },
      {
        "heading": "Immutability and the 3-2-1 Rule",
        "body": [
          "Follow the 3-2-1 rule as a floor: three copies of data, on two different media or platforms, with one copy off-site or offline. For ransomware specifically, add immutability — retention lock or object lock that prevents deletion or modification for a defined period, even by administrators — and consider a logically air-gapped copy under a separate account with separate credentials and multi-factor authentication. Attackers cannot encrypt what their stolen credentials cannot reach or alter.",
          "Set retention with recovery scenarios in mind. Ransomware may dwell undetected for weeks, so keeping only a few days of backups risks restoring already-compromised data. Keep longer retention for at least some restore points, and protect the backup control plane itself: separate admin accounts, MFA, and alerting on retention changes, mass deletions, or disabled jobs."
        ]
      },
      {
        "heading": "Test Restores Like You Mean It",
        "body": [
          "Restore testing is where most backup strategies quietly fail. Jobs report success while excluding a critical directory, credentials expire, encryption passwords are lost, or a full restore takes three days when the business can tolerate four hours. Schedule real restore tests: recover a database or application into an isolated environment, verify the application starts and data is consistent, and time the whole process against your recovery time objective.",
          "Test the runbook, not just the technology. The person performing the test should follow the written procedure, using only the documented key locations and contacts. Record what was missing or unclear and fix the document. Rotate test scenarios — single file, full server, entire application stack — and include a scenario where production credentials are assumed compromised, so recovery uses the separate backup identity from the start."
        ]
      },
      {
        "heading": "Know Your Recovery Objectives",
        "body": [
          "Define recovery point and recovery time objectives per system: how much data loss is acceptable, and how quickly service must return. Those numbers drive backup frequency, retention, and spending far better than habit does. After any major architecture change, revisit whether backups still cover new data stores, object storage, SaaS exports, and configuration such as infrastructure code and secrets metadata.",
          "Before you ship an infrastructure change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your backup encryption, immutability settings, and latest restore test results."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Credentials for a backup-only identity, loaded from a secret manager.\nexport AWS_ACCESS_KEY_ID=\"$(cat /run/secrets/backup_access_key_id)\"\nexport AWS_SECRET_ACCESS_KEY=\"$(cat /run/secrets/backup_secret_access_key)\"\n\nrestic -r s3:s3.ap-south-1.amazonaws.com/company-backups-prod \\\n  --password-file /run/secrets/restic_password \\\n  backup /srv/app/data /etc/app\n\n# Verify repository integrity regularly.\nrestic -r s3:s3.ap-south-1.amazonaws.com/company-backups-prod \\\n  --password-file /run/secrets/restic_password \\\n  check --read-data-subset=5%",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Why encrypt backups if storage is already access-controlled?",
        "a": "Backups concentrate sensitive data and often travel to other systems or providers. Encryption protects contents if media or credentials are exposed, provided keys are stored separately."
      },
      {
        "q": "2. What makes a backup ransomware-resistant?",
        "a": "Immutability or object lock, an offline or separate-account copy, distinct credentials with MFA, and retention long enough to reach a clean restore point from before the intrusion."
      },
      {
        "q": "3. How often should restore tests happen?",
        "a": "Regularly and after major changes — at minimum quarterly for critical systems — restoring into an isolated environment and timing recovery against your stated objectives."
      }
    ]
  },
  {
    "slug": "xpath-injection-prevention-guide",
    "title": "XPath Injection Prevention: Parameterize Your Queries",
    "metaTitle": "XPath Injection Prevention Guide | CheckMyApk",
    "metaDescription": "Prevent XPath injection with parameterized XPath variables, safe APIs, input validation, least-privilege XML access, and tests for authentication bypass.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "xpath injection prevention guide"
    ],
    "excerpt": "XPath injection lets attackers rewrite XML queries to bypass logins and extract data; bound variables and safe APIs remove the injection point entirely.",
    "summaryPoints": [
      "XPath injection occurs when user input is concatenated into an XPath expression, letting attackers alter query logic, for example with ' or '1'='1.",
      "The reliable fix is parameterized XPath with bound variables, supported by most modern XML libraries, instead of string building.",
      "Input validation, least-privilege access to XML data, and negative tests provide defence in depth but do not replace parameterization."
    ],
    "sections": [
      {
        "heading": "How XPath Injection Works",
        "body": [
          "XPath is the query language used to select nodes in XML documents. Applications use it to look up users in an XML store, find configuration values, or extract fields from documents. The vulnerability appears when a developer builds an XPath expression by concatenating user input into a string. The input then stops being data and becomes query syntax, exactly as in SQL injection.",
          "Consider a login check that builds an expression from a submitted username and password. If an attacker submits a username containing a quote and boolean logic, the expression can be reshaped to match the first user node regardless of the password. Blind variants go further: by asking true-or-false questions about node contents, character by character, an attacker can extract data from the XML document even when responses show only success or failure. XML stores often hold credentials, configuration, or personal records, so the impact can be severe."
        ]
      },
      {
        "heading": "The Vulnerable Pattern",
        "body": [
          "The following Java example shows the dangerous construction. The username and password are inserted directly into the expression, so quotes inside them break out of the string literal.",
          "With a username such as ' or '1'='1, the predicate becomes true for user nodes, and authentication can be bypassed. Escaping quotes by hand is fragile: XPath string literals have no standard escape mechanism, and ad-hoc replacements break on edge cases and different library behaviours."
        ]
      },
      {
        "heading": "Parameterize With Bound Variables",
        "body": [
          "XPath 1.0 itself does not define host-language variables, but most libraries let you bind variables that the expression references as $username. The value is passed separately and can never change the structure of the query. In Java, this is done with a custom XPathVariableResolver. The expression stays constant; only the bound values change.",
          "Example:\n// SAFE: fixed expression, values bound as variables.\nString expr = \"//user[name=$username and password=$password]\";\n\nMap<String, String> vars = Map.of(\n    \"username\", username,\n    \"password\", password\n);\n\nXPath xpath = XPathFactory.newInstance().newXPath();\nxpath.setXPathVariableResolver(qname -> vars.get(qname.getLocalPart()));\n\nNode user = (Node) xpath.evaluate(expr, document, XPathConstants.NODE);",
          "Equivalent support exists elsewhere: .NET allows variables through XsltArgumentList and custom contexts, Python's lxml accepts keyword arguments as XPath variables, and Saxon supports external variables for XPath 2.0 and 3.1. In lxml, for example, tree.xpath(\"//user[name=$u]\", u=username) binds the value safely. Prefer these mechanisms wherever available, and treat any code that formats input into an expression as a finding during review."
        ]
      },
      {
        "heading": "When Parameterization Is Unavailable",
        "body": [
          "Some older or minimal XPath engines offer no variable binding. In that case, avoid building expressions from input at all: select a fixed node set with a constant expression, then compare values in application code where string comparison is safe. If dynamic structure is truly required — for example, choosing among a few known element names — map user choice through a strict allowlist to constant expression fragments, never inserting raw input.",
          "Input validation still helps as a second layer. Usernames with a known format can be checked against a tight pattern, and unexpected characters rejected early. But validation must not be the only defence, because legitimate data may contain quotes or special characters, and a missed case reopens the hole. Parameterization handles all values correctly, including awkward ones."
        ]
      },
      {
        "heading": "Defence in Depth Around XML Data",
        "body": [
          "Reduce what an injection could reach. Do not store plaintext passwords in XML; store salted password hashes, ideally in a proper identity store, and compare hashes in code rather than embedding password checks in queries. Run XML processing with the least file and network access possible, disable external entities to prevent XXE alongside injection, and keep XML parsers updated. Error responses should not reveal expression details or node contents, since verbose errors make blind extraction much easier.",
          "Add negative tests to your suite: authentication attempts with quote-laden usernames, boolean payloads, and comment-like sequences must fail, and lookups for values containing legitimate apostrophes must still work. Those two directions together prove the fix handles both attack and real data.",
          "Before you ship an XML-processing change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your XPath usage and parser configuration."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "java",
      "before": "// Before: apply the checks described in this guide",
      "after": "// VULNERABLE: user input becomes part of the XPath expression.\nString expr = \"//user[name='\" + username + \"' and password='\" + password + \"']\";\nXPath xpath = XPathFactory.newInstance().newXPath();\nNode user = (Node) xpath.evaluate(expr, document, XPathConstants.NODE);\nif (user != null) {\n    // Logged in -- possibly as the wrong user.\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is XPath injection similar to SQL injection?",
        "a": "Yes. In both cases user input concatenated into a query changes its logic. The fix is also similar: bind values as parameters instead of building query strings."
      },
      {
        "q": "2. Can I just escape quotes in user input?",
        "a": "Escaping is unreliable because XPath string literals lack a standard escape mechanism. Use bound variables, or compare values in application code after a constant query."
      },
      {
        "q": "3. Does input validation alone prevent XPath injection?",
        "a": "No. Validation is a useful extra layer, but legitimate values can contain special characters and missed cases remain exploitable. Parameterization is the primary fix."
      }
    ]
  },
  {
    "slug": "api-pagination-cursor-data-leak-prevention",
    "title": "API Pagination Cursor Security: Prevent Data Leaks",
    "metaTitle": "API Pagination Cursor Data Leak Prevention | CheckMyApk",
    "metaDescription": "Prevent API pagination data leaks with signed cursors, authorization filters, stable sorting, page size limits, and tests against cursor tampering attacks.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "api pagination cursor data leak prevention"
    ],
    "excerpt": "Pagination cursors that encode raw IDs or skip authorization checks can leak other users' records; signed cursors and scoped queries keep pages safe.",
    "summaryPoints": [
      "Every page request must re-apply authentication, authorization, and tenant filters; a cursor is a position marker, never a permission grant.",
      "Cursors should be opaque and integrity-protected, for example HMAC-signed, so clients cannot forge positions or enumerate other tenants' data.",
      "Stable sorting with a unique tie-breaker, page size limits, and tampering tests prevent skipped, duplicated, or leaked records."
    ],
    "sections": [
      {
        "heading": "How Pagination Leaks Data",
        "body": [
          "Cursor pagination is popular because it stays fast and consistent on large, changing datasets: the client sends back an opaque cursor marking where the last page ended, and the server returns the next slice. The security problems begin when the cursor quietly becomes a capability. If a cursor encodes a raw record ID or timestamp and the server trusts it without re-checking who is asking, an attacker can craft cursors pointing into other users' or other tenants' data and page through records they should never see.",
          "Related leaks are subtler. A list endpoint may correctly filter by owner on the first page but apply the cursor condition in a way that widens the query on later pages. Sorting by a non-unique field such as creation time can skip or repeat records, and error messages that distinguish \"cursor invalid\" from \"no more records\" can help enumeration. Pagination code deserves the same authorization discipline as any other data access path, because it is one."
        ]
      },
      {
        "heading": "Scope Every Query, Every Page",
        "body": [
          "The core rule: build the authorized query first, then apply the cursor within it. The owner or tenant filter must come from the authenticated session, never from a client-supplied parameter or from inside the cursor. If the cursor contains a tenant ID, ignore it for authorization decisions or verify it matches the session and reject mismatches.",
          "The Node.js example below signs cursors with an HMAC so clients cannot forge positions, scopes the query to the authenticated user, sorts by a unique pair of fields, and caps page size. The cursor payload holds only the last seen sort values; it grants nothing by itself.",
          "Note the details: parameterized SQL values, a tuple comparison on (created_at, id) so ordering is stable even when timestamps tie, fetching one extra row to detect the next page, and a hard maximum page size regardless of what the client requests."
        ]
      },
      {
        "heading": "Make Cursors Opaque and Tamper-Evident",
        "body": [
          "Base64 encoding alone is not protection; anyone can decode and modify it. Sign cursors with HMAC using a server-side secret, or encrypt them if the payload itself is sensitive, and verify before use. Include only the minimum position data. If filters or sort order are part of the request, bind them into the signed payload or reject cursors reused with different filters, so a cursor from one query cannot be replayed against another.",
          "Also decide cursor lifetime. Long-lived cursors are usually fine when authorization is rechecked, but signing-key rotation should be planned: accept the previous key for a transition window, then retire it. Return a generic error for malformed or forged cursors, without revealing which check failed."
        ]
      },
      {
        "heading": "Limits, Enumeration, and Abuse",
        "body": [
          "Cap page size and consider rate limits on list endpoints, because pagination is an efficient way to scrape an entire dataset one page at a time. Total-count fields deserve thought too: exposing exact counts of other scopes, or counts that change with crafted filters, can leak information even when records themselves are protected. Where counts are not needed, omit them; cursor pagination works without them.",
          "Avoid sequential, guessable identifiers in responses where enumeration is a concern, and never let the cursor position substitute for object-level authorization on detail endpoints. A client that legitimately received an ID in a list must still pass the same ownership check when fetching that record directly."
        ]
      },
      {
        "heading": "Test the Tampering Cases",
        "body": [
          "Add tests that page through data as one user while presenting cursors issued to another, modify cursor payloads and signatures, reuse cursors across filters, request oversized limits, and page through records with identical timestamps. Each test should confirm that only authorized records appear, exactly once, in stable order. These cases are cheap to write and catch the precise bugs that cause pagination leaks in production.",
          "Before you ship an API change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your pagination authorization and cursor handling."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "import crypto from \"node:crypto\";\n\nconst CURSOR_SECRET = process.env.CURSOR_SECRET; // from secret manager\n\nfunction encodeCursor(payload) {\n  const body = Buffer.from(JSON.stringify(payload)).toString(\"base64url\");\n  const sig = crypto.createHmac(\"sha256\", CURSOR_SECRET).update(body).digest(\"base64url\");\n  return `${body}.${sig}`;\n}\n\nfunction decodeCursor(cursor) {\n  const [body, sig] = String(cursor).split(\".\");\n  if (!body || !sig) throw new Error(\"invalid cursor\");\n  const expected = crypto.createHmac(\"sha256\", CURSOR_SECRET).update(body).digest(\"base64url\");\n  const a = Buffer.from(sig);\n  const b = Buffer.from(expected);\n  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {\n    throw new Error(\"invalid cursor\");\n  }\n  return JSON.parse(Buffer.from(body, \"base64url\").toString());\n}\n\napp.get(\"/api/orders\", requireAuth, async (req, res) => {\n  const limit = Math.min(Math.max(parseInt(req.query.limit ?? \"20\", 10) || 20, 1), 100);\n  const params = [req.user.id]; // owner filter from session, never from client\n  let cursorClause = \"\";\n\n  if (req.query.cursor) {\n    const { createdAt, id } = decodeCursor(req.query.cursor);\n    params.push(createdAt, id);\n    cursorClause = \"AND (created_at, id) < ($2, $3)\";\n  }\n\n  const { rows } = await db.query(\n    `SELECT id, total, created_at FROM orders\n     WHERE owner_id = $1 ${cursorClause}\n     ORDER BY created_at DESC, id DESC\n     LIMIT ${limit + 1}`,\n    params\n  );\n\n  const hasMore = rows.length > limit;\n  const page = hasMore ? rows.slice(0, limit) : rows;\n  const last = page[page.length - 1];\n\n  res.json({\n    data: page,\n    nextCursor: hasMore\n      ? encodeCursor({ createdAt: last.created_at, id: last.id })\n      : null,\n  });\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is base64-encoding a cursor enough to secure it?",
        "a": "No. Base64 is reversible by anyone. Sign cursors with an HMAC or encrypt them, verify integrity on every request, and always re-apply authorization filters."
      },
      {
        "q": "2. Can a cursor from one user be used by another?",
        "a": "It must not grant access. Scope queries by the authenticated session on every page, so a borrowed or forged cursor can only position within the requester's own data."
      },
      {
        "q": "3. Why sort by two fields in cursor pagination?",
        "a": "A single non-unique field such as created_at can tie, causing skipped or duplicated records. Adding a unique tie-breaker like id makes ordering stable and pages exact."
      }
    ]
  }
];
