import type { BlogPost } from './blogPostsApk';

export const REPLACEMENTS45_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "trusted-types-dom-xss-prevention",
    "title": "Trusted Types: How to Prevent DOM XSS in Modern Frontends",
    "metaTitle": "Trusted Types for DOM XSS Prevention | CheckMyApk",
    "metaDescription": "Learn how Trusted Types block DOM XSS sinks, enforce CSP policies, sanitize HTML safely, and migrate frontend code without breaking user experience.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "trusted types dom xss prevention"
    ],
    "excerpt": "Trusted Types turn dangerous DOM sinks into checked entry points, forcing HTML, script URLs, and script code through explicit policies instead of raw strings.",
    "summaryPoints": [
      "DOM XSS happens when untrusted data reaches a browser sink such as innerHTML without proper handling.",
      "Trusted Types require typed values for those sinks, so plain strings are rejected when enforcement is enabled.",
      "A safe rollout combines a strict Content Security Policy, a small number of reviewed policies, sanitization where HTML is truly needed, and report-only testing before enforcement."
    ],
    "sections": [
      {
        "heading": "What DOM XSS Is and Why String Handling Fails",
        "body": [
          "DOM-based cross-site scripting, usually shortened to DOM XSS, occurs entirely in the browser. Data from a source such as location.hash, document.referrer, a message event, local storage, or an API response flows into a sink that interprets it as HTML or code. Classic sinks include element.innerHTML, document.write(), insertAdjacentHTML(), assigning a string to a script element's src, and passing a string to eval() or setTimeout(). If an attacker can control that data, the browser may create elements, event handlers, or script URLs that run in the page's origin, with access to whatever the page itself can access.",
          "The traditional defense is developer discipline: remember to escape or sanitize every value, every time, in every component. That works until a new feature, a third-party widget, or a rushed refactor introduces one raw assignment. Code review helps, but large frontends have many sinks, and a string gives no signal about whether it has already been made safe. Trusted Types address that structural weakness. Instead of trusting every call site to remember the rules, the browser itself refuses plain strings at protected sinks and demands a typed value produced by an approved policy."
        ]
      },
      {
        "heading": "How Trusted Types Work",
        "body": [
          "Trusted Types is a browser API, enforced through Content Security Policy. When a page sends a policy containing require-trusted-types-for 'script', assignments to DOM XSS sinks must use special objects: TrustedHTML for HTML sinks, TrustedScriptURL for script URLs, and TrustedScript for script code. Passing an ordinary string throws a TypeError instead of silently inserting markup. Those typed objects can only be created through policies registered with trustedTypes.createPolicy(), and the CSP trusted-types directive can restrict which policy names are allowed to exist.",
          "This changes the security question from \"did every developer sanitize correctly?\" to \"are the few policies in this application correct?\" A policy becomes a small, auditable choke point. One policy might sanitize rich text with a well-maintained sanitizer, another might build script URLs only from an allowlist of paths, and most features should avoid HTML sinks altogether by using textContent, DOM creation methods, or framework rendering that treats values as text. Fewer policies mean fewer places where a mistake can reopen the hole, and policy creation can be limited so that unexpected code, including a compromised dependency, cannot simply mint its own permissive policy."
        ]
      },
      {
        "heading": "A Correct Policy Example",
        "body": [
          "The example below creates one named policy for sanitized HTML and uses it at the sink. It relies on DOMPurify, a widely used HTML sanitizer, and asks it to return a Trusted Type. The important detail is that untrusted input never reaches innerHTML directly; it passes through the policy, and the browser verifies the type of the resulting value.",
          "In production, deliver the CSP as an HTTP response header rather than a meta element where possible, because headers can also carry reporting directives and apply more consistently. Keep the sanitizer updated, configure it for the exact tags and attributes your product needs, and test it against payloads that use event-handler attributes, javascript: URLs, SVG and MathML edge cases, and malformed markup. A policy that returns its input unchanged, sometimes called a pass-through or identity policy, defeats the entire mechanism and should be treated as a security bug during review."
        ]
      },
      {
        "heading": "Rolling Out Without Breaking the Application",
        "body": [
          "Start in report-only mode. Send Content-Security-Policy-Report-Only with require-trusted-types-for 'script' and a reporting endpoint, then exercise the application in browsers that support Trusted Types. Violations will show you where raw strings reach sinks, including code inside libraries. Fix those call sites by switching to textContent, safe DOM APIs, framework bindings, or a reviewed policy. Some frameworks and component libraries already support Trusted Types or avoid dangerous sinks internally, but older plugins, rich-text editors, analytics snippets, and advertising code are common sources of violations.",
          "Be careful with a default policy. A default policy automatically converts strings at sinks, which can make migration easier, but a permissive default policy can quietly sanitize nothing and hide unsafe flows. If you use one during migration, make it sanitize strictly, log its use, and plan to remove it. Also remember browser support: Trusted Types is supported in Chromium-based browsers, while other engines have historically lagged, so keep your existing sanitization and CSP defenses rather than treating Trusted Types as the only layer. The API strengthens enforcement where available; it does not replace output encoding, a restrictive CSP for scripts, or server-side validation."
        ]
      },
      {
        "heading": "Limits and Common Mistakes",
        "body": [
          "Trusted Types focus on DOM sinks. They do not stop server-side reflected or stored XSS where the server itself writes unescaped data into the initial HTML document, and they do not fix SQL injection, broken access control, or unsafe postMessage origin checks. If a policy sanitizes incorrectly, allows dangerous tags, or builds script URLs from user input without an allowlist, the typed value is trusted but still unsafe. Treat policy code like authentication code: small, reviewed, tested, and changed rarely.",
          "Another mistake is creating policies in many components with slightly different rules. Centralize policy creation, name policies clearly, and allowlist only those names in CSP. Add automated tests that attempt known XSS payloads through each policy and confirm the rendered result contains no executable markup. Finally, monitor violation reports after enforcement, because a new dependency or feature can reintroduce a sink. Used this way, Trusted Types provide a strong, browser-enforced backstop that makes DOM XSS much harder to introduce by accident.",
          "Before you ship a frontend change, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own code review and browser testing."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "html",
      "before": "// Before: apply the checks described in this guide",
      "after": "<meta http-equiv=\"Content-Security-Policy\"\n      content=\"require-trusted-types-for 'script'; trusted-types app-html;\">\n\n<script src=\"/vendor/purify.min.js\"></script>\n<script>\n  const htmlPolicy = trustedTypes.createPolicy('app-html', {\n    createHTML(input) {\n      return DOMPurify.sanitize(input, { RETURN_TRUSTED_TYPE: true });\n    }\n  });\n\n  function renderComment(commentHtml, container) {\n    // Safe path: the value is a TrustedHTML created by the policy.\n    container.innerHTML = htmlPolicy.createHTML(commentHtml);\n  }\n\n  function renderName(userName, element) {\n    // Preferred path for plain text: no HTML parsing at all.\n    element.textContent = userName;\n  }\n</script>",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Does Trusted Types stop every kind of XSS?",
        "a": "No. It is designed for DOM XSS sinks in the browser. Server-rendered XSS, unsafe templates, and other injection flaws still need correct output encoding, sanitization, and a restrictive Content Security Policy."
      },
      {
        "q": "2. Can I keep using innerHTML with Trusted Types?",
        "a": "Yes, but the value assigned must be a TrustedHTML object created by an allowed policy, ideally after strict sanitization. For plain text, textContent is simpler and safer because the browser never parses it as markup."
      },
      {
        "q": "3. What should I do if a third-party script breaks under enforcement?",
        "a": "Run report-only mode first, identify the exact sink and library, then update, replace, isolate, or remove that script. Avoid creating a permissive default policy just to silence violations, because that removes the protection you are trying to add."
      }
    ]
  },
  {
    "slug": "saml-sso-security-assertion-validation",
    "title": "SAML SSO Security: Assertion Validation and Signature Wrapping",
    "metaTitle": "SAML SSO Security and Assertion Validation | CheckMyApk",
    "metaDescription": "Secure SAML SSO with strict assertion validation, signature checks, audience and expiry controls, and defenses against XML signature wrapping attacks.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "saml sso security assertion validation"
    ],
    "excerpt": "SAML single sign-on is only as strong as its assertion validation. Strict signature, audience, recipient, expiry, and request-correlation checks prevent forged or replayed logins.",
    "summaryPoints": [
      "A SAML assertion is a signed statement about a user, and the service provider must verify it before creating a session.",
      "Signature wrapping attacks exploit applications that verify one XML element but read identity data from another.",
      "Use a maintained SAML library in strict mode, validate every condition in the assertion, and protect keys, metadata, and RelayState."
    ],
    "sections": [
      {
        "heading": "How SAML Login Works",
        "body": [
          "Security Assertion Markup Language, or SAML, lets an identity provider (IdP) authenticate a user and send a signed assertion to a service provider (SP), which is your application. In the common Web Browser SSO flow, the user visits the SP, is redirected to the IdP with an authentication request, signs in there, and the browser posts a SAML response back to the SP's Assertion Consumer Service URL. That response contains an assertion stating who the user is, when authentication happened, and under what conditions the statement may be used.",
          "The security of the whole flow depends on the SP validating that response correctly. The browser is an untrusted courier: an attacker can view, modify, replay, or fabricate the posted XML. If the SP accepts an assertion without checking its signature and conditions, anyone who can craft XML may be able to log in as another user, including an administrator. SAML is a mature standard, but its XML signature and condition rules are intricate, which is why hand-rolled parsers and partial validation have repeatedly caused authentication bypasses."
        ]
      },
      {
        "heading": "What Must Be Validated in Every Assertion",
        "body": [
          "First, verify the XML signature using the IdP certificate obtained through trusted metadata, not a certificate supplied inside the message itself. Decide explicitly whether you require a signed response, a signed assertion, or both, and enforce that requirement. Many deployments require the assertion to be signed, because the assertion carries the identity. Use strong algorithms such as RSA-SHA256 or better, reject deprecated SHA-1 signatures, and confirm the signature covers the exact element you later read.",
          "Second, validate the conditions. The Issuer must match the expected IdP entity ID. The AudienceRestriction must contain your SP entity ID, so an assertion issued for another application cannot be replayed against yours. The SubjectConfirmationData recipient must match your Assertion Consumer Service URL, its NotOnOrAfter time must still be valid, and InResponseTo must match an authentication request you actually sent, unless you deliberately support unsolicited IdP-initiated login and understand the added risk. Check Conditions NotBefore and NotOnOrAfter with only a small clock-skew allowance, validate the response Destination, and confirm the status is success before trusting any attribute.",
          "Third, protect the surrounding flow. RelayState should be an unguessable, server-side-bound value or a strictly allowlisted path, never an open redirect target taken from the request. Assertion IDs should be remembered until expiry to reduce replay within the validity window. XML parsing must disable document type definitions and external entities to prevent XXE, and size limits should reject absurdly large messages before expensive canonicalization and signature work."
        ]
      },
      {
        "heading": "XML Signature Wrapping Explained",
        "body": [
          "XML Signature Wrapping, often shortened to XSW, is the classic SAML attack. The attacker takes a valid signed assertion, often their own, and moves it inside a wrapper element, then inserts a second, unsigned assertion containing the victim's identity. The signature still verifies, because the original signed element is present somewhere in the document. A vulnerable SP then searches the XML for the first Assertion or the first NameID and reads the attacker's forged element instead of the signed one. Authentication succeeds as the victim even though the forged data was never signed.",
          "Related variants duplicate element IDs, hide the signed assertion inside extensions or comments, place the forged assertion before the signed one, or exploit differences between the signature library and the application's XPath queries. The defense is binding: the code must extract identity only from the exact node whose signature was verified, resolved through the signature reference, and must reject documents with duplicate IDs, unexpected assertions, or structures the library does not fully understand. This is extremely difficult to get right with ad-hoc XML handling, which is why a maintained, security-reviewed SAML library in strict mode is the correct foundation."
        ]
      },
      {
        "heading": "A Strict Configuration Example",
        "body": [
          "The example below uses the OneLogin python3-saml toolkit with strict mode enabled and signed assertions and messages required. Adapt entity IDs, URLs, and certificates to your IdP metadata, and keep private keys in a secrets manager rather than in source code.",
          "Notice what the code does not do: it never parses the raw XML itself to find a NameID. Identity comes from the library after validation. Passing the expected request ID lets the library correlate the response with the request your SP issued. In a real application, also map attributes to local accounts carefully, decide whether just-in-time provisioning is allowed, and never let an IdP attribute silently grant administrator rights without an explicit, reviewed mapping rule."
        ]
      },
      {
        "heading": "Operations, Testing, and Hardening",
        "body": [
          "Treat IdP metadata and certificates as security configuration. Fetch metadata over HTTPS from the IdP or exchange it through a verified channel, monitor certificate expiry, and rehearse rotation before the old certificate lapses. If multiple IdPs are supported, keep their configurations separate so an assertion from a lower-trust IdP cannot satisfy a higher-trust tenant. Log validation failures with the reason, issuer, and assertion ID, but do not log full assertions containing personal data or session material.",
          "Test negative cases, not only successful login. Send an unsigned assertion, an assertion signed with the wrong key, an expired assertion, a wrong audience, a wrong recipient, a replayed response, and a signature-wrapping document with two assertions, and confirm every one is rejected. Keep the SAML library and its XML dependencies updated, because parser and signature flaws are patched there first. Finally, protect the session created after SSO with secure, HttpOnly, SameSite cookies and appropriate session lifetimes; strong SAML validation does not help if the resulting session cookie can be stolen or fixed by an attacker.",
          "Before you launch or change SSO, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings together with dedicated SAML negative testing."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "python",
      "before": "// Before: apply the checks described in this guide",
      "after": "from onelogin.saml2.auth import OneLogin_Saml2_Auth\n\nsettings = {\n    \"strict\": True,\n    \"debug\": False,\n    \"sp\": {\n        \"entityId\": \"https://app.example.com/saml/metadata\",\n        \"assertionConsumerService\": {\n            \"url\": \"https://app.example.com/saml/acs\",\n            \"binding\": \"urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST\",\n        },\n        \"NameIDFormat\": \"urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress\",\n    },\n    \"idp\": {\n        \"entityId\": \"https://idp.example.com/metadata\",\n        \"singleSignOnService\": {\n            \"url\": \"https://idp.example.com/sso\",\n            \"binding\": \"urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect\",\n        },\n        \"x509cert\": IDP_CERTIFICATE_FROM_TRUSTED_METADATA,\n    },\n    \"security\": {\n        \"wantAssertionsSigned\": True,\n        \"wantMessagesSigned\": True,\n        \"signatureAlgorithm\": \"http://www.w3.org/2001/04/xmldsig-more#rsa-sha256\",\n        \"digestAlgorithm\": \"http://www.w3.org/2001/04/xmlenc#sha256\",\n        \"rejectDeprecatedAlgorithm\": True,\n    },\n}\n\nauth = OneLogin_Saml2_Auth(request_data, settings)\nauth.process_response(request_id=expected_request_id)\nerrors = auth.get_errors()\n\nif errors or not auth.is_authenticated():\n    raise PermissionError(\"SAML response validation failed\")\n\nuser_id = auth.get_nameid()\nattributes = auth.get_attributes()",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Is it enough to check that the SAML response is signed?",
        "a": "Not by itself. You must also confirm the signature covers the assertion you read, and validate issuer, audience, recipient, destination, expiry, and request correlation. A signed response containing an unsigned or substituted assertion must be rejected if your policy requires signed assertions."
      },
      {
        "q": "2. What is XML signature wrapping in simple terms?",
        "a": "The attacker hides a genuinely signed assertion inside the document so signature verification passes, then adds a forged assertion that a careless application reads for the user's identity. The fix is to read identity only from the exact element whose signature was verified."
      },
      {
        "q": "3. Should I write my own SAML validation code?",
        "a": "Avoid it. XML canonicalization, signature references, and condition handling have many edge cases. Use a maintained SAML library in strict mode, configure it from trusted metadata, and test rejection cases as thoroughly as successful logins."
      }
    ]
  },
  {
    "slug": "nginx-security-hardening-reverse-proxy",
    "title": "Nginx Security Hardening Behind a Reverse Proxy",
    "metaTitle": "Nginx Security Hardening for Reverse Proxy | CheckMyApk",
    "metaDescription": "Harden Nginx as a reverse proxy with TLS, security headers, rate limits, trusted forwarded headers, upstream isolation, and safe configuration practices.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "nginx security hardening reverse proxy"
    ],
    "excerpt": "A hardened Nginx reverse proxy terminates TLS safely, overwrites untrusted forwarded headers, limits abuse, hides version details, and keeps the upstream application unreachable from the internet.",
    "summaryPoints": [
      "Nginx should be the only public entry point, with the application upstream bound to localhost or a private network.",
      "Correct TLS settings, security headers, request limits, and trusted-proxy handling reduce common web attacks and spoofing.",
      "Configuration changes need testing, staged reloads, monitoring, and regular updates, because a proxy cannot fix flaws inside the application itself."
    ],
    "sections": [
      {
        "heading": "Know Your Proxy Topology First",
        "body": [
          "Nginx is commonly deployed as a reverse proxy in front of an application server such as Node.js, Django, Rails, or a Java service. It terminates TLS, serves static files, compresses responses, rate-limits abusive clients, and forwards dynamic requests to the upstream. Sometimes Nginx itself sits behind another layer, such as a cloud load balancer or a content delivery network. Hardening starts with drawing that topology honestly: which component faces the internet, which one terminates TLS, which IP addresses are trusted, and how the real client address is passed along.",
          "The most important boundary is that the upstream application should not be reachable directly from the internet. Bind it to 127.0.0.1 or a private interface, and enforce the same rule with firewall or security-group rules. If attackers can bypass Nginx and talk to the application port directly, they also bypass its TLS policy, rate limits, request-size limits, and header rules, and they may be able to spoof headers the application believes came from the proxy. The application should likewise trust forwarded headers only when the request actually arrived through Nginx."
        ]
      },
      {
        "heading": "TLS and Security Headers",
        "body": [
          "Serve the site over HTTPS with TLS 1.2 and TLS 1.3, modern ciphers, and a certificate from a trusted authority, and redirect plain HTTP to HTTPS. Enable HTTP Strict Transport Security only on HTTPS responses and only when you are certain every subdomain in scope is ready if you use includeSubDomains. Add X-Content-Type-Options: nosniff, a Referrer-Policy such as strict-origin-when-cross-origin, and clickjacking protection through the CSP frame-ancestors directive or X-Frame-Options where appropriate. A Content Security Policy should be designed for your application rather than copied blindly, because an overly strict policy can break scripts while a permissive one adds little protection.",
          "Remember an Nginx quirk: add_header directives are inherited from the enclosing block only if the current block defines no add_header of its own. A location block with one extra header can therefore silently drop your security headers. Define headers consistently, test the real response with a tool such as curl -I, and repeat the check for error pages, API routes, and static-file locations. Also set server_tokens off; so error pages and the Server header do not advertise the exact Nginx version, while understanding that hiding a version is hygiene, not a substitute for patching."
        ]
      },
      {
        "heading": "Forwarded Headers and Client IP Spoofing",
        "body": [
          "Applications often need the original client IP and scheme for logging, rate limiting, redirects, and secure-cookie decisions. Nginx passes these with X-Forwarded-For, X-Forwarded-Proto, and X-Forwarded-Host, but those headers are just text. If Nginx is the edge server, it must overwrite client-supplied values rather than append to them blindly; otherwise a visitor can send a fake X-Forwarded-For and appear to come from any address, defeating IP allowlists and polluting audit logs. Setting the header to $remote_addr at the edge is the safe default.",
          "If Nginx sits behind a trusted load balancer, the picture reverses: the balancer's forwarded header carries the real client address, and Nginx should use the real IP module with set_real_ip_from listing only the balancer's addresses or ranges, plus real_ip_header X-Forwarded-For;. Never trust forwarded headers from arbitrary sources. The same discipline applies to the Host header: define explicit server_name values, reject or default-handle unknown hosts, and pass a known host value to the upstream so password-reset links and absolute URLs cannot be poisoned by a forged host."
        ]
      },
      {
        "heading": "A Hardened Configuration Example",
        "body": [
          "The example below shows an HTTPS reverse proxy with request limits, conservative timeouts, overwritten forwarded headers, and blocked access to hidden files. Rate-limit zones must be declared in the http context, so that part belongs in your main Nginx configuration rather than inside the server block.",
          "Adjust body size, timeouts, and rate limits to your real traffic so legitimate uploads and slow clients are not broken. Note that ssl_prefer_server_ciphers off; is a common modern recommendation when TLS 1.3 is enabled, letting clients choose among strong ciphers; whichever setting you choose, test the result with an external TLS scanner and confirm weak protocols are refused."
        ]
      },
      {
        "heading": "Abuse Controls, Logging, and Maintenance",
        "body": [
          "Rate limiting is most valuable on expensive or sensitive endpoints such as login, password reset, search, and file upload. Combine per-IP limits with application-level account lockout or CAPTCHA decisions, because distributed attacks come from many addresses. Limit concurrent connections, cap request body and header sizes, and set timeouts that slow-loris style clients cannot hold open indefinitely. If you add a web application firewall or ModSecurity rules, tune them in detection mode first and keep them updated; a noisy ruleset that operators disable protects nothing.",
          "Run Nginx workers as an unprivileged user, keep TLS private keys readable only by root, and store configuration in version control with review for changes. Always run nginx -t before reloading, reload gracefully rather than restarting under load, and monitor error logs, upstream response times, 5xx rates, and certificate expiry. Logs should capture enough detail for incident response, including the real client IP and request ID, but must not record passwords, session cookies, authorization headers, or reset tokens. Finally, patch Nginx, OpenSSL, and the operating system on a schedule. A reverse proxy reduces exposure and enforces consistent policy at the edge, but it cannot repair SQL injection, broken authorization, or XSS inside the application behind it.",
          "Before you expose a new service, you can scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings along with your Nginx configuration and TLS test results."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "nginx",
      "before": "// Before: apply the checks described in this guide",
      "after": "# In the http context:\n# limit_req_zone $binary_remote_addr zone=login:10m rate=10r/m;\n# limit_conn_zone $binary_remote_addr zone=perip:10m;\n\nserver_tokens off;\n\nserver {\n    listen 443 ssl;\n    http2 on;\n    server_name app.example.com;\n\n    ssl_certificate     /etc/nginx/tls/app.example.com.crt;\n    ssl_certificate_key /etc/nginx/tls/app.example.com.key;\n    ssl_protocols TLSv1.2 TLSv1.3;\n    ssl_prefer_server_ciphers off;\n\n    client_max_body_size 10m;\n    client_header_timeout 10s;\n    client_body_timeout 30s;\n    send_timeout 30s;\n\n    add_header Strict-Transport-Security \"max-age=31536000\" always;\n    add_header X-Content-Type-Options \"nosniff\" always;\n    add_header Referrer-Policy \"strict-origin-when-cross-origin\" always;\n    add_header X-Frame-Options \"SAMEORIGIN\" always;\n\n    location / {\n        proxy_pass http://127.0.0.1:8080;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $remote_addr;\n        proxy_set_header X-Forwarded-Proto $scheme;\n        proxy_set_header Connection \"\";\n        proxy_hide_header X-Powered-By;\n        proxy_connect_timeout 5s;\n        proxy_read_timeout 30s;\n    }\n\n    location = /login {\n        limit_req zone=login burst=5 nodelay;\n        limit_conn perip 20;\n        proxy_pass http://127.0.0.1:8080;\n        proxy_set_header Host $host;\n        proxy_set_header X-Forwarded-For $remote_addr;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n\n    location ~ /\\.(?!well-known) {\n        deny all;\n        access_log off;\n        log_not_found off;\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Should the application server be reachable directly from the internet?",
        "a": "No. Bind the upstream to localhost or a private network and enforce that with firewall rules, so all public traffic passes through Nginx and its TLS, header, and rate-limit policies."
      },
      {
        "q": "2. Why is X-Forwarded-For dangerous if configured incorrectly?",
        "a": "Any client can send that header with a fake value. If Nginx or the application trusts it without overwriting it at the edge or restricting trust to a known load balancer, attackers can spoof their IP address and bypass IP-based controls."
      },
      {
        "q": "3. Does hiding the Nginx version make the server secure?",
        "a": "No. server_tokens off; only reduces casual fingerprinting. Real protection comes from patching, strong TLS, correct proxy trust, request limits, secure headers, monitoring, and fixing vulnerabilities in the application itself."
      }
    ]
  },
  {
    "slug": "android-tapjacking-overlay-attack-prevention",
    "title": "Android Tapjacking and Overlay Attack Prevention: A Practical Guide for Developers",
    "metaTitle": "Android Tapjacking & Overlay Attack Prevention Guide | CheckMyApk",
    "metaDescription": "Prevent Android tapjacking with filterTouchesWhenObscured, hide overlay windows on Android 12+, and protect login, payment and permission screens.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "7 min read",
    "keywords": [
      "android tapjacking prevention"
    ],
    "excerpt": "Tapjacking tricks users into tapping something they cannot really see. Learn how to filter obscured touches, hide overlay windows on Android 12 and later, and harden login, payment and permission screens.",
    "summaryPoints": [
      "Tapjacking and overlay attacks use another app's window drawn over your app to mislead the user or hijack a tap meant for a sensitive action.",
      "Set filterTouchesWhenObscured on sensitive views, and on Android 12 (API 31) and later also hide non-system overlay windows over sensitive activities.",
      "Test with a real overlay app, check partial-obscuring cases, and never rely on a single control for high-risk flows such as payments or account recovery."
    ],
    "sections": [
      {
        "heading": "What tapjacking and overlay attacks actually are",
        "body": [
          "Tapjacking is a user-interface redress attack on Android. A malicious or deceptive app draws a window over your app, either fully transparent, partly transparent, or styled to look like something harmless, while your real screen sits underneath. The user thinks they are tapping a game button, closing an advertisement, or confirming a harmless prompt. In reality, the tap lands on a control in your app, such as \"Allow\", \"Pay\", \"Transfer\", \"Delete account\", or a permission-related action. A related overlay attack does not need to steal the tap itself: it can cover part of your screen with a fake login form, a fake warning, or misleading text so that the user enters credentials into the wrong place or agrees to something they did not understand.",
          "Android restricts this behaviour much more than it used to. Drawing over other apps requires the special \"Display over other apps\" access, backed by the SYSTEM_ALERT_WINDOW permission, and since Android 8.0 (API 26) ordinary apps use the TYPE_APPLICATION_OVERLAY window type. Android 12 also blocks certain untrusted touches that pass through another app's window. Those platform changes help, but they do not remove the developer's responsibility. Users can still grant overlay access to an app that later misuses it, accessibility and device-management contexts create other sensitive paths, and older devices remain in use. If your app handles money, identity, health data, admin actions, or account recovery, you should assume an overlay may be present at the worst possible moment and design the sensitive screen to fail safely."
        ]
      },
      {
        "heading": "Start by identifying your sensitive screens",
        "body": [
          "Do not apply heavy restrictions blindly to every screen, because legitimate overlays exist: chat heads, screen recorders, accessibility tools, password managers, and floating controls can be part of a user's normal setup. Instead, list the screens and controls where a misleading tap causes real harm. Typical examples are login and one-time-code entry, payment confirmation, adding a payee, changing a password or email address, granting a dangerous permission, approving a transaction, deleting data, disabling two-factor authentication, and confirming a subscription purchase. For each one, ask a simple question: if the user could not see the true label, amount, recipient, or consequence, would this tap still be safe? If the answer is no, that control needs overlay protection and, for the highest-risk actions, an extra confirmation step that restates the key details in plain language.",
          "This inventory also helps with testing and code review. Reviewers can check that every listed screen uses the same protection helper instead of relying on each developer to remember a one-off attribute. A small shared base activity or a utility function for sensitive windows is usually easier to audit than scattered settings across dozens of layouts. Keep the list updated when new features ship; overlay protection is often missed on a newly added \"confirm\" dialog rather than on the main screen everyone remembered."
        ]
      },
      {
        "heading": "Filter touches when a view is obscured",
        "body": [
          "Android's classic defence is filterTouchesWhenObscured. When it is set to true on a view, Android drops touch events for that view when another visible window obscures it. You can set it in XML with android:filterTouchesWhenObscured=\"true\" or in code with setFilterTouchesWhenObscured(true). Apply it to the actual sensitive control, such as the confirm button, and consider applying it to the root view of a sensitive dialog so the whole interaction is protected. It is opt-in, so a button without the attribute does not get this protection just because the rest of the screen looks secure.",
          "For custom handling, you can override onFilterTouchEventForSecurity in a view, or inspect MotionEvent flags such as FLAG_WINDOW_IS_OBSCURED and, on newer Android versions, FLAG_WINDOW_IS_PARTIALLY_OBSCURED. Detection is useful when you want to show a clear message such as \"Another app is covering this screen, so this action is paused\" instead of silently ignoring the tap. Silent failure can confuse users and generate support tickets; a short explanation helps a genuine user close the overlay and continue. Do not, however, treat detection alone as protection. If you detect an obscured window but still process the tap, you have only added logging to an unsafe action. The safe default for a sensitive control is to reject the touch and ask the user to retry when the screen is fully visible.",
          "One limit deserves attention: filtering is strongest when the sensitive view itself is covered. An attacker may try to cover only the explanatory text while leaving the button uncovered, so the user sees a false description but taps a real button. That is why touch filtering should be combined with hiding overlays where the platform supports it, and with confirmation screens that repeat the amount, recipient, and consequence close to the final button."
        ]
      },
      {
        "heading": "Hide overlay windows on Android 12 and later",
        "body": [
          "Android 12 (API 31) added a stronger, window-level option. Declare the android.permission.HIDE_OVERLAY_WINDOWS permission in your manifest, then call window.setHideOverlayWindows(true) for the sensitive activity's window. While that window is shown, non-system overlay windows from other apps are hidden over it. This protects the whole activity rather than a single button, which makes it a good fit for login, payment, and account-recovery flows. It does not revoke another app's overlay permission, does not turn overlays off across the device, and does not necessarily hide system UI, the keyboard, or trusted system-managed windows. Describe it accurately in your own documentation so nobody assumes it is a device-wide kill switch.",
          "Apply the call to the window that actually displays the protected content. If the sensitive step is a separate activity, set it there. If it is a dialog with its own window, check that the dialog window is covered too, or move the confirmation into the protected activity. Test the flow with an overlay app running so you can see whether the overlay disappears on the sensitive screen and returns afterwards, and confirm that legitimate features such as autofill still behave sensibly.",
          "Here is a compact Kotlin example that combines both layers:"
        ]
      },
      {
        "heading": "Add confirmation and session safeguards around the tap",
        "body": [
          "Overlay defence works best as one layer among several. For a payment or a security-setting change, show a final confirmation that repeats the essential facts and requires a deliberate action, rather than completing the operation from a single tap on a crowded screen. Re-authentication, biometric confirmation, or a one-time code can be appropriate for the highest-risk changes, provided the prompt itself is a system prompt or a clearly protected screen. Server-side checks matter as well: verify the amount, recipient, and account state on the server, enforce sensible transaction limits and velocity checks, and send the user a notification for sensitive changes so an unexpected action is noticed quickly. None of these measures makes an app immune to every attack, and you should avoid claiming otherwise; together they reduce the chance that one misleading tap causes irreversible harm.",
          "Also review what your own app requests. If your app does not need to draw over other apps, do not request SYSTEM_ALERT_WINDOW. Every powerful permission you hold increases the damage if your app is compromised and increases the scrutiny your app receives during review. If you do need overlay access for a genuine feature, explain it clearly, request it only when the feature is used, and make sure your own overlay never covers security prompts or imitates system dialogs."
        ]
      },
      {
        "heading": "Test like an attacker, then like a normal user",
        "body": [
          "Build a small test overlay app, or use an existing developer tool, that draws a transparent or partly transparent window over your app with overlay access granted. Open each sensitive screen and try to tap the protected control through the overlay; the tap should be dropped or the overlay should be hidden on Android 12 and later. Test partial coverage too, including covering only the warning text, and test dialogs, bottom sheets, and permission-related flows, not just full-screen activities. Repeat on an older Android version if your minimum SDK allows it, because behaviour differs across versions.",
          "Then test as a normal user with legitimate overlays and accessibility services enabled. Check that error messages are understandable, that TalkBack users can still complete the flow, and that you have not blocked a password manager or autofill in a way that pushes users towards weaker habits. Record the results in your release checklist so the protection is retested when the sensitive screens change. Before release, scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings alongside your own overlay tests, permission review, and manual checks."
        ]
      },
      {
        "heading": "Common mistakes to avoid",
        "body": [
          "The most common mistake is protecting the login button but forgetting the \"confirm transfer\", \"disable two-factor authentication\", or \"delete account\" control added later. Another is assuming FLAG_SECURE solves overlays; it is mainly about screenshots and screen recording, not a substitute for filtering obscured touches or hiding overlay windows. Teams also sometimes show a warning when an overlay is detected but still allow the action after one more tap on the same obscured screen, which defeats the purpose. Finally, avoid vague user messages. Tell the user another app is covering the screen, tell them to close it, and let them retry safely. Clear behaviour protects users and reduces the chance they look for a workaround that bypasses your controls."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "// AndroidManifest.xml:\n// <uses-permission android:name=\"android.permission.HIDE_OVERLAY_WINDOWS\" />\n\nclass PaymentConfirmActivity : AppCompatActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContentView(R.layout.activity_payment_confirm)\n\n        // Android 12 (API 31)+: hide non-system overlays over this window.\n        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {\n            window.setHideOverlayWindows(true)\n        }\n\n        // All supported versions: drop taps that arrive while obscured.\n        findViewById<Button>(R.id.confirmPaymentButton)\n            .setFilterTouchesWhenObscured(true)\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Does filterTouchesWhenObscured stop every overlay attack?",
        "a": "No. It drops touches for a protected view when that view is obscured, which is an important layer, but an overlay might cover explanatory text while leaving a button visible. Combine it with hiding overlay windows on Android 12 and later, clear confirmations, and server-side checks for high-risk actions."
      },
      {
        "q": "2. Which screens should hide overlay windows on Android 12 and later?",
        "a": "Use setHideOverlayWindows(true) on screens where a misleading tap or fake prompt could cause real harm, such as login, one-time-code entry, payment confirmation, password or email changes, and account recovery. Applying it everywhere can break legitimate floating tools, so focus on sensitive flows and test the user experience."
      },
      {
        "q": "3. What should the user see when a tap is blocked?",
        "a": "Show a short, plain message explaining that another app is covering the screen and the action has been paused, and ask the user to close the overlay and try again. Do not process the sensitive action, and do not offer a \"continue anyway\" option on the same obscured screen."
      }
    ]
  },
  {
    "slug": "api-versioning-deprecated-endpoints-security",
    "title": "API Versioning and Deprecated Endpoints: How to Retire Old Versions Securely",
    "metaTitle": "API Versioning & Deprecated Endpoints Security Guide | CheckMyApk",
    "metaDescription": "Secure API versioning and retire deprecated endpoints safely with auth checks, rate limits, monitoring, sunset headers and a clear migration plan.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "7 min read",
    "keywords": [
      "api versioning security deprecated endpoints"
    ],
    "excerpt": "Old API versions quietly keep old bugs alive. Learn how to version an API clearly, monitor deprecated endpoints, warn clients with sunset headers, and shut old routes down without breaking or exposing your users.",
    "summaryPoints": [
      "Every deprecated endpoint that stays reachable keeps its old authentication, validation, and rate-limit weaknesses reachable too, even after the new version is fixed.",
      "Version deliberately, publish a deprecation and sunset timeline, send Deprecation and Sunset headers, and monitor which clients still call old routes.",
      "When the sunset date arrives, actually disable the old version, return a clear error, and verify with tests and scans that no forgotten route is still live."
    ],
    "sections": [
      {
        "heading": "Why deprecated endpoints become a security problem",
        "body": [
          "When a team ships API version 2, the work feels finished: the new endpoints have stronger authentication, tighter validation, better rate limits, and cleaner error handling. But if version 1 is still reachable on the same domain, an attacker does not care that it is labelled \"deprecated\" in your documentation. They will simply call the old route. Old versions often miss newer protections: a token check that was added later, an ownership check that prevents one user reading another user's records, a stricter file-size limit, or a fix for excessive data exposure in responses. Keeping them alive for compatibility therefore keeps those weaknesses alive as well, and the longer they run, the less anyone remembers exactly how they behave.",
          "The risk is not only old code. Deprecated endpoints are frequently excluded from monitoring, logging reviews, dependency updates, and security testing because everyone assumes they are about to be removed. Shared libraries get upgraded for the new version while the old path pins an older, vulnerable dependency. Test accounts and long-lived API keys created for the old version may never be rotated. A forgotten route can also bypass newer gateway rules if routing is configured per version and only the current version received the updated web application firewall or rate-limit policy. Treat deprecation as a security lifecycle, not just a documentation note: an endpoint is only retired when it no longer responds, its credentials no longer work, and you have verified that fact."
        ]
      },
      {
        "heading": "Choose a versioning approach and stick to it",
        "body": [
          "Pick one clear versioning strategy and apply it consistently, whether that is a version in the URL path such as /v2/orders, a version header, or a media type. URL path versioning is easy to route, log, rate-limit, and block at a gateway, which makes retirement simpler to enforce. Whatever you choose, avoid silent breaking changes inside an existing version: if a change alters required fields, authentication behaviour, response shape, or error codes in a way clients must adapt to, it belongs in a new version with a migration path. Additive changes, such as a new optional field, are usually safer within a version, but still document them.",
          "Keep a single inventory of versions and endpoints, ideally generated from your route definitions or API specification rather than maintained by hand. For each version, record its owner, launch date, deprecation date, sunset date, and the clients known to depend on it. This inventory is what lets you answer basic questions during an incident: is the vulnerable route still live, who calls it, and what breaks if we turn it off today? If nobody can answer those questions, the version is not being managed; it is just being left running."
        ]
      },
      {
        "heading": "Apply the same security baseline to every live version",
        "body": [
          "Until an old version is switched off, it must meet the same minimum security baseline as the current one. That means authentication on every endpoint that needs it, authorisation checks that verify the caller owns or may access the specific resource, input validation, output filtering so responses do not leak extra fields, transport encryption, sensible rate limits, and logging that records who called what without recording secrets. When you fix a serious flaw in the new version, explicitly check whether the same flaw exists in every older live version and patch or disable it there too. \"Fixed in v2\" is not a fix while v1 still serves the same data.",
          "Be careful with shared components. If both versions share a database, an old endpoint that skips a newer validation rule can write malformed or unauthorised data that the new version then trusts. If both versions accept the same API keys or tokens, revoking a leaked key must revoke it everywhere. Gateway rules, CORS settings, and security headers should be reviewed per version as well, because a permissive CORS policy left on an old route can expose responses to websites that the new version correctly blocks. A practical approach is a short baseline checklist applied to every live version at each release, so older routes are checked deliberately instead of by memory."
        ]
      },
      {
        "heading": "Announce deprecation early and signal it in responses",
        "body": [
          "Clients cannot migrate from a version they do not know is ending. Publish a deprecation notice with a clear timeline: when the version was deprecated, when it will stop working, what replaces it, and where the migration guide lives. Notify known integrators directly, not only through a changelog page, and give a realistic window based on how your clients release software; mobile apps in particular may need an app-store review cycle and time for users to update. For a serious security flaw, the timeline may need to be much shorter, and disabling the route quickly can be the right call even if it inconveniences some clients.",
          "Signal deprecation in the API responses themselves so automated clients and monitoring tools can detect it. The Deprecation response header indicates that a resource is deprecated, the Sunset header gives the date and time after which it is expected to become unavailable, and a Link header can point to deprecation documentation or a successor version. These headers do not enforce anything by themselves, but they make the deadline visible in logs and client tooling, and they give well-behaved integrators a machine-readable warning. Keep the dates consistent with your published timeline; a sunset header that keeps moving teaches clients to ignore it.",
          "The following Express example adds deprecation signalling to an old version and returns 410 Gone after the sunset date. Adapt the dates and documentation URL to your own API, and enforce the same rule at your gateway if you use one:"
        ]
      },
      {
        "heading": "Monitor old-version traffic and chase the remaining clients",
        "body": [
          "You cannot retire a version safely if you do not know who still uses it. Log the API version, endpoint, client identifier, and response status for every request, and build a simple report of active clients per version. Watch for traffic patterns that suggest abuse as well as legitimate use: credential-stuffing attempts against an old login endpoint, scraping through a route with weaker rate limits, or a sudden spike from unknown clients. Alert on old-version usage after the deprecation announcement so remaining integrators can be contacted directly with their own usage numbers, which is far more effective than a generic reminder.",
          "Use the data to make the sunset decision honestly. If a small number of clients still depend on the old version, offer a migration path, a test environment for the new version, and a named contact for questions. If the remaining traffic is mostly bots or unknown callers, that is evidence the route is exposed rather than needed. Either way, do not let \"someone might still use it\" keep a vulnerable version alive indefinitely. Set the date, communicate it, monitor progress, and hold the line unless there is a documented, time-limited exception approved by someone who understands the security risk."
        ]
      },
      {
        "heading": "Shut the old version down completely and verify it",
        "body": [
          "When the sunset date arrives, disable the old version properly. Remove or block its routes at the gateway and in the application, return a clear 410 Gone or an equivalent documented error for a reasonable period so clients get an understandable failure instead of a confusing one, and revoke credentials, tokens, and webhook secrets that only the old version used. Remove old-version code and its pinned dependencies from the deployable build where practical, so a future deployment cannot accidentally resurrect it. Update documentation, SDKs, status pages, and support macros so nobody is directed back to the retired version.",
          "Then verify. Add automated tests that assert the old routes no longer serve data, check that old credentials are rejected, and confirm gateway rules block the retired paths even if the application is redeployed. Review logs after shutdown for clients still calling the old version and for probing of the retired routes. Include retired versions in your periodic security checks, because routes have a habit of returning through a copied configuration file or a restored backup. Before release, scan 1 app or website free on checkmyapk.com (Free = 1 app or website) and review the findings together with your endpoint inventory, gateway rules, and manual tests of the retired routes."
        ]
      },
      {
        "heading": "Common mistakes to avoid",
        "body": [
          "The most common mistake is deprecating a version in documentation while leaving it fully functional with no monitoring and no shutdown date. Another is fixing a vulnerability only in the newest version and announcing the fix while the old version still exposes the same data. Teams also forget non-HTTP surfaces: old webhook receivers, background jobs, admin routes, and partner integrations can keep an old data path alive after the public endpoints close. Finally, avoid breaking clients without warning when there is no security emergency; a rushed, unannounced shutdown damages trust and can push integrators towards unsafe workarounds. A planned, communicated, and verified retirement protects both your users and your relationships with the developers who build on your API."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "const SUNSET = new Date(\"2026-12-31T23:59:59Z\");\n\nfunction deprecatedV1(req, res, next) {\n  res.set(\"Deprecation\", \"true\");\n  res.set(\"Sunset\", SUNSET.toUTCString()); // Thu, 31 Dec 2026 23:59:59 GMT\n  res.set(\n    \"Link\",\n    '</docs/api-migration-v2>; rel=\"deprecation\", </v2>; rel=\"successor-version\"'\n  );\n\n  if (Date.now() >= SUNSET.getTime()) {\n    return res.status(410).json({\n      error: \"api_version_sunset\",\n      message: \"API v1 is no longer available. Please migrate to v2.\",\n    });\n  }\n  return next();\n}\n\napp.use(\"/v1\", deprecatedV1, v1Router);",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. How long should a deprecated API version stay available?",
        "a": "Long enough for known clients to migrate, based on how they release software, but with a fixed sunset date announced in advance. If the old version has a serious security flaw, shorten the window or disable it sooner, because compatibility does not justify leaving a known weakness reachable."
      },
      {
        "q": "2. Do Deprecation and Sunset headers protect the old endpoint?",
        "a": "No. They warn clients and tooling that the endpoint is deprecated and when it will stop working, but they do not add authentication, validation, or rate limiting. Keep the full security baseline on every live version until it is actually switched off and verified."
      },
      {
        "q": "3. What should clients receive after the sunset date?",
        "a": "A clear, documented error such as 410 Gone with a message naming the retired version and pointing to the migration guide, rather than silently serving data or failing with an unrelated server error. Also revoke old-version-only credentials and confirm with tests and logs that the retired routes no longer return data."
      }
    ]
  }
];
