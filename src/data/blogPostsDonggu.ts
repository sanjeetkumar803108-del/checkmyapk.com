import type { BlogPost } from './blogPostsApk';

// Donggu frontend/security articles (2026-12-24 team batch).
// To publish: import DONGGU_BLOG_POSTS in src/data/blogPosts.ts and spread
// it into BLOG_POSTS. Sitemap and prerender pick posts up automatically.
export const DONGGU_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'hide-api-keys-react-nextjs-next-public-mistake',
    title: 'How to Hide API Keys in React and Next.js: The NEXT_PUBLIC_ Mistake',
    metaTitle: 'Hide API Keys in React & Next.js | CheckMyAPK',
    metaDescription:
      'NEXT_PUBLIC_ variables ship to every browser. Learn which keys are safe in frontend code, which must move server-side, and how to check your bundle for leaks.',
    category: 'Web & API',
    owaspRef: 'OWASP A02 Cryptographic Failures',
    publishedAt: '2026-12-24',
    readTime: '6 min read',
    keywords: ['how to hide api key in react', 'NEXT_PUBLIC api key exposed', 'nextjs env variables security', 'frontend secret key leak'],
    excerpt:
      'Anything prefixed with NEXT_PUBLIC_ (or VITE_) is copied into the JavaScript bundle every visitor downloads. If that value can spend your money or read your data, it is not a config value — it is a leaked secret.',
    summaryPoints: [
      'Frontend env vars are not hidden; they are printed into the bundle and visible in DevTools and view-source.',
      'Public identifiers (publishable keys, analytics IDs) are fine. Secret keys for OpenAI, Stripe secret, databases and admin APIs must live on a server.',
      'The fix is a small server route or proxy that holds the secret and forwards the request after checking the user.',
    ],
    sections: [
      {
        heading: 'Why NEXT_PUBLIC_ and VITE_ variables are public by design',
        body: [
          'React and Next.js run in the browser, so every value the UI needs must be sent to the browser. Build tools inline NEXT_PUBLIC_ and VITE_ variables into the JavaScript files at build time. Anyone can open DevTools, read the bundle, or simply view the page source and copy the key in seconds.',
          'This is not a bug in the framework. The prefix is a warning label: this value will be public. The mistake is putting a secret behind that label because the app "needed it to work".',
        ],
        bullets: [
          'Safe in frontend: publishable/anon keys designed for browsers, analytics IDs, public URLs, feature flags.',
          'Never in frontend: OpenAI/Gemini secret keys, Stripe secret key, database URLs, service-role keys, private signing keys.',
          'If a key has billing attached or bypasses row-level security, treat it as a password.',
        ],
      },
      {
        heading: 'How to check if your deployed site already leaked a key',
        body: [
          'Open your production site, press Ctrl+U, and search the page and its script files for "sk-", "AIza", "service_role" and your key prefix. Better: download your main JS bundle and grep it. If the secret appears, assume it is compromised and rotate it.',
          'You can also run your live URL through the website scanner on CheckMyAPK (free plan covers 1 app/website), which checks for exposed secrets and common config paths before you share the launch link.',
        ],
      },
      {
        heading: 'The fix: move the call behind your own server route',
        body: [
          'Keep the secret in a server-only environment variable (no NEXT_PUBLIC_ prefix) and call the third-party API from a route handler, server action or small backend. The browser talks to your server; your server talks to the API. Add authentication and rate limiting on that route so it does not become a free proxy for strangers.',
          'Finally, rotate any key that was ever shipped to the browser. Removing it from the code does not un-leak copies already downloaded or cached.',
        ],
      },
    ],
    codeDiff: {
      filename: 'app/api/chat/route.ts',
      language: 'typescript',
      before: `// Browser code — the secret ships to every visitor
const res = await fetch('https://api.openai.com/v1/chat/completions', {
  headers: { Authorization: \`Bearer \${process.env.NEXT_PUBLIC_OPENAI_KEY}\` },
});`,
      after: `// Server route — secret never leaves the server
export async function POST(req: Request) {
  // Authenticate the user and rate-limit this route first,
  // otherwise it becomes a free proxy for strangers.
  const { message } = await req.json();
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${process.env.OPENAI_API_KEY}\`, // no NEXT_PUBLIC_
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: message }] }),
  });
  return Response.json(await res.json(), { status: res.status });
}`,
      verifyCommand: 'curl -s https://yourdomain.com | grep -i "sk-" # also grep your deployed JS bundle files; or scan the URL on CheckMyAPK',
    },
    faqs: [
      { q: 'Can I hide an API key in React with obfuscation or encryption?', a: 'No. The browser must decrypt it to use it, so the decryption key and logic ship too. Obfuscation only slows down a casual reader; automated scanners extract keys regardless.' },
      { q: 'Is a Firebase or Supabase anon key safe in frontend code?', a: 'Yes, those keys are designed to be public identifiers. Safety comes from your security rules and row-level security policies, which must deny access by default. The service-role key, however, must never ship.' },
      { q: 'I already deployed a secret key. What should I do first?', a: 'Rotate or revoke the key immediately, then move the call server-side, then redeploy. Deleting the key from code alone is not enough because old bundles and caches still contain it.' },
    ],
  },
  {
    slug: 'fix-content-security-policy-unsafe-inline-react',
    title: 'Fix Content-Security-Policy unsafe-inline in React Apps',
    metaTitle: 'Fix CSP unsafe-inline in React | CheckMyAPK',
    metaDescription:
      'unsafe-inline in script-src defeats most of your Content-Security-Policy. Move to nonces or hashes in React and Next.js without breaking your build.',
    category: 'Web & API',
    owaspRef: 'OWASP A03 Injection',
    publishedAt: '2026-12-24',
    readTime: '7 min read',
    keywords: ['content security policy unsafe-inline fix', 'csp nonce react', 'nextjs content security policy', 'script-src unsafe-inline'],
    excerpt:
      'A CSP with script-src unsafe-inline still allows injected inline scripts to run — which is exactly what CSP exists to stop. Here is how React apps move to nonces and hashes.',
    summaryPoints: [
      'unsafe-inline in script-src lets any injected <script> execute, cancelling most XSS protection from CSP.',
      'Nonces suit server-rendered apps; hashes suit static inline scripts whose content never changes.',
      'Roll out with Content-Security-Policy-Report-Only first so violations surface without breaking users.',
    ],
    sections: [
      {
        heading: 'Why unsafe-inline quietly cancels your CSP',
        body: [
          'Content-Security-Policy works by allow-listing where scripts may come from. Adding unsafe-inline to script-src tells the browser to also run inline script blocks and inline event handlers — the exact payload an XSS attack injects.',
          'Many React apps inherit unsafe-inline from a tutorial or a build plugin that injects inline bootstrap code. The header looks strict in a scanner screenshot while providing little real protection.',
        ],
      },
      {
        heading: 'Nonces for server-rendered apps, hashes for static ones',
        body: [
          'With a nonce, your server generates a fresh random value per response, puts it in the CSP header, and stamps it on legitimate script tags. Injected scripts do not know the nonce and are blocked. Next.js supports this through middleware.',
          'For a purely static site, hash each inline script with SHA-256 and list the hashes in script-src. Any change to the script changes the hash, so this fits small, stable snippets — not generated bundles.',
        ],
        bullets: [
          'Move inline event handlers (onclick=) into addEventListener calls.',
          'Move inline <script> config blocks into external files or JSON script tags read by your bundle.',
          'Keep style-src separate: unsafe-inline for styles is lower risk than for scripts, though nonces work there too.',
        ],
      },
      {
        heading: 'Roll out safely with report-only mode',
        body: [
          'Ship the stricter policy as Content-Security-Policy-Report-Only first and watch violation reports for a few days. Fix legitimate breakage, then switch the same policy to enforcing mode.',
          'After deploying, scan your live URL on CheckMyAPK to confirm the CSP header your server actually sends — including whether unsafe-inline survived in script-src.',
        ],
      },
    ],
    codeDiff: {
      filename: 'middleware.ts',
      language: 'typescript',
      before: `// Weak: injected inline scripts still run
"Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'"`,
      after: `// Next.js middleware: fresh nonce per request
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = \`default-src 'self'; script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'; object-src 'none'; base-uri 'self'\`;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce); // read in layout, pass to <Script nonce={nonce} />
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);
  return response;
}`,
      verifyCommand: 'curl -sI https://yourdomain.com | grep -i content-security-policy # no unsafe-inline in script-src; or scan on CheckMyAPK',
    },
    faqs: [
      { q: 'Does React need unsafe-inline to work?', a: 'No. React bundles are external files. Inline scripts usually come from analytics snippets, theme bootstraps or framework hydration helpers, all of which can use a nonce or hash.' },
      { q: 'Is unsafe-inline in style-src also dangerous?', a: 'It is lower risk than script-src but still allows CSS injection tricks. Prefer nonces or hashes for styles too when your stack supports it.' },
      { q: 'What is strict-dynamic?', a: 'It lets a nonced script load further scripts without listing every CDN origin. Combined with a nonce, it is the modern recommended pattern for script-src.' },
    ],
  },
  {
    slug: 'xss-in-react-dangerouslysetinnerhtml',
    title: 'XSS in React: dangerouslySetInnerHTML and 4 Other Ways It Still Happens',
    metaTitle: 'XSS in React: dangerouslySetInnerHTML Risks | CheckMyAPK',
    metaDescription:
      'React escapes text by default, but dangerouslySetInnerHTML, unsafe URLs and markdown renderers reopen XSS. Learn each hole and the safe pattern.',
    category: 'Web & API',
    owaspRef: 'OWASP A03 Injection',
    publishedAt: '2026-12-24',
    readTime: '6 min read',
    keywords: ['xss in react', 'dangerouslySetInnerHTML xss', 'react sanitize html dompurify', 'javascript url react xss'],
    excerpt:
      'React\'s automatic escaping stops the classic XSS — until you opt out of it. These are the five places React apps still let attacker markup run.',
    summaryPoints: [
      'dangerouslySetInnerHTML inserts raw HTML; sanitize with DOMPurify and treat the input as hostile.',
      'User-controlled href/src values can become javascript: URLs; allow-list protocols.',
      'Markdown and rich-text renderers need sanitization too — rendering HTML is rendering HTML.',
    ],
    sections: [
      {
        heading: 'dangerouslySetInnerHTML means you are the sanitizer now',
        body: [
          'When you render {userText}, React escapes it. When you use dangerouslySetInnerHTML, you hand the browser raw markup. If any part of that markup came from a user, a CMS field, or an API you do not fully control, an attacker can store a payload that runs in every visitor\'s browser.',
          'If you truly need rich HTML, pass it through DOMPurify with a tight allow-list, on the way in and ideally again on render for stored content.',
        ],
      },
      {
        heading: 'Four quieter holes: URLs, markdown, widgets and SSR',
        body: [
          'A link whose href comes from user data can be a javascript: URL that executes on click. Validate the protocol and only allow http, https and mailto. The same applies to iframe src and form actions.',
          'Markdown libraries that allow raw HTML, comment widgets, chat embeds and analytics tags all execute third-party or user content in your origin. Server-side rendering adds one more: state serialized into a script tag must escape </script> sequences, or stored data can break out of the tag.',
        ],
        bullets: [
          'Allow-list URL protocols; never render raw user hrefs.',
          'Sanitize markdown output, not just markdown input.',
          'Load third-party widgets with Subresource Integrity where supported, and a strict CSP.',
          'Escape serialized SSR state with a JSON serializer that handles <, > and &.',
        ],
      },
      {
        heading: 'Defense in depth: CSP plus scanning',
        body: [
          'A strict Content-Security-Policy without unsafe-inline is your safety net when a sanitization bug slips through — injected inline scripts simply will not run.',
          'Scan your deployed site on CheckMyAPK to verify the CSP and security headers your server sends in production, which is where these protections either exist or do not.',
        ],
      },
    ],
    codeDiff: {
      filename: 'CommentBody.tsx',
      language: 'tsx',
      before: `// Raw user HTML straight into the DOM
<div dangerouslySetInnerHTML={{ __html: comment.body }} />`,
      after: `import DOMPurify from 'dompurify'; // client-side; on the server use isomorphic-dompurify

// Sanitize with a tight allow-list before rendering
const clean = DOMPurify.sanitize(comment.body, {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br', 'ul', 'li'],
  ALLOWED_ATTR: ['href'],
});
<div dangerouslySetInnerHTML={{ __html: clean }} />`,
      verifyCommand: 'grep -rn "dangerouslySetInnerHTML" src # every hit must sanitize; check CSP via CheckMyAPK scan',
    },
    faqs: [
      { q: 'Is React safe from XSS by default?', a: 'Mostly. Text interpolation is escaped. XSS returns when you use dangerouslySetInnerHTML, render user-controlled URLs, or embed unsanitized HTML from markdown and widgets.' },
      { q: 'Does DOMPurify make dangerouslySetInnerHTML safe?', a: 'It makes it much safer when configured with a tight allow-list and kept updated. Still prefer rendering structured data as React elements when you can.' },
      { q: 'Can a javascript: URL really execute from a React link?', a: 'Yes, if the href value is attacker-controlled and the user clicks it. React warns about some cases but protocol allow-listing is your responsibility.' },
    ],
  },
  {
    slug: 'android-allowbackup-debuggable-release-build-mistakes',
    title: 'android:allowBackup and debuggable: Release Build Mistakes That Leak App Data',
    metaTitle: 'allowBackup & debuggable Release Mistakes | CheckMyAPK',
    metaDescription:
      'allowBackup=true can expose app data via backup, and debuggable=true in release opens your app to inspection. Learn the correct manifest settings.',
    category: 'Android APK',
    owaspRef: 'MASVS-STORAGE-2 / RESILIENCE-2',
    publishedAt: '2026-12-24',
    readTime: '5 min read',
    keywords: ['android allowbackup false', 'debuggable true release build', 'android manifest security', 'adb backup app data extraction'],
    excerpt:
      'Two manifest flags decide whether your app\'s private data stays private. Both are one-line fixes — and both are commonly flagged by security scanners.',
    summaryPoints: [
      'allowBackup=true historically allowed adb backup extraction of app data without root.',
      'debuggable=true in release lets anyone attach a debugger and inspect memory and storage.',
      'Use data extraction rules to back up only what is safe, and verify the release manifest, not the debug one.',
    ],
    sections: [
      {
        heading: 'What allowBackup actually exposes',
        body: [
          'With android:allowBackup="true", app data in internal storage could be extracted through adb backup on older Android versions, and cloud backup may include files you assumed were device-only — tokens, cached personal data, offline databases.',
          'Modern Android uses data extraction rules to control cloud backup and device transfer separately. The safe default for apps holding sensitive data is to exclude secrets and personal data from both.',
        ],
      },
      {
        heading: 'Why debuggable must never reach production',
        body: [
          'A debuggable release build lets anyone with USB access attach Android Studio or jdwp tools, read app-private files, inspect memory, and bypass client-side checks. It usually happens when a debug manifest or build type leaks into the release variant.',
          'The release build type should set debuggable false explicitly, and minification should be on so the shipped code is not trivially readable.',
        ],
        bullets: [
          'Check the merged release manifest, not just the main one.',
          'Keep secrets out of SharedPreferences even with backup disabled; use encrypted storage.',
          'Test the exact AAB/APK you upload, not a debug build.',
        ],
      },
      {
        heading: 'Verify the shipped artifact',
        body: [
          'Flags can be changed by library manifests and build variants, so verify the final artifact. aapt2 dump xmltree on the APK shows the application flags as shipped.',
          'Or upload the release APK to CheckMyAPK — the scan (free plan covers 1 app/website) reports allowBackup, debuggable, cleartext traffic and exported components from the compiled manifest.',
        ],
      },
    ],
    codeDiff: {
      filename: 'AndroidManifest.xml + build.gradle.kts',
      language: 'xml',
      before: `<application
    android:allowBackup="true"
    android:debuggable="true"
    ... >`,
      after: `<application
    android:allowBackup="false"
    ... >
<!-- Alternative if some data must restore: keep allowBackup="true" and
     exclude secrets via android:dataExtractionRules (Android 12+) plus
     android:fullBackupContent (older versions). With allowBackup="false"
     those rules are ignored, so do not combine them. -->
<!-- build.gradle.kts release build type:
     isDebuggable = false
     isMinifyEnabled = true -->`,
      verifyCommand: 'aapt2 dump xmltree app-release.apk --file AndroidManifest.xml | grep -i "allowBackup\\|debuggable" # or scan the APK on CheckMyAPK',
    },
    faqs: [
      { q: 'Will allowBackup=false break user restore?', a: 'It prevents backup of app data, which is the point for sensitive apps. If you want settings restored but not secrets, keep backup on and exclude sensitive files with data extraction rules.' },
      { q: 'How does debuggable=true end up in a release build?', a: 'Usually a debug source-set manifest, a copied build type, or a library manifest merged into release. Checking the merged release manifest catches all three.' },
      { q: 'Does Play Store reject debuggable builds?', a: 'Play Console warns or blocks debuggable uploads in many cases, and security scanners flag it as high severity. Treat it as a release blocker.' },
    ],
  },
];
