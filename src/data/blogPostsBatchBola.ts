import type { BlogPost } from './blogPostsApk';

export const BOLA_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ssl-certificate-mixed-content-fix',
    title: 'SSL Certificate and Mixed Content: Why Your Padlock Is Broken and How to Fix It',
    metaTitle: 'Mixed Content & SSL Fix: Restore Your HTTPS Padlock | CheckMyAPK',
    metaDescription:
      'Mixed content warnings breaking your padlock? Find http resources on your https pages, fix SSL issues step by step, and verify with a free website scan.',
    category: 'Web & API',
    owaspRef: 'OWASP WSTG-CRYP-03 / ASVS 9.1',
    publishedAt: '2026-12-24',
    readTime: '5 min read',
    keywords: [
      'mixed content ssl fix',
      'mixed content warning fix',
      'not secure https mixed content',
      'ssl certificate mixed content',
      'fix http resources on https page',
    ],
    excerpt:
      'You installed an SSL certificate and your site opens with https, yet the browser still warns or images fail to load. The usual culprit is mixed content: https pages loading some resources over plain http.',
    summaryPoints: [
      'Mixed content means an https page loads images, scripts, stylesheets or fonts over plain http; browsers block or warn about the insecure parts.',
      'Find the exact http URLs in the Chrome Console (F12), then change them to https or relative URLs and update your site base URL.',
      'Redirect http to https permanently, and enable HSTS only after https works everywhere, because browsers will then refuse http.',
      'Also check certificate expiry, domain coverage (www vs bare domain) and chain completeness, then re-scan to verify.',
    ],
    sections: [
      {
        heading: 'What Mixed Content Is',
        body: [
          'You installed an SSL certificate, your site opens with https, and yet the browser still shows a warning, images fail to load, or the padlock disappears on some pages. The usual culprit is mixed content: the page itself loads over https, but some resources inside it — images, scripts, stylesheets, fonts — still load over plain http. Browsers block or warn about this because one insecure script can undo the protection of the whole page.',
        ],
      },
      {
        heading: 'Why It Matters',
        body: [
          'Mixed content is not just a cosmetic warning. Browsers block insecure scripts and stylesheets outright, which can break your layout, buttons and checkout. Users see "Not secure" and leave, especially on payment and login pages. Search engines treat https as a ranking signal, and a half-secure site does not get the full benefit. If you run ads or take payments, a broken padlock directly costs money.',
        ],
      },
      {
        heading: 'Find the Insecure Resources',
        body: [
          'Open your site in Chrome, press F12, and look at the Console tab. Mixed content warnings list the exact http URLs being blocked. Common sources: images hardcoded with http links, old embeds and widgets, fonts loaded from http, form actions pointing to http, and content copied from an older version of the site. Check your homepage, login page and checkout page separately — each can have different offenders.',
        ],
      },
      {
        heading: 'Fix It Step by Step',
        body: [
          'First, change every internal resource URL from http to https, or use relative URLs so they inherit the page scheme. Second, update your site base URL setting in your CMS or config so new content is generated with https links. Third, add a redirect so all http traffic goes to https permanently. Fourth, once everything is clean, enable HSTS, which tells browsers to only ever use https for your domain. Be careful with HSTS: only enable it when you are sure https works everywhere, because browsers will refuse http afterwards.',
          'As an extra safety net while you clean up old content, the Content-Security-Policy directive upgrade-insecure-requests tells browsers to upgrade http resource requests to https automatically. It does not replace fixing the URLs at the source, especially for third-party resources that may not support https.',
        ],
        bullets: [
          'Change internal http resource URLs to https or relative URLs.',
          'Update the CMS/config base URL so new content uses https.',
          'Redirect all http traffic to https permanently.',
          'Enable HSTS only after https works on every page and subdomain you include.',
        ],
      },
      {
        heading: 'Certificate Problems That Look Similar',
        body: [
          'An expired certificate shows a full-page warning and scares away nearly every visitor — set a reminder or use auto-renewal. A certificate issued for the wrong domain, for example covering www but not the bare domain, breaks one version of your site. Incomplete certificate chains fail on some phones and older browsers while looking fine on your laptop. A website scan checks expiry, domain coverage and chain completeness in one pass.',
        ],
      },
      {
        heading: 'After the Fix, Verify',
        body: [
          'Reload the pages that warned, confirm the padlock is clean, and test login and checkout end to end. Then scan the site once more to catch the pages you forgot.',
          'Https is the front door lock of your website. Mixed content is leaving a window open next to it. Close both.',
          'Run a free website scan on CheckMyAPK (free plan covers 1 app or website) to check your SSL certificate, mixed content, security headers and exposed files in one report.',
        ],
      },
    ],
    codeDiff: {
      filename: 'index.html / server headers',
      language: 'html',
      before:
        '<img src="http://example.com/banner.png" alt="Banner">\n<script src="http://cdn.example.com/app.js"></script>\n<form action="http://example.com/login" method="post">',
      after:
        '<img src="https://example.com/banner.png" alt="Banner">\n<script src="https://cdn.example.com/app.js"></script>\n<form action="https://example.com/login" method="post">\n<!-- Safety net while cleaning old content (server header):\nContent-Security-Policy: upgrade-insecure-requests\nStrict-Transport-Security: max-age=31536000 (only after https works everywhere) -->',
      verifyCommand:
        'curl -s https://example.com/ | grep -i "http://" ; curl -sI https://example.com/ | grep -iE "strict-transport-security|content-security-policy"',
    },
    faqs: [
      {
        q: 'What is mixed content?',
        a: 'Mixed content is when an https page loads some resources, like images or scripts, over insecure http. Browsers block the insecure parts and warn the user.',
      },
      {
        q: 'Will mixed content hurt my Google ranking?',
        a: 'It can. Https is a ranking signal, and blocked resources plus "Not secure" warnings hurt user trust and conversions, which matters more than the ranking itself.',
      },
      {
        q: 'How do I fix mixed content quickly?',
        a: 'Find the http URLs in the browser console, change them to https or relative URLs, update your site base URL, redirect http to https, and re-scan to verify.',
      },
    ],
  },
];
