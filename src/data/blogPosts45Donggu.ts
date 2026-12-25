import type { BlogPost } from './blogPostsApk';

export const DONGU_45_EXTRA: BlogPost[] = [
{
  slug: 'third-party-scripts-risk-subresource-integrity',
  title: 'Third-Party Scripts Risk and Subresource Integrity: How to Reduce Supply Chain Exposure',
  metaTitle: 'Third-Party Scripts Risk and SRI Guide | CheckMyAPK',
  metaDescription: 'Learn how third-party scripts expand your attack surface, how Subresource Integrity works, and how to audit, pin, and monitor external JavaScript safely.',
  category: 'Web & API',
  owaspRef: 'OWASP Top 10 A08:2021 Software and Data Integrity Failures',
  publishedAt: '2026-12-25',
  readTime: '7 min read',
  keywords: ['third-party scripts', 'subresource integrity', 'SRI', 'supply chain security', 'content security policy', 'javascript security'],
  excerpt: 'Every external script you load runs with the same privileges as your own code. Subresource Integrity helps you verify that the file you expected is the file the browser actually received.',
  summaryPoints: [
    'A third-party script runs in your page origin and can read page content, change the DOM, and send data to external servers.',
    'Subresource Integrity lets the browser compare a cryptographic hash of a script or stylesheet against the value in your HTML and block the resource if it does not match.',
    'SRI works best with version pinning, a strict Content Security Policy, regular inventory reviews, and monitoring for unexpected changes.'
  ],
  sections: [
    {
      heading: 'Why third-party scripts deserve special attention',
      body: [
        'Modern websites rarely run only first-party code. Analytics tags, chat widgets, payment helpers, A/B testing tools, consent managers, and libraries loaded from a public CDN all add JavaScript that executes inside your page. Once that code runs, the browser treats it as part of your origin. It can read visible form fields that are not protected by other controls, observe user interactions, modify links and buttons, inject new elements, and make network requests. That power is useful when the vendor is trustworthy and the code is intact, but it also means a compromise at the vendor or at the CDN can become a compromise on every site that loads the same file.',
        'The risk is not limited to a dramatic breach at a large provider. Smaller risks add up over time. A tag added for a short campaign may stay on the site for years. A library may be loaded from an old URL that no longer receives updates. A marketing tool may quietly load additional scripts from domains that your team never reviewed. Each extra dependency increases the number of people, build systems, storage buckets, and update processes that can affect your users. Without an inventory, teams often cannot answer a simple question during an incident: which external scripts were present on the affected page, and who owned each one?',
        'A practical first step is to list every external script and stylesheet loaded by your important templates, including checkout, login, account, and admin pages. Record the full URL, the business owner, the purpose, whether the resource is version pinned, and whether it loads further resources. Remove anything that has no clear owner or no current value. For the resources that remain, decide whether they need to run on sensitive pages at all. A chat widget that is helpful on a marketing page may not belong on a password reset page, and an analytics tag should be reviewed carefully before it is allowed near payment or authentication flows.'
      ],
      bullets: [
        'Inventory external scripts by page template, owner, purpose, and version.',
        'Remove stale tags and keep sensitive pages as lean as possible.',
        'Treat every new vendor script as code that will run with your origin privileges.'
      ]
    },
    {
      heading: 'How Subresource Integrity works',
      body: [
        'Subresource Integrity, usually shortened to SRI, is a browser feature that checks whether a fetched script or stylesheet matches an expected cryptographic hash. You add an integrity attribute to the script or link element, and the value contains an algorithm name and a base64 encoded digest, for example sha384 followed by the hash. When the browser downloads the resource, it computes the digest of the received bytes and compares it with the value in your HTML. If the values match, the resource is applied or executed. If they do not match, the browser refuses to use the resource and reports an error in the console.',
        'SRI is most useful for static, version pinned files hosted on a CDN, such as a specific release of a library. It protects against a class of problems where the file at a known URL is changed unexpectedly, whether through a compromised CDN account, a mistaken deployment, or tampering in transit where transport security has failed. It does not prove that the original file was safe, and it does not review the behavior of the code. If you pin a hash for a malicious or vulnerable version, the browser will faithfully load that exact version. SRI is therefore an integrity control, not a substitute for choosing trustworthy dependencies and keeping them updated.',
        'Cross-origin resources also need the correct CORS setup for SRI to work as expected. In practice, you normally add crossorigin with a value of anonymous alongside the integrity attribute, and the CDN must return suitable Access-Control-Allow-Origin headers. If the headers are missing, the browser may block the resource. Test SRI changes in a staging environment and in real browsers before release, and monitor console errors after deployment. A broken integrity value can disable a feature completely, which is the safe failure mode for security but can still affect users if the script supports checkout or login.'
      ],
      bullets: [
        'Use sha384 or sha512 hashes generated from the exact file bytes you intend to load.',
        'Add crossorigin anonymous for cross-origin resources and confirm the CDN sends CORS headers.',
        'Remember that SRI verifies sameness, not safety, quality, or vendor trustworthiness.'
      ]
    },
    {
      heading: 'Pin versions and plan for updates',
      body: [
        'SRI and version pinning belong together. If a URL always returns the latest release, its hash will change whenever the vendor publishes an update, and your page will break until you update the integrity value. That breakage is a signal, not a nuisance to bypass by removing SRI. For libraries, link to an exact version, record why that version was chosen, and schedule reviews for security fixes and end of life notices. When you update, fetch the new file from the official source, review the release notes, generate a new hash, test the integration, and deploy the URL and hash together in the same change.',
        'Some vendor scripts are designed to change frequently and cannot be pinned in a meaningful way. Tag managers and some analytics or experimentation tools fall into this group. For those tools, SRI may not be practical, so use compensating controls. Limit which pages load the tool, restrict who can publish changes in the vendor console, require strong authentication for vendor accounts, review published containers or configurations, and use Content Security Policy to limit the domains that scripts can connect to or load from. If a vendor cannot explain how updates are controlled and audited, that is useful information for your risk decision.',
        'Self-hosting is another option for stable libraries. Serving the file from your own domain gives you control over caching, availability, and the exact bytes delivered, and it removes one external dependency from the page load path. Self-hosting does not remove the need to update the library or review its license and vulnerabilities. It simply moves the hosting responsibility to your team. Whether you self-host or use a CDN with SRI, keep the dependency list short, document the owner, and make updates a routine process instead of an emergency task that happens only after a public vulnerability announcement.'
      ],
      bullets: [
        'Pin exact versions for CDN libraries and update the URL and hash together.',
        'For frequently changing vendor tags, restrict pages, accounts, and allowed domains.',
        'Consider self-hosting stable libraries when your team can maintain them reliably.'
      ]
    },
    {
      heading: 'Combine SRI with CSP and ongoing monitoring',
      body: [
        'Content Security Policy, or CSP, complements SRI by telling the browser which sources are allowed for scripts, styles, images, frames, and network connections. A careful script-src directive can reduce the chance that an injected or unexpected script will run, and report-uri or report-to endpoints can tell you when the policy is violated. CSP needs testing because a strict policy can break legitimate features, especially when vendors load nested resources. Start with a report-only policy on important templates, review the reports, fix the inventory, and then enforce the policy when the allowed list is accurate and understood.',
        'Monitoring should continue after the first cleanup. New tags are added during campaigns, plugins inject scripts, and vendors change sub-processors or domains. A periodic scan of your public pages can highlight new external hosts, missing integrity attributes on pinned CDN files, mixed content, and scripts loaded over plain HTTP. Pair automated checks with a human review of purpose and ownership. Automation can tell you that a new domain appeared, but only your team can decide whether the business value justifies the added exposure on a given page.',
        'Start with your highest value pages, remove what you do not need, pin and add SRI to static CDN resources, and put the rest behind clear ownership and policy controls. Then run a free scan on CheckMyAPK to review your website from the outside; Free = 1 app or website. Use the findings as a checklist for follow-up work, verify each change in staging, and keep the inventory current as your site and vendors change over time.'
      ],
      bullets: [
        'Use CSP in report-only mode first, then enforce after reviewing violations.',
        'Rescan important pages regularly for new external hosts and missing SRI.',
        'Assign an owner to every remaining third-party script and review it on a schedule.'
      ]
    }
  ],
  codeDiff: {
    filename: 'index.html',
    language: 'html',
    before: '<script src="https://cdn.example.com/library-1.2.3.min.js"></script>\n<link rel="stylesheet" href="https://cdn.example.com/library-1.2.3.min.css">',
    after: '<script src="https://cdn.example.com/library-1.2.3.min.js"\n  integrity="sha384-REPLACE_WITH_HASH_FROM_OFFICIAL_RELEASE"\n  crossorigin="anonymous"></script>\n<link rel="stylesheet" href="https://cdn.example.com/library-1.2.3.min.css"\n  integrity="sha384-REPLACE_WITH_HASH_FROM_OFFICIAL_RELEASE"\n  crossorigin="anonymous">',
    verifyCommand: 'curl -s https://cdn.example.com/library-1.2.3.min.js | openssl dgst -sha384 -binary | openssl base64 -A'
  },
  faqs: [
    {
      q: 'Does Subresource Integrity stop a malicious third-party script?',
      a: 'SRI stops the browser from running a file whose bytes do not match the hash in your HTML. It does not judge whether the pinned file itself is safe, so you still need vendor review, version management, and least-privilege page placement.'
    },
    {
      q: 'Why did my script stop loading after I added SRI?',
      a: 'Common causes are a hash generated from a different version of the file, a URL that serves changing content, missing CORS headers from the CDN, or a missing crossorigin attribute. Regenerate the hash from the exact bytes, pin the version, and test in staging before release.'
    },
    {
      q: 'Can I use SRI with a tag manager or analytics script that updates often?',
      a: 'Often not in a practical way, because the file changes and the hash would break. For those tools, limit the pages where they load, control vendor account access, review published changes, and use Content Security Policy to restrict allowed domains.'
    }
  ]
},
{
  slug: 'iframe-sandbox-security',
  title: 'Iframe Sandbox Security: Embed Third-Party Content Without Giving Away Your Page',
  metaTitle: 'Iframe Sandbox Security Guide | CheckMyAPK',
  metaDescription: 'Learn how the iframe sandbox attribute, allow tokens, referrer policy, and CSP frame controls reduce risk when embedding third-party widgets and content.',
  category: 'Web & API',
  owaspRef: 'OWASP Top 10 A05:2021 Security Misconfiguration',
  publishedAt: '2026-12-25',
  readTime: '7 min read',
  keywords: ['iframe sandbox', 'iframe security', 'allow-scripts', 'allow-same-origin', 'content security policy', 'clickjacking'],
  excerpt: 'Iframes are useful for widgets, videos, maps, and embedded tools, but an unrestricted frame can navigate, script, and present content in ways your page never intended.',
  summaryPoints: [
    'The sandbox attribute applies a set of restrictions to framed content, and you then allow only the capabilities the embed truly needs.',
    'Combining allow-scripts with allow-same-origin for same-origin framed content can let the framed page remove its own sandbox, so that pairing needs extreme care.',
    'Use sandbox together with a specific src, referrerpolicy, loading controls, CSP frame-src, and protection against clickjacking on your own pages.'
  ],
  sections: [
    {
      heading: 'What an iframe can do without restrictions',
      body: [
        'An iframe embeds one HTML document inside another. That simple idea powers video players, maps, payment fields hosted by a provider, support widgets, document previews, and social embeds. The framed document may come from your own origin or from a third party. Browsers enforce the same-origin policy, so a cross-origin frame cannot directly read your page DOM. That boundary is important, but it is not the whole story. Framed content can still display misleading interface elements inside its rectangle, attempt to navigate the top level page in some situations, open popups, submit forms, autoplay media, request permissions, and use storage or network access according to browser rules.',
        'Risk grows when the embed source is user controlled or when a trusted widget loads further content that your team has not reviewed. A page that allows arbitrary iframe URLs can be used to display phishing content inside a trusted domain, to frame internal tools in unexpected ways, or to create confusing overlays around real buttons. Even with a reputable provider, an unrestricted embed may collect more referrer information than necessary or load heavy resources before the user interacts with the page. The goal is not to avoid iframes entirely. The goal is to grant each embed the minimum capability required for its job.',
        'Start by inventorying every iframe on your site, including frames injected by tag managers and plugins. For each one, record the source origin, the business purpose, the pages where it appears, and the features it needs. Many embeds need scripts to function, some need forms, and only a few need popups or top navigation. If an embed has no owner or no current purpose, remove it. If the source URL can be influenced by user input, validate it against an allowlist of schemes and hosts on the server side and never insert untrusted markup directly into the page.'
      ],
      bullets: [
        'Inventory iframes by source origin, owner, purpose, and page placement.',
        'Validate any user influenced embed URL against a strict allowlist.',
        'Remove stale widgets instead of trying to secure code you no longer need.'
      ]
    },
    {
      heading: 'How the sandbox attribute works',
      body: [
        'The sandbox attribute changes the default posture of an iframe from permissive to restricted. When sandbox is present with no tokens, the framed document is treated as an opaque origin, scripts are disabled, forms are blocked, popups are blocked, top level navigation is restricted, and several other capabilities are turned off. You then add specific tokens to allow only what is required. This allowlist approach is valuable because a future change in the framed content does not automatically receive new powers on your page. The embed may break if you omit a needed token, so test the real user journey rather than copying a token list from vendor documentation without review.',
        'Common tokens include allow-scripts for JavaScript execution, allow-forms for form submission, allow-popups for opening new windows, allow-modals for dialogs such as alert and print related flows, and allow-downloads in browsers that support it. Each token should map to a visible feature. If a video player needs scripts but never submits a form, do not add allow-forms. If a booking widget needs a popup for a provider checkout step, test whether allow-popups is enough and whether allow-popups-to-escape-sandbox is truly required, because that token lets the popup avoid inheriting the sandbox restrictions.',
        'Two tokens deserve special caution. The allow-same-origin token lets framed content keep its real origin instead of being treated as opaque, which affects storage access and same-origin checks. The allow-top-navigation token lets the frame navigate your whole page, which can be abused for phishing or unwanted redirects. Prefer allow-top-navigation-by-user-activation when top navigation is genuinely needed, so navigation requires a user gesture. For most third-party embeds, neither broad top navigation nor same-origin access should be granted by default. Add tokens one at a time, test, and document why each token is present so a later reviewer does not remove a needed control or keep an unnecessary one.'
      ],
      bullets: [
        'Start with an empty sandbox and add tokens only for tested features.',
        'Avoid allow-top-navigation unless the embed must redirect the whole page.',
        'Question allow-popups-to-escape-sandbox because popups then leave the sandbox.'
      ]
    },
    {
      heading: 'The allow-scripts and allow-same-origin trap',
      body: [
        'The most important sandbox warning concerns same-origin framed content. If you sandbox a page from your own origin and include both allow-scripts and allow-same-origin, the framed document can access the parent DOM because it is same-origin, find its own iframe element, remove the sandbox attribute, and reload itself without restrictions. In effect, the sandbox can be escaped by the very content it was meant to restrain. Browser documentation and security guidance call out this combination for good reason. It is especially dangerous when the framed same-origin content includes user generated HTML, uploaded files served from your domain, or any page where an attacker might influence markup or script.',
        'For untrusted or user generated content, serve it from a separate origin that has no session cookies or sensitive APIs, and sandbox it without allow-same-origin. A dedicated content domain is a common pattern for previews and attachments. Keep authentication cookies scoped carefully, avoid setting broad domain cookies that leak into the content origin, and make sure the content origin cannot call privileged endpoints with ambient credentials. Separation of origin plus sandboxing gives you two independent layers, so a mistake in one layer does not immediately expose the main application.',
        'Cross-origin vendor embeds are different because the same-origin policy already prevents direct DOM access to your page. Even there, allow-same-origin should not be added casually. It can affect whether the framed origin can use its own storage in the embedded context and may change behavior for login or consent flows. Test the embed with the smallest token set first. If the vendor says a token is required, ask which feature needs it and verify by removing the token in staging. Document the decision, because embed requirements change and yesterday necessary token may be unnecessary after a vendor update.'
      ],
      bullets: [
        'Never combine allow-scripts and allow-same-origin for untrusted same-origin content.',
        'Serve user generated previews from a separate origin without sensitive cookies.',
        'Make vendors justify each sandbox token with a concrete feature.'
      ]
    },
    {
      heading: 'Add CSP, referrer, and framing controls around the embed',
      body: [
        'Sandboxing controls what framed content can do, while Content Security Policy controls which origins your page may frame in the first place. The frame-src directive, with child-src as an older related directive in some contexts, lets you allowlist embed hosts and block unexpected frame sources. This is useful when a plugin or tag manager might inject a new widget. Roll CSP out in report-only mode first, review violations from real pages, and then enforce a policy that matches your inventory. Keep the allowlist specific to the hosts you use rather than allowing all HTTPS sources.',
        'You should also protect your own pages from being framed by others where that is not intended. The frame-ancestors CSP directive is the modern control for clickjacking defense, and X-Frame-Options remains a useful legacy header for older browsers. If your login, checkout, or account pages should never appear inside another site, say so explicitly with frame-ancestors none or a narrow allowlist for legitimate partners. Test partner integrations before enforcing, because a strict value will break approved embeds as reliably as it blocks hostile ones.',
        'Finally, tune the smaller attributes that shape privacy and performance. Use referrerpolicy to limit how much URL information is sent to the embed provider, title to describe the frame for assistive technology, and loading lazy for below the fold embeds that do not need to load immediately. Review permissions with the allow attribute for features such as camera, microphone, geolocation, and payment, granting them only to specific origins that need them. Then run a free scan on CheckMyAPK to review your website headers and embed posture from the outside; Free = 1 app or website. Treat the results as a checklist, verify fixes in staging, and repeat the review when vendors or templates change.'
      ],
      bullets: [
        'Use CSP frame-src to allowlist embed hosts and frame-ancestors to control who may frame you.',
        'Set referrerpolicy, title, and loading lazy where they fit the embed.',
        'Grant camera, microphone, geolocation, and payment permissions only when required.'
      ]
    }
  ],
  codeDiff: {
    filename: 'embed.html',
    language: 'html',
    before: '<iframe src="https://widget.example.com/embed/123"\n  width="640" height="360"></iframe>',
    after: '<iframe src="https://widget.example.com/embed/123"\n  title="Example widget"\n  width="640" height="360"\n  loading="lazy"\n  referrerpolicy="strict-origin-when-cross-origin"\n  sandbox="allow-scripts allow-forms"\n  allow="fullscreen"></iframe>',
    verifyCommand: 'curl -s https://your-site.example/page | grep -i iframe'
  },
  faqs: [
    {
      q: 'Is an empty sandbox attribute useful if the widget needs JavaScript?',
      a: 'An empty sandbox blocks scripts, so most interactive widgets will not work. Start empty to see the restricted baseline, then add allow-scripts and any other token that a tested feature truly needs, one at a time.'
    },
    {
      q: 'Why is allow-scripts with allow-same-origin dangerous?',
      a: 'For same-origin framed content, that combination can let the framed page reach the parent DOM, remove the sandbox attribute, and reload without restrictions. Avoid the pairing for untrusted content and prefer a separate content origin.'
    },
    {
      q: 'Does sandbox replace Content Security Policy?',
      a: 'No. Sandbox restricts capabilities inside a specific iframe, while CSP frame-src controls which origins may be framed and frame-ancestors controls who may frame your pages. Use both for defense in depth.'
    }
  ]
},
{
    slug: 'postmessage-origin-validation-guide',
    title: 'postMessage Origin Validation: Stop Cross-Origin Message Spoofing',
    metaTitle: 'postMessage Origin Validation Guide | CheckMyAPK',
    metaDescription: 'Learn how to validate event.origin, event.source and message shape for window.postMessage, avoid wildcard target origins, and test cross-origin message handlers safely.',
    category: 'Web & API',
    owaspRef: 'OWASP WSTG - Testing Web Messaging',
    publishedAt: '2026-12-25',
    readTime: '7 min read',
    keywords: ['postmessage origin validation', 'window.postmessage security', 'event.origin check', 'cross-origin messaging', 'web messaging security'],
    excerpt: 'window.postMessage is useful for iframes and popups, but a listener that trusts every sender can be driven by any site that frames or opens your page. Validate the origin, the source window and the message shape before acting.',
    summaryPoints: [
      'Check event.origin against an exact allowlist before reading or acting on event.data.',
      'Never send sensitive data with a wildcard target origin, and validate message type and fields as untrusted input.',
      'Test with a hostile test page from another origin, not only with the partner page you expect.'
    ],
    sections: [
      {
        heading: 'Why postMessage Needs Origin Checks',
        body: [
          'The window.postMessage API lets documents from different origins communicate in a controlled way. A payment widget in an iframe can tell the parent page that checkout finished, an embedded editor can send a height change, and a login popup can report success back to the window that opened it. This is a deliberate exception to the same-origin policy, so the safety of the feature depends entirely on checks written by the receiving page. The browser delivers the message and tells you where it came from, but it does not decide whether that sender should be trusted.',
          'Every message event carries three pieces of information that matter for security. The data property holds the payload, which is fully controlled by the sender. The origin property is a string such as https://payments.example.com that the browser fills in, so a sender cannot fake it in a normal browser. The source property is a reference to the window that sent the message. A secure handler uses origin and source to decide trust first, and only then looks at the payload. Reversing that order, or skipping it, is the root cause of most web messaging bugs.',
          'The risk is easy to underestimate because the feature looks harmless during development. The team tests with the real partner iframe, messages arrive as expected, and the handler ships. But any website can embed your page in an iframe unless framing is blocked, and any website can open your page in a popup and keep a reference to that window. If your listener performs an action such as changing account settings, confirming a transaction, storing a token or rendering HTML based on message data, an attacker page can send the same message shape and trigger that action in the browser of a signed-in visitor.'
        ]
      },
      {
        heading: 'How Attackers Abuse Weak Listeners',
        body: [
          'The classic failure is a listener that reads event.data and acts without checking event.origin at all. An attacker page frames the target page, waits for it to load, and posts a crafted message such as an instruction to change an email address, approve a request or navigate to a chosen URL. Because the target page runs with the victim session, the resulting request carries the victim cookies. Whether the attack succeeds end to end depends on what the handler does and on other defenses such as CSRF tokens, but the message channel itself becomes an unauthenticated remote control for page behavior.',
          'A second failure mode is a loose origin check. Code that tests whether the origin string contains a trusted substring, ends with a trusted domain without a dot boundary, or starts with a trusted prefix can be bypassed with lookalike domains. An origin of https://example.com.attacker.test contains the trusted text, and https://evilexample.com ends with the trusted text, yet neither is the trusted site. Regular expressions have the same problem when dots are left unescaped or anchors are missing. Exact string comparison against a short allowlist avoids this entire class of mistake and is easier to review.',
          'Sending messages carelessly is the mirror problem. When code calls postMessage with a wildcard target origin, the browser delivers the payload to whatever document currently occupies the target window. If that window navigated to an attacker page, or was framed by one, sensitive values such as session identifiers, reset links or personal data can leak to the wrong origin. The fix is to pass the exact expected origin as the targetOrigin argument so the browser itself refuses delivery to any other origin. Wildcards are acceptable only for data that is genuinely public and harmless if read by anyone.'
        ],
        bullets: [
          'No origin check: any framing or opener page can drive the handler.',
          'Substring or suffix checks: lookalike domains can pass a loose test.',
          'Wildcard target origin: payloads can be delivered to an unexpected document.',
          'Trusted payload fields: attacker controlled values reach HTML, URLs or API calls unchecked.'
        ]
      },
      {
        heading: 'Validate Origin, Source and Message Shape',
        body: [
          'Start with an exact allowlist of origins that are permitted to talk to the handler. Keep the list small, use full scheme and host values, and treat each environment separately so a staging origin is never trusted in production by accident. Compare event.origin with strict equality against the list and return immediately when there is no match. Do this before reading payload fields, before logging sensitive values and before any state change. If several partner origins are legitimate, list each one explicitly rather than inventing a pattern, because explicit lists make code review and later audits much simpler.',
          'Where the expected sender is a specific iframe or popup, also compare event.source with the contentWindow of that frame or with the window reference returned when the popup was opened. Origin checks prove which site sent the message, while source checks prove which window sent it, which matters when the same partner origin appears in more than one frame with different roles. For replies, send to event.source with event.origin as the target origin only after the origin has passed the allowlist, so the response cannot be redirected to a different document that later occupies the window.',
          'Finally, treat the payload as untrusted input even from an allowed origin, because a partner page can have its own cross-site scripting bug or a compromised script. Check that the message is an object, that its type field is one of a small set of known values, and that each field has the expected type and length before use. Never insert message data into the page with innerHTML, never navigate to a URL taken from a message without validating it against allowed destinations, and never let a message alone authorize a sensitive server action. The server should still enforce authentication, authorization and CSRF defenses on every request the handler triggers.'
        ],
        bullets: [
          'Allowlist exact origins with scheme and host, compared with strict equality.',
          'Check event.source when a specific frame or popup is expected.',
          'Validate message type and every field type, length and allowed value.',
          'Reply with an explicit target origin, never a wildcard for sensitive data.',
          'Keep server side authorization and CSRF checks on actions triggered by messages.'
        ]
      },
      {
        heading: 'Test and Roll Out Safely',
        body: [
          'Testing should include a hostile sender, not only the happy path. Create a simple test page on a different origin that frames the target page and posts the same message shapes the real partner sends, including messages that request sensitive actions. The handler should ignore every one of them. Then repeat the test with lookalike origins in a local setup to confirm that substring and suffix tricks fail. Also test the sending side by navigating the receiving window to another origin and confirming that messages with an explicit target origin are not delivered there.',
          'Rollout deserves care when partners are involved, because tightening a handler can break integrations that relied on loose behavior. Inventory every message listener in the codebase, record which origins each one legitimately serves, and add logging for rejected origins during a short observation period so unexpected but legitimate senders are visible before enforcement. Logging should record the rejected origin and message type, not full payloads, which may contain personal data. Once the allowlist is confirmed, enforce it everywhere and remove temporary permissive fallbacks rather than leaving them as a silent bypass.',
          'Origin validation is a small amount of code with an outsized effect, because it converts an open channel into an explicit contract between known sites. Pair it with framing controls such as a Content Security Policy frame-ancestors directive where embedding is not needed, and review listeners again whenever a new partner, subdomain or environment is added. Run a free scan on CheckMyAPK to review your public website surface; Free = 1 app or website.'
        ],
        bullets: [
          'Send forged messages from a different origin and confirm they are ignored.',
          'Test lookalike origins against the allowlist before release.',
          'Log rejected origins and message types, not full payloads.',
          'Remove permissive fallbacks after the observation period ends.'
        ]
      }
    ],
    codeDiff: {
      filename: 'message-handler.ts',
      language: 'typescript',
      before: 'window.addEventListener("message", (event) => {\n  if (event.data.action === "set-email") {\n    updateEmail(event.data.email);\n  }\n});',
      after: 'const allowedOrigins = ["https://app.example.com"];\nwindow.addEventListener("message", (event) => {\n  if (!allowedOrigins.includes(event.origin)) return;\n  const data = event.data;\n  if (!data || data.action !== "set-email") return;\n  if (typeof data.email !== "string" || data.email.length > 254) return;\n  updateEmail(data.email);\n});',
      verifyCommand: 'grep -Rn "addEventListener(\\"message\\"" src/ && npm run test -- message-handler'
    },
    faqs: [
      {
        q: 'Can an attacker fake event.origin in a browser?',
        a: 'No. The browser sets event.origin based on the document that sent the message, and page script cannot override it. That is why an exact allowlist check on event.origin is a reliable first gate, as long as the comparison itself is strict.'
      },
      {
        q: 'Is checking the origin enough on its own?',
        a: 'It is the essential first check, but payload validation still matters. An allowed partner page could be compromised or contain a scripting bug, so validate message type and fields, and keep server side authorization and CSRF defenses on any action the handler triggers.'
      },
      {
        q: 'When is a wildcard target origin acceptable?',
        a: 'Only when the payload is public and harmless if any site reads it, such as a generic resize notice with no identifiers. For tokens, account data or action confirmations, always pass the exact expected origin as the targetOrigin argument.'
      }
    ]
  },
{
    slug: 'browser-fingerprinting-privacy-protection',
    title: 'Browser Fingerprinting Privacy: What Your Website Collects and How to Reduce It',
    metaTitle: 'Browser Fingerprinting Privacy Guide | CheckMyAPK',
    metaDescription: 'Browser fingerprinting can identify visitors without cookies. Learn which signals create risk, how to audit third party scripts, and how to collect less data.',
    category: 'Web & API',
    owaspRef: 'OWASP Privacy Risks: Browser Fingerprinting',
    publishedAt: '2026-12-25',
    readTime: '8 min read',
    keywords: ['browser fingerprinting privacy', 'device fingerprinting website', 'canvas fingerprinting', 'reduce browser fingerprinting', 'website tracking privacy'],
    excerpt: 'Deleting cookies does not always stop tracking. A combination of browser and device signals can form a fingerprint that recognises a returning visitor, so every script on your pages needs a clear purpose.',
    summaryPoints: [
      'Fingerprinting combines signals such as screen size, language, time zone, fonts and graphics behaviour into a value that can be stable across visits.',
      'Third party analytics, advertising, chat and fraud scripts may collect more signals than your team expects, even when your own code collects very little.',
      'Reduce risk with data minimisation, consent where required, strict script control, short retention and a rule that fingerprints never act as authentication.',
    ],
    sections: [
      {
        heading: 'How browser fingerprinting works without a cookie',
        body: [
          'A browser exposes many small details so that websites can render correctly and adapt to the device. JavaScript can usually read the user agent, language list, time zone, screen dimensions, colour depth, touch support, hardware concurrency and, in some browsers, an approximate device memory value. None of these details is unique on its own, because millions of people share the same phone model or laptop screen. The privacy issue appears when many details are combined. A rare screen size plus an unusual language order, time zone and font set can narrow a visitor down to a very small group.',
          'Some techniques measure how the device performs a task rather than asking for a setting directly. Canvas fingerprinting draws text or shapes and reads the resulting pixels, which can vary with graphics hardware, drivers, operating system and installed fonts. WebGL can expose renderer information in some environments, and audio processing can produce small differences between systems. These measurements do not reveal a name or password, and they are not perfect identifiers. They create a probabilistic signal that may remain similar after cookies are cleared, which is why fingerprinting deserves more scrutiny than ordinary first party analytics.',
          'It is important to describe the risk accurately. A fingerprint is not a guaranteed identity, and browser updates, a new monitor, a virtual private network, privacy settings or a different browser can change the result. Collisions also happen when many similar devices produce the same values. For fraud prevention, that signal can still be useful as one risk input among many. For marketing or cross site tracking, the same signal can become invasive because the visitor may have rejected cookies, cleared storage and reasonably expected the tracking to stop.',
        ],
        bullets: [
          'Passive signals include user agent, language, time zone, screen size and platform details sent or exposed during normal browsing.',
          'Active signals are measured with JavaScript through canvas, WebGL, audio, fonts and other browser features.',
          'A fingerprint is a probability signal, not proof of identity and never a replacement for a login session.',
        ],
      },
      {
        heading: 'Where fingerprinting usually enters a real website',
        body: [
          'Most teams do not write a fingerprinting library themselves. The capability often arrives inside a third party tag added for analytics, advertising attribution, bot detection, live chat, A/B testing, error reporting or payment fraud checks. A tag manager can make this harder to see because marketing or support teams may add scripts without a code review. The script then runs with the same page privileges as your own JavaScript, can read many browser signals, and may send the result to a vendor endpoint. Your privacy notice can become inaccurate even though your application code did not change.',
          'Start an audit by listing every script origin loaded on representative pages, including login, checkout, account recovery and pages shown to children or other sensitive audiences. For each script, record the business purpose, the data fields sent, the vendor retention period, whether data is shared across customers, and whether collection begins before consent. Browser developer tools, a content security policy report and vendor documentation can help, but documentation alone is not evidence. Inspect network requests in a clean browser profile and compare the payloads with the stated purpose.',
          'Pay special attention to respawning and identifier recovery. A serious red flag is a script that recreates a deleted identifier from a fingerprint, local storage, IndexedDB, cache validators or another storage location. That behaviour undermines a clear user choice to delete site data. Another red flag is collecting a detailed fingerprint on pages where the feature does not need it, such as a static help article. Fraud controls may justify stronger signals during account creation or payment, but that justification does not automatically extend to every page and every visitor.',
        ],
      },
      {
        heading: 'Practical ways to reduce fingerprinting risk',
        body: [
          'The strongest control is data minimisation. Decide which decision each signal supports, then remove fields that do not change that decision. A product analytics tool may need page views, referrer category and coarse device class; it rarely needs a high entropy canvas result. A fraud system may need more detail at a high risk moment, but the data should be limited to that flow, retained for a defined period and separated from advertising profiles. Short retention matters because a fingerprint that is deleted quickly creates less long term tracking risk than a permanent device graph.',
          'Use consent and privacy controls honestly where the law or your own policy requires them. Do not load optional tracking scripts before the visitor has made the relevant choice, and make rejection as easy as acceptance. Consent does not fix excessive collection, so still remove unnecessary signals. A strict Content Security Policy with an allow list for script-src and connect-src can reduce surprise third party code, although it must be tested carefully because tag managers and vendor updates often add new domains. Permissions Policy can disable selected browser features for your pages, but it does not block canvas measurement by an allowed script, so script governance remains essential.',
          'Modern browsers already reduce some fingerprinting surface through user agent reduction, storage partitioning, tracking protection and limits on certain APIs. Those protections vary by browser and should not be treated as a complete solution for your site. Test your pages in current Chrome, Firefox and Safari, with consent accepted and rejected, and check whether identifiers persist after site data is cleared. Also review server logs. IP address, user agent and request timing can support tracking when retained and combined, so log access, masking and retention belong in the same privacy review.',
        ],
        bullets: [
          'Remove or replace scripts that cannot explain each collected signal in plain language.',
          'Load optional tracking only after the required consent choice and honour rejection across pages.',
          'Keep fraud signals separate from marketing data and set a short, documented retention period.',
          'Use Content Security Policy reporting to detect new script and connection domains before they become permanent.',
        ],
      },
      {
        heading: 'A safer policy for teams that still need device signals',
        body: [
          'Some services have a legitimate reason to assess device risk. Account takeover, credential stuffing, bonus abuse and payment fraud can cause real harm, and a device signal may help decide when to request extra verification. The safe pattern is to use the fingerprint as one weak signal, combine it with server side behaviour and account history, and provide a recovery path for people who share devices or use privacy tools. Never lock an account, approve a payment or grant access based only on a matching fingerprint, because the value can collide, change or be spoofed by a motivated attacker.',
          'Document the purpose before deployment. Name the owner, the exact pages, the vendor, the fields, the retention period, the lawful basis or consent model used by your organisation, and the process for deletion requests. Review the setup when a vendor changes its script or privacy terms. If a vendor cannot explain whether fingerprints are shared across customers, treat that as a procurement risk rather than a minor detail. Contracts and data processing terms should match the technical behaviour you observe in the browser.',
          'Finally, verify the public website rather than trusting a configuration file. Scan the deployed pages, inspect script origins, test consent states and confirm that security headers are present. Start with a free scan on CheckMyAPK, Free = 1 app or website, then use the findings to prioritise script, header and privacy fixes. A scan cannot prove that every vendor behaves correctly, and no tool can guarantee complete privacy, but a repeatable check helps your team notice new tracking surface before it becomes an unowned permanent feature.',
        ],
      },
    ],
    codeDiff: {
      filename: 'src/analytics.ts',
      language: 'typescript',
      before: '// Loads on every page, before consent, with device signals\nimport FingerprintJS from \'@fingerprintjs/fingerprintjs\';\nconst fp = await FingerprintJS.load();\nconst result = await fp.get();\nsendToAnalytics({ visitorId: result.visitorId, page: location.pathname });',
      after: '// Load optional analytics only after consent, without fingerprinting\ntype Consent = { analytics: boolean };\n\nexport function trackPageView(consent: Consent) {\n  if (!consent.analytics) return;\n  sendToAnalytics({\n    page: location.pathname,\n    deviceClass: window.innerWidth < 768 ? \'mobile\' : \'desktop\',\n  });\n}\n// Keep any fraud device check on the high risk flow only,\n// with documented purpose, retention and vendor review.',
      verifyCommand: 'curl -s https://yourdomain.com | grep -i fingerprint # expect no match on public pages',
    },
    faqs: [
      { q: 'Can a website identify me from a browser fingerprint alone?', a: 'Usually it can recognise a likely returning browser, not prove your legal identity. The signal becomes more identifying when combined with an account login, IP address, cookies or data from other websites.' },
      { q: 'Does clearing cookies stop fingerprinting?', a: 'No. Clearing cookies removes stored identifiers, but a script can measure browser and device signals again on the next visit. Browser privacy settings and blocking unnecessary scripts reduce the available signal.' },
      { q: 'Is fingerprinting always wrong for a website?', a: 'No. Limited device signals can help with fraud and account security. The risk grows when collection is hidden, excessive, shared for advertising, retained indefinitely or used to recreate identifiers after deletion.' },
    ],
  },
{
    slug: 'indexeddb-security-stored-data-protection',
    title: 'IndexedDB Security: What Stored Browser Data Attackers Can Reach',
    metaTitle: 'IndexedDB Security for Stored Data | CheckMyAPK',
    metaDescription: 'IndexedDB is useful for offline web apps, but same origin scripts can read it. Learn what to store, what to avoid, and how to clear sensitive data safely.',
    category: 'Web & API',
    owaspRef: 'OWASP Top 10 A02:2021 Cryptographic Failures',
    publishedAt: '2026-12-25',
    readTime: '8 min read',
    keywords: ['indexeddb security', 'indexeddb stored data', 'browser storage security', 'store token indexeddb', 'web app offline data protection'],
    excerpt: 'IndexedDB can hold large amounts of structured data for offline web apps. That convenience becomes a security problem when teams store tokens, personal records or trusted account state in the browser.',
    summaryPoints: [
      'IndexedDB is origin scoped, but any JavaScript running on that origin can normally read and change the stored records.',
      'There is no HttpOnly equivalent for IndexedDB, so session tokens and long lived secrets should not be stored there.',
      'Store the minimum offline data, expire it, validate it before use, clear it on logout and keep authorisation decisions on the server.',
    ],
    sections: [
      {
        heading: 'What IndexedDB protects and what it does not',
        body: [
          'IndexedDB is a browser database for structured data. Unlike cookies, it can store objects, arrays, files and large records, and it works asynchronously so that larger operations do not have to block the page. Access is tied to an origin, which means a website at one scheme, host and port combination cannot normally read the IndexedDB database created by a different origin. That same origin boundary is useful, but it is often misunderstood. It separates your site from other sites; it does not separate your application code from malicious code that manages to run on your site.',
          'Any script executing in your origin can generally open the database and read its contents. That includes your own bundles, a compromised dependency, a malicious or over privileged third party tag, and JavaScript injected through a cross site scripting flaw. There is no flag equivalent to the HttpOnly cookie attribute that hides the value from JavaScript while still sending it automatically. If your page code can read a token from IndexedDB, injected code in the same page can usually read it too and send it to an attacker controlled endpoint, subject to network controls such as Content Security Policy.',
          'Physical and local access create another boundary. Browser profiles may encrypt some stored data with operating system protections, but an unlocked device, a shared computer account, a malicious browser extension with broad permissions or malware running as the user can expose local data. Private browsing behaviour and storage eviction also vary between browsers. IndexedDB is therefore a client side cache and offline store, not a secure vault. Design records on the assumption that a determined attacker with script execution or device access may read, copy or modify them.',
        ],
        bullets: [
          'Origin isolation stops other websites from directly reading your database.',
          'Same origin script execution can normally read, change or delete the records.',
          'IndexedDB has no HttpOnly style protection from JavaScript.',
          'Shared devices and unlocked browser profiles weaken local storage privacy.',
        ],
      },
      {
        heading: 'Data that should not live in IndexedDB',
        body: [
          'Avoid storing session tokens, refresh tokens, password reset secrets, private keys, full payment card data and long lived API credentials in IndexedDB. A short lived access token still has value if stolen, and a refresh token can create a much longer account takeover window. Prefer a secure session cookie with HttpOnly, Secure and an appropriate SameSite setting when the architecture allows it. The cookie can still be abused by cross site scripting through actions taken in the victim browser, so XSS prevention remains essential, but the attacker cannot simply read and replay the cookie value from another machine.',
          'Personal data needs a necessity test. Offline access to messages, health notes, invoices, identity documents or customer records may be a real product requirement, but every extra record increases the impact of a script flaw or shared device. Store only the fields needed for the offline task, separate records by account, add an expiry time and delete data when the feature is disabled. Do not keep a full customer database in every browser merely because storage space is available. Browser storage quotas and eviction rules also mean that IndexedDB should not be the only copy of important user data.',
          'Never trust client stored state for security decisions. A record that says role equals admin, price equals one rupee, payment status equals paid or account verified equals true is only a display hint. The user or injected script can modify it. The server must check identity, permission, price, stock, payment and account status on every sensitive request. This rule also applies to feature flags that unlock paid content, cached approval states and offline queues that later submit actions. Treat queued offline operations as untrusted input and revalidate them when they reach the server.',
        ],
      },
      {
        heading: 'Encryption helps only when the key story is honest',
        body: [
          'Teams often propose encrypting IndexedDB records with a key stored beside the data. That usually adds complexity without stopping the main attack. If the page can fetch the key and decrypt the record automatically, injected same origin script can call the same code path or use the same key. Encryption can still help in narrower cases, such as protecting an exported backup, separating data between local profiles, or making casual inspection of raw database files less useful. The benefit depends on where the key comes from and who can use it during an attack.',
          'A user derived key from a passphrase can provide stronger protection for especially sensitive offline records, because the database alone does not contain the passphrase. The trade off is usability and recovery: a forgotten passphrase may mean the local data cannot be recovered, and weak passphrases can be guessed if an attacker obtains the encrypted records. Web Crypto can generate a non extractable key and store that key object in IndexedDB. Non extractable means script cannot export the raw key bytes through the normal API, but same origin script may still ask the browser to decrypt data with that key while it is running. That is a useful barrier against simple key theft, not a cure for XSS.',
          'For most web apps, the higher value controls are boring and effective. Prevent XSS with safe rendering, framework escaping, careful handling of HTML and a tested Content Security Policy. Limit third party scripts, especially on authenticated pages. Use short lived sessions, rotate credentials after sensitive changes, and monitor for unusual account activity on the server. If offline personal data is truly required, combine minimisation and expiry with encryption that has a clear key model, and explain the recovery behaviour to users before they depend on it.',
        ],
        bullets: [
          'A key stored beside encrypted data does not stop same origin script from decrypting it.',
          'A passphrase derived key can help, but weak passphrases and lost recovery need a clear plan.',
          'Non extractable Web Crypto keys prevent raw key export, yet running script may still use the key.',
          'XSS prevention and third party script control protect every browser storage mechanism at once.',
        ],
      },
      {
        heading: 'Lifecycle controls for safer offline storage',
        body: [
          'Define the full lifecycle before shipping an offline feature. Records should have an owner account identifier, a created time, an expiry time and a schema version. On login, load only the current account data. On logout, account switch, password change or session revocation, delete sensitive stores and related caches. Remember that service worker caches, Cache Storage, local storage and session storage are separate places; clearing IndexedDB alone may leave the same personal data in a cached API response. Test the actual browser profile after logout rather than assuming a delete call removed every copy.',
          'Validate data when reading it back. Browser storage can be edited by the user, corrupted by an interrupted write, left behind by an older app version or poisoned through a previous flaw. Check types, ranges, ownership and expiry before rendering or submitting records. Render stored text as text unless there is a strict sanitisation path, because a stored value that later enters the page as HTML can become stored XSS. Migration code should fail safely, discard records that do not match the current schema and avoid silently trusting old permission or payment fields.',
          'Shared device behaviour deserves explicit product decisions. A banking, health, education or workplace app may need automatic locking, a shorter offline retention period or a warning before downloading records. The Storage API can report usage and may request persistent storage, but persistence is about eviction, not confidentiality. Start with a free scan on CheckMyAPK, Free = 1 app or website, then review the deployed site for script and header issues that affect browser storage. No scan can guarantee that local data is safe, but reducing script risk and storing less sensitive data lowers the impact when something goes wrong.',
        ],
      },
    ],
    codeDiff: {
      filename: 'src/offlineStore.ts',
      language: 'typescript',
      before: '// Sensitive session material and trusted role in IndexedDB\nawait db.put(\'session\', {\n  id: \'current\',\n  refreshToken: tokens.refreshToken,\n  role: user.role,\n  profile: user.fullProfile,\n});',
      after: '// Session stays in an HttpOnly cookie set by the server.\n// IndexedDB holds only a short lived, non sensitive draft.\nconst draft = {\n  id: \'current\',\n  accountId: user.id,\n  text: draftText,\n  expiresAt: Date.now() + 24 * 60 * 60 * 1000,\n};\nawait db.put(\'drafts\', draft);\n\nexport async function clearOfflineData() {\n  await db.clear(\'drafts\');\n  await caches.delete(\'private-api-cache\');\n}\n// Call clearOfflineData on logout and account switch.\n// The server still checks role and payment on every request.',
      verifyCommand: 'grep -R "refreshToken" -n src # expect no IndexedDB storage of refresh tokens',
    },
    faqs: [
      { q: 'Can another website read my IndexedDB data?', a: 'Not directly under normal browser rules, because IndexedDB is scoped to an origin. The larger risk is malicious or compromised script running on your own origin, plus shared device or browser profile access.' },
      { q: 'Is it safe to store an access token in IndexedDB?', a: 'It is safer to avoid it. Any same origin script can normally read the token, including script injected through XSS. Prefer an HttpOnly, Secure session cookie where the architecture allows it.' },
      { q: 'Does encrypting IndexedDB records solve the problem?', a: 'Only partly, and only with a clear key model. If the page can decrypt automatically with a nearby key, injected script may do the same. Minimisation, expiry, logout cleanup and XSS prevention remain essential.' },
    ],
  },
{
    slug: 'clipboard-api-permission-security-website',
    title: 'Clipboard API Permission Security: Stop Websites Reading What Users Copied',
    metaTitle: 'Clipboard API Permission Security Guide | CheckMyAPK',
    metaDescription: 'navigator.clipboard.readText can expose passwords, OTPs and wallet addresses users copied. Learn permission checks, paste-event alternatives and safe copy-button patterns.',
    category: 'Web & API',
    owaspRef: 'OWASP A01 Broken Access Control',
    publishedAt: '2026-12-25',
    readTime: '6 min read',
    keywords: ['clipboard api permission security', 'navigator.clipboard.readText permission', 'website read clipboard', 'clipboard paste security'],
    excerpt: 'The clipboard often holds the most sensitive string on the device: a password, a one-time code, a private key or a payment address. Treat clipboard access like camera access, not like a harmless convenience API.',
    summaryPoints: [
      'Reading the clipboard is far more sensitive than writing to it; most sites only need copy buttons, never read access.',
      'Prefer the paste event on a focused input so the user chooses exactly what to share and when.',
      'If you must read programmatically, check permission state, require a clear user gesture, and never log or send clipboard contents to analytics.',
    ],
    sections: [
      {
        heading: 'Why clipboard reading is a privacy risk',
        body: [
          'People copy secrets constantly. A user copies a password from a password manager, an OTP from a message, a bank account number, a crypto wallet address, or a private note, then switches to your tab. If your page calls navigator.clipboard.readText at load, on focus, or behind a vague button, it may capture content the user never intended to give you. Even when your own code is honest, a compromised third-party script running in the same page can abuse the same permission, which is why clipboard read access should be treated as a high-value capability rather than a small UX helper.',
          'Browsers know this, so clipboard reading is gated behind a secure context, a user gesture in most implementations, and in Chromium a clipboard-read permission that can be denied or revoked. Behaviour differs between browsers, and silent reads are intentionally hard. Designs that assume readText always works end up with confusing failures, while designs that request it too eagerly train users to click Allow without understanding what they granted. The safest product decision is usually to avoid programmatic reading altogether and let the user paste deliberately.',
        ],
        bullets: [
          'Copy buttons use clipboard.writeText and need far less trust than reading.',
          'Paste events give you only the text the user chose to paste into your field.',
          'Never read the clipboard on page load, tab focus, or hover.',
        ],
      },
      {
        heading: 'Use the paste event instead of reading the clipboard',
        body: [
          'For the common cases, such as pasting a code, a link, an address or a token into a form, you do not need the Clipboard API at all. A normal input already receives pasted text, and the paste event lets you inspect event.clipboardData at the exact moment the user acts. That is both more reliable across browsers and easier to explain: the user sees the field, presses paste, and understands what was shared. You can trim whitespace, strip formatting, validate the shape, and show a confirmation before anything is submitted.',
          'This pattern also avoids permission prompts that scare users away. There is no Allow dialog, no browser difference to paper over, and no risk that your code grabs an unrelated secret copied for another app. If the feature is import-from-clipboard, label the field clearly, focus it, and hint that the user can press Ctrl+V or long-press to paste. Good UX here is a labelled input and instant validation, not a permission request. Reserve readText for rare cases where a paste target genuinely cannot exist, and be ready to justify that choice in a privacy review.',
        ],
      },
      {
        heading: 'If you must read, gate it properly',
        body: [
          'Some tools, such as clipboard managers, code formatters or data importers, have a real reason to read. In that case, request access only from an explicit button whose label says what will happen, for example Paste from clipboard, and check the permission state first with navigator.permissions.query where supported. Handle denial gracefully with instructions to paste manually instead of retry loops or dark patterns. Read once, use the value immediately for the stated purpose, and do not store it, log it, or include it in error reports and analytics events.',
          'Also restrict which origins and frames can use the capability. A Permissions-Policy header can limit clipboard-read and clipboard-write to your own origin and deny them to embedded iframes you do not fully control. Review third-party scripts on pages that hold clipboard permission, because any script in the page shares your privileges. Finally, test the flow in a browser where permission is denied and in one where the API is missing, so the fallback is a calm manual paste rather than a broken feature or an alarming error.',
        ],
        bullets: [
          'Explicit button, clear label, one read, immediate use, no storage.',
          'Permissions-Policy: clipboard-read=(self), clipboard-write=(self) where possible.',
          'Keep analytics, session replay and error trackers away from clipboard values.',
        ],
      },
      {
        heading: 'Check your site before users have to trust it',
        body: [
          'Audit your codebase for readText, clipboard-read and paste handlers that send data anywhere unexpected. Check embedded widgets and tag managers too, because a marketing script should never need clipboard contents. Then verify your production headers actually restrict the capability, since a policy that exists only in a staging config protects nobody. Small checks like this are exactly what security scanners are good at surfacing before a privacy complaint does it for you.',
          'Run a free scan on CheckMyAPK to review your website security headers and exposed surfaces before launch. Free = 1 app or website, which is enough to check the production domain your users actually visit. Pair that with a manual clipboard test: copy a dummy secret, load your site, click around, and confirm nothing requests or receives it unless you deliberately paste into a labelled field.',
          'Document the decision in your privacy notice in plain language: whether clipboard reading is used, for which feature, and that contents are not stored. If the honest answer is that the feature does not need reading at all, remove the code path entirely rather than leaving dormant capability that a future script or refactor could activate. Dead permission code is still risk, because it normalises access and can be re-enabled by a small change nobody reviews as a privacy decision.',
        ],
      },
    ],
    codeDiff: {
      filename: 'paste-field.js',
      language: 'javascript',
      before: '// Risky: reads whatever the user copied, for any reason\nwindow.addEventListener(\'focus\', async () => {\n  const text = await navigator.clipboard.readText();\n  sendToAnalytics(\'clipboard_seen\', text);\n});',
      after: '// Safe: user pastes deliberately into a labelled field\nconst input = document.querySelector(\'#import-code\');\ninput.addEventListener(\'paste\', (event) => {\n  const text = event.clipboardData.getData(\'text\').trim();\n  if (/^[A-Z0-9-]{8,32}$/.test(text)) {\n    input.value = text;\n    showConfirmation(\'Code ready to import\');\n  }\n});',
      verifyCommand: 'grep -rn "readText\\|clipboard-read" src/ # expect no silent reads; then scan your URL on CheckMyAPK',
    },
    faqs: [
      { q: 'Can a website read my clipboard without permission?', a: 'Modern browsers require a secure context and usually a user gesture and permission for programmatic reads, and behaviour varies by browser. The paste event is different: it only exposes what you deliberately paste into a field.' },
      { q: 'Is clipboard.writeText for copy buttons safe?', a: 'Writing is much lower risk than reading, but still do it only from a clear copy button and confirm what was copied, especially for payment addresses where clipboard-swapping malware is a known trick.' },
      { q: 'How do I block iframes from using the clipboard?', a: 'Send a Permissions-Policy header such as clipboard-read=(self), clipboard-write=(self), and only add the allow attribute to iframes you fully trust.' },
    ],
  },
{
    slug: 'camera-microphone-permission-website-security',
    title: 'Camera and Microphone Permission on Websites: Ask Late, Stop Tracks, Earn Trust',
    metaTitle: 'Camera & Microphone Permission Security for Websites | CheckMyAPK',
    metaDescription: 'getUserMedia prompts scare users when asked too early. Learn just-in-time permission UX, stopping media tracks, Permissions-Policy limits and safe fallbacks.',
    category: 'Web & API',
    owaspRef: 'OWASP A01 Broken Access Control',
    publishedAt: '2026-12-25',
    readTime: '6 min read',
    keywords: ['camera microphone permission website', 'getUserMedia permission denied', 'website camera access security', 'permissions policy camera microphone'],
    excerpt: 'A camera prompt on page load looks like spyware even when the feature is legitimate. Ask at the moment of use, explain why, and visibly stop the camera when the feature ends.',
    summaryPoints: [
      'Request camera or microphone only after a clear user action, never on page load.',
      'Stop every media track when recording or preview ends so the camera indicator turns off.',
      'Use Permissions-Policy to deny camera and microphone to pages and iframes that do not need them.',
    ],
    sections: [
      {
        heading: 'Why early permission prompts destroy trust',
        body: [
          'Few browser prompts feel as invasive as camera and microphone access. When a site asks before the user has seen any value, many people assume the worst, click Block, and never return. Worse, a blocked permission is sticky: the browser remembers the denial, so your later, legitimate request may fail silently and the feature appears broken. Asking early therefore hurts both trust and conversion, while asking at the exact moment the user taps Join call, Record video or Scan document makes the request self-explanatory.',
          'Before the system prompt, show a short in-page explanation of what will be captured, whether it leaves the device, and how to stop it. This pre-prompt is not a dark pattern to trick users into allowing; it is context that lets them decide. Offer a real alternative where possible, such as uploading a file instead of using the camera, or typing instead of voice input. Users who decline should still be able to complete the core task whenever the feature is optional.',
        ],
        bullets: [
          'Ask after a tap on the feature, with one line explaining why.',
          'Request only what you need: audio-only calls should not ask for video.',
          'Always provide a non-camera fallback such as file upload.',
        ],
      },
      {
        heading: 'Handle denial and missing devices gracefully',
        body: [
          'getUserMedia can fail for several distinct reasons: the user denied permission, no device exists, another app is holding the camera, or the page is not in a secure context. Each needs a different message. A denial needs calm instructions for re-enabling access in browser settings, not repeated automatic retries. A busy device needs a suggestion to close other apps. An insecure origin needs a developer fix, because camera access requires HTTPS or localhost and no user action can change that.',
          'Check permission state with navigator.permissions.query for camera and microphone where supported, so returning users who already granted access skip confusion and users who blocked it see guidance instead of a dead button. Also enumerate devices only after permission is granted, since device labels are intentionally hidden before that to reduce fingerprinting. Test on a laptop with the camera covered, a phone with permission denied, and a browser with no microphone; these edge cases are where real users get stuck.',
        ],
      },
      {
        heading: 'Stop tracks and limit who can capture',
        body: [
          'When a preview, call or recording ends, call stop on every track of the MediaStream and clear the video element source. Leaving tracks alive keeps the camera indicator lit, drains battery, and convinces users you are still watching. The same applies when the user navigates away inside a single-page app: route changes must tear down capture just like closing the tab would. Make the recording state obvious in the UI at all times, with a clear stop control that works even if the network drops.',
          'On the server side, send a Permissions-Policy header that disables camera and microphone by default and enables them only on the routes that need them. Embedded iframes should not receive camera or microphone through the allow attribute unless the embed is the feature itself, such as a trusted video provider. Remember that any third-party script in your page can request capture with your origin permission, so keep tag managers and chat widgets off pages where users grant camera access.',
        ],
        bullets: [
          'track.stop() for every track on end, navigation and error.',
          'Permissions-Policy: camera=(), microphone=() by default; allow narrowly.',
          'No analytics or session-replay scripts on capture pages.',
        ],
      },
      {
        heading: 'Verify the production behaviour',
        body: [
          'Test the deployed site, not just localhost, because HTTPS, headers and iframe policies only exist in production. Confirm the prompt appears only after your button, the indicator turns off after stopping, and denial shows helpful guidance. Check that pages without a capture feature cannot request the camera at all, which is what your Permissions-Policy should guarantee.',
          'Run a free scan on CheckMyAPK to review your website security headers, including Permissions-Policy, before users meet the prompt. Free = 1 app or website, enough to verify the production domain. Combine that with a manual test on a real phone, since mobile browsers surface permission and indicator behaviour differently from desktop.',
          'Also plan for accessibility and safety together. Captions, text chat and file upload alternatives mean a user who cannot or will not enable a camera is not excluded from the service. A visible recording indicator inside your own interface, a keyboard-operable stop button, and a warning before screen sharing starts all reduce accidental capture. These details matter in shared homes and workplaces, where a camera turning on unexpectedly is not a minor bug but a genuine safety and embarrassment risk for the person in front of it.',
          'Keep a simple internal checklist for every capture feature: why it exists, which devices it requests, where media goes, how long recordings are kept, and who can access them. Review that list whenever a new vendor, analytics tool or embed is added to the page. Capture features attract exactly the data attackers and curious insiders value most, so access control and audit logging around recordings deserve the same attention as the permission prompt itself.',
        ],
      },
    ],
    codeDiff: {
      filename: 'camera.js',
      language: 'javascript',
      before: '// Bad: prompt on load, tracks never stopped\nwindow.addEventListener(\'load\', async () => {\n  const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });\n  document.querySelector(\'video\').srcObject = stream;\n});',
      after: '// Good: ask on tap, request only video, stop tracks on end\nlet stream;\ndocument.querySelector(\'#start-camera\').addEventListener(\'click\', async () => {\n  try {\n    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });\n    document.querySelector(\'video\').srcObject = stream;\n  } catch (err) {\n    showHelp(\'Camera blocked. Allow access in browser settings or upload a photo instead.\');\n  }\n});\ndocument.querySelector(\'#stop-camera\').addEventListener(\'click\', () => {\n  stream?.getTracks().forEach((track) => track.stop());\n  document.querySelector(\'video\').srcObject = null;\n});',
      verifyCommand: 'curl -sI https://yourdomain.com | grep -i permissions-policy # camera/microphone denied by default; or scan on CheckMyAPK',
    },
    faqs: [
      { q: 'Why does getUserMedia fail on my site but work on localhost?', a: 'Camera and microphone require a secure context. Localhost counts as secure for development, but production must be HTTPS with a valid certificate.' },
      { q: 'How do I know if the user already blocked the camera?', a: 'Use navigator.permissions.query with name camera or microphone where supported. If state is denied, show instructions for browser settings instead of calling getUserMedia again.' },
      { q: 'Does closing the preview stop the camera?', a: 'Not automatically in a single-page app. You must stop every MediaStream track yourself; hiding the video element leaves capture running and the indicator on.' },
    ],
  },
{
    slug: 'geolocation-permission-privacy-website',
    title: 'Geolocation Permission Privacy: Ask for Less Location, Less Often',
    metaTitle: 'Geolocation Permission Privacy Guide for Websites | CheckMyAPK',
    metaDescription: 'Precise location reveals home, work and routines. Learn coarse alternatives, just-in-time prompts, watchPosition cleanup and Permissions-Policy limits.',
    category: 'Web & API',
    owaspRef: 'OWASP A01 Broken Access Control',
    publishedAt: '2026-12-25',
    readTime: '6 min read',
    keywords: ['geolocation permission privacy', 'website location permission', 'navigator.geolocation security', 'permissions policy geolocation'],
    excerpt: 'Precise coordinates can identify where a person lives and works. Most websites need a city, not a GPS pin, and asking for more than the feature needs costs trust and creates data you must protect.',
    summaryPoints: [
      'Prefer coarse location, manual city or PIN entry, and one-time fixes over continuous tracking.',
      'Ask only after a user action that obviously needs location, and explain what it is used for.',
      'Stop watchPosition, round stored coordinates, and never send precise location to analytics by default.',
    ],
    sections: [
      {
        heading: 'Precise location is identifying data',
        body: [
          'A single precise coordinate can reveal a home address. Repeated coordinates reveal work, school, medical visits and daily routines. That makes geolocation one of the most sensitive permissions a website can request, even when the feature is innocent, such as showing nearby stores. Data you collect becomes data you must secure, retain carefully, and explain to users and regulators. If a breach exposes stored location history, the harm to users is personal in a way that a leaked page-view log is not.',
          'Start by questioning the requirement. Store locators need a city or area, delivery estimates need a PIN code, weather needs a locality, and fraud checks often work with coarse signals. Browsers and platforms increasingly offer approximate location, and a manual entry field with sensible defaults often converts better than a permission prompt because users stay in control. Collecting less location is not a degraded experience; for most features it is the correct engineering trade-off.',
        ],
        bullets: [
          'City or PIN entry first; GPS only when precision changes the result.',
          'One-time getCurrentPosition instead of continuous watchPosition where possible.',
          'Round coordinates before storage if you only need area-level data.',
        ],
      },
      {
        heading: 'Ask at the right moment, with a fallback',
        body: [
          'Never request location on page load. Wait until the user taps Use my location, Find near me, or an equivalent control, and put one honest line next to it saying what the location is for and whether it is stored. If the user denies, keep the manual path fully functional rather than punishing them with a dead end. A denial is a preference, not an error to argue with, and repeated prompts after denial teach users to distrust the site.',
          'Handle the error codes distinctly. Permission denied needs the manual fallback. Position unavailable needs a retry or manual entry. Timeout needs a patient message and a shorter path. Set a sensible timeout and maximumAge so the browser can return a recent cached position instead of spinning up GPS for a store list. Also remember geolocation requires a secure context, so production must be HTTPS before any of this works at all.',
        ],
      },
      {
        heading: 'Clean up watchers and constrain embeds',
        body: [
          'If you use watchPosition for navigation or live tracking, store the watch id and call clearWatch the moment the feature ends, the user pauses it, or the route changes in your single-page app. A forgotten watcher keeps consuming battery and producing a location stream nobody asked for. Show a visible indicator while tracking is active and a stop control that works offline. When the session ends, delete precise points you no longer need instead of keeping a permanent movement history by default.',
          'Send a Permissions-Policy header disabling geolocation by default and enabling it only where required. Do not grant geolocation to advertising or social iframes through the allow attribute; an embed with location access can profile your visitors under your domain trust. Review third-party scripts on pages where users grant location, because they run with your origin privileges and may collect more than your privacy notice describes.',
        ],
        bullets: [
          'clearWatch on stop, pause, logout and route change.',
          'Permissions-Policy: geolocation=() by default; allow narrowly.',
          'No precise coordinates in analytics, logs or error reports.',
        ],
      },
      {
        heading: 'Verify what production actually requests',
        body: [
          'Test the live site with location denied, granted approximately where the platform supports it, and granted precisely. Confirm the prompt appears only after your button, the manual fallback works, and tracking stops when promised. Inspect network requests to see exactly what coordinates leave the device and where they go, including third-party endpoints you may have forgotten.',
          'Run a free scan on CheckMyAPK to check your website security headers, including Permissions-Policy, on the production domain. Free = 1 app or website. Pair that with your own network inspection, because headers show intent while traffic shows truth, and location privacy needs both to agree.',
          'Finally, write the retention rule down and enforce it in code. Decide how long precise points live, who can query them, and how deletion works when an account closes, then automate expiry instead of relying on manual cleanup. Support and analytics teams should work from aggregated areas, not raw trails. If a future feature wants richer location history, treat that as a new privacy decision with fresh consent, not as a quiet expansion of data collected for a store locator.',
          'Children and vulnerable users deserve extra care, because location sharing can expose them to people they are trying to avoid. Default to the least precise option, make stopping sharing obvious, and never publish live location publicly by accident through a share link that outlives the session. Expiring share links, clear audience labels and a single revoke control turn a risky feature into one users can understand and control.',
        ],
      },
    ],
    codeDiff: {
      filename: 'location.js',
      language: 'javascript',
      before: '// Bad: prompt on load, precise tracking forever\nnavigator.geolocation.watchPosition((pos) => {\n  sendToAnalytics(pos.coords.latitude, pos.coords.longitude);\n});',
      after: '// Good: ask on tap, coarse-friendly options, manual fallback\nlet watchId;\ndocument.querySelector(\'#near-me\').addEventListener(\'click\', () => {\n  navigator.geolocation.getCurrentPosition(\n    (pos) => showStoresNear(round2(pos.coords.latitude), round2(pos.coords.longitude)),\n    () => showCityPicker(\'Location off. Choose your city instead.\'),\n    { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }\n  );\n});\nfunction stopTracking() {\n  if (watchId !== undefined) navigator.geolocation.clearWatch(watchId);\n}',
      verifyCommand: 'grep -rn "watchPosition\\|getCurrentPosition" src/ # every call behind a user action; check headers via CheckMyAPK',
    },
    faqs: [
      { q: 'Does approximate location protect privacy?', a: 'It reduces precision, often to a neighbourhood or city area, which is enough for many features. It is still location data, so explain its use and avoid storing history you do not need.' },
      { q: 'Why does location fail on my production site?', a: 'Geolocation requires HTTPS or localhost, and the user may have denied permission. Handle both cases with a manual city or PIN fallback.' },
      { q: 'Should I store user coordinates for analytics?', a: 'Avoid precise coordinates in analytics entirely. If you need regional reporting, store a rounded area or city derived on the server and delete the precise value.' },
    ],
  },
{
    slug: 'autofill-security-forms-autocomplete-attributes',
    title: 'Autofill Security for Forms: Autocomplete Attributes That Help Users and Block Abuse',
    metaTitle: 'Autofill Security & Autocomplete Attributes Guide | CheckMyAPK',
    metaDescription: 'Wrong autocomplete attributes break password managers and leak data into hidden fields. Learn correct tokens for login, signup, OTP and payment forms.',
    category: 'Web & API',
    owaspRef: 'OWASP A07 Identification and Authentication Failures',
    publishedAt: '2026-12-25',
    readTime: '6 min read',
    keywords: ['autofill security forms', 'autocomplete attributes password manager', 'autocomplete current-password new-password', 'one-time-code autocomplete'],
    excerpt: 'Autofill is a security feature when forms are labelled correctly: password managers fill unique passwords only on the right site. Wrong or missing autocomplete attributes break that protection.',
    summaryPoints: [
      'Use autocomplete tokens such as username, current-password, new-password and one-time-code so browsers and password managers behave correctly.',
      'Never hide autofillable fields or trick users into filling data a form does not visibly request.',
      'Support paste and password managers on login and OTP fields; blocking them pushes users to weaker passwords.',
    ],
    sections: [
      {
        heading: 'Why autocomplete attributes are security controls',
        body: [
          'Password managers decide whether to fill credentials by matching the site origin and understanding which fields are username and password. Correct autocomplete attributes make that decision reliable, which encourages users to keep unique, generated passwords for every site. When forms omit or misuse these attributes, managers guess wrong, users get frustrated, and many fall back to short memorable passwords they reuse everywhere. A small HTML detail therefore has a direct effect on credential-stuffing risk across your user base.',
          'The same applies to one-time codes. Marking an OTP input with autocomplete one-time-code lets phones offer the code from SMS with one tap, reducing the temptation to read codes aloud or paste them into lookalike pages. Correct tokens for name, email, phone and address similarly reduce typing errors and the amount of personal data users spray into wrong fields. Autofill done right is both a usability win and a security control, and it costs a few attributes.',
        ],
        bullets: [
          'Login: autocomplete username and current-password.',
          'Signup and change password: new-password, so managers offer to generate and save.',
          'OTP: one-time-code with inputmode numeric.',
        ],
      },
      {
        heading: 'Hidden fields and autofill abuse',
        body: [
          'A known abuse pattern hides extra inputs, such as address or phone fields made invisible with CSS, hoping the browser autofills a full profile into a form that only visibly asked for an email. Browsers and managers have tightened behaviour, but the principle stands: never collect data through fields the user cannot see, and never label a field as one thing while harvesting another. Apart from being deceptive, it can violate privacy expectations and platform policies, and it destroys trust when discovered.',
          'Audit your forms for inputs that are visually hidden yet autofillable, fields with misleading labels, and third-party form embeds that request more profile data than the page explains. Also check that checkout and signup forms ask only for data the transaction needs. Every extra autofilled field is extra personal data you must protect, and data minimisation is easier at the form than in a later cleanup project.',
        ],
      },
      {
        heading: 'Do not fight password managers and paste',
        body: [
          'Blocking paste in password or OTP fields, disabling autocomplete on login forms, or adding autocomplete off everywhere does not stop attackers; it stops password managers. Attackers automate with scripts that ignore your paste handler, while real users are pushed toward weak, typed, reused passwords. Modern guidance from browser vendors and security standards is consistent: allow paste, label fields correctly, and let managers do their job.',
          'Use autocomplete off sparingly, mainly for fields that should not be saved or filled, such as a search box or a one-off verification value that is not an OTP. For payment fields, use the standard cc-number, cc-exp and cc-csc tokens so browsers handle cards through their protected payment autofill, and never store card data yourself when a payment provider can. Test signup, login, password change and checkout with a real password manager and on a phone, because that is the flow your users actually experience.',
        ],
        bullets: [
          'Allow paste in password and OTP fields.',
          'autocomplete off is not a security control for login forms.',
          'Use payment tokens and a provider instead of handling raw card data.',
        ],
      },
      {
        heading: 'Check the whole form surface in production',
        body: [
          'Forms are where credentials and personal data enter your system, so verify the deployed pages: correct tokens, HTTPS everywhere, no hidden autofillable fields, and no third-party scripts reading form values they should never see. Session replay and analytics tools must mask password and payment fields, and ideally be absent from authentication pages entirely.',
          'Run a free scan on CheckMyAPK to review your website security headers and exposed surfaces before launch. Free = 1 app or website. Then complete your own signup and login using a password manager on the production domain; if the manager offers to save and fill correctly, your attributes are doing their job.',
          'Keep the same discipline on password reset and account recovery forms, which are often built later and labelled worse than login. A reset form that confuses managers leads users to save the new password against the wrong entry, then request another reset, then choose something memorable and reused. Label the new password field with new-password, keep the email or username visible with its token, and confirm success clearly so the manager prompt to update the saved credential appears at the right moment.',
          'The same care applies to address and payment checkout. Correct tokens reduce abandoned carts and wrong deliveries, while asking for fields the order does not need increases both friction and breach impact. Let browsers and wallets fill what they already hold securely, validate on the server regardless of what autofill supplied, and never treat autofilled values as trusted input, because users can edit them and attackers can submit anything.',
        ],
      },
    ],
    codeDiff: {
      filename: 'login-form.html',
      language: 'html',
      before: '<!-- Bad: managers cannot tell what these fields are -->\n<input type="text" name="u" autocomplete="off">\n<input type="password" name="p" autocomplete="off" onpaste="return false">',
      after: '<!-- Good: clear tokens, paste allowed -->\n<label for="email">Email</label>\n<input id="email" type="email" name="email" autocomplete="username" required>\n<label for="password">Password</label>\n<input id="password" type="password" name="password" autocomplete="current-password" required>\n<label for="otp">One-time code</label>\n<input id="otp" name="otp" autocomplete="one-time-code" inputmode="numeric">',
      verifyCommand: 'grep -rn "autocomplete" src/ # login uses current-password, signup new-password; scan the site on CheckMyAPK',
    },
    faqs: [
      { q: 'Should I set autocomplete off on login forms for security?', a: 'No. It mainly blocks password managers, which pushes users toward reused passwords. Use username and current-password tokens and allow paste.' },
      { q: 'What is the difference between current-password and new-password?', a: 'current-password is for signing in with an existing password. new-password is for signup and password change, signalling managers to generate and save a fresh credential.' },
      { q: 'Can hidden fields steal autofilled data?', a: 'Historically, invisible profile fields could be autofilled when a user filled a visible form. Browsers have hardened this, but you should still never hide autofillable fields or collect data the user cannot see requested.' },
    ],
  },
{
    slug: 'notification-permission-trust-spam-website',
    title: 'Notification Permission Without the Spam: Earn the Prompt, Respect the No',
    metaTitle: 'Web Notification Permission Best Practices | CheckMyAPK',
    metaDescription: 'Asking for notification permission on page load gets sites blocked forever. Learn soft prompts, value-first timing, unsubscribe hygiene and push security basics.',
    category: 'Web & API',
    owaspRef: 'OWASP A04 Insecure Design',
    publishedAt: '2026-12-25',
    readTime: '6 min read',
    keywords: ['notification permission website', 'web push permission prompt', 'notification spam block', 'push notification best practices'],
    excerpt: 'A notification prompt before a visitor knows your site is the fastest way to be blocked permanently. Earn the permission with value first, then send so little that users stay subscribed.',
    summaryPoints: [
      'Never show the browser notification prompt on page load; use a soft in-page ask after real engagement.',
      'A blocked permission is nearly permanent, so one careless prompt can close the channel forever.',
      'Send fewer, relevant notifications with easy unsubscribe, and protect push subscriptions like user data.',
    ],
    sections: [
      {
        heading: 'Why load-time prompts get you blocked',
        body: [
          'Visitors arrive with a task, and an immediate Allow notifications dialog interrupts it before your site has proven any value. Most people click Block, and browsers remember that choice: the site generally cannot prompt again, and the user would have to dig into site settings to undo it. Browsers have responded to widespread abuse by quietening or auto-blocking prompts from sites with low acceptance, which means aggressive prompting can get your origin treated as spammy by the platform itself.',
          'The cost is not just one lost subscriber. Notification permission is a long-lived channel for order updates, security alerts and re-engagement that actually matters. Burning it on a first-page-view gamble trades a durable asset for a tiny chance of an uninformed Allow. Teams that measure only prompt impressions miss this; teams that measure retained subscribers after thirty days quickly learn to ask later and less often.',
        ],
        bullets: [
          'No browser prompt on load, scroll, or exit intent.',
          'Explain the specific benefit before the system dialog appears.',
          'One clear No ends the ask; do not nag on every visit.',
        ],
      },
      {
        heading: 'Use a soft prompt after value is obvious',
        body: [
          'A soft prompt is your own in-page UI shown at a moment of demonstrated interest: after an order is placed, a price alert is created, a match is followed, or a message thread starts. It explains exactly what notifications will contain and how often, with honest buttons such as Notify me about this order and Not now. Only when the user accepts the soft prompt do you call Notification.requestPermission, so the browser dialog confirms a decision the user already made.',
          'Check Notification.permission before asking. If it is granted, subscribe quietly. If it is denied, do not prompt again; show settings guidance only if the user explicitly tries to enable notifications. If it is default, your soft prompt decides timing. Remember push requires HTTPS and a service worker, and on some platforms additional install or manifest conditions, so test the real flow on the devices your audience uses rather than assuming desktop behaviour everywhere.',
        ],
      },
      {
        heading: 'Send like you want to keep the permission',
        body: [
          'Permission is rented, not owned. Every irrelevant notification spends trust, and users revoke at the browser level where you get no appeal. Send messages tied to the reason the user subscribed, cap frequency, respect quiet hours and time zones, and make each notification land on a page that fulfils its promise. Marketing blasts to people who subscribed for delivery updates are the fastest route to mass blocking and platform complaints.',
          'Protect the subscription data itself. Push endpoints and keys identify a browser installation and should be stored with the same care as other user identifiers, transmitted over HTTPS, and deleted when users unsubscribe or accounts close. Validate that notification payloads and landing URLs come from your systems, not user input, so your trusted channel cannot be turned into a phishing delivery mechanism. Provide an in-product notification settings page, not just browser-level blocking, so users can tune instead of leaving.',
        ],
        bullets: [
          'Match content to the subscription reason; cap frequency.',
          'Easy unsubscribe and preference controls inside the product.',
          'Delete stale subscriptions and handle gone endpoints promptly.',
        ],
      },
      {
        heading: 'Verify the production experience',
        body: [
          'Test as a new visitor: no prompt on load, soft prompt only after the value moment, browser dialog only after acceptance, and silence after a No. Then subscribe, receive a test notification, unsubscribe, and confirm sending stops and the subscription is removed server-side. Check that marketing tags and third-party push widgets are not prompting on their own schedule behind your back.',
          'Run a free scan on CheckMyAPK to review your website security headers and overall surface on the production domain. Free = 1 app or website. Combine that with the manual prompt test, because notification trust is built in the first ten seconds and lost just as fast.',
          'Measure the funnel honestly: soft prompt shown, accepted, browser granted, still subscribed after a month, and notifications opened without complaint. If acceptance is low, the answer is better timing and a clearer benefit, not more aggressive prompting. Review copy with the same care as the code, because a notification that exaggerates urgency trains users to ignore or block you, and a channel users ignore cannot carry the security alert that genuinely matters later.',
          'Coordinate push with email and in-app messages so users are not notified three times about one event. Duplicate alerts feel like spam even when each channel individually seems reasonable. A single preference centre, shared frequency caps and deduplication by event id keep communication useful. When a message is truly urgent, one clear notification beats a pile of reminders, and users who trust the channel will actually read it when it counts most for them.',
        ],
      },
    ],
    codeDiff: {
      filename: 'notifications.js',
      language: 'javascript',
      before: '// Bad: browser prompt before any value is shown\nwindow.addEventListener(\'load\', () => {\n  Notification.requestPermission();\n});',
      after: '// Good: soft prompt after an order, then the browser dialog\norderPlacedButton.addEventListener(\'click\', () => {\n  showSoftPrompt(\'Get delivery updates for this order?\', async (accepted) => {\n    if (!accepted) return; // respect the no, ask again only on a new order\n    if (Notification.permission === \'default\') {\n      const result = await Notification.requestPermission();\n      if (result === \'granted\') subscribeToPush();\n    } else if (Notification.permission === \'granted\') {\n      subscribeToPush();\n    }\n  });\n});',
      verifyCommand: 'grep -rn "requestPermission" src/ # only behind a soft prompt; scan the production site on CheckMyAPK',
    },
    faqs: [
      { q: 'Why can I not ask for notification permission again after a block?', a: 'Browsers remember denial to protect users from nagging. The user must change it in site settings, which is why the first prompt should only appear after clear value and consent.' },
      { q: 'What is a soft prompt?', a: 'Your own in-page explanation shown before the browser dialog. Only users who accept the soft prompt see the system permission request, which raises acceptance and reduces permanent blocks.' },
      { q: 'How often should I send web push notifications?', a: 'Only as often as the subscription reason implies: transactional updates as they happen, digests at the promised cadence. Relevance and restraint keep permission; volume loses it.' },
    ],
  }
];
