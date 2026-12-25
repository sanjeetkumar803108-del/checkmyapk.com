import type { BlogPost } from './blogPostsApk';

export const HELPYOU99_200_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "google-play-closed-testing-12-testers-14-days",
    "title": "Google Play Closed Testing: 12 Testers for 14 Days Requirement Explained",
    "metaTitle": "Google Play Closed Testing: 12 Testers, 14 Days | CheckMyAPK",
    "metaDescription": "Personal Play accounts need 12 testers opted in for 14 days before production. Here is how closed testing works, how to recruit testers, and how to pass.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play closed testing 12 testers 14 days"
    ],
    "excerpt": "New personal developer accounts cannot go straight to production. You need a closed test with at least 12 testers opted in for 14 consecutive days — here is how to run it without wasting weeks.",
    "summaryPoints": [
      "Applies to personal accounts created after 13 November 2023.",
      "At least 12 testers must stay opted in for 14 consecutive days.",
      "Recruit real users, ship updates during the test, and answer the production-access questions with evidence."
    ],
    "sections": [
      {
        "heading": "Who the requirement applies to",
        "body": [
          "If you created a personal Google Play developer account after 13 November 2023, you cannot publish straight to production. Before you can apply for production access, you must run a closed test with at least 12 testers who remain opted in for at least 14 consecutive days. Organization accounts follow a different path, and older personal accounts are generally exempt, which is why advice from long-time developers often sounds like this rule does not exist. For new indie developers, it is now the single biggest surprise in the publishing timeline, so plan for it before you promise a launch date."
        ]
      },
      {
        "heading": "How closed testing works in Play Console",
        "body": [
          "In Play Console, open your app and go to Testing → Closed testing. Create a track (the default \"Alpha\" track works), add tester email addresses or a Google Group, upload your release bundle, write release notes, and roll out to the track. Testers receive an opt-in link; they must accept the invitation and install the app from Google Play for the opt-in to count. Adding an email address is not enough — a tester who never accepts, or who opts out on day three, does not help you reach 12 testers for 14 consecutive days. Watch the tester count in Play Console rather than assuming your invitation list equals opted-in testers."
        ]
      },
      {
        "heading": "Recruiting 12 real testers",
        "body": [
          "Use people who resemble your users: friends with Android phones, community members, beta lists, coworkers, or users from a waitlist. Avoid fake accounts, emulator farms, and paid \"tester exchange\" schemes that install and never open the app — Google asks about your testing when you apply for production, and hollow testing is visible in engagement and feedback quality. Give testers a short brief: what to try, where to report bugs, and a reminder not to opt out until you tell them the period is complete. A simple message template keeps everyone aligned:"
        ]
      },
      {
        "heading": "What to do during the 14 days",
        "body": [
          "Treat the closed test as a real beta, not a waiting room. Ship at least one or two updates fixing issues testers find, reply to feedback, and keep notes: bugs found, crashes fixed, changes made. When you apply for production access, Google asks how you recruited testers, what feedback you received, and what you changed. Specific answers (\"testers found the login button overlapped the keyboard on small screens; fixed in 1.0.3\") are far stronger than \"everything was fine.\" Also use the time to finish your store listing, Data safety form, content rating, and policy declarations so production review is not delayed by paperwork after the test ends."
        ]
      },
      {
        "heading": "Common mistakes that restart the clock",
        "body": [
          "The most painful mistake is dropping below 12 opted-in testers mid-period because people opt out or use accounts that never accepted. Recruit a few extra testers as buffer. Another mistake is testing a build that is not the one you intend to ship, then changing everything afterward. Finally, do not announce a public launch date until production access is granted; review after the closed test still takes time."
        ]
      },
      {
        "heading": "Before production: check the build itself",
        "body": [
          "Closed testing proves people can install and use your app; it does not check what is inside the bundle. Before applying for production, scan the release APK for leaked API keys, debuggable flags, excess permissions, and exported components. A free scan at CheckMyAPK covers 1 app or website and shows findings in your browser, so you fix technical surprises while testers are still giving feedback — not after reviewers find them."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Hi! Thanks for testing <AppName>.\n1. Open the opt-in link and accept: <link>\n2. Install from Google Play (not an APK I send you).\n3. Please stay opted in for at least 14 days — uninstalling early\n   or opting out resets progress for my launch.\n4. Try: sign-up, core feature, settings. Report bugs to <email>.\nI will ship small updates during the test; please install them.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Do testers need to keep the app installed for 14 days?",
        "a": "They need to remain opted in to the closed test for 14 consecutive days. Keeping the app installed and using it is the safest interpretation and gives you real feedback."
      },
      {
        "q": "Can I use my own extra Google accounts as testers?",
        "a": "That undermines the purpose and can look like manipulation. Recruit real people who will actually try the app."
      },
      {
        "q": "What happens after 14 days?",
        "a": "You apply for production access in Play Console and answer questions about your testing. Approval is not automatic, so keep evidence of feedback and fixes. ---"
      }
    ]
  },
  {
    "slug": "google-play-app-access-declaration-reviewer-login",
    "title": "App Access Declaration Rejected: How to Give Reviewers Working Login Credentials",
    "metaTitle": "App Access Declaration: Reviewer Login That Works | CheckMyAPK",
    "metaDescription": "Rejected because reviewers could not log in? Set up the App access declaration with a working demo account, clear instructions, and no OTP traps.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play app access declaration reviewer login"
    ],
    "excerpt": "If reviewers cannot get past your login screen, your app gets rejected — even if everything else is perfect. Here is how to set up demo access that actually works.",
    "summaryPoints": [
      "Declare restricted functionality under App content → App access.",
      "Provide a non-expiring demo account with realistic data and no two-factor traps.",
      "Test the exact credentials on the release build before submitting."
    ],
    "sections": [
      {
        "heading": "Why App access rejections happen",
        "body": [
          "Google Play reviewers must be able to access all parts of your app. If functionality is restricted by login, membership, location, or any other gate, you must declare it in Play Console under App content → App access and provide instructions and credentials. The classic failure is simple: the demo account password was changed, the account needs an SMS code the reviewer cannot receive, the account was deleted in a database cleanup, or the instructions assume knowledge the reviewer does not have. The rejection then says Google could not review your app because of the login credentials provided."
        ]
      },
      {
        "heading": "Create a dedicated reviewer account",
        "body": [
          "Do not hand over your personal admin account. Create a dedicated demo account on your production backend with:",
          "If your app uses phone-number OTP login, provide a test phone number pinned to a static code in your backend, gated strictly to that number, and write the code in the instructions. If login is via Google or social sign-in only, provide an email/password path for the reviewer or clear instructions for the method you support."
        ],
        "bullets": [
          "A stable email and password that will not expire or rotate.",
          "No two-factor authentication, or a fixed test OTP only for that account.",
          "Realistic sample data so every screen shows meaningful content.",
          "Access to paid or premium features if the app has them, ideally through a test entitlement rather than a real purchase.",
          "Permissions matching a normal user, not a super-admin who sees a different app."
        ]
      },
      {
        "heading": "Write instructions like a stranger will follow them",
        "body": [
          "Reviewers test many apps a day. Your instructions should be short, ordered, and complete:",
          "Mention anything unusual: a region restriction, a QR code flow, a companion device, or content that appears only after completing onboarding. If some functionality genuinely cannot be reviewed (for example it needs hardware), say so and provide a video or screenshots as supporting evidence."
        ]
      },
      {
        "heading": "Test before every submission",
        "body": [
          "Credentials rot. Before each release, install the exact release build, log out, and log in with the reviewer credentials exactly as written. Check that sample data still exists, premium access still works, and no forced update or maintenance screen blocks entry. If your backend has staging and production environments, make sure the demo account exists in the environment the Play build actually talks to."
        ]
      },
      {
        "heading": "Keep the declaration updated",
        "body": [
          "Whenever login flow, credentials, or restricted features change, update the App access declaration in the same release. An outdated declaration is a self-inflicted rejection. Also remove old instructions that mention features you deleted; contradictions slow review down."
        ]
      },
      {
        "heading": "Check the rest of the build too",
        "body": [
          "Working reviewer access gets your app reviewed; it does not make the build safe. Before submitting, scan the release APK for leaked secrets, unsafe flags, and excess permissions with a free scan at CheckMyAPK — the free scan covers 1 app or website and reports findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "App access instructions\n1. Open the app and tap \"Log in with email\".\n2. Email: reviewer@yourapp.example\n   Password: <stable password>\n3. No OTP is required for this account.\n4. Premium features are already unlocked on this account.\n5. To test account deletion: Settings → Account → Delete account.\n   (Please do not complete deletion; the account is shared for review.)\n6. Location features work with the default emulator location.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Do I need App access instructions if my app has no login?",
        "a": "Declare that all functionality is available without special access. If any part is gated, declare it and provide credentials."
      },
      {
        "q": "Can the reviewer account be a premium account?",
        "a": "Yes, and it should be if premium features exist, so reviewers can check them without paying."
      },
      {
        "q": "My app uses OTP only. What do I provide?",
        "a": "A test number with a static code for that number only, plus the code written in the instructions. ---"
      }
    ]
  },
  {
    "slug": "privacy-policy-url-rejected-google-play-fix",
    "title": "Privacy Policy URL Rejected on Google Play: How to Fix It",
    "metaTitle": "Privacy Policy URL Rejected on Google Play? Fix It | CheckMyAPK",
    "metaDescription": "Privacy policy link rejected, unreachable, or inconsistent? Fix the URL, content, and Data safety match so Google Play review passes the first time.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "privacy policy url rejected google play fix"
    ],
    "excerpt": "A broken, generic, or contradictory privacy policy is a fast rejection. Here is what Google checks and how to publish a policy that matches your app.",
    "summaryPoints": [
      "The policy must be a public web page that loads, not a PDF or login-walled link.",
      "It must match your Data safety form and name data, purposes, sharing, deletion, and contact.",
      "Link it in Play Console and inside the app."
    ],
    "sections": [
      {
        "heading": "What Google actually checks",
        "body": [
          "Every app on Google Play needs a privacy policy link in Play Console and inside the app, even if the app collects no data. Reviewers and automated checks verify that the URL loads publicly, is not geofenced, is not a PDF, and describes your app's actual behavior. Rejections happen when the link returns an error, points to a generic template that never mentions your app, contradicts the Data safety form, or omits required information such as how users request data deletion."
        ]
      },
      {
        "heading": "Fix the URL first",
        "body": [
          "Host the policy as a normal HTML page on a domain you control, for example https://yourapp.example/privacy. It must return HTTP 200 without login, cookies, or region blocks. Avoid URL shorteners and file-sharing links that can expire. Test the exact URL from Play Console in a private browser window and, if possible, from another network. If you changed domains, update the link in Play Console, in the app, and on your website in the same release — an old 404 link is still a rejection even if a new page exists."
        ]
      },
      {
        "heading": "Write content that matches your app",
        "body": [
          "A passing policy names your app and developer, and covers:",
          "The critical test is consistency: if your Data safety form declares that you share device IDs for advertising, the policy must say so. If the policy says \"we collect nothing\" while Firebase Analytics runs in the build, one document is lying, and Google will believe the worse one. List every SDK in your build, check what each collects, and write both documents from that list.",
          "A minimal structure that covers the bases:"
        ],
        "bullets": [
          "What data you collect (account details, device identifiers, usage, crash logs, location if applicable).",
          "Why you collect it (app functionality, analytics, advertising, security).",
          "Who you share it with, including SDK providers such as analytics, ads, crash reporting, and payments.",
          "How users can access, correct, and delete their data, including the account-deletion path.",
          "Data retention periods where relevant.",
          "How to contact you about privacy."
        ]
      },
      {
        "heading": "Link it in both places",
        "body": [
          "Add the URL in Play Console under App content, and link the policy inside the app — typically on the sign-up screen and in settings. Reviewers check both. If your app targets children or families, additional requirements apply, so read the Families policy before submitting."
        ]
      },
      {
        "heading": "Keep it current",
        "body": [
          "Adding an SDK, a new permission, or account features changes your policy obligations. Treat privacy policy and Data safety updates as part of the release checklist, with a visible \"last updated\" date on the page."
        ]
      },
      {
        "heading": "Verify the app behind the policy",
        "body": [
          "A correct policy describing an insecure app still leaves users exposed. Scan your release APK and website for leaked keys, exposed endpoints, and excess permissions with a free scan at CheckMyAPK — free for 1 app or website, with findings shown in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Privacy Policy for <AppName> (last updated: <date>)\nDeveloper: <legal name>, contact: <email>\n\n1. Data we collect\n   - Account data: email address (sign-in)\n   - App activity: screens viewed, feature use (analytics)\n   - Device data: device model, OS version, crash logs\n2. Why we collect it\n   App functionality, security, analytics, crash fixing.\n3. Sharing\n   We share the data above with: <analytics provider>,\n   <crash reporting provider>. We do not sell personal data.\n4. Your choices and deletion\n   Delete your account in the app: Settings → Account → Delete.\n   Or request deletion at https://yourapp.example/delete-account\n5. Retention\n   Account data is deleted within <period> of a deletion request,\n   except records we must keep by law.\n6. Contact\n   <email>",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can my privacy policy be a PDF or Google Doc?",
        "a": "No. Use a public HTML page on a domain you control that loads without login."
      },
      {
        "q": "My app collects no data. Do I still need a policy?",
        "a": "Yes. Every app needs a privacy policy link, and the page should state clearly that no data is collected — if that is actually true, including SDKs."
      },
      {
        "q": "Why was my policy rejected if the link works?",
        "a": "Usually content: it does not name your app, contradicts Data safety, or omits deletion and contact information. ---"
      }
    ]
  },
  {
    "slug": "google-play-metadata-policy-misleading-claims",
    "title": "Google Play Metadata Policy: Misleading Claims, Screenshots and Title Mistakes",
    "metaTitle": "Google Play Metadata Policy: Claims and Screenshots | CheckMyAPK",
    "metaDescription": "Keyword stuffing, \"#1 app\" claims, and fake screenshots violate Play metadata policy. Learn what is allowed in titles, descriptions, icons, and graphics.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play metadata policy misleading claims"
    ],
    "excerpt": "Your store listing is policy surface. Exaggerated claims, stuffed keywords, and misleading screenshots get apps rejected before anyone installs them.",
    "summaryPoints": [
      "No superlatives, rankings, or performance claims you cannot prove.",
      "Screenshots must show the real app; no misleading graphics or fake UI.",
      "Titles and descriptions must describe your app, not stuff keywords or rival brands."
    ],
    "sections": [
      {
        "heading": "Metadata is reviewed like code",
        "body": [
          "Google Play's metadata policy covers your app title, developer name, icon, descriptions, screenshots, feature graphic, and video. Rejections in this area surprise developers because the app itself works fine — but the listing promises something the app does not do, claims a ranking nobody granted, or stuffs keywords to game search. Reviewers compare the listing against the actual app, so honesty is also the fastest path through review."
        ]
      },
      {
        "heading": "Claims you cannot make",
        "body": [
          "Avoid unverifiable superlatives and performance promises in the title, icon, and graphics: \"#1\", \"best\", \"top\", \"fastest\", \"free\" when core features are paid, download counts you have not reached, awards you did not win, and before/after results your app cannot guarantee. Health, finance, and security claims get extra scrutiny: an app cannot promise to cure, guarantee returns, or make a phone \"100% secure.\" Describe what the app does, specifically, and let users judge."
        ]
      },
      {
        "heading": "Title and keyword stuffing",
        "body": [
          "Your title should be your app's name, optionally with a short descriptive phrase. Repeating keywords, listing unrelated features, adding emoji or ALL-CAPS shouting, or naming competitor brands to capture their searches violates metadata and impersonation rules. The same applies to the short and full descriptions: write for a human deciding whether to install, with your real keywords used naturally. Keyword lists, repeated phrases, and irrelevant terms are spam signals."
        ]
      },
      {
        "heading": "Screenshots and graphics that mislead",
        "body": [
          "Screenshots must come from the real app experience. Common violations include mockups showing features that do not exist, fake notifications or system dialogs, images implying endorsement by Google or another brand, and text-heavy graphics making claims the app cannot support. Feature graphics and icons must not include misleading badges such as \"Editor's Choice\" styling you were not awarded, price claims that are wrong, or \"download now\" pressure graphics. If your app has ads or in-app purchases, the listing must not imply everything is free.",
          "A quick self-check before submitting listing changes:"
        ]
      },
      {
        "heading": "Localization multiplies the risk",
        "body": [
          "Each localized listing is reviewed under the same policy. Machine-translated claims can accidentally become superlatives or promises in another language. Review translations of titles, short descriptions, and screenshot text with the same checklist."
        ]
      },
      {
        "heading": "Fixing a metadata rejection",
        "body": [
          "Read the policy status notice to see which element was flagged, fix that element everywhere it appears (title, graphics, descriptions, localizations), and resubmit. Changing only the description while the screenshot still makes the claim earns a second rejection."
        ]
      },
      {
        "heading": "Make the app match the listing",
        "body": [
          "The safest listing is one your app can back up. Before publishing claims about security or privacy, verify the build: scan your APK for leaked secrets, unsafe flags, and excess permissions with a free scan at CheckMyAPK, free for 1 app or website."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Metadata checklist\n[ ] Title = app name + short honest descriptor, no emoji/ALL CAPS\n[ ] No \"#1 / best / fastest / guaranteed\" claims anywhere\n[ ] Screenshots from the current release build, real data\n[ ] No fake notifications, badges, or competitor branding\n[ ] \"Free\" only if the core experience is genuinely free\n[ ] Description keywords natural, no lists or repetition\n[ ] Every feature mentioned exists in the submitted build\n[ ] Localized listings follow the same rules in every language",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I put keywords in my app title?",
        "a": "A short descriptive phrase is fine; keyword stuffing, repetition, and competitor names are not."
      },
      {
        "q": "Are mockup screenshots allowed?",
        "a": "Screenshots should show the real app. Device frames and captions are common, but the UI and features shown must be genuine."
      },
      {
        "q": "Can I say my app is free if it has a premium plan?",
        "a": "Only if the core experience is free and the listing does not hide that key features are paid. Misleading \"free\" claims are a metadata violation. ---"
      }
    ]
  },
  {
    "slug": "designed-for-families-policy-google-play-requirements",
    "title": "Designed for Families Policy: Google Play Requirements for Kids Apps",
    "metaTitle": "Designed for Families: Google Play Kids App Rules | CheckMyAPK",
    "metaDescription": "Building an app for children? The Families policy restricts ads, data collection, and SDKs. Here is what Google Play requires before you submit.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "designed for families policy google play requirements"
    ],
    "excerpt": "Apps targeting children face stricter rules on ads, data, and SDKs. Getting the target audience declaration wrong is a fast route to rejection or removal.",
    "summaryPoints": [
      "Declare target age groups honestly in App content.",
      "Only Families self-certified ad SDKs; no personalized ads to children.",
      "Minimal data collection, parental consent where required, and age-appropriate content."
    ],
    "sections": [
      {
        "heading": "Declare your audience honestly",
        "body": [
          "In Play Console under App content → Target audience and content, you declare the age groups your app targets. If children are among them — or your app's content, characters, and marketing clearly appeal to children — the Families policy applies, whether or not you opted into the Designed for Families program. Declaring \"adults only\" for an app full of cartoon animals and simple games does not fool review; it creates a mismatch violation on top of everything else. Choose the audience that matches the real app, then build to that standard."
        ]
      },
      {
        "heading": "Ads rules for children",
        "body": [
          "Apps in the Families program must use ad SDKs that are self-certified for Families compliance, and ads shown to children must not be personalized. In practice that means configuring your ad network for child-directed treatment, disabling personalized advertising and remarketing for those users, and checking every mediation adapter — one non-certified adapter can disqualify the app. Ads also must be appropriate for the age group, clearly distinguishable from content, and must not encourage children to make purchases or leave the app. If your monetization depends on personalized ads, a children-targeted app is the wrong product shape.",
          "A configuration checklist for a families build:"
        ]
      },
      {
        "heading": "Data collection is minimized",
        "body": [
          "Children's privacy laws such as COPPA in the United States and GDPR-K provisions in Europe restrict collecting personal data from children, and Google Play enforces its own Families requirements alongside them. Collect the minimum: avoid accounts for young children where possible, do not collect precise location, contacts, or persistent identifiers for advertising, and obtain verifiable parental consent where the law requires it. Your Data safety form and privacy policy must describe children's data handling explicitly, and every SDK in the build — analytics and crash reporting included — must be appropriate for a child audience. Audit transitive SDKs from plugins; a general-audience analytics default can break compliance quietly."
        ]
      },
      {
        "heading": "Content and store listing",
        "body": [
          "Content must be age-appropriate: no violence, sexual content, gambling mechanics, or manipulative purchase prompts aimed at children. Screenshots, descriptions, and the icon must reflect the child audience honestly and must not use characters or branding you do not have rights to. Teacher Approved and Designed for Families badges are earned through review, never self-applied in graphics."
        ]
      },
      {
        "heading": "Mixed-audience apps",
        "body": [
          "If your app targets both children and adults, you must still comply with Families requirements for child users, including age screening where appropriate and applying child-directed ad treatment to users identified as children. Many teams simplify by choosing one audience clearly; mixed audience done badly is a common rejection pattern."
        ]
      },
      {
        "heading": "Verify the build",
        "body": [
          "Families compliance depends on what is actually inside the bundle: SDKs, permissions, and endpoints. Scan your release APK with a free scan at CheckMyAPK — free for 1 app or website — to see the permissions and components you are shipping before reviewers do."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Families build checklist\n[ ] Target age groups declared accurately in Play Console\n[ ] Ad SDK is Families self-certified (check current list)\n[ ] Child-directed treatment enabled in ad requests\n[ ] Personalized ads disabled for child users\n[ ] No remarketing / cross-app tracking of children\n[ ] Purchases behind a parental gate\n[ ] External links behind a parental gate\n[ ] Data safety form matches actual SDK behavior\n[ ] Privacy policy describes children's data handling",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "My app is for everyone. Does Families policy apply?",
        "a": "If children are in your declared target audience or the app clearly appeals to children, yes. Declare honestly and build to the stricter standard."
      },
      {
        "q": "Can I show ads in a kids app?",
        "a": "Yes, but only through Families self-certified ad SDKs, without personalized advertising to children."
      },
      {
        "q": "Do I need parental gates?",
        "a": "Purchases and external links in child-directed experiences should sit behind a parental gate so children cannot trigger them accidentally. ---"
      }
    ]
  },
  {
    "slug": "google-play-ads-policy-disruptive-ads",
    "title": "Google Play Ads Policy: Disruptive Interstitial and Rewarded Ad Mistakes",
    "metaTitle": "Google Play Ads Policy: Disruptive Ad Mistakes | CheckMyAPK",
    "metaDescription": "Interstitials on app open, ads that mimic notifications, and forced rewarded ads violate Play ads policy. Here is how to monetize without rejection.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play ads policy disruptive ads"
    ],
    "excerpt": "Ads are allowed; disruptive ads are not. The placement and behavior of your interstitials and rewarded ads decide whether review passes.",
    "summaryPoints": [
      "No interstitials on launch, exit, or unexpected moments; never block the user from leaving.",
      "Ads must be clearly distinguishable from content and system UI.",
      "Rewarded ads must be opt-in with a clear reward; no incentivized installs or reviews."
    ],
    "sections": [
      {
        "heading": "What \"disruptive\" means",
        "body": [
          "Google Play's ads policy allows advertising, including interstitial and rewarded formats, but prohibits ads that disrupt the user experience or deceive users. The patterns reviewers flag are consistent: full-screen ads the moment the app opens, ads when the user presses back to exit, ads that appear during gameplay or mid-task without warning, ads that cannot be closed, and ads disguised as notifications, warnings, or app content. If a user cannot predict, dismiss, or distinguish your ads, expect a rejection or removal."
        ]
      },
      {
        "heading": "Placement rules that keep you safe",
        "body": [
          "Show interstitials only at natural breaks: after completing a level, finishing a task, or transitioning between major sections — and not every time. Never show an interstitial on app launch before the user has done anything, and never intercept the back button or exit flow with an ad. Frequency-cap interstitials so a session is not a slideshow of ads. When an ad fails to load, continue the app flow immediately instead of showing a blank screen or spinner that traps the user.",
          "A simple placement policy you can encode:"
        ]
      },
      {
        "heading": "Ads must look like ads",
        "body": [
          "Ads must be clearly distinguishable from your content and from system UI. Do not style ad containers to mimic notifications, download buttons, chat messages, or warnings. Close buttons must be visible, tappable, and honest — a fake \"X\" that opens the advertiser page is deceptive behavior. Banner ads must not sit where accidental taps are engineered, such as directly under frequently tapped controls with shifting layouts."
        ]
      },
      {
        "heading": "Rewarded ads done right",
        "body": [
          "Rewarded ads must be genuinely opt-in: the user chooses to watch in exchange for a stated reward, understands the exchange before starting, and receives the reward after completion. Do not force rewarded ads as the only way to continue normal use, and do not offer rewards for installing other apps, rating your app, or other incentivized actions that distort store signals. If the ad fails or the user closes early, handle it gracefully without punishing the user."
        ]
      },
      {
        "heading": "Children and sensitive categories",
        "body": [
          "If your app targets children, only Families self-certified ad SDKs may be used and personalized ads are prohibited for child users. Regardless of audience, declare ads accurately in Play Console (\"contains ads\") and in your Data safety form, including advertising ID collection and sharing by your ad SDKs."
        ]
      },
      {
        "heading": "Audit your ad SDKs",
        "body": [
          "Every mediation adapter is your responsibility. Check what each adapter collects, whether it is certified for your audience, and whether its default behavior (for example full-screen ads on init) violates placement rules before your code even runs."
        ]
      },
      {
        "heading": "Verify the whole build",
        "body": [
          "Ad SDKs also add permissions and endpoints to your bundle. Scan the release APK with a free scan at CheckMyAPK — free for 1 app or website — to see the merged permissions and components you are actually shipping."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Show interstitial only at natural breaks, with caps.\nobject AdPolicy {\n    private var lastShownAt = 0L\n    private var shownThisSession = 0\n\n    fun canShowInterstitial(now: Long): Boolean {\n        val cooldownPassed = now - lastShownAt > 60_000 // 60s\n        return cooldownPassed && shownThisSession < 3\n    }\n\n    fun onInterstitialShown(now: Long) {\n        lastShownAt = now\n        shownThisSession++\n    }\n}\n// Never call this on app open, on back press, or mid-task.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I show an interstitial when the app opens?",
        "a": "No. Launch and exit interstitials are classic disruptive-ad violations. Use natural breaks with frequency caps."
      },
      {
        "q": "Are rewarded ads allowed?",
        "a": "Yes, when they are clearly opt-in, the reward is stated upfront, and the reward is actually delivered."
      },
      {
        "q": "Do I have to declare that my app contains ads?",
        "a": "Yes. Declare ads in Play Console and reflect ad SDK data collection in your Data safety form. ---"
      }
    ]
  },
  {
    "slug": "google-play-billing-policy-digital-goods",
    "title": "Google Play Billing Policy: Selling Digital Goods Without Getting Rejected",
    "metaTitle": "Google Play Billing Policy for Digital Goods | CheckMyAPK",
    "metaDescription": "Digital goods and subscriptions in your Play app must use Google Play Billing. Learn the exceptions, anti-steering rules, and setup that passes review.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play billing policy digital goods"
    ],
    "excerpt": "If users unlock digital content in your app, Google Play Billing is generally mandatory. External payment links for digital goods are a rejection waiting to happen.",
    "summaryPoints": [
      "In-app digital goods and subscriptions must use Google Play Billing, with narrow exceptions.",
      "Do not steer users to external payment for digital content inside the Play build.",
      "Physical goods and real-world services are generally outside Play Billing."
    ],
    "sections": [
      {
        "heading": "The core rule",
        "body": [
          "If your app sells digital goods or services consumed in the app — premium features, subscriptions, virtual currency, digital content, ad removal — you must use Google Play's billing system for those purchases in the Play-distributed build. Sending users to your website or a third-party checkout to pay for the same digital unlock, or even linking and steering them there from inside the app, violates the payments policy and is a common rejection for otherwise polished apps. The rule follows the nature of the good, not your preference for lower fees."
        ]
      },
      {
        "heading": "What counts as digital vs physical",
        "body": [
          "Digital: subscriptions, premium tiers, in-app currency, downloadable content, digital subscriptions to media, cloud storage tiers, feature unlocks. These go through Play Billing. Physical goods and real-world services — food delivery, ride hailing, physical products, in-person services — are generally paid through your own payment processor, because nothing digital is being unlocked in the app. Mixed apps must split carefully: a fitness app can sell physical merchandise externally, but its premium workout subscription is a digital good for Play Billing."
        ]
      },
      {
        "heading": "Exceptions are narrow",
        "body": [
          "Some categories have specific arrangements or exemptions defined in the payments policy, and alternative billing programs exist in certain regions and for certain developers under specific terms. Do not assume an exception covers you because a competitor does it or because your payment provider offers a mobile SDK. Read the current payments policy for your category and region, and if you enroll in an alternative billing program, follow its exact requirements for user choice screens, reporting, and fees."
        ]
      },
      {
        "heading": "Implementation that passes review",
        "body": [
          "Use the Google Play Billing Library, create products and subscriptions in Play Console, and handle the full lifecycle: purchase, acknowledgement, entitlement granting, renewal, cancellation, grace period, and refunds. Acknowledge purchases promptly or they are refunded automatically. Verify purchases server-side where possible using the Play Developer API rather than trusting the client alone, and restore entitlements for returning users. Test with license testers and test tracks before production so reviewers and users never hit a broken paywall.",
          "A minimal server-side verification sketch:"
        ]
      },
      {
        "heading": "Pricing and listing honesty",
        "body": [
          "Prices shown in the app must match Play Console pricing, subscription terms (price, period, trial, renewal) must be clear before purchase, and your store listing must not claim the app is fully free when core features sit behind a paywall. Subscription offers, trials, and introductory pricing must be described accurately in the purchase flow."
        ]
      },
      {
        "heading": "Fixing a payments rejection",
        "body": [
          "Remove external payment links and steering language for digital goods from the Play build, implement Play Billing for those products, and resubmit. If you also distribute outside Play, keep build flavors separate so the Play build never contains the external checkout path for digital goods."
        ]
      },
      {
        "heading": "Secure the rest of the app",
        "body": [
          "Billing correctness is only one part of trust. Scan your release APK for leaked keys, token storage problems, and excess permissions with a free scan at CheckMyAPK — free for 1 app or website."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "On purchase:\n1. Client sends purchaseToken + productId to your server.\n2. Server calls Play Developer API:\n   GET /applications/{package}/purchases/products/{productId}\n       /tokens/{purchaseToken}\n3. Check purchaseState == purchased and acknowledgementState.\n4. Grant entitlement, then acknowledge/consume as appropriate.\n5. Handle RTDN (real-time developer notifications) for renewals,\n   cancellations, and refunds so entitlements stay correct.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I link to my website where users subscribe cheaper?",
        "a": "For digital goods consumed in the app, steering users to external payment from the Play build violates payments policy outside specific programs. Use Play Billing."
      },
      {
        "q": "Do physical goods need Play Billing?",
        "a": "Generally no. Physical goods and real-world services use your own payment processing."
      },
      {
        "q": "What happens if I do not acknowledge a purchase?",
        "a": "Unacknowledged purchases are refunded automatically after a few days. Acknowledge promptly, ideally server-side. ---"
      }
    ]
  },
  {
    "slug": "google-play-subscription-cancellation-policy-requirements",
    "title": "Subscription Cancellation Policy on Google Play: What Your App Must Show",
    "metaTitle": "Play Subscription Cancellation: Required Disclosures | CheckMyAPK",
    "metaDescription": "Subscriptions on Google Play need clear pricing, trial terms, easy cancellation, and honest renewal notices. Here is what your paywall must show.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play subscription cancellation policy requirements"
    ],
    "excerpt": "Subscription apps are rejected for unclear pricing, hidden renewal terms, and cancellation mazes. Clear terms and easy exit keep users and reviewers onside.",
    "summaryPoints": [
      "Show price, billing period, trial terms, and renewal clearly before purchase.",
      "Cancellation must be easy; users manage subscriptions in Google Play.",
      "Handle grace periods, account hold, and restore correctly."
    ],
    "sections": [
      {
        "heading": "Why subscription apps get rejected",
        "body": [
          "Subscription policy violations are usually about clarity and consent. Users must understand what they are paying, how often, when a trial converts to paid, and how to cancel — before they confirm. Rejections and removals follow paywalls that hide the real price behind a weekly figure, present a trial as free without stating the post-trial price, make cancellation deliberately confusing, or keep charging after cancellation because entitlements were never updated. Google also requires subscription offers to be described accurately in the store listing and in the app."
        ]
      },
      {
        "heading": "What the paywall must show",
        "body": [
          "Before purchase, display in plain language:",
          "Do not preselect the most expensive plan with the cheaper option hidden, do not use countdown pressure or fake discounts, and do not describe a paid subscription as \"free\" because it starts with a trial. The purchase confirmation itself is handled by Google Play Billing, but your paywall copy is your responsibility.",
          "A compliant paywall summary block looks like this:"
        ],
        "bullets": [
          "The subscription name and what it unlocks.",
          "Price and billing period (for example \"$9.99/month\"), including taxes where required.",
          "Trial length and the price after the trial ends, if a trial exists.",
          "That the subscription renews automatically until cancelled.",
          "How to cancel: through Google Play subscription settings.",
          "Links to terms of service and privacy policy."
        ]
      },
      {
        "heading": "Cancellation must be easy",
        "body": [
          "Users cancel Play subscriptions in Google Play, and your app must not obstruct that. Provide a \"Manage subscription\" link that deep-links to Play subscription management, explain that access continues until the end of the billing period, and never require contacting support, completing surveys, or deleting the account to cancel. If you also sell subscriptions on your website, make clear which channel a user's subscription belongs to, because cancelling in one place does not cancel the other."
        ]
      },
      {
        "heading": "Handle the lifecycle correctly",
        "body": [
          "Subscriptions change state: renewal, cancellation, grace period after a failed payment, account hold, pause, resubscribe, and refund. Use real-time developer notifications (RTDN) and server-side verification with the Play Developer API so entitlements match reality. During grace period, keep access while Google retries payment; during account hold, suspend access gracefully with a clear message and a path to fix payment. Restore purchases for users who reinstall or switch devices. Getting this wrong means either locking out paying users or giving premium away — both generate complaints and policy attention."
        ]
      },
      {
        "heading": "Trials and introductory offers",
        "body": [
          "If you offer a free trial, state its length and the price that follows wherever the trial is promoted. Eligibility rules (for example, new subscribers only) should be clear. Do not convert users to a different, more expensive plan than the one they agreed to."
        ]
      },
      {
        "heading": "Verify before you ship",
        "body": [
          "Test the full subscription flow with license testers: trial start, conversion, cancellation, grace period, and restore. Then scan the release build for leaked keys and unsafe token storage with a free scan at CheckMyAPK — free for 1 app or website, findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Premium Monthly\n$9.99/month after a 7-day free trial.\nRenews automatically every month until cancelled.\nCancel anytime in Google Play → Payments & subscriptions.\nYou keep Premium until the end of the paid period.\nTerms: https://yourapp.example/terms\nPrivacy: https://yourapp.example/privacy",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Where do users cancel a Play subscription?",
        "a": "In Google Play under Payments & subscriptions. Your app should link there and must not obstruct cancellation."
      },
      {
        "q": "Can I require users to email support to cancel?",
        "a": "No. Cancellation must be easy through Google Play; support-only cancellation is a policy problem."
      },
      {
        "q": "What happens after cancellation?",
        "a": "The user keeps access until the end of the current paid period, then the subscription ends unless they resubscribe. ---"
      }
    ]
  },
  {
    "slug": "google-play-impersonation-policy-trademark",
    "title": "Impersonation Policy on Google Play: Trademark and App Name Mistakes",
    "metaTitle": "Google Play Impersonation Policy and Trademarks | CheckMyAPK",
    "metaDescription": "Using another brand's name, logo, or look in your app or listing violates impersonation policy. Learn the line between compatibility claims and infringement.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play impersonation policy trademark"
    ],
    "excerpt": "Borrowing a famous brand's name or visual identity to get installs is impersonation. Here is how to name and present your app safely.",
    "summaryPoints": [
      "Do not use other brands' names, logos, or trade dress in your app or listing.",
      "Compatibility statements must be truthful, minimal, and not imply endorsement.",
      "Fan, parody, and \"unofficial\" labels do not automatically make it safe."
    ],
    "sections": [
      {
        "heading": "What impersonation covers",
        "body": [
          "Google Play's impersonation policy prohibits apps that pretend to be another app, developer, company, or person, or that misuse trademarks and copyrighted material. The obvious cases are clone apps with a famous name and copied icon. The subtler cases catch honest developers: putting a competitor's brand in your title to capture searches, using a platform's logo in your icon, copying another app's screenshots or description, or styling your listing to look like an official product of a company you do not represent. Reviewers compare your listing and in-app branding against the real brand, and trademark owners can also file complaints that remove your app."
        ]
      },
      {
        "heading": "Naming your app safely",
        "body": [
          "Choose a distinctive name you own. Do not include another company's brand as the main identifier of your app (\"WhatsApp Status Saver\" style titles are the classic violation), and do not add brand names to your developer name. Before committing, search Google Play and trademark databases for conflicts in your category and regions; a name that is free in one country may be registered in another. If you rebrand later, update the title, icon, screenshots, descriptions, and in-app branding together — leftover branding in one screenshot is enough for a violation."
        ]
      },
      {
        "heading": "Compatibility claims: the narrow safe path",
        "body": [
          "You may truthfully state compatibility where it is genuinely relevant, for example that your app works with a file format or service, but it must be minimal, accurate, and must not imply endorsement or official status. Keep such references in the description rather than the title or icon, use plain text rather than the other brand's logo, and add a clear disclaimer where confusion is possible:",
          "Words like \"unofficial\", \"fan-made\", or \"for\" in the title do not cure impersonation if the overall impression still suggests the real brand. Parody and commentary have legal nuances, but store policy is stricter than courtroom arguments — Google can remove first and let you appeal."
        ]
      },
      {
        "heading": "Content inside the app",
        "body": [
          "Impersonation is not only the listing. In-app content that copies another product's interface, characters, music, or artwork, or that presents fake login screens for other services, violates impersonation and deceptive behavior policies and can also look like phishing. If your app legitimately connects to third-party services, use official APIs and sign-in flows, and label connections clearly."
        ]
      },
      {
        "heading": "If you receive a complaint or rejection",
        "body": [
          "Remove the infringing name, artwork, or content everywhere — listing, localizations, in-app assets, and promotional graphics — then resubmit with a note explaining the change. If you believe you have rights (a license, your own trademark), appeal with documentation rather than resubmitting unchanged."
        ]
      },
      {
        "heading": "Build a brand worth protecting",
        "body": [
          "Original naming and artwork protect you from removal and make your app recognizable. Before publishing, also verify the build itself is clean: scan your APK for leaked secrets and excess permissions with a free scan at CheckMyAPK, free for 1 app or website."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Listing copy example\nTitle:        NoteSync — Markdown Notes\nDescription:  \"NoteSync can import Markdown files exported from\n              other note apps. NoteSync is an independent app and\n              is not affiliated with or endorsed by any other\n              note-taking company.\"\nIcon:         Your own artwork only. No third-party logos.\nScreenshots:  Your real UI only. No other brand's interface,\n              characters, or artwork.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I mention a competitor in my description?",
        "a": "Truthful, minimal compatibility references in plain text can be acceptable; using their brand in your title, icon, or as a keyword lure is not."
      },
      {
        "q": "Does adding \"unofficial\" make a fan app safe?",
        "a": "Not by itself. If the overall impression impersonates the brand, policy still applies."
      },
      {
        "q": "What if I have a license to use the brand?",
        "a": "Keep documentation ready and provide it if Google or the trademark owner questions your use. ---"
      }
    ]
  },
  {
    "slug": "google-play-spam-repetitive-content-policy",
    "title": "Spam and Repetitive Content Policy: Why Similar Apps Get Removed",
    "metaTitle": "Google Play Spam Policy: Repetitive Content Rules | CheckMyAPK",
    "metaDescription": "Publishing near-identical apps, copied content, or keyword-stuffed listings violates Play spam policy. Learn how to differentiate and consolidate safely.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play spam repetitive content policy"
    ],
    "excerpt": "Ten copies of the same app with different colors is spam, not a portfolio. Here is where Google Play draws the repetitive-content line.",
    "summaryPoints": [
      "Near-identical apps from one developer violate repetitive content policy.",
      "Copied content with nothing added, and keyword-stuffed listings, are spam.",
      "Consolidate variants into one app with configuration, flavors, or in-app options."
    ],
    "sections": [
      {
        "heading": "What counts as repetitive content",
        "body": [
          "Google Play's spam policy prohibits repetitive content: multiple apps with highly similar functionality, content, and user experience, especially from the same developer account. The typical pattern is a template app republished dozens of times with a new name, color scheme, and keyword-stuffed listing — wallpaper apps, soundboard apps, \"earn money\" clones, or city-by-city copies of the same guide. Also covered: apps whose content is copied from websites or other apps with nothing original added, and listings stuffed with irrelevant keywords to manipulate search. Enforcement ranges from rejection to removal of the apps, and repeated abuse puts the developer account itself at risk."
        ]
      },
      {
        "heading": "Why developers fall into it",
        "body": [
          "Template and white-label work makes duplication easy, and clients sometimes ask for \"the same app, but for our brand.\" A small number of genuinely distinct client apps with different content, branding, and audiences is different from mass-producing near-identical apps to occupy search results. The test reviewers apply is user value: does each app offer a distinct, meaningful experience, or is it the same app wearing a new icon? If your honest answer is the latter, consolidate before Google does it for you."
        ]
      },
      {
        "heading": "How to differentiate or consolidate",
        "body": [
          "A quick catalog audit:"
        ],
        "bullets": [
          "One app, many options: themes, categories, languages, and regions belong inside one app as settings or content packs, not as separate listings.",
          "Real content differences: if variants exist, each needs substantial unique content and functionality, not swapped images and text.",
          "Client apps: keep branding, content, and support genuinely distinct per client, and avoid publishing template demos as separate store apps.",
          "Remove your own duplicates: voluntarily unpublish or merge near-identical apps before enforcement; a clean catalog is easier to defend on appeal."
        ]
      },
      {
        "heading": "Listing spam is spam too",
        "body": [
          "Keyword stuffing in titles and descriptions, irrelevant trending terms, repeated phrases, and misleading tags are listing spam even when the app itself is original. Write descriptions for users, use your real keywords naturally, and keep localized listings equally clean. Fake reviews, incentivized ratings, and install manipulation are separate but related violations that escalate quickly."
        ]
      },
      {
        "heading": "Copied content and WebView wrappers",
        "body": [
          "Apps that merely repackage a website, an RSS feed, or another app's content without original value risk both spam and minimum-functionality enforcement. Add genuine native functionality, original content, or a meaningfully better experience — or do not publish it as an app."
        ]
      },
      {
        "heading": "If you are flagged",
        "body": [
          "Identify the duplicate set, consolidate into the strongest listing, unpublish the rest, clean keyword-stuffed metadata, and appeal or resubmit with a clear explanation of what changed. Resubmitting the same catalog unchanged invites stronger enforcement."
        ]
      },
      {
        "heading": "Ship one strong, safe app",
        "body": [
          "Consolidation focuses your effort on a single listing worth ranking. Before each release, scan that app's APK for leaked secrets, unsafe flags, and excess permissions with a free scan at CheckMyAPK — free for 1 app or website, with findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "For each app in your account, answer:\n1. What unique user value does this app provide?\n2. How is its content different from my other apps?\n3. How is its functionality different?\n4. Would a user be confused choosing between my apps?\nIf answers 1-3 are weak, merge or unpublish the app.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I publish the same app for different clients?",
        "a": "Genuinely distinct client apps with unique branding and content are different from mass duplicates. Near-identical copies risk repetitive-content enforcement."
      },
      {
        "q": "Is a WebView wrapper of my website allowed?",
        "a": "Only with meaningful added app value. Pure wrappers risk minimum-functionality and spam enforcement."
      },
      {
        "q": "What should I do with duplicate apps I already published?",
        "a": "Merge them into one listing and unpublish the duplicates before Google enforces against the catalog. ---"
      }
    ]
  },
  {
    "slug": "google-play-deceptive-behavior-policy",
    "title": "Deceptive Behavior Policy on Google Play: Hidden Features and Misleading Prompts",
    "metaTitle": "Google Play Deceptive Behavior Policy: Fix Guide | CheckMyAPK",
    "metaDescription": "Rejected under Google Play's deceptive behavior policy? Find hidden features, misleading prompts, and fake claims, then fix them before you resubmit.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "google play deceptive behavior policy"
    ],
    "excerpt": "Deceptive behavior rejections are about a gap between what users are told and what your app actually does. Close that gap in the listing, the prompts, and the code.",
    "summaryPoints": [
      "Deceptive behavior covers hidden functionality, misleading permission prompts, fake claims, and behavior that changes after review.",
      "Reviewers compare your store listing, in-app text, and actual behavior — all three must tell the same story.",
      "Remote config must never unlock undisclosed features for real users that reviewers cannot see.",
      "Fix the specific behavior named in the notice, check related screens, and resubmit with a clear note."
    ],
    "sections": [
      {
        "heading": "What the deceptive behavior policy actually covers",
        "body": [
          "Google Play's deceptive behavior policy prohibits apps that mislead users about what they do. In practice, reviewers apply it to a predictable set of patterns: functionality that is hidden or dormant during review and activated later, permission requests whose stated reason does not match the real use, buttons or ads designed to look like system dialogs, claims in the listing that the app cannot support, and settings or toggles that do not do what their labels say. None of these require malicious intent. A growth experiment, a leftover debug screen, or an over-enthusiastic marketing claim can trigger the same notice as a deliberately hidden feature.",
          "The key test is simple: would a reasonable user, reading your listing and your in-app prompts, accurately predict what the app will do? If a feature collects location in the background while your prompt says location is used \"to show nearby results,\" that is a mismatch. If your listing promises offline mode but the app shows a blank screen without network, that is a mismatch. Reviewers document these gaps with screenshots, and the Policy status page in Play Console shows you exactly which screen or claim they flagged."
        ]
      },
      {
        "heading": "Hidden and remotely activated features",
        "body": [
          "The most serious deceptive behavior cases involve code that behaves differently for reviewers than for users. Examples include checking whether the device looks like a review device, using a server flag to enable a gambling, dating, or content feature only after approval, or shipping a \"clean\" first version and enabling the real product in an update that is described as bug fixes. Google treats undisclosed functionality as a trust violation, and it is one of the fastest routes from rejection to suspension.",
          "Remote configuration itself is fine — feature flags, A/B tests, and staged feature launches are normal engineering. The line is disclosure and consistency: every feature reachable by users must be reflected in your listing, your Data safety form, and your policy declarations, and reviewers must be able to reach the same functionality with the test account you provide. If a feature is region-locked, age-gated, or behind a paywall, say so in the App access instructions so the reviewer is not guessing.",
          "A practical audit is to grep your codebase for environment checks that change behavior:",
          "Any branch like this should be removed or replaced with a disclosed, user-facing control. Test accounts should unlock access, not change what the app is."
        ]
      },
      {
        "heading": "Misleading prompts, ads, and system look-alikes",
        "body": [
          "Permission prompts must state the real reason at the moment of asking. If you request notifications to send marketing offers, do not describe the prompt as \"important account alerts.\" If you request contacts for invite features, do not upload the address book for analytics. The same applies to ads and upsells: close buttons must be real, countdown timers must be honest, and an ad must never imitate an Android system dialog, a virus warning, or a Play Store update prompt. Fake \"your phone is infected\" or \"update required\" screens are classic deceptive behavior violations, including when they come from a third-party ad SDK — you are responsible for the ads your app shows, so configure mediation filters and block deceptive categories.",
          "Subscription and pricing screens deserve the same scrutiny. The price, billing period, trial terms, and cancellation path must be visible before purchase, in the same visual weight as the call to action. A trial that silently converts, a price shown per week but billed annually without clear disclosure, or a cancel flow hidden behind support chat will all be read as deception, not as clever conversion design."
        ]
      },
      {
        "heading": "Claims in your listing are part of the app",
        "body": [
          "Metadata is reviewed as behavior. Superlatives you cannot support (\"#1\", \"fastest\", \"guaranteed\"), fake testimonials, screenshots from a different product, and keyword-stuffed titles all fall under metadata and deceptive behavior enforcement. So do health, finance, and security claims: an app that implies it diagnoses, guarantees returns, or \"removes viruses\" must actually do that thing, within the relevant category policies. Rewrite claims into verifiable statements: what the feature does, for whom, and with what limits."
        ]
      },
      {
        "heading": "How to fix a deceptive behavior rejection",
        "body": [
          "First, open Policy status and read the exact issue and evidence. Second, reproduce the flagged flow on the release build with a fresh account, following your own listing as if you were a new user. Third, fix the root mismatch — change the behavior or change the claim, whichever is wrong — and then check sibling screens for the same pattern, because notices often cite one example of a wider issue. Fourth, update related declarations (Data safety, permissions, App access instructions) so they match the fixed behavior. Finally, resubmit with a short note naming what changed. Appeal only when you genuinely believe the reviewer misunderstood, and explain where in the app the compliant behavior can be seen.",
          "Before resubmitting, scan the release build itself for surprises: exported components, leftover debug endpoints, SDKs you forgot you shipped, and permissions your prompts never mention. A free scan at CheckMyAPK covers 1 app or website and shows findings in your browser, so the build you submit matches the story your listing tells."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Red flag pattern: behavior that depends on who is looking\nif (isReviewDevice() || isTestAccount(user)) {\n    showCleanHomeScreen()\n} else {\n    showRealFeature()\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I use feature flags and A/B tests without violating this policy?",
        "a": "Yes, as long as every user-reachable feature is disclosed in your listing and declarations, and reviewers can access the same functionality with your test account. Flags must not hide undisclosed features from review."
      },
      {
        "q": "An ad SDK showed a fake virus warning in my app. Am I responsible?",
        "a": "Yes. You are responsible for ads served in your app. Block deceptive ad categories in your mediation settings, report the creative, and consider removing networks that repeatedly serve misleading ads."
      },
      {
        "q": "Is an exaggerated marketing claim really a policy issue?",
        "a": "Yes. Unsupported superlatives, fake testimonials, and screenshots that do not reflect the real app are enforced under metadata and deceptive behavior rules. Replace them with specific, verifiable claims. ---"
      }
    ]
  },
  {
    "slug": "google-play-broken-functionality-rejection-fix",
    "title": "Broken Functionality Rejection: Crashes and Blank Screens Reviewers Find",
    "metaTitle": "Broken Functionality Rejection on Google Play: Fixes | CheckMyAPK",
    "metaDescription": "Rejected for broken functionality? Fix the crashes, blank screens, and dead buttons reviewers hit, test the release build properly, and resubmit with confidence.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play broken functionality rejection fix"
    ],
    "excerpt": "Broken functionality means the reviewer could not use your app as described. Most causes are release-build problems your debug build never showed you.",
    "summaryPoints": [
      "Reviewers test the release AAB on clean devices, often with fresh accounts and limited network conditions."
    ],
    "sections": [
      {
        "heading": "What \"broken functionality\" means in review",
        "body": [
          "A broken functionality rejection means the app, as submitted, does not work the way the listing describes: it crashes on launch, shows a blank or frozen screen, has buttons that do nothing, cannot complete login or signup, or depends on a server or feature that is not actually available. Reviewers are not grading your architecture. They install the release build on a clean device, open it, try the core flows a new user would try, and record what happens. If that first session fails, the submission fails — even if the same code worked perfectly on your development phone.",
          "This is why broken functionality rejections feel unfair: the bug is usually environmental. Your debug build has different signing, different config, a warm cache, a logged-in session, and a backend pointing at staging. The reviewer's build has none of that. Closing the gap between your test environment and theirs is the whole fix."
        ]
      },
      {
        "heading": "The usual causes, in order",
        "body": [
          "Release-only crashes from code shrinking. R8/ProGuard can strip or rename classes that reflection, serialization, or SDKs need at runtime. The app works in debug and crashes in release on the first screen that touches the stripped code. Keep rules for models, Retrofit/Gson/Moshi types, and SDK entry points, and always smoke-test the minified build.",
          "Missing or wrong release configuration. API keys, base URLs, and feature flags injected per build type are a classic failure: the release build calls a staging server that is off, uses a placeholder key, or has payments in test mode with no way through. Print your effective config in internal builds and verify it before upload.",
          "WebView blank screens. Hybrid apps fail when the remote page requires cookies, JavaScript bridges, or network access the reviewer environment restricts, or when cleartext traffic is blocked in release. A white screen with no error message or retry is treated as broken, full stop. Add loading states, error pages with retry, and offline messaging.",
          "Login walls without a way in. If the app requires an account, the reviewer needs working credentials in App access, or a guest mode that shows real functionality. OTP-only login with no test number, expired demo accounts, and two-factor requirements all read as broken functionality or Play Console Requirements violations.",
          "Placeholder and unfinished content. \"Coming soon\" screens, lorem ipsum, dead menu items, and features that exist in screenshots but not in the build signal an unfinished app. Remove or complete them before submission."
        ]
      },
      {
        "heading": "Reproduce like a reviewer",
        "body": [
          "Download the exact AAB/APK you submitted — from Play Console's app bundle explorer if needed — and install it on a device or emulator with no prior data. Then run this script:",
          "Check logcat or your crash reporter for release-build exceptions during the run. If you cannot reproduce, read the reviewer's evidence in Policy status carefully — device model and screenshots usually pinpoint the flow."
        ]
      },
      {
        "heading": "Fix and resubmit properly",
        "body": [
          "Fix the root cause, not the symptom: a keep rule, a config value, an error state, a working test account. Then rebuild with a higher version code — version codes cannot be reused — and repeat the reviewer script on the new artifact. Update App access instructions if anything about login changed. In your resubmission note, name the broken flow and the fix in one or two sentences. Do not resubmit the same build hoping for a different reviewer; repeated identical submissions escalate enforcement.",
          "Also remove the broken build from every track. An old release sitting in a testing track can keep a violation active even after production is fixed, so replace or deactivate affected releases everywhere."
        ]
      },
      {
        "heading": "Prevent it next release",
        "body": [
          "Make the release build your test build: internal track first, pre-launch report reviewed, crash-free sessions checked, and a fresh-install smoke test in your release checklist. Scan the final artifact for leaked keys, debuggable flags, and exported components before upload — a free scan at CheckMyAPK covers 1 app or website and surfaces release-build problems in your browser before a reviewer does."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "1. Fresh install, airplane mode OFF, no existing account\n2. Launch: does the first screen render within a few seconds?\n3. Sign up / log in with the exact credentials in App access\n4. Complete the core task from your listing description\n5. Rotate, background, and resume the app mid-flow\n6. Toggle airplane mode: error state or blank screen?\n7. Log out and back in; delete account if offered\n8. Check every tab and menu item for dead ends",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "The app works on my phone. Why did the reviewer see a crash?",
        "a": "You likely tested a debug build, a warm install, or a logged-in session. Reviewers use the release artifact on a clean device. Reproduce with a fresh install of the exact submitted build."
      },
      {
        "q": "Can I resubmit the same version code after fixing?",
        "a": "No. Every upload needs a higher version code, even if the previous release was rejected or discarded."
      },
      {
        "q": "My app needs login. How do reviewers test it?",
        "a": "Provide a dedicated, non-expiring test account with sample data in the App access declaration, plus step-by-step instructions for any gated features. ---"
      }
    ]
  },
  {
    "slug": "google-play-minimum-functionality-webview-rejected",
    "title": "Minimum Functionality Policy: Why WebView Wrapper Apps Get Rejected",
    "metaTitle": "Minimum Functionality: WebView Apps Rejected on Play | CheckMyAPK",
    "metaDescription": "WebView wrapper rejected under Google Play's minimum functionality policy? Learn what counts as real app value and how to add native features that pass review.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play minimum functionality webview app rejected"
    ],
    "excerpt": "An app that only wraps a website adds no value over a browser bookmark. Here is where Google draws the line and how hybrid apps stay on the right side of it.",
    "summaryPoints": [
      "Minimum functionality rejects apps that are just a WebView of a website with no native value.",
      "Hybrid frameworks are fine; thin wrappers with no offline support, notifications, or device integration are not."
    ],
    "sections": [
      {
        "heading": "The policy in plain language",
        "body": [
          "Google Play's minimum functionality policy says apps must provide a stable, engaging user experience and must not be mere webviews of a website, collections of links, or repackaged content with nothing added. The reasoning is user-facing: if your app does exactly what opening the site in Chrome does — only slower and with an install step — it does not belong in the store. Reviewers apply this most often to website-to-app converters, single-page WebView shells, and template apps where only the logo and URL change between submissions.",
          "Note what the policy does not say. It does not ban WebViews, hybrid frameworks, or web technology. Capacitor, Cordova, React Native WebView screens, and Trusted Web Activities all ship in successful Play apps. The question is whether the overall product behaves like an app: fast, resilient, integrated with the device, and useful beyond loading a page."
        ]
      },
      {
        "heading": "Signs your app looks like a wrapper",
        "body": [
          "Reviewers form an impression quickly. Warning signs include: the app is a single full-screen WebView with browser chrome behaviors, the back button exits instead of navigating, there is no loading or offline state, pinch-zoom and text selection behave like a web page, external links open inside the app with no way back, and the listing screenshots are just screenshots of the website. If the site goes down and the app becomes a blank white rectangle, that confirms the wrapper impression — and can also trigger a broken functionality rejection.",
          "Another red flag is content that exists only to drive traffic elsewhere: affiliate link collections, PDF viewers for a single document, or an app whose main action is opening another app or store page. Spam and minimum functionality notices often arrive together for template-generated apps."
        ]
      },
      {
        "heading": "Add real app value",
        "body": [
          "The fix is to build the native layer your users actually benefit from. Pick the capabilities that fit your product:",
          "A Trusted Web Activity (TWA) is a legitimate path for high-quality PWAs, but it does not exempt you: the PWA must meet quality criteria, Digital Asset Links must verify, and the experience must still feel like an app. A slow site in a TWA is still a slow wrapper.",
          "Technically, a hybrid shell should at minimum handle errors and navigation deliberately:",
          "That snippet alone does not pass review — it is table stakes. The native features around it are what demonstrate value."
        ],
        "bullets": [
          "Push notifications for genuinely useful events, with proper permission prompts and opt-outs.",
          "Offline support: cached content, queued actions, and a designed offline screen instead of a browser error.",
          "Device integration: camera, file picker, share sheet and share targets, widgets, app shortcuts, biometric unlock.",
          "Native navigation: bottom tabs, native headers, proper back-stack behavior, deep links and App Links that open the right screen.",
          "Performance: local bundling of the app shell so first paint is instant, skeleton screens while data loads."
        ]
      },
      {
        "heading": "Your website's policies become your app's policies",
        "body": [
          "Wrapping a site imports its compliance surface. If the site sells digital goods, Play Billing rules apply inside the app. If the site shows ads, ad policies apply. If the site collects data through cookies and trackers, your Data safety form must declare it. Many wrapper rejections are really payment or data rejections discovered through the WebView. Audit the wrapped experience as if you built it natively, because for policy purposes you did."
        ]
      },
      {
        "heading": "Resubmitting after a minimum functionality rejection",
        "body": [
          "Do not resubmit with a new icon and the same shell. Add the native capabilities, update screenshots to show app-specific features, and describe the app value in your listing and resubmission note: offline mode, notifications, widgets, whatever you built. Test on a clean device with the site unreachable to prove the app still behaves like an app.",
          "Before you upload the new build, scan it for the usual hybrid-app risks — cleartext traffic, JavaScript bridges exposed to arbitrary pages, leaked keys in bundled assets. A free scan at CheckMyAPK covers 1 app or website and shows findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "webView.webViewClient = object : WebViewClient() {\n    override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {\n        if (request.isForMainFrame) showOfflineScreenWithRetry()\n    }\n    override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {\n        // Keep your domain in-app; open external links in the browser\n        return !request.url.host.endsWith(\"example.com\")\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Are Capacitor or Cordova apps allowed on Google Play?",
        "a": "Yes. Hybrid frameworks are fine. Rejection happens when the result is a thin wrapper with no native value, poor performance, or no offline/error handling."
      },
      {
        "q": "Does a Trusted Web Activity avoid this policy?",
        "a": "No. TWAs must meet PWA quality criteria and the experience must still function like an app. A slow or broken site in a TWA can still be rejected."
      },
      {
        "q": "What is the fastest way to add app value?",
        "a": "Push notifications for real events, offline caching with a designed offline state, native navigation, and share/deep-link integration usually change the review outcome more than visual redesign. ---"
      }
    ]
  },
  {
    "slug": "google-play-organization-account-required",
    "title": "Organization Account Required on Google Play: Finance and Health Apps",
    "metaTitle": "Organization Account Required on Google Play: Guide | CheckMyAPK",
    "metaDescription": "Told your finance or health app needs an organization account on Google Play? Learn which categories require it, how D-U-N-S verification works, and how to transfer.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play organization account required finance health apps"
    ],
    "excerpt": "Some app categories can only be published by organizations, not personal developer accounts. If your app touches money or health, plan for this before you build your launch around a personal account.",
    "summaryPoints": [
      "Financial services, health/medical, and certain other categories require an organization developer account.",
      "Organization accounts verify the legal entity, typically with a D-U-N-S number, and show the organization name publicly.",
      "Personal accounts that select these categories or declare these features get blocked at review.",
      "You can register a new organization account and transfer the app, or convert where eligible — start early, verification takes time."
    ],
    "sections": [
      {
        "heading": "Which apps need an organization account",
        "body": [
          "Since 31 August 2024, new Google Play developer accounts must register as an organization if they provide certain services. The categories most developers hit are financial products and services — banking, loans, stock trading, investment funds, cryptocurrency software wallets and exchanges — and health apps, including medical apps and human-subjects research apps. Other regulated categories exist too, such as apps for children in some contexts and government apps. The trigger is what your app does and declares: selecting a finance or health category, or declaring features in App content that imply regulated services, can route your submission into the organization requirement even if you think of your app as \"just a tool.\"",
          "This surprises indie developers regularly. A loan calculator that also brokers loan offers, a symptom checker that edges into diagnosis, a crypto portfolio tracker that adds wallet functionality — each can cross the line from general app to regulated service. Read the Play Console Requirements policy for your exact category before assuming a personal account is enough."
        ]
      },
      {
        "heading": "Why Google requires it",
        "body": [
          "Organization accounts tie the listing to a verifiable legal entity. That gives users, regulators, and Google an accountable publisher for apps that move money or affect health decisions, and it enables additional checks such as licensing declarations for financial services in specific countries. The organization name and address are shown publicly on the store listing, which is itself a trust signal in these categories."
        ]
      },
      {
        "heading": "What registration involves",
        "body": [
          "Registering an organization account requires a D-U-N-S number for your legal entity — a nine-digit identifier issued by Dun & Bradstreet — plus organization details that must match the D-U-N-S record exactly: legal name, address, and contact information. Mismatches between the D-U-N-S record and your Play Console entries are the most common cause of verification stalls. If your entity has no D-U-N-S number, requesting one can take days to weeks depending on country, so start before your launch date, not after a rejection.",
          "You will also complete identity verification for the account holder, provide a public developer contact email and phone, and pay the one-time registration fee. Organization accounts are exempt from the closed-testing requirement that applies to new personal accounts, which is a genuine scheduling advantage for regulated apps."
        ]
      },
      {
        "heading": "Already published on a personal account?",
        "body": [
          "If review tells you an existing app must move, the usual path is to register the organization account, then transfer the app to it through Play Console's app transfer process. Transfers preserve the listing, ratings, and user base when done correctly, but they have prerequisites: both accounts in good standing, no active policy strikes blocking transfer, and coordination of signing keys and linked services such as Firebase, AdMob, and Play Billing subscriptions. Plan the transfer carefully — subscriptions and in-app purchases need attention so existing users keep what they paid for.",
          "Do not try to route around the requirement by misdeclaring your category. Declaring a lending app as a \"utility\" to stay on a personal account converts an administrative problem into a deceptive behavior problem, with far worse enforcement outcomes."
        ]
      },
      {
        "heading": "Category declarations still apply",
        "body": [
          "An organization account is necessary, not sufficient. Financial apps may need licensing declarations per country and must follow personal-loan and crypto policies. Health apps must follow medical claims rules and may need regulatory clearance statements. Your Data safety form, privacy policy, and account deletion flow are scrutinized harder in these categories because the data is sensitive.",
          "Given that scrutiny, audit the build before submission: leaked keys, insecure storage of health or financial data, and cleartext endpoints are exactly what reviewers and attackers look for. A free scan at CheckMyAPK covers 1 app or website and shows findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Organization account checklist\n[ ] Legal entity formed (company/LLP/registered business)\n[ ] D-U-N-S number issued; name/address match entity records\n[ ] Play Console organization registration completed\n[ ] Identity verification for account owner passed\n[ ] Public contact email + phone verified\n[ ] Category-specific declarations ready (e.g., financial features, health)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "I am a solo developer with a finance app. Do I really need a company?",
        "a": "If your app provides regulated financial services, yes — you need a legal entity and an organization account. A purely informational app may not, but check the Play Console Requirements policy for your exact features."
      },
      {
        "q": "How long does D-U-N-S verification take?",
        "a": "It varies by country and record quality. If your entity already has a D-U-N-S number with matching details, verification is much faster than requesting a new number."
      },
      {
        "q": "Will transferring my app lose ratings and users?",
        "a": "A proper Play Console app transfer preserves the listing, ratings, reviews, and installs. Coordinate signing, billing, and linked services carefully before starting. ---"
      }
    ]
  },
  {
    "slug": "google-play-developer-account-verification-duns",
    "title": "Google Play Developer Account Verification: Identity and D-U-N-S Steps",
    "metaTitle": "Play Developer Account Verification & D-U-N-S Steps | CheckMyAPK",
    "metaDescription": "Stuck on Google Play developer account verification? Follow the identity and D-U-N-S steps for personal and organization accounts and fix common mismatches.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play developer account verification duns"
    ],
    "excerpt": "Verification is now a gate, not a formality: unverified accounts cannot publish. Most delays come from name and address mismatches you can prevent.",
    "summaryPoints": [
      "Personal accounts verify identity with government ID; organization accounts also verify the legal entity via D-U-N-S.",
      "Details must match documents and D-U-N-S records exactly — abbreviations and old addresses cause stalls.",
      "Developer name, contact email, and phone are public and must be verified.",
      "Start verification early; D-U-N-S issuance and corrections can take days to weeks."
    ],
    "sections": [
      {
        "heading": "Why verification blocks publishing",
        "body": [
          "Google Play requires developer identity verification before you can publish apps. New accounts verify during registration; existing accounts were given deadlines to complete verification or lose publishing ability. The purpose is accountability: users see who publishes an app, and Google can enforce policy against a real person or entity rather than a disposable account. Treat verification as part of your launch timeline, alongside closed testing for personal accounts and category declarations.",
          "There are two tracks. Personal accounts verify an individual. Organization accounts verify both the account holder and the legal entity. Choosing the wrong account type is expensive — account type generally cannot be changed later, and moving apps means an app transfer — so decide based on what you will publish: regulated categories such as finance and health require an organization account, while most indie apps belong on a personal account."
        ]
      },
      {
        "heading": "Personal account verification",
        "body": [
          "You will provide your legal name and address and verify identity with a government-issued ID. The name on the account must match the ID. Common failures are mundane: a nickname instead of the legal name, a name order difference, an expired document, or a blurry photo where text cannot be read. Use a clear, full-color image of a valid document, enter details exactly as printed, and make sure your public developer name — which can differ from your legal name within policy — does not impersonate another brand.",
          "Personal accounts created after 13 November 2023 also face the closed-testing requirement for production access: at least 12 testers opted in for 14 consecutive days. Verification plus testing means a new personal account cannot publish to production on day one, so register weeks before launch."
        ]
      },
      {
        "heading": "Organization account verification and D-U-N-S",
        "body": [
          "Organization registration requires a D-U-N-S number, the nine-digit business identifier issued by Dun & Bradstreet. Google checks your entered legal entity name and address against the D-U-N-S record. The record is the source of truth: if your company moved, rebranded, or the D-U-N-S record uses a different legal name format, update the record first or enter details exactly as the record shows them.",
          "If your entity has no D-U-N-S number, request one through Dun & Bradstreet or Google's lookup flow. Issuance timelines vary by country; some are fast, others take weeks, and corrections to an existing record also take time. This is the single longest pole in organization account setup, so start it before you finish the app."
        ]
      },
      {
        "heading": "Public contact details",
        "body": [
          "Your developer email and phone number are shown on your store listings and must be verified. Use addresses you actually monitor: policy notices, user complaints, and verification reminders go there, and missing a deadline because mail went to an abandoned inbox is an avoidable way to lose publishing access. Keep contact details current whenever your team or entity changes."
        ]
      },
      {
        "heading": "Fixing a stuck verification",
        "body": [
          "Read the specific error in Play Console first — it usually names the mismatched field. Compare character by character: legal suffixes (Ltd vs Limited), punctuation, transliteration, and address lines. For D-U-N-S mismatches, correct the Dun & Bradstreet record rather than repeatedly resubmitting the same Play Console form. If documents are rejected for quality, re-upload a sharper image in good light with all corners visible. Avoid creating duplicate accounts to escape a stuck verification; duplicate accounts created to evade enforcement are themselves a policy violation and can get all related accounts terminated.",
          "While verification runs, use the time well: finish your Data safety form, privacy policy, account deletion flow, and closed test. Scan the release build for leaked keys and unsafe flags so your first submission is clean — a free scan at CheckMyAPK covers 1 app or website and shows findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Verification prep checklist\nPersonal:\n[ ] Legal name + address exactly as on government ID\n[ ] Valid, unexpired ID; clear photo/scan\n[ ] Public developer name (no impersonation)\n[ ] Contact email + phone you control (public, verified)\n\nOrganization:\n[ ] D-U-N-S number for the legal entity\n[ ] Entity name/address match D-U-N-S record character-for-character\n[ ] Account holder identity documents ready\n[ ] Public organization contact email + phone verified",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I change a personal account to an organization account later?",
        "a": "Generally no. You register a new organization account and transfer your apps to it. Choose the right type at registration if you plan regulated-category apps."
      },
      {
        "q": "My D-U-N-S details do not match my company documents. What do I do?",
        "a": "Update the Dun & Bradstreet record so it matches your legal entity, then enter the corrected details in Play Console. Resubmitting mismatched data will keep failing."
      },
      {
        "q": "How early should I start verification?",
        "a": "Weeks before launch. D-U-N-S issuance or corrections and, for personal accounts, the 14-day closed test are the long poles. ---"
      }
    ]
  },
  {
    "slug": "lost-upload-key-google-play-reset",
    "title": "Lost Your Upload Key? How to Reset It in Play Console",
    "metaTitle": "Lost Upload Key on Google Play? How to Reset It | CheckMyAPK",
    "metaDescription": "Lost or compromised your Google Play upload key? Request an upload key reset in Play Console, generate a new keystore safely, and keep publishing updates.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "lost upload key google play reset"
    ],
    "excerpt": "Losing your upload key is recoverable if you use Play App Signing. Losing your app signing key without it is a much harder problem — know which key you lost.",
    "summaryPoints": [
      "With Play App Signing, Google holds the app signing key and you hold only the upload key, which can be reset.",
      "Generate a new keystore, export its certificate as PEM, and request the reset in Play Console.",
      "Reset approval takes time and applies per app; plan releases around it.",
      "Back up keystores offline with passwords in a vault so you never repeat this."
    ],
    "sections": [
      {
        "heading": "First, identify which key you lost",
        "body": [
          "Android apps involve two keys under Play App Signing. The app signing key is the identity users' devices trust; Google holds and protects it. The upload key is yours: you sign each AAB with it, and Google verifies the signature, strips it, and re-signs with the app signing key for distribution. If you lost the upload key, you can reset it and keep updating the same app. If your app predates Play App Signing and you lost the original signing key itself, you generally cannot update the existing listing and may need a new package name and listing — which is exactly why enrolling in Play App Signing matters.",
          "Also distinguish \"lost\" from \"compromised.\" If the upload keystore or its password may have leaked — committed to a public repo, shared in chat, stored on a lost laptop — treat it as compromised and reset it even if you still have the file. Anyone with your upload key can submit updates to your app until the reset completes."
        ]
      },
      {
        "heading": "Generate a new upload keystore",
        "body": [
          "Create a fresh keystore with a strong password, and store it properly this time:",
          "Use a unique, long password, keep the keystore out of version control, and record the alias and passwords in a password manager or secrets vault. A .gitignore entry for *.jks and *.keystore is non-negotiable."
        ]
      },
      {
        "heading": "Request the reset in Play Console",
        "body": [
          "In Play Console, go to your app, then Release → Setup → App signing (menu labels vary slightly over time). Under the upload key section, request an upload key reset and upload the new upload_certificate.pem. Only the account owner can complete certain steps, and Google may require additional verification. Approval is not instant — it can take a couple of days — and the new key becomes valid for uploads once the reset is confirmed. Until then, you cannot upload new bundles signed with either key for that app, so do not start a reset in the middle of an urgent hotfix unless the key is compromised.",
          "If you do not see the reset option, check that you are the account owner, that the app uses Play App Signing, and that you are looking at the correct app — resets are per app, not per account. Teams with many apps and one shared upload key must reset it for each app individually, which is an argument for per-app keys or at least a documented key inventory."
        ]
      },
      {
        "heading": "After the reset",
        "body": [
          "Update your CI secrets with the new keystore and passwords, remove the old key from every machine and secret store, and sign your next release with the new upload key. Verify the first upload carefully: Play Console shows signing details for the release, and a successful upload confirms the new key is active. If the old key was compromised, also rotate any other secrets that lived alongside it — API keys, service account JSON, store credentials — because a leaked folder rarely contains only one secret."
        ]
      },
      {
        "heading": "Never lose it again",
        "body": [
          "Keep at least two backups in separate locations, one offline. Store passwords in a vault, not in a text file next to the keystore. Document which apps use which key, who has access, and the reset procedure, so a team member leaving does not become a release emergency. Periodically verify you can actually sign with the backed-up keystore — an untested backup is a hope, not a backup.",
          "While you are hardening release hygiene, scan your latest build for leaked secrets and unsafe flags before the next upload. A free scan at CheckMyAPK covers 1 app or website and shows findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "keytool -genkeypair -v \\\n  -keystore upload-keystore.jks \\\n  -alias upload \\\n  -keyalg RSA -keysize 2048 -validity 10000\n\n# Export the certificate Play Console asks for\nkeytool -export -rfc \\\n  -keystore upload-keystore.jks \\\n  -alias upload \\\n  -file upload_certificate.pem",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I reset my upload key myself instantly?",
        "a": "You request the reset in Play Console with a new certificate, but Google reviews and activates it, which can take a couple of days. Plan releases around that window."
      },
      {
        "q": "What if I never enrolled in Play App Signing and lost my signing key?",
        "a": "You generally cannot update the existing app listing, because devices trust the original signing key. You would need a new package name and listing. Enroll in Play App Signing for future apps."
      },
      {
        "q": "My upload key was committed to GitHub. Is resetting enough?",
        "a": "Reset the key, remove it from the repository history, and rotate any other secrets that were exposed with it. Assume the key is compromised from the moment it was public. ---"
      }
    ]
  },
  {
    "slug": "play-app-signing-upload-key-vs-app-signing-key",
    "title": "Play App Signing: Upload Key vs App Signing Key Explained",
    "metaTitle": "Play App Signing: Upload Key vs Signing Key | CheckMyAPK",
    "metaDescription": "Upload key vs app signing key in Play App Signing, explained simply: who holds each key, what happens if you lose one, and how to set up signing safely.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "play app signing upload key vs app signing key"
    ],
    "excerpt": "Two keys, two jobs. Confusing them is how developers lock themselves out of their own apps — or panic unnecessarily when an upload key is lost.",
    "summaryPoints": [
      "The app signing key is your app's identity on devices; Google holds it under Play App Signing.",
      "The upload key is yours; it authenticates uploads to Play Console and can be reset if lost or compromised.",
      "Play App Signing is required for new apps using AAB and enables optimized delivery."
    ],
    "sections": [
      {
        "heading": "Why Android signing identity matters",
        "body": [
          "Android uses signing certificates to decide whether an update really comes from the same developer as the installed app. If an update is signed with a different app signing key, devices refuse it. That makes the app signing key the most important credential in your app's life: lose it without a recovery path and you can never update your installed base again. Play App Signing exists to remove that single point of failure by splitting signing into two keys with different owners and different recovery rules."
        ]
      },
      {
        "heading": "The two keys, side by side",
        "body": [
          "The app signing key signs the APKs delivered to users. Under Play App Signing, Google generates or receives this key and stores it in its own secure infrastructure. You never handle it day to day. Its certificate fingerprint is what third-party services — Firebase, Google Maps, sign-in providers — should trust for your production app, which is why the SHA-1/SHA-256 you register in those consoles must come from Play Console's app signing certificate, not your local keystore.",
          "The upload key is a separate key pair you generate and keep. You sign each AAB with it before uploading. Play Console verifies the upload signature against the registered upload certificate, then re-signs the generated APKs with the app signing key. If the upload key is lost or compromised, you request a reset, register a new upload certificate, and keep publishing — users see no change because the app signing key never changed."
        ]
      },
      {
        "heading": "Setting it up correctly",
        "body": [
          "New apps publishing AABs use Play App Signing by default. When you create the app, you can let Google generate the app signing key, or upload an existing one if you are migrating. Then generate your upload keystore locally:",
          "Example:\nkeytool -genkeypair -v -keystore upload-keystore.jks \\\n  -alias upload -keyalg RSA -keysize 2048 -validity 10000",
          "Configure your release signing config to use that keystore, with passwords supplied from environment variables or CI secrets — never hardcoded in build.gradle and committed. In Play Console under Release → Setup → App signing, you will find both certificates' fingerprints; copy the app signing SHA-1/SHA-256 into Firebase, Maps, and OAuth configurations, and keep the upload certificate fingerprint for internal-track testing where builds are signed with the upload key.",
          "A frequent bug: Google Sign-In or Maps works in internal testing but fails in production because only the upload key's fingerprint was registered. Register both fingerprints in your service consoles and label them clearly."
        ]
      },
      {
        "heading": "What happens when keys are lost or leaked",
        "body": [
          "Lost upload key: request a reset with a new certificate; approval takes some days; updates resume. Leaked upload key: same reset, urgently, plus rotation of anything stored with it. Lost app signing key under Play App Signing: not your problem — Google holds it. Lost app signing key without Play App Signing (legacy apps): you generally cannot update the listing and must start over with a new package name. That asymmetry is the entire argument for enrolling every app.",
          "Key upgrades are also possible in limited circumstances under Play App Signing, for example if a key is compromised, with Google managing the transition so existing users can still update. That is another recovery path that simply does not exist when you self-manage the only signing key."
        ]
      },
      {
        "heading": "Operational hygiene",
        "body": [
          "Treat the upload keystore as a production credential. Store it in a secrets manager or encrypted backup, keep an offline copy, restrict CI access, and document which apps use which key. Add *.jks and *.keystore to .gitignore on day one. When a team member with key access leaves, rotate the upload key — the reset process makes rotation cheap, so use it.",
          "Finally, remember that signing proves origin, not safety. A correctly signed build can still leak API keys or ship debuggable flags. Scan the release artifact before upload; a free scan at CheckMyAPK covers 1 app or website and shows findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "You build AAB ──sign with UPLOAD key──▶ Play Console verifies\n                                              │\n                              re-signs with APP SIGNING key (Google-held)\n                                              ▼\n                                   APKs delivered to users",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Which SHA-1 do I put in Firebase?",
        "a": "The app signing certificate SHA-1 from Play Console for production, plus your upload/debug fingerprints for testing builds. Registering only the upload key is a common cause of production sign-in failures."
      },
      {
        "q": "Can I use the same upload key for all my apps?",
        "a": "Technically yes, but a leak then affects every app and resets must be done per app. Separate keys per app limit the blast radius."
      },
      {
        "q": "Is Play App Signing optional for new apps?",
        "a": "For new apps publishing Android App Bundles, Play App Signing is the standard and effectively required path. It also enables Play's optimized APK generation and delivery. ---"
      }
    ]
  },
  {
    "slug": "google-play-staged-rollout-halt-rollback",
    "title": "Staged Rollout on Google Play: How to Halt and Roll Back a Bad Release",
    "metaTitle": "Staged Rollout on Google Play: Halt & Roll Back | CheckMyAPK",
    "metaDescription": "Bad release in staged rollout on Google Play? Halt the rollout, ship a fixed build with a higher version code, and use staged percentages to limit damage.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play staged rollout halt rollback"
    ],
    "excerpt": "You cannot truly roll back on Google Play — but halting a staged rollout and shipping a fix fast achieves the same goal if you prepare before you need it.",
    "summaryPoints": [
      "Staged rollout releases an update to a percentage of users first; you control increasing, halting, and resuming."
    ],
    "sections": [
      {
        "heading": "How staged rollout works",
        "body": [
          "A staged rollout releases your update to a fraction of your users — you choose the starting percentage, commonly a small slice such as 1% or 5% — and you manually increase it as confidence grows. Play Console lets you halt a rollout, which stops the update from reaching additional users, and resume or increase it later. Users who already received the update keep it; halting does not uninstall anything. Staged rollout applies to production updates, and it is your main blast-radius control for risky changes: new SDKs, migrations, payment changes, or a new target API level.",
          "Choose percentages based on your install base and monitoring. A small app may need a larger percentage to get meaningful crash data quickly; a large app can learn plenty from 1%. The point is to watch real-device signals — crash rate, ANRs, login success, purchase completion — before the whole base is exposed."
        ]
      },
      {
        "heading": "When a release goes bad: halt first",
        "body": [
          "The moment signals turn — crash spike in Android Vitals, your crash reporter lighting up, support tickets describing the same failure — halt the rollout in Play Console under the production release. Halting is reversible and costs nothing; every minute of delay expands the affected population. Do not wait for certainty about root cause before halting. You can always resume if the alarm turns out false.",
          "Then assess scope: which version codes are affected, what percentage received it, and whether server-side switches can mitigate. If the bug is behind a feature flag or remote config, disabling it may fix affected users without a new build. If the app crashes on launch for affected users, only a new build helps, and speed matters more than elegance."
        ]
      },
      {
        "heading": "The \"rollback\" is a roll-forward",
        "body": [
          "Google Play does not let users downgrade to a previous version code. Rolling back therefore means shipping a corrected build with a higher version code than the bad release. Practical options, fastest first:",
          "Keep the previous release's source tagged and buildable. A rollback you cannot build because dependencies moved or signing config changed is not a rollback plan. Tag every production release in version control and record its version code.",
          "Review time applies to the fix too. Expedited review is not guaranteed, which is another reason halting early matters: the affected population stays small while the corrected build is reviewed. If the bad version is actively harming users — data loss, security exposure — say so clearly in the release notes for reviewers."
        ],
        "bullets": [
          "Rebuild the previous known-good code with a bumped version code and release it. This is the true rollback: same code users had before, new version number.",
          "Hotfix the bad release if the fix is small and well understood, then stage it quickly but still in steps.",
          "Server-side mitigation while the fixed build goes through review."
        ]
      },
      {
        "heading": "Resuming and expanding safely",
        "body": [
          "After the fixed build is live, stage it again rather than going straight to 100%, especially if the fix touched the same code that failed. Watch the same metrics that caught the problem, compare crash rate against the previous good version in Android Vitals, and expand in steps. If you halted a rollout and later resume the same release, remember that users who skipped it will now receive it — only resume a release you still believe in.",
          "Communicate with users in the listing's release notes when a visible bug was fixed; a short, honest note reduces angry reviews more than silence."
        ]
      },
      {
        "heading": "Make staged rollout your default",
        "body": [
          "Treat every production update as staged unless it is itself an emergency fix. Pair rollouts with crash monitoring alerts, a tagged known-good build, feature flags for risky features, and a pre-upload scan of the release artifact. A free scan at CheckMyAPK covers 1 app or website and catches leaked keys and unsafe flags before they become rollout incidents."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Bad release:      versionCode 120  (halted at 10%)\nRollback build:   versionCode 121  (code from 119, known good)\nHotfix build:     versionCode 122  (fix on top of 120, staged again)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I roll users back to the previous version on Google Play?",
        "a": "No. Devices do not downgrade version codes. Ship the previous known-good code as a new build with a higher version code."
      },
      {
        "q": "What does halting a rollout actually do?",
        "a": "It stops the update from reaching more users. Users who already updated keep that version until you ship a fixed build."
      },
      {
        "q": "What starting percentage should I use?",
        "a": "Small enough to limit damage, large enough to generate crash and usage signals quickly for your install base. Many teams start around 1–5% for large apps and higher for small ones. ---"
      }
    ]
  },
  {
    "slug": "google-play-pre-launch-report-crashes-fix",
    "title": "Pre-Launch Report on Google Play: How to Fix Crashes Before Release",
    "metaTitle": "Play Pre-Launch Report: Fix Crashes Before Release | CheckMyAPK",
    "metaDescription": "Use Google Play's pre-launch report to find crashes, ANRs, and accessibility issues on real devices before release, and fix what the automated tests uncover.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "google play pre-launch report crashes fix"
    ],
    "excerpt": "Every AAB you upload to a testing track gets exercised on real devices by automated crawlers. Reading that report properly is free QA most teams ignore.",
    "summaryPoints": [
      "The pre-launch report runs your app on a range of real devices and reports crashes, ANRs, performance, accessibility, and security issues.",
      "It triggers on testing-track uploads; you can provide test credentials and deep links to reach gated flows.",
      "Fix crashes and ANRs first, then accessibility and performance warnings.",
      "It complements, not replaces, your own testing on the release build."
    ],
    "sections": [
      {
        "heading": "What the pre-launch report is",
        "body": [
          "When you upload an AAB to a testing track, Google Play automatically installs and exercises your app on a set of real Android devices with different screen sizes, Android versions, and hardware. Automated crawlers tap through screens, and the resulting pre-launch report — found in Play Console under Release → Testing → Pre-launch report — groups findings into stability (crashes and ANRs), performance (startup time, frame rendering, memory), accessibility (touch target size, contrast, content labels), and security and privacy warnings.",
          "This is genuinely valuable because it runs the exact release artifact, signed and shrunk, on hardware you do not own. Release-only crashes from R8 stripping, native library issues on specific ABIs, and layout breakage on small screens surface here before users or reviewers find them. The report is available for testing tracks, so the workflow is: upload to internal or closed testing first, read the report, fix, then promote."
        ]
      },
      {
        "heading": "Help the crawler reach your app",
        "body": [
          "Automated testing only covers what it can reach. If your app starts with a login wall, the crawler sees one screen unless you provide test credentials in the pre-launch report settings. Provide a dedicated test account with sample data — the same discipline as App access for reviewers. You can also supply deep links to important screens and, for games or media apps, demo loops or test scripts in supported formats so the crawler exercises real gameplay or playback instead of a menu.",
          "Keep credentials current. An expired test password silently reduces your report to a login screen screenshot, and teams then wonder why the report found nothing."
        ]
      },
      {
        "heading": "Reading and fixing the findings",
        "body": [
          "Start with stability. Each crash includes a stack trace, device, and Android version. Reproduce locally with the release build, fix the root cause, and check whether the same code path exists elsewhere. ANRs usually point at main-thread work: network or disk I/O on the UI thread, heavy layout inflation, or locks held during startup. Move work off the main thread and defer non-critical initialization.",
          "Performance findings — slow cold start, janky frames, excessive memory — matter because they correlate with uninstalls and poor Android Vitals. Accessibility findings are quick wins with outsized impact: touch targets below recommended size, low-contrast text, and missing content descriptions affect real users and are cheap to fix once listed.",
          "Security warnings in the report deserve attention before promotion: exported components without permission protection, cleartext traffic, or outdated libraries with known issues. Treat the report as a checklist, not a grade."
        ]
      },
      {
        "heading": "Limits of automated testing",
        "body": [
          "The crawler does not understand your business logic. It will not complete a purchase flow correctly, verify that account deletion deletes server data, or notice that your Data safety form contradicts an SDK. It also cannot judge whether your listing claims match behavior. Use the report as a safety net under your own testing: fresh-install smoke test, core-flow test with the reviewer account, and a scan of the artifact for leaked secrets and unsafe flags.",
          "Timing matters too. The report takes time to generate after upload, so build it into your release schedule instead of uploading to production at the last minute and skipping it. Teams that promote from internal testing as a habit get this QA for free on every release.",
          "Before promotion, scan the same AAB for what automated crawling cannot see — hardcoded keys, debuggable flags, exported components, cleartext endpoints. A free scan at CheckMyAPK covers 1 app or website and shows findings in your browser."
        ]
      },
      {
        "heading": "Turn the report into a release habit",
        "body": [
          "The teams that benefit most treat the pre-launch report as a gate, not a notification. Define your promotion criteria in advance: no new crashes, no new ANRs, no unresolved security warnings, and accessibility issues either fixed or ticketed with owners. Compare each report against the previous release rather than judging it in isolation — a warning that existed for three releases is technical debt, while a warning that appeared today is a regression you just introduced and can still cheaply revert. Keep the test account, deep links, and demo assets maintained alongside the app, updating them whenever login or navigation changes, because stale test setup quietly turns a thorough report into a shallow one. Over a few releases, this habit compounds: fewer reviewer surprises, cleaner Android Vitals, and a production rollout that is boring in the best possible way."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Pre-launch report triage order\n1. Crashes (any device)          -> fix before promotion\n2. ANRs                          -> fix before promotion\n3. Security/privacy warnings     -> fix or document why safe\n4. Startup + rendering warnings  -> fix if trending worse\n5. Accessibility issues          -> batch-fix, cheap and visible",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Which tracks generate a pre-launch report?",
        "a": "Uploads to testing tracks (internal, closed, open) trigger the report. Uploading straight to production skips your chance to fix findings first."
      },
      {
        "q": "The report only shows my login screen. Why?",
        "a": "The crawler could not get past authentication. Add working test credentials and deep links in the pre-launch report settings."
      },
      {
        "q": "Do pre-launch crashes block my release?",
        "a": "The report itself is advisory, but the same crashes in production hurt Android Vitals and can trigger broken functionality issues. Fix stability findings before promoting. ---"
      }
    ]
  },
  {
    "slug": "android-vitals-crash-rate-anr-thresholds",
    "title": "Android Vitals: Crash Rate and ANR Thresholds That Hurt Your App",
    "metaTitle": "Android Vitals Crash & ANR Thresholds Explained | CheckMyAPK",
    "metaDescription": "Android Vitals crash rate and ANR thresholds affect your Play Store visibility. Learn the bad-behavior thresholds, how rates are measured, and how to fix them.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "android vitals crash rate anr threshold"
    ],
    "excerpt": "Crash and ANR rates are not just quality metrics — crossing Google's thresholds can reduce your app's visibility in Play Store discovery.",
    "summaryPoints": [
      "Android Vitals tracks crash rate, ANR rate, excessive wakeups, and other stability and performance signals from real users.",
      "Google defines bad-behavior thresholds; exceeding them can reduce discoverability and trigger warnings.",
      "Rates are measured per daily active users on specific device models and Android versions, not just overall.",
      "Fix top crash clusters, main-thread blocking, and startup work to stay under thresholds."
    ],
    "sections": [
      {
        "heading": "What Android Vitals measures",
        "body": [
          "Android Vitals is Google Play's quality dashboard, built from anonymized data from real Android devices. Core metrics include user-perceived crash rate, user-perceived ANR (Application Not Responding) rate, excessive wakeups, stuck partial wake locks, and rendering and startup performance. You will find it in Play Console under Quality → Android Vitals, with breakdowns by app version, device model, and Android version, plus stack traces for the top crash and ANR clusters.",
          "Unlike your own crash reporter, Vitals reflects the whole installed base, including devices and Android versions you never test on. That makes it the source of truth for whether a release actually improved stability, and the metric Google itself uses when deciding whether your app's quality should affect its visibility."
        ]
      },
      {
        "heading": "The thresholds that matter",
        "body": [
          "Google publishes bad-behavior thresholds for core vitals. For user-perceived crash rate, the overall threshold is around 1.09% of daily active users experiencing a crash, with a stricter per-device-model threshold around 8% on a specific model. For user-perceived ANR rate, the overall threshold is around 0.47%, again with a per-device-model threshold around 8%. Exact values are documented in Play Console and can be updated by Google, so check the current numbers there rather than hardcoding them into your process.",
          "Crossing these thresholds has consequences beyond a red dashboard. Google has stated that apps exceeding bad-behavior thresholds may see reduced visibility in Play Store discovery surfaces such as search and recommendations, and you will receive warnings in Play Console. In other words, stability is an acquisition metric: a crashing app is shown to fewer new users.",
          "Note the per-device-model dimension. Your overall rate can look healthy while one popular phone model crashes constantly — often due to a vendor-specific bug, a native library issue, or an Android version interaction. Vitals surfaces these clusters precisely so you can fix the model-specific problem instead of averaging it away."
        ]
      },
      {
        "heading": "How the rates are calculated",
        "body": [
          "User-perceived crash rate counts daily active users who experienced at least one crash while actively using the app, divided by daily active users. Background crashes that users never see are tracked separately. ANR rate similarly counts users who saw an ANR dialog. Because the denominator is daily active users, small apps see noisy rates: a handful of crashes on a quiet day can spike the percentage. Judge trends over rolling windows and by version, and compare a new release against the previous one rather than reacting to a single day."
        ]
      },
      {
        "heading": "Fixing crashes that move the metric",
        "body": [
          "Work the top clusters by affected users, not by raw count. A crash affecting many users once matters more than a crash loop affecting one user repeatedly. For each cluster, use the stack trace, device and version breakdown, and your own crash reporter for breadcrumbs. Common release-time causes include R8 stripping reflection targets, null handling in new code paths, native crashes in updated SDKs, and migration bugs in local storage.",
          "Guard risky code defensively where appropriate, but fix root causes: a try/catch around a crash that corrupts user data trades a visible crash for silent data loss."
        ]
      },
      {
        "heading": "Fixing ANRs",
        "body": [
          "ANRs happen when the main thread is blocked too long — classically during input dispatch or broadcast handling. Usual culprits: network or disk I/O on the main thread, heavy JSON parsing at startup, synchronous database migrations, lock contention, and oversized layout inflation. Profile startup with Android Studio tools, move work to background dispatchers, defer non-critical initialization until after first frame, and keep broadcast receivers fast by handing off to WorkManager."
        ]
      },
      {
        "heading": "A release routine for staying under thresholds",
        "body": [
          "Stage every rollout, watch Vitals and your crash reporter at each percentage, and halt if crash or ANR rates regress against the previous version. Review the pre-launch report before promotion. Keep top-cluster fixes in every release, not as occasional cleanup. And scan the release artifact for the security issues that become quality incidents later — a free scan at CheckMyAPK covers 1 app or website and shows findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Keep the main thread free: do I/O on a background dispatcher\nlifecycleScope.launch {\n    val data = withContext(Dispatchers.IO) { repository.load() }\n    render(data) // back on main for UI only\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What crash rate is too high on Google Play?",
        "a": "Google's bad-behavior threshold for user-perceived crash rate is around 1.09% overall, with a per-device-model threshold around 8%. Check Play Console for current values."
      },
      {
        "q": "Does Android Vitals affect my Play Store ranking?",
        "a": "Google says apps exceeding bad-behavior thresholds may have reduced visibility in discovery surfaces. Stability therefore affects both retention and acquisition."
      },
      {
        "q": "Why is my ANR rate high when my crash rate is fine?",
        "a": "ANRs come from main-thread blocking, not exceptions. Look for I/O, parsing, or migrations on the UI thread, especially during startup and broadcast handling. ---"
      }
    ]
  },
  {
    "slug": "16-kb-page-size-android-native-libraries-google-play",
    "title": "16 KB Page Size on Android: How to Update Native Libraries for Google Play",
    "metaTitle": "16 KB Page Size Android: Fix Native Libraries | CheckMyAPK",
    "metaDescription": "Learn how Android 16 KB page size affects native libraries, how to check ELF alignment, rebuild with current NDK tools, and test before Google Play upload.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "6 min read",
    "keywords": [
      "16kb page size android native libraries google play"
    ],
    "excerpt": "Android devices with 16 KB memory pages require native libraries built with correct alignment. This guide explains how to find affected .so files, update your build, and test safely.",
    "summaryPoints": [
      "Apps targeting newer Android versions and distributed on Google Play need native libraries compatible with 16 KB page-size devices.",
      "The issue affects ELF segment alignment in .so files, not ordinary Kotlin or Java code.",
      "Update the Android Gradle Plugin, NDK, and third-party SDKs, then verify every bundled library.",
      "Test on a 16 KB emulator image or compatible device before release."
    ],
    "sections": [
      {
        "heading": "What the 16 KB page size change means",
        "body": [
          "Android has traditionally used 4 KB memory pages on most devices. Newer hardware and Android versions support devices configured with 16 KB pages, which can improve performance for some workloads but require native code to be built correctly. If an app includes a native shared library whose ELF load segments are aligned only for 4 KB pages, that library may fail to load on a 16 KB device. The user-visible result can be a crash at startup, a feature that never opens, or an UnsatisfiedLinkError when the app tries to load the library.",
          "Google Play has introduced requirements for apps that target recent Android versions and include native code, so this is no longer only a future-device concern. Even if your own code is written entirely in Kotlin, you may still ship native libraries through SDKs for ads, analytics, image processing, databases, games, media, cryptography, or machine learning. That is why the first step is inventory, not guessing. Find every .so file in your APK or Android App Bundle, identify which dependency provides it, and check its alignment.",
          "The good news is that most apps do not need to rewrite native code. In many cases, rebuilding with a current NDK and linker settings, or updating an SDK to a version built with those tools, is enough. The work is mainly verification: confirm alignment, remove obsolete libraries, and make sure no old transitive dependency quietly reintroduces an incompatible binary."
        ]
      },
      {
        "heading": "How to check whether your app is affected",
        "body": [
          "Start with the artifact you actually upload, not only your source tree. Build a release AAB or APK and inspect the native libraries inside it. Android Studio and the Android SDK provide tools for checking ELF alignment, and Google provides scripts and guidance for verifying 16 KB compatibility. You can also unzip an APK locally and inspect the lib folders for each ABI, such as arm64-v8a and x86_64.",
          "A practical check is to use the LLVM tools from the NDK to read program headers. The alignment value for LOAD segments should be at least 16384 (0x4000) for 16 KB compatibility. If you see 4096 (0x1000), that library needs to be rebuilt or replaced.",
          "Check every ABI you ship. A library can be fixed for arm64-v8a but stale for x86_64, or the reverse. Also check split APKs generated from your bundle if your distribution uses them, because a library omitted from one variant may appear in another. Record the result per library so you can tell whether an SDK update actually changed the binary.",
          "If your app has no native libraries at all, this specific requirement does not require code changes. Still, keep the check in your release process, because adding an SDK later can introduce native code without an obvious change to your own source files."
        ]
      },
      {
        "heading": "Updating your own native code",
        "body": [
          "For libraries you build yourself, update to a current Android NDK and Android Gradle Plugin supported by your project, then rebuild from clean. Newer NDK releases use linker defaults that support 16 KB alignment. If you maintain custom CMake or ndk-build configuration, review linker flags and remove settings that force smaller alignment. In CMake projects, the common fix is to pass the maximum page size to the linker.",
          "Example:\n# CMakeLists.txt\ntarget_link_options(example PRIVATE\n    \"-Wl,-z,max-page-size=16384\"\n)",
          "For ndk-build projects, add the equivalent flag in Android.mk or Application.mk according to your existing setup, then rebuild all ABIs. Do not patch a prebuilt .so by editing bytes and hoping it loads; alignment is a structural property of the ELF file, and a correctly rebuilt library is the safe path. After rebuilding, inspect the new file again rather than trusting the build log.",
          "Also review code that assumes a fixed page size. Native code that hard-codes 4096 for mmap lengths, mprotect ranges, or memory alignment should query the system page size at runtime with sysconf(_SC_PAGESIZE) or getpagesize() and round sizes accordingly. Most apps do not have this pattern, but custom allocators, JIT code, and low-level media code deserve a search for 4096 and PAGE_SIZE assumptions.",
          "Example:\n#include <unistd.h>\n\nlong pageSize = sysconf(_SC_PAGESIZE);\n// Use pageSize when rounding mmap or mprotect lengths,\n// instead of assuming 4096."
        ]
      },
      {
        "heading": "Updating third-party SDKs",
        "body": [
          "Third-party libraries are the most common blocker. For each incompatible .so, find the dependency that contributes it using Gradle dependency reporting and the merged artifact contents. Then check that vendor's release notes for a version with 16 KB support. Update one dependency at a time where possible, rebuild, and re-check alignment so you know which change fixed which file.",
          "If a vendor has not released a compatible version, you have limited options: remove the SDK, replace it with an alternative, exclude the native library if the feature can work without it, or delay targeting the Android version that triggers the Play requirement while you escalate with the vendor. Excluding a library without testing is risky, because the SDK may load it lazily and crash only when a specific feature runs. Any exclusion needs full feature testing on the affected flows.",
          "Pin versions deliberately. A floating dependency version can pull in a new native library without review, and an old lockfile can keep an incompatible one long after a fix exists. Add the alignment check to CI so a future SDK update that regresses alignment fails before it reaches a release candidate."
        ]
      },
      {
        "heading": "Testing on 16 KB devices and emulators",
        "body": [
          "Alignment checks are necessary but not sufficient. Run the app on a 16 KB page-size emulator system image or a compatible physical device, and exercise every feature that loads native code: startup, login, media playback, camera, payments, maps, and any SDK-driven screens. Watch logcat for linker errors and UnsatisfiedLinkError, and test a cold start after clearing app data, because some libraries load only on first run.",
          "Test both the bundle-generated install and a direct APK install if your team uses both. Keep the tested artifact's version code and commit hash in your release notes, so if Play Console reports a problem you can compare the exact binary you verified with the one you uploaded."
        ]
      },
      {
        "heading": "Common mistakes to avoid",
        "body": [
          "Do not assume that updating targetSdkVersion alone fixes native libraries; it does not rebuild them. Do not check only the debug build, because release builds may strip, merge, or include different libraries. Do not ignore x86_64 if you ship it for ChromeOS or emulators. And do not treat a successful install as proof of compatibility, because an incompatible library may load only when its feature is opened.",
          "Finally, read the current Google Play and Android developer guidance before each major release, because deadlines and target API requirements change over time. The technical fix is stable — correctly aligned native libraries — but the policy timeline is what determines when an upload will be blocked.",
          "Before you upload, run a quick outside check of your release build as well. A free scan at checkmyapk.com covers 1 app or website, which can help you spot obvious configuration and security issues alongside your own 16 KB alignment checks."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "# List native libraries in a built APK\nunzip -l app-release.apk | grep '\\.so$'\n\n# Inspect one library with llvm-readelf from your NDK\n$ANDROID_NDK_HOME/toolchains/llvm/prebuilt/linux-x86_64/bin/llvm-readelf \\\n  -l lib/arm64-v8a/libexample.so | grep -A2 LOAD",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does the 16 KB page size requirement affect apps with no native code?",
        "a": "No. If your APK or AAB contains no .so files, there is no native library to align. Recheck after adding SDKs, because they can introduce native libraries."
      },
      {
        "q": "Can I fix an incompatible .so file without source code?",
        "a": "Not reliably. You normally need a rebuilt library from the vendor or a replacement SDK. Editing the binary is not a safe substitute for a proper rebuild."
      },
      {
        "q": "Which ABIs should I check?",
        "a": "Check every ABI you ship, commonly arm64-v8a and x86_64, in the exact release artifact you plan to upload to Google Play. ---"
      }
    ]
  },
  {
    "slug": "google-play-64-bit-requirement-native-code-fix",
    "title": "64-Bit Requirement on Google Play: Fixing Native Code Upload Errors",
    "metaTitle": "Google Play 64-Bit Requirement: Fix Upload Errors | CheckMyAPK",
    "metaDescription": "Fix Google Play 64-bit native code upload errors by checking ABIs in your AAB, updating SDKs, configuring Gradle splits, and testing arm64 builds correctly.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "google play 64 bit requirement native code fix"
    ],
    "excerpt": "Google Play requires 64-bit versions of native libraries. This guide shows how to diagnose upload errors, configure your build, and replace 32-bit-only SDKs.",
    "summaryPoints": [
      "Apps with native code must include 64-bit libraries for the architectures they support.",
      "Most upload errors come from a missing arm64-v8a library or a 32-bit-only third-party SDK.",
      "Inspect the uploaded AAB or APK, not just your Gradle configuration.",
      "Test the 64-bit build on real arm64 hardware before release."
    ],
    "sections": [
      {
        "heading": "What Google Play requires",
        "body": [
          "Google Play's 64-bit requirement means that if your app includes native code, it must also provide 64-bit versions of that code. In practice, an app that ships armeabi-v7a libraries must also ship arm64-v8a libraries, and an app that ships x86 libraries must also ship x86_64. Pure Kotlin or Java apps with no .so files are not affected by this specific rule, although they still need to meet other Play requirements such as target API level.",
          "The requirement exists because modern Android devices are 64-bit, and 64-bit code can use more memory and newer CPU features. For developers, the practical effect is simple: a release that contains only 32-bit native libraries will be rejected or blocked at upload, even if the app runs fine on an older test phone. The error message in Play Console usually names the missing 64-bit architecture or states that the release does not comply with the 64-bit requirement.",
          "Do not treat this as a manifest problem. Adding a declaration does not create a 64-bit library. You must actually build or obtain 64-bit versions of every native library your app needs, include them in the bundle, and make sure the app loads the correct one at runtime."
        ]
      },
      {
        "heading": "Diagnosing the upload error",
        "body": [
          "Start by inspecting the exact artifact you uploaded. An Android App Bundle contains native libraries under module folders, and a universal APK generated from it shows the final lib directories clearly. List the .so files and group them by ABI. If you see lib/armeabi-v7a/libexample.so without lib/arm64-v8a/libexample.so, you have found the problem. Repeat the check for every library name, because one missing file is enough to fail.",
          "Next, identify where each library comes from. Your own NDK code is under your control. SDK libraries come from dependencies, and Gradle's dependency report plus the merged native library folders in your build output will show which module contributes what. Keep a short table of library name, ABI coverage, and owning dependency. That table turns a vague Play Console error into a specific fix list.",
          "Also check for accidental filtering. ABI splits, ndk.abiFilters, and packaging excludes can remove 64-bit libraries even when your dependencies provide them. A configuration written years ago to reduce APK size may now be the reason the upload fails."
        ]
      },
      {
        "heading": "Configuring Gradle correctly",
        "body": [
          "For most apps, the simplest correct setup is to build an Android App Bundle and let Play deliver the right split for each device. Avoid restricting abiFilters to 32-bit ABIs. If you set abiFilters at all, include arm64-v8a alongside armeabi-v7a, and include x86_64 if you ship x86.",
          "Example:\n// build.gradle.kts (app module)\nandroid {\n    defaultConfig {\n        ndk {\n            // Include 64-bit ABIs alongside any 32-bit ABIs you ship\n            abiFilters += listOf(\"armeabi-v7a\", \"arm64-v8a\", \"x86\", \"x86_64\")\n        }\n    }\n}",
          "If you build your own native code with CMake or ndk-build, make sure your externalNativeBuild configuration does not limit ABIs to 32-bit only, and that your CMakeLists.txt does not hard-code 32-bit compiler flags. Rebuild from clean after changing ABI settings, because stale outputs can hide whether the new configuration worked. Then inspect the new artifact again before uploading.",
          "Bundle size concerns are not a reason to drop 64-bit support. With an AAB, each user downloads only the split for their device, so including arm64-v8a does not mean every user downloads every library. If size is still a problem, look at unused SDKs, large assets, and on-demand delivery rather than removing required architectures."
        ]
      },
      {
        "heading": "Dealing with 32-bit-only SDKs",
        "body": [
          "The hardest case is a third-party SDK that ships only 32-bit libraries. First, check for a newer version of that SDK; many vendors added 64-bit support years ago, and an old pinned version is often the whole problem. Read the vendor's changelog, update, rebuild, and re-inspect the artifact.",
          "If no 64-bit version exists, your options are to replace the SDK, remove the feature that needs it, or contact the vendor for a timeline while planning a replacement. Do not simply delete the 32-bit .so and ship, unless you have tested that the SDK never tries to load it; a missing library usually becomes a runtime crash on the feature that uses it. Similarly, do not copy a 32-bit library into the arm64-v8a folder and rename it. The ELF architecture will not match, and the library will fail to load on 64-bit devices.",
          "Watch transitive dependencies too. An SDK you updated may depend on an older library that still ships 32-bit code. Gradle dependency insight helps you find which module pulled it in, and a dependency constraint or exclusion may be needed, followed by full testing of the affected feature."
        ]
      },
      {
        "heading": "Runtime issues after adding 64-bit support",
        "body": [
          "Adding arm64-v8a libraries can expose bugs that 32-bit builds hid. Native code that stores pointers in 32-bit integers, assumes a specific struct layout, or uses inline assembly written for 32-bit ARM may crash or corrupt data on 64-bit. Run your full test suite on an arm64 device, not only an emulator, and exercise every native-backed feature.",
          "Check JNI registration and library loading order as well. If your code loads libraries by explicit path or extracts them manually, confirm it selects the correct ABI folder. Standard System.loadLibrary usage handles this for you, so prefer it over custom extraction logic where possible.",
          "Example:\nobject NativeBridge {\n    init {\n        // Android selects the correct ABI variant automatically\n        System.loadLibrary(\"example\")\n    }\n\n    external fun process(input: ByteArray): ByteArray\n}",
          "Finally, confirm the version code you upload is higher than the rejected one and that you are uploading to the intended track. It is surprisingly common to fix the build, then re-upload the old artifact from a downloads folder. Inspect the file name, build time, and contents before submitting."
        ]
      },
      {
        "heading": "A repeatable release check",
        "body": [
          "Add an automated check to CI that lists native libraries per ABI in the release artifact and fails if a 32-bit library lacks its 64-bit counterpart. This catches SDK regressions early, when updating is cheap, instead of at Play Console upload time. Keep the check simple and deterministic so the team trusts it.",
          "Before release, pair that check with an outside review of the build. A free scan at checkmyapk.com covers 1 app or website, giving you a quick second look at configuration and security issues before you submit to Google Play."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Inspect a universal APK generated from your bundle\nunzip -l app-universal.apk | grep '\\.so$'\n\n# Or inspect an AAB directly\nunzip -l app-release.aab | grep '\\.so$'",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does the 64-bit requirement apply if my app has no native code?",
        "a": "No. Apps with no .so files do not need 64-bit libraries, though other Play requirements still apply."
      },
      {
        "q": "Can I ship only arm64-v8a and drop 32-bit entirely?",
        "a": "Yes, if your user base and device support allow it. Shipping only 64-bit ABIs satisfies the requirement, but older 32-bit-only devices will not be able to install the app."
      },
      {
        "q": "Why did Play reject my bundle when Gradle includes arm64-v8a?",
        "a": "Usually a filter, packaging exclude, or an SDK is removing or missing the 64-bit library in the final artifact. Inspect the uploaded AAB contents directly to find which library is missing. ---"
      }
    ]
  },
  {
    "slug": "exact-alarm-permission-android-schedule-exact-alarm-policy",
    "title": "Exact Alarm Permission on Android: SCHEDULE_EXACT_ALARM Policy and Alternatives",
    "metaTitle": "SCHEDULE_EXACT_ALARM: Android Policy & Alternatives | CheckMyAPK",
    "metaDescription": "Understand SCHEDULE_EXACT_ALARM permission, Google Play policy limits, when USE_EXACT_ALARM applies, and alternatives like WorkManager and inexact alarms.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "schedule exact alarm permission android policy"
    ],
    "excerpt": "Exact alarms are restricted because they can wake devices and affect battery. This guide explains the permission, Play policy, and when to use inexact alternatives instead.",
    "summaryPoints": [
      "SCHEDULE_EXACT_ALARM is a special app access permission on Android 12 and above, not a normal runtime prompt.",
      "Google Play policy limits exact alarm use to apps whose core function needs precise timing.",
      "USE_EXACT_ALARM is narrower and intended for alarm clock and calendar-style apps.",
      "Many reminder features should use inexact alarms, WorkManager, or notifications instead."
    ],
    "sections": [
      {
        "heading": "Why exact alarms are restricted",
        "body": [
          "An exact alarm fires at a precise time even when the device is idle, which makes it powerful for alarm clocks and calendar reminders. The same power can hurt battery life and user trust if every app wakes the device at exact moments for marketing messages, sync jobs, or vague reminders. Android therefore restricted exact alarms starting with Android 12, and Google Play policy further limits which apps may declare the permission.",
          "If your app targets Android 12 or higher and calls exact alarm APIs without the required permission, the system can throw a SecurityException. If your app declares the permission but its use case does not meet Play policy, the release can be rejected or the app can be asked to remove the permission or justify its core functionality. Both the technical check and the policy check matter.",
          "The first design question is not how to request the permission. It is whether your feature truly needs to fire at an exact minute, or whether firing within a window would be acceptable to the user. Most sync, cleanup, content refresh, and promotional tasks do not need exact timing."
        ]
      },
      {
        "heading": "SCHEDULE_EXACT_ALARM versus USE_EXACT_ALARM",
        "body": [
          "Android provides two related permissions. SCHEDULE_EXACT_ALARM is a special app access permission that the user can grant or revoke in system settings. On Android 12 and above, apps targeting recent versions generally do not receive it automatically; the user must allow it through the Alarms and reminders settings screen. Your app should check canScheduleExactAlarms() before scheduling and handle the denied case gracefully.",
          "USE_EXACT_ALARM, introduced for Android 13, is granted automatically but is intended only for apps whose core function is an alarm clock or calendar, or similar time-critical functionality defined by policy. It is not a loophole for general reminders. Declaring it for a use case outside policy risks Play enforcement, so read the current policy text before choosing it.",
          "Declare only the permission your app genuinely needs, and only if your core functionality qualifies. If a library or SDK declares an exact alarm permission in its manifest, check the merged manifest, because Play reviews the final app, not your intentions. Remove or override declarations you do not need, using manifest merger tools where appropriate, and test that the feature still behaves sensibly."
        ]
      },
      {
        "heading": "Checking permission and guiding the user",
        "body": [
          "Before scheduling an exact alarm, check whether your app is allowed to do so. If it is not, explain why the feature needs precise timing and offer a button that opens the system settings screen. Do not loop the user through settings repeatedly, and do not block unrelated parts of the app because exact alarms are denied. Provide a fallback, such as an inexact reminder, so the feature degrades instead of breaking.",
          "Also handle revocation. A user can turn the permission off later, and your previously scheduled exact alarms may be cancelled by the system. When the app next runs, detect the change, tell the user which reminders are affected, and offer to re-enable or switch to inexact timing. Silent failure is the worst outcome for a reminder feature.",
          "In the manifest, declare the permission only when needed:",
          "Example:\n<!-- Only if your core function qualifies under Play policy -->\n<uses-permission android:name=\"android.permission.SCHEDULE_EXACT_ALARM\" />"
        ]
      },
      {
        "heading": "Scheduling correctly when you qualify",
        "body": [
          "If your app qualifies and the user has granted access, use the AlarmManager API that matches your need. setExactAndAllowWhileIdle is for alarms that must fire even in Doze, such as a user-set alarm clock. setAlarmClock is specifically for alarm-clock style apps and shows system UI indicating the next alarm. Using the strongest API for a weak use case wastes battery and invites policy scrutiny.",
          "Use a PendingIntent with immutable flags, include a clear request code per alarm, and store the alarm data in your own database so you can reschedule after reboot. Register a receiver for BOOT_COMPLETED if alarms must survive restart, and reschedule only future alarms that are still relevant. Test time zone changes and daylight saving transitions, because users set alarms in local time and expect them to follow local clock changes sensibly.",
          "Example:\nval alarmManager = context.getSystemService(AlarmManager::class.java)\nval pendingIntent = PendingIntent.getBroadcast(\n    context,\n    alarmId,\n    Intent(context, AlarmReceiver::class.java),\n    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE\n)\n\nif (canUseExactAlarms(context)) {\n    alarmManager.setExactAndAllowWhileIdle(\n        AlarmManager.RTC_WAKEUP,\n        triggerAtMillis,\n        pendingIntent\n    )\n} else {\n    // Fall back to inexact scheduling and inform the user\n    alarmManager.setAndAllowWhileIdle(\n        AlarmManager.RTC_WAKEUP,\n        triggerAtMillis,\n        pendingIntent\n    )\n}"
        ]
      },
      {
        "heading": "Alternatives that avoid the permission",
        "body": [
          "For deferrable work, WorkManager is usually the right tool. It respects battery constraints, retries with backoff, and survives reboot without exact timing. Use it for uploads, sync, cleanup, and periodic checks. For reminders that can fire within a window, inexact alarms such as setAndAllowWhileIdle or setWindow give the system flexibility to batch work and save battery.",
          "Notifications do not need exact alarms by themselves. If a server event triggers the message, push notifications through Firebase Cloud Messaging are more appropriate than waking the device locally. If the reminder is created on-device and a few minutes of flexibility is acceptable, say so in the UI and use inexact scheduling. Honest timing expectations prevent both user complaints and policy problems.",
          "Review each exact alarm in your app individually. A medication reminder set by the user may justify precise timing, while a daily promotional nudge does not. Splitting those cases, instead of using one mechanism for everything, is often what makes an app compliant."
        ]
      },
      {
        "heading": "Preparing for Play review",
        "body": [
          "In Play Console, be ready to explain your core functionality and why exact timing is essential. Make sure the feature is visible and testable in the app, the permission request is tied to a user action, and your privacy policy and store listing do not contradict your declaration. If your app does not qualify, remove the permission before submitting rather than hoping review will not notice the merged manifest.",
          "Before you submit, give your release build a final outside check. A free scan at checkmyapk.com covers 1 app or website, which can help you catch permission and configuration issues alongside your own policy review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import android.app.AlarmManager\nimport android.content.Context\nimport android.content.Intent\nimport android.net.Uri\nimport android.os.Build\nimport android.provider.Settings\n\nfun canUseExactAlarms(context: Context): Boolean {\n    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return true\n    val alarmManager = context.getSystemService(AlarmManager::class.java)\n    return alarmManager.canScheduleExactAlarms()\n}\n\nfun openExactAlarmSettings(context: Context) {\n    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {\n        val intent = Intent(\n            Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,\n            Uri.parse(\"package:${context.packageName}\")\n        )\n        context.startActivity(intent)\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is SCHEDULE_EXACT_ALARM a normal runtime permission?",
        "a": "No. It is a special app access permission managed in system settings under Alarms and reminders on Android 12 and above."
      },
      {
        "q": "Can any reminder app use USE_EXACT_ALARM?",
        "a": "No. It is intended for alarm clock, calendar, and similarly time-critical core functionality under Google Play policy, not general reminders or marketing."
      },
      {
        "q": "What happens if the user revokes exact alarm access?",
        "a": "Your app can no longer schedule exact alarms, and existing exact alarms may be cancelled. Detect the change, inform the user, and offer inexact fallback timing. ---"
      }
    ]
  },
  {
    "slug": "android-foreground-service-types-declaration-play-console",
    "title": "Foreground Service Types on Android 14+: Declaration and Play Console Form",
    "metaTitle": "Android Foreground Service Types & Play Console Form | CheckMyAPK",
    "metaDescription": "Declare Android 14 foreground service types in the manifest, add required permissions, complete the Play Console form, and avoid common review rejections.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android foreground service types declaration play console"
    ],
    "excerpt": "Android 14 requires every foreground service to declare a type. This guide covers manifest declarations, permissions, runtime checks, and the Play Console declaration form.",
    "summaryPoints": [
      "Apps targeting Android 14 or higher must specify a foreground service type for each foreground service.",
      "Each type has its own permission and, for some types, runtime prerequisites.",
      "Google Play requires a declaration form describing each type and its user-facing use case.",
      "Choosing the wrong type, or using a foreground service for deferrable work, risks crashes and rejection."
    ],
    "sections": [
      {
        "heading": "What changed in Android 14",
        "body": [
          "A foreground service performs work the user is aware of, such as playing music, tracking a workout, or maintaining a call, and it must show a persistent notification. Before Android 14, declaring a type was largely optional for many apps. For apps targeting Android 14 (API level 34) or higher, the type is mandatory: you must declare it in the manifest, request the type-specific permission, and pass the type when starting the service. Missing any of these can cause a SecurityException or a crash when the service starts.",
          "Google Play adds a policy layer on top. Developers must complete a Foreground Service permissions declaration in Play Console, explain each type, and in some cases provide a video demonstrating the user-facing feature. The goal is to stop apps from running indefinite background work behind a vague notification. If your work is deferrable, Play and Android both expect you to use WorkManager or another background API instead.",
          "Start by listing every service in your merged manifest, including those contributed by SDKs. For each one, write down what user-visible task it performs, when it starts, when it stops, and which type honestly describes it. That inventory drives both the manifest changes and the Play Console form."
        ]
      },
      {
        "heading": "Choosing the correct type",
        "body": [
          "Android defines types such as mediaPlayback, mediaProjection, phoneCall, location, connectedDevice, dataSync, camera, microphone, health, remoteMessaging, systemExempted, shortService, and specialUse, among others. Pick the type that matches the actual work, not the one with the fewest restrictions. A music player uses mediaPlayback. A fitness app recording a run with GPS uses location, and possibly health depending on the data. A backup that the user started and is waiting for may use dataSync, subject to its limits.",
          "Two types deserve special caution. specialUse is for legitimate use cases that do not fit other types, and it requires a subtype declaration and strong justification in Play review. systemExempted is only for specific system-level roles and is not available to ordinary apps. If you find yourself reaching for either, first re-check whether another type, WorkManager, or a user-initiated data transfer job fits better.",
          "Also note that some types have runtime prerequisites. A location foreground service needs location permission granted before it starts. Camera and microphone types need their respective permissions. Starting the service without the prerequisite can throw an exception on Android 14 and above, so check permissions in code and handle denial without crashing."
        ]
      },
      {
        "heading": "Declaring the type in the manifest",
        "body": [
          "Declare the general FOREGROUND_SERVICE permission, the type-specific permission, and the service element with its foregroundServiceType attribute. The permission names follow a pattern, for example FOREGROUND_SERVICE_MEDIA_PLAYBACK or FOREGROUND_SERVICE_LOCATION. Declare only the types you actually use; extra declarations invite review questions and user distrust.",
          "If one service genuinely performs two roles, you can declare multiple types separated by a pipe character, but each type must be justified and its permission declared. In most apps, separate services with single clear purposes are easier to review, test, and explain. When an SDK declares a foreground service, verify its type and permissions in the merged manifest and update the SDK if it targets older Android versions."
        ]
      },
      {
        "heading": "Starting the service correctly at runtime",
        "body": [
          "When you call startForeground, pass the same type you declared. On Android 14 and above, the system validates the type against your manifest declaration and permissions. Start foreground services from a context where the user has taken an action, such as pressing play or starting a workout, because background start restrictions from earlier Android versions still apply with limited exemptions.",
          "Example:\nimport android.app.Notification\nimport android.app.Service\nimport android.content.Intent\nimport android.content.pm.ServiceInfo\nimport android.os.Build\nimport android.os.IBinder\n\nclass PlaybackService : Service() {\n    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {\n        val notification: Notification = buildPlaybackNotification()\n        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {\n            startForeground(\n                NOTIFICATION_ID,\n                notification,\n                ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK\n            )\n        } else {\n            startForeground(NOTIFICATION_ID, notification)\n        }\n        // Start playback here\n        return START_STICKY\n    }\n\n    override fun onBind(intent: Intent?): IBinder? = null\n\n    companion object {\n        private const val NOTIFICATION_ID = 1001\n    }\n}",
          "Call startForeground promptly after startForegroundService, within the system's time limit, or the app can crash with a ForegroundServiceDidNotStartInTimeException. Build the notification before starting where possible, keep the service's onCreate light, and make the notification meaningful: it should tell the user what is running and offer a way to stop it. When the task ends, call stopForeground and stopSelf so the service does not linger.",
          "Test on Android 14 and newer devices, including denial cases. Revoke location or microphone permission, start the feature, and confirm the app explains the problem instead of crashing. Test starting from the background, after reboot, and after the app is swiped away, because each path has different restrictions."
        ]
      },
      {
        "heading": "Completing the Play Console declaration",
        "body": [
          "In Play Console, open the App content section and complete the Foreground Service permissions declaration for each type your app declares. Describe the user-facing feature, why a foreground service is necessary, and what happens if the task is interrupted. If a demonstration video is requested, record the exact flow: the user action that starts the service, the persistent notification, and the way the user stops it. A video of unrelated screens slows review and can lead to rejection.",
          "Make sure your answers match the binary. If the form says mediaPlayback but the merged manifest also declares dataSync from an SDK, review will find the mismatch. Remove unused SDK services or update the SDK, then regenerate the merged manifest and re-check before submitting. Keep the declaration text in your repository so future releases stay consistent.",
          "If your use case does not qualify, redesign rather than relabel. Uploads that can wait belong in WorkManager. Short tasks may fit shortService within its time limit. Exact timing needs belong in the exact alarm rules, not a permanent foreground service. Honest architecture is faster than repeated rejections.",
          "Before submitting, run a final check of your release build. A free scan at checkmyapk.com covers 1 app or website, helping you spot permission and manifest issues alongside your foreground service review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<uses-permission android:name=\"android.permission.FOREGROUND_SERVICE\" />\n<uses-permission android:name=\"android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK\" />\n<uses-permission android:name=\"android.permission.POST_NOTIFICATIONS\" />\n\n<service\n    android:name=\".playback.PlaybackService\"\n    android:exported=\"false\"\n    android:foregroundServiceType=\"mediaPlayback\" />",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What happens if I do not declare a foreground service type on Android 14?",
        "a": "For apps targeting Android 14 or higher, starting the service can throw a SecurityException. Declare the type in the manifest, add its permission, and pass it to startForeground."
      },
      {
        "q": "Can one service declare multiple types?",
        "a": "Yes, if it genuinely performs multiple roles, but each type needs its permission and Play Console justification. Separate services are usually clearer."
      },
      {
        "q": "Do I need the Play Console form if an SDK declares the service?",
        "a": "Yes. Play reviews the final app, including SDK components. Update or remove SDKs whose foreground services you cannot justify. ---"
      }
    ]
  },
  {
    "slug": "post-notifications-permission-android-13-best-practices",
    "title": "POST_NOTIFICATIONS Permission: Android 13 Notification Prompt Best Practices",
    "metaTitle": "POST_NOTIFICATIONS Android 13: Prompt Best Practices | CheckMyAPK",
    "metaDescription": "Request POST_NOTIFICATIONS on Android 13 correctly: timing, rationale UI, denial handling, notification channels, and settings recovery without hurting trust.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "post notifications permission android 13 best practices"
    ],
    "excerpt": "Android 13 made notifications opt-in through the POST_NOTIFICATIONS runtime permission. This guide covers when to ask, how to explain value, and how to handle denial gracefully.",
    "summaryPoints": [
      "Apps targeting Android 13 or higher must request POST_NOTIFICATIONS before posting notifications.",
      "Ask in context, after explaining value, not on first launch without context.",
      "Handle denial gracefully and offer a settings path only when the user wants notifications.",
      "Use notification channels so users can control categories independently."
    ],
    "sections": [
      {
        "heading": "What changed in Android 13",
        "body": [
          "Before Android 13, apps could post notifications by default, and users had to dig into settings to stop them. Android 13 introduced POST_NOTIFICATIONS as a runtime permission for apps targeting API level 33 or higher. If the user denies it, your notifications are not shown, although foreground service notifications and a few system-managed cases behave differently. The permission is a normal runtime permission, requested through the standard permission APIs, but the user experience around it matters more than the code.",
          "This change shifted notifications from an assumption to a value exchange. Users grant the permission when they understand what they will receive and trust that it will not become spam. Apps that ask immediately on first launch, before showing any value, train users to tap Deny. Once denied, Android limits how often the system prompt can be shown again, so a careless first ask can permanently reduce your reach.",
          "Existing users who already had notifications enabled were generally grandfathered when their device upgraded, while new installs on Android 13 and above see the prompt when your app requests it. That means your request timing strategy mainly affects new users, who know your app least. Design for that reality."
        ]
      },
      {
        "heading": "Declare and check the permission",
        "body": [
          "Declare POST_NOTIFICATIONS in the manifest and check its status before posting notifications or showing request UI. On Android versions below 13, the permission does not exist as a runtime grant, so guard your checks by API level and treat notifications as allowed if the user has not disabled them in settings.",
          "Example:\nimport android.Manifest\nimport android.content.Context\nimport android.content.pm.PackageManager\nimport android.os.Build\nimport androidx.core.content.ContextCompat\n\nfun notificationsGranted(context: Context): Boolean {\n    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return true\n    return ContextCompat.checkSelfPermission(\n        context,\n        Manifest.permission.POST_NOTIFICATIONS\n    ) == PackageManager.PERMISSION_GRANTED\n}",
          "Also check whether notifications are enabled for your app overall and whether a specific channel is blocked. A user can grant the permission but disable a channel, or disable all notifications in settings. NotificationManagerCompat.areNotificationsEnabled and channel importance checks help you show accurate status in your settings screen instead of claiming everything is on."
        ]
      },
      {
        "heading": "Ask in context, with a clear reason",
        "body": [
          "The best moment to ask is tied to a user action that creates an expectation of a notification: setting a reminder, following a topic, placing an order, starting a download, or enabling alerts in your settings. At that moment, show a short in-app explanation first — what will be sent, how often, and how to turn it off — with buttons to continue or not now. If the user continues, launch the system permission prompt. This two-step pattern is often called a pre-prompt or rationale screen, and it respects the user's choice while preserving the system prompt for users who are already interested.",
          "Write the rationale in plain language. \"Get notified when your order ships. No marketing messages.\" is clearer than \"Enable notifications for the best experience.\" If you send several categories, say so and point to channel controls. Do not promise a frequency you will not keep, and do not use dark patterns such as a fake close button or guilt wording on the decline option.",
          "Use the Activity Result API to request the permission and handle the result in one place.",
          "Example:\nimport android.Manifest\nimport android.os.Build\nimport androidx.activity.result.contract.ActivityResultContracts\nimport androidx.appcompat.app.AppCompatActivity\n\nclass ReminderActivity : AppCompatActivity() {\n\n    private val notificationPermissionLauncher =\n        registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->\n            if (granted) {\n                scheduleReminderNotifications()\n            } else {\n                showInAppReminderFallback()\n            }\n        }\n\n    fun onEnableRemindersClicked() {\n        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {\n            notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)\n        } else {\n            scheduleReminderNotifications()\n        }\n    }\n}",
          "Trigger this from the user's tap on your rationale screen, not automatically when a screen opens. The user should always understand why the system dialog appeared."
        ]
      },
      {
        "heading": "Handling denial without nagging",
        "body": [
          "If the user denies, accept it and keep the app fully usable. Show an in-app fallback where relevant, such as an inbox or badge inside the app, so important updates are not lost. You may explain once, in context, that notifications are off and can be enabled in settings, but do not repeatedly prompt on every launch. Android will stop showing the system dialog after repeated denials anyway, and nagging damages trust and ratings.",
          "Provide a settings deep link from your own notification settings screen for users who change their mind. Open the app notification settings page rather than generic settings, so the user lands in the right place. Only show this path when the user taps a control indicating they want notifications; sending denied users to settings unprompted feels like pressure.",
          "Track permission state changes respectfully in analytics if you use them, focusing on aggregate funnel questions such as which context produces informed grants. Do not build individual pressure campaigns around users who declined."
        ]
      },
      {
        "heading": "Channels, content, and trust",
        "body": [
          "Create notification channels for distinct categories, such as reminders, orders, and promotions, with honest names and descriptions. Channels let users silence marketing while keeping order updates, which protects your important notifications. Set importance appropriately: urgent, user-requested alerts may justify high importance, while general updates should be default or low. Abusing importance leads users to disable everything.",
          "Keep notification content specific and actionable. A reminder should say what it is about, an order update should identify the order, and tapping should open the relevant screen. Avoid vague engagement bait. Every notification is a small test of whether granting permission was a good decision, and users revoke access from apps that fail that test.",
          "Test the full matrix: fresh install on Android 13 and above, upgrade from an older version, permission granted, permission denied, channel disabled, and notifications disabled in settings. Verify that foreground services, reminders, and push messages each behave sensibly in every state, and that no code crashes when permission is absent.",
          "Before release, give your build a final outside review. A free scan at checkmyapk.com covers 1 app or website, which can help you catch permission and configuration issues alongside your notification flow testing."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<uses-permission android:name=\"android.permission.POST_NOTIFICATIONS\" />",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "When should I request POST_NOTIFICATIONS?",
        "a": "Ask in context, after the user takes an action that implies a notification, such as setting a reminder, and after a brief in-app explanation of the value."
      },
      {
        "q": "What if the user denies the permission?",
        "a": "Keep the app usable, provide an in-app fallback for important updates, and offer a settings link only from your notification settings screen. Do not repeatedly re-prompt."
      },
      {
        "q": "Do I need the permission on Android 12 and below?",
        "a": "No. POST_NOTIFICATIONS is a runtime permission for apps targeting Android 13 and higher; on older versions, guard your checks by API level. ---"
      }
    ]
  },
  {
    "slug": "android-photo-picker-replace-media-permissions",
    "title": "Photo Picker on Android: Replace Broad Media Permissions the Right Way",
    "metaTitle": "Android Photo Picker: Replace Media Permissions | CheckMyAPK",
    "metaDescription": "Use the Android photo picker to replace broad media permissions, reduce Play policy risk, and let users share only the photos and videos they choose today.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android photo picker replace media permissions"
    ],
    "excerpt": "The Android photo picker lets users select specific photos and videos without granting your app access to their entire library. Here is how to migrate correctly.",
    "summaryPoints": [
      "Photo picker needs no READ_MEDIA_IMAGES, READ_MEDIA_VIDEO, or legacy storage permission for user-selected items.",
      "It supports single and multiple selection, images, videos, and mixed media on modern Android versions.",
      "Keep broad permissions only when your core feature truly needs full library access, and be ready to declare that use on Google Play.",
      "Handle persisted URI access, MIME filters, and older-device fallbacks carefully."
    ],
    "sections": [
      {
        "heading": "Why Broad Media Permissions Create Problems",
        "body": [
          "Many apps only need a profile picture, a receipt image, a screenshot for support, or a few photos for a post. Asking for access to the whole photo library for that job is disproportionate. Users understand the difference, and Google Play policy does too. Broad permissions such as READ_MEDIA_IMAGES and READ_MEDIA_VIDEO on Android 13 and above, and READ_EXTERNAL_STORAGE on older versions, expose far more data than a simple picker flow requires.",
          "Google Play's Photo and Video Permissions policy restricts broad media access to apps whose core functionality needs it, such as gallery, photo editing, or backup tools that manage a user's library. If your app's main feature is not in that category, a declaration for broad access can be rejected, and you may be told to use the system photo picker instead. Migrating early is usually faster than arguing a declaration for a feature that does not need full access.",
          "The photo picker solves the privacy and policy problem at the same time. The system shows the user's media, the user chooses what to share, and your app receives URIs only for those items. You do not need a runtime permission prompt for that selection, and you do not need to explain why your app can see every image on the device."
        ]
      },
      {
        "heading": "How the Android Photo Picker Works",
        "body": [
          "The picker is a system UI. Your app launches an intent or uses an Activity Result contract, the user selects one or more items, and Android returns content URIs. Those URIs grant read access to the selected items. You can open an input stream, decode a bitmap, copy the file into app-specific storage, or upload it, depending on your feature.",
          "On Android 13 (API 33) and above, the picker is built into the platform. On earlier versions, availability depends on the device and whether the picker module has been delivered through system updates. The AndroidX Activity library provides contracts that choose the picker when available and fall back to ACTION_OPEN_DOCUMENT or ACTION_GET_CONTENT style flows where appropriate. Using the AndroidX contract is the safest default because it hides much of that version logic.",
          "There are three common contracts:",
          "You can also limit selection count. If your feature allows up to five attachments, set that limit in the request so the system UI enforces it instead of your code rejecting files after selection."
        ],
        "bullets": [
          "PickVisualMedia for a single image or video.",
          "PickMultipleVisualMedia for multiple items, with a maximum count.",
          "PickVisualMediaRequest to specify image only, video only, or both."
        ]
      },
      {
        "heading": "Single Selection With Activity Result APIs",
        "body": [
          "The following Kotlin example uses AndroidX Activity. It registers a launcher, launches the picker for images only, and handles a cancelled selection without crashing.",
          "Add the AndroidX Activity dependency if your project does not already include a recent version through other AndroidX libraries:",
          "Example:\ndependencies {\n    implementation \"androidx.activity:activity-ktx:1.9.3\"\n}",
          "Check your project's existing AndroidX versions before adding a new one. Mixing very old and very new AndroidX libraries can create build conflicts that have nothing to do with the picker itself."
        ]
      },
      {
        "heading": "Multiple Selection and Media Types",
        "body": [
          "For attachments, gallery imports, or multi-photo posts, use PickMultipleVisualMedia. Pass the maximum number of items the user may select. That maximum should match your product limit and your upload logic.",
          "Example:\nprivate val pickMultipleImages =\n    registerForActivityResult(\n        ActivityResultContracts.PickMultipleVisualMedia(maxItems = 5)\n    ) { uris: List<Uri> ->\n        if (uris.isEmpty()) {\n            // User cancelled or selected nothing.\n            return@registerForActivityResult\n        }\n        uris.forEach { uri ->\n            // Process each selected item.\n        }\n    }\n\n// Launch for images and videos:\n// pickMultipleImages.launch(\n//     PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageAndVideo)\n// )",
          "Use ImageOnly, VideoOnly, or ImageAndVideo based on what your feature actually accepts. Do not allow videos if your backend, preview UI, or moderation flow cannot handle them. Narrowing the type in the picker prevents a class of invalid-file errors later."
        ]
      },
      {
        "heading": "Removing Permissions From the Manifest",
        "body": [
          "After migrating, remove permissions you no longer need. If the picker is your only media access path, you generally should not declare broad media permissions for that feature.",
          "Example:\n<!-- Remove these if photo picker is your only media access path -->\n<!--\n<uses-permission android:name=\"android.permission.READ_MEDIA_IMAGES\" />\n<uses-permission android:name=\"android.permission.READ_MEDIA_VIDEO\" />\n<uses-permission android:name=\"android.permission.READ_EXTERNAL_STORAGE\"\n    android:maxSdkVersion=\"32\" />\n-->",
          "Be careful before deleting. Search the codebase for direct MediaStore queries, gallery grids, background sync, and features that enumerate the library without user selection. If another core feature still needs broad access, keep the permission, complete the Play declaration honestly, and use the picker for one-off selection flows anyway. Hybrid approaches are common: a photo editor may need library access for its main grid, while a support-attachment flow inside the same app should still use the picker.",
          "Also check merged manifests from SDKs. An advertising, analytics, or image SDK can reintroduce a permission through manifest merging even after you remove it from your own manifest. Inspect the merged manifest in Android Studio and use tools:node=\"remove\" only when you understand why the SDK requested the permission and have tested that removing it does not break required functionality."
        ]
      },
      {
        "heading": "Persisting Access to Selected URIs",
        "body": [
          "A picker URI is not always a permanent file path. If you need access after the current session, either copy the content into app-specific storage or take persistable URI permission where the returned grant supports it. Copying is often simpler and more predictable for uploads, drafts, and offline editing, because your app then owns the copy.",
          "When copying, stream the data instead of loading a large video fully into memory. Preserve the MIME type from contentResolver.getType(uri) where possible, generate your own file name, and handle SecurityException and FileNotFoundException. The user may delete the original, revoke access, or select an item from a cloud-backed provider that needs network access.",
          "Do not store only a raw file path derived from a URI. Scoped storage makes path-based assumptions unreliable. Work with URIs and streams."
        ]
      },
      {
        "heading": "Testing the Migration",
        "body": [
          "Test cancellation, single selection, maximum selection, large images, videos if allowed, rotated photos, and items from cloud providers. Test on a device or emulator without broad media permission granted, because that is the state your migrated flow should work in. Then check your release AAB or APK manifest to confirm the permissions you intended to remove are actually gone.",
          "Finally, update your Play Console declarations, privacy policy, and in-app explanations to match the new behaviour. If you no longer request broad media access, do not leave old declaration text claiming that you do.",
          "Before you submit the updated build, run a quick check of the package you are about to upload so permission changes are verified in the final artifact, not just in source code. You can use checkmyapk.com for a free scan that covers 1 app or website, which helps confirm what your APK actually declares before review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import android.net.Uri\nimport androidx.activity.result.PickVisualMediaRequest\nimport androidx.activity.result.contract.ActivityResultContracts\nimport androidx.appcompat.app.AppCompatActivity\nimport android.os.Bundle\nimport android.widget.Toast\n\nclass ProfilePhotoActivity : AppCompatActivity() {\n\n    private val pickImage =\n        registerForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri: Uri? ->\n            if (uri == null) {\n                Toast.makeText(this, \"No photo selected\", Toast.LENGTH_SHORT).show()\n                return@registerForActivityResult\n            }\n            // Copy or upload the selected image here.\n            // Example: contentResolver.openInputStream(uri)\n            showSelectedPhoto(uri)\n        }\n\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        // Call this from a button click in your UI.\n        // pickImage.launch(\n        //     PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)\n        // )\n    }\n\n    private fun showSelectedPhoto(uri: Uri) {\n        // Load uri into your ImageView with your image library.\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Do I need any permission to use the Android photo picker?",
        "a": "No. For user-selected photos and videos through the system picker, you do not need READ_MEDIA_IMAGES, READ_MEDIA_VIDEO, or legacy external storage permission."
      },
      {
        "q": "Can the photo picker replace a full gallery feature?",
        "a": "Not if your core feature must browse, organise, back up, or automatically process the entire library. In that case broad access may be justified, but you should expect a Google Play declaration and review of that use."
      },
      {
        "q": "What happens on older Android versions?",
        "a": "The AndroidX Activity contracts handle fallback behaviour where the platform picker is unavailable. Test on the oldest versions you support instead of assuming every device shows identical UI. ---"
      }
    ]
  },
  {
    "slug": "google-play-background-location-disclosure-declaration",
    "title": "Background Location on Google Play: Disclosure, Consent and Declaration Video",
    "metaTitle": "Google Play Background Location Disclosure Guide | CheckMyAPK",
    "metaDescription": "Learn Google Play background location rules: prominent disclosure, consent, declaration form, and video evidence that shows the feature clearly to reviewers.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "6 min read",
    "keywords": [
      "google play background location disclosure declaration"
    ],
    "excerpt": "Background location is one of the most closely reviewed permissions on Google Play. Your disclosure, consent flow, declaration, and video must all tell the same story.",
    "summaryPoints": [
      "Background location means access when the app is not in use, and Google Play limits it to core features that truly need it.",
      "Show a prominent in-app disclosure before the system permission prompt and obtain affirmative consent.",
      "The Play Console declaration and video must demonstrate the exact feature, disclosure, and permission flow.",
      "If foreground location is enough, do not request background access."
    ],
    "sections": [
      {
        "heading": "What Counts as Background Location",
        "body": [
          "Background location is location access while your app is not in the foreground, or access that continues after the user leaves the app. On Android, that usually involves ACCESS_BACKGROUND_LOCATION in addition to foreground location permission. A fitness app recording a run while the screen is off, a delivery app tracking an active job, or a family-safety app sharing location continuously may have a genuine need. A store locator, weather widget, or check-in button usually does not.",
          "Google Play policy is strict because background location can reveal home, work, routines, and other sensitive patterns. Reviewers look for a core feature that cannot work properly with foreground-only access. Convenience, advertising, analytics, or a future feature you have not shipped are not strong justifications. If the feature can work when the user opens the app, presses a button, or starts a foreground service with a visible notification for a user-initiated session, examine that design before requesting background access.",
          "Do not request background location at first launch just because a later screen might use it. Request it in context, when the user enables the specific feature that needs it. That timing helps users understand the request and helps reviewers connect the permission to the feature in your video."
        ]
      },
      {
        "heading": "Prominent Disclosure Before the Permission Prompt",
        "body": [
          "Google Play requires a prominent disclosure inside the app before you request background location, separate from your privacy policy and separate from the system permission dialog. The disclosure must explain what data is collected, how it is used, and that it is collected in the background. It should appear in the normal flow of using the feature, not hidden in settings text or a long terms screen.",
          "A good disclosure is specific. Instead of saying \"We use location to improve your experience,\" say what the feature does: for example, that the app collects precise location in the background to record a trip the user started, share live location with people the user selected, or alert the user when they arrive at a saved place. Name the purpose the user recognises.",
          "The user must affirmatively consent before the system prompt. Buttons such as \"Allow\" and \"No thanks\" on your disclosure screen are clearer than a single \"OK\" that moves forward regardless. If the user declines, do not immediately loop them back into the same prompt. Let them continue without that feature where possible, and explain what will not work.",
          "Do not use misleading wording, pre-selected consent, or a disclosure that contradicts your privacy policy. The disclosure, privacy policy, Data safety section, and Play declaration should describe the same collection, use, and sharing."
        ]
      },
      {
        "heading": "Requesting Permission in Code",
        "body": [
          "On Android 10 and above, background location is a separate permission. On Android 11 and above, users are directed to system settings to grant \"Allow all the time\" in many flows, rather than granting background access from a simple in-app dialog. Your code should check current grants, request foreground location first where required, show your disclosure, and only then guide the user to the background grant.",
          "Example:\nimport android.Manifest\nimport android.content.pm.PackageManager\nimport android.os.Build\nimport androidx.activity.result.contract.ActivityResultContracts\nimport androidx.appcompat.app.AppCompatActivity\nimport androidx.core.content.ContextCompat\n\nclass LocationPermissionActivity : AppCompatActivity() {\n\n    private val requestForegroundLocation =\n        registerForActivityResult(\n            ActivityResultContracts.RequestMultiplePermissions()\n        ) { grants ->\n            val fineGranted =\n                grants[Manifest.permission.ACCESS_FINE_LOCATION] == true\n            val coarseGranted =\n                grants[Manifest.permission.ACCESS_COARSE_LOCATION] == true\n            if (fineGranted || coarseGranted) {\n                // Show your prominent background-location disclosure here.\n                // Only after affirmative consent, continue to background flow.\n                showBackgroundLocationDisclosure()\n            }\n        }\n\n    private fun hasBackgroundLocation(): Boolean {\n        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return true\n        return ContextCompat.checkSelfPermission(\n            this,\n            Manifest.permission.ACCESS_BACKGROUND_LOCATION\n        ) == PackageManager.PERMISSION_GRANTED\n    }\n\n    private fun showBackgroundLocationDisclosure() {\n        // Present disclosure UI with clear Allow / No thanks actions.\n    }\n}",
          "Only declare ACCESS_BACKGROUND_LOCATION if you truly use it. Leaving it in the manifest through an SDK or an old experiment can trigger declaration requirements even if your current feature does not use background access. Check the merged manifest of your release build."
        ]
      },
      {
        "heading": "The Play Console Declaration",
        "body": [
          "In Play Console, the location permissions declaration asks which features use background location and why foreground access is insufficient. Answer for the exact feature reviewers will test. If you have more than one background use, describe each one. Vague answers such as \"for better service\" give a reviewer nothing to verify.",
          "Explain the user-visible benefit and the moment background access is needed. For example: \"When a driver starts an active delivery, the app continues collecting precise location while the app is in the background so the customer can see delivery progress until the delivery is completed.\" That sentence identifies the actor, trigger, background need, and end point.",
          "Also state how the user controls it. Mention how they start and stop the feature, revoke permission, or disable sharing. If collection stops when a trip ends, say so. If it is continuous until disabled, say that plainly and make sure your disclosure says the same."
        ]
      },
      {
        "heading": "Making a Declaration Video That Reviewers Can Follow",
        "body": [
          "Google Play may require a video demonstrating the feature and disclosure. Treat the video as evidence, not marketing. Record the actual app flow on a real build that matches the submitted version as closely as possible.",
          "A clear sequence is:",
          "Do not edit out the disclosure or speed through text reviewers need to read. Do not use a mockup, slide deck, or a different app version with different wording. If login is required, provide test credentials in Play Console and make sure the account can reach the feature without extra approval, payment, or real-world conditions that a reviewer cannot reproduce.",
          "If your feature depends on movement, explain in the declaration how the reviewer can see the behaviour. A short simulated route, test mode, or clear on-screen state can help, provided it reflects the real feature and is not a fake demonstration."
        ],
        "bullets": [
          "Start from the feature entry point a user would tap.",
          "Show the prominent disclosure in full, long enough to read.",
          "Tap the affirmative consent action.",
          "Show the system permission flow, including settings if Android directs the user there to choose \"Allow all the time.\"",
          "Return to the app and enable the feature.",
          "Put the app in the background or turn the screen off if safe to demonstrate.",
          "Show the result that depends on background location, such as a recorded route, live sharing state, or arrival alert.",
          "Show how the user stops the feature or disables background sharing."
        ]
      },
      {
        "heading": "Common Reasons for Rejection",
        "body": [
          "Rejections often come from mismatch rather than malice. The video shows one feature, the declaration describes another, and the disclosure says something generic. Other common problems are requesting background location before disclosure, bundling consent with unrelated terms, claiming a core feature that is buried or unavailable in the test account, and requesting background access for advertising or analytics.",
          "Another problem is over-collection. If approximate location is enough, do not demand precise location. If location is only needed during an active session the user started, do not collect continuously after that session ends. Data minimisation is both a policy expectation and a trust issue.",
          "Before submitting, test a fresh install with permissions reset. Walk the exact flow in your video. Confirm the disclosure appears before the background request every time it should, including after an app update or when foreground permission was granted earlier.",
          "Finally, verify the final package declares only the location permissions you intended. You can run a free scan at checkmyapk.com, where the free scan covers 1 app or website, to check your APK before you submit the declaration."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <uses-permission android:name=\"android.permission.ACCESS_FINE_LOCATION\" />\n    <uses-permission android:name=\"android.permission.ACCESS_COARSE_LOCATION\" />\n    <uses-permission android:name=\"android.permission.ACCESS_BACKGROUND_LOCATION\" />\n</manifest>",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I request background location at app startup?",
        "a": "You should request it in context when the user enables the feature that needs it, after a prominent disclosure and affirmative consent. Startup requests are harder for users and reviewers to connect to a core feature."
      },
      {
        "q": "What should the disclosure say?",
        "a": "It should clearly state that location is collected in the background, what type of location is collected, and the specific feature purpose. It must appear in-app before the system permission request and be separate from your privacy policy."
      },
      {
        "q": "What if foreground location is enough for my feature?",
        "a": "Do not request background location. Use foreground access, a user-started session, or another design that does not collect location when the app is not in use. ---"
      }
    ]
  },
  {
    "slug": "google-play-accessibility-service-policy-declaration",
    "title": "Accessibility Service Policy on Google Play: Declaration and Allowed Uses",
    "metaTitle": "Google Play Accessibility Service Policy Guide | CheckMyAPK",
    "metaDescription": "Understand Google Play accessibility service policy, allowed uses, declaration requirements, disclosure, and how to avoid rejection for misuse in your app.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "google play accessibility service policy declaration"
    ],
    "excerpt": "Accessibility services are powerful and closely reviewed. Google Play allows them for genuine accessibility and specific approved uses, not as a general automation shortcut.",
    "summaryPoints": [
      "AccessibilityService can read screen content and perform actions, so Google Play restricts its use.",
      "Genuine accessibility tools for users with disabilities are the clearest allowed category.",
      "Other uses need a permitted purpose, declaration, prominent disclosure, and consent where required.",
      "Do not use accessibility APIs to bypass security, collect data covertly, or automate actions against policy."
    ],
    "sections": [
      {
        "heading": "Why Accessibility Services Are Restricted",
        "body": [
          "Android's AccessibilityService API was designed to help users with disabilities interact with their devices. A service can observe window content, receive accessibility events, retrieve view hierarchy information, and perform actions such as clicks or gestures on behalf of the user. Those capabilities are essential for screen readers, switch access, voice control, and similar tools.",
          "The same capabilities can also be abused. An app could read content from other apps, automate taps, dismiss dialogs, fill fields, or collect sensitive information without the user understanding what is happening. For that reason, Google Play policy limits accessibility service use and requires declaration for apps that use the API.",
          "The key question is not whether the API is technically convenient. The question is whether your use is an allowed accessibility use or another permitted use under current Google Play policy, and whether users clearly understand and consent to what the service does. If you are using accessibility only because there is no other API for a shortcut, that is a warning sign."
        ]
      },
      {
        "heading": "Allowed and Risky Uses",
        "body": [
          "The clearest case is an app whose core purpose is accessibility: helping users with disabilities perceive, navigate, or operate the device or other apps. Examples include screen readers, magnification tools, alternative input methods, and tools that describe screen content or simplify interaction.",
          "Google Play has also permitted certain non-accessibility uses in defined categories over time, subject to declaration and policy conditions. Because categories and requirements can change, check the current Accessibility Service policy and Play Console declaration form before designing a feature around the API. Do not rely on an old blog post, a competitor's listing, or the fact that another app appears to do something similar.",
          "Risky or prohibited patterns include using accessibility to:",
          "If your feature reads notifications, use notification listener APIs where appropriate instead of accessibility. If you need to draw over other apps, evaluate overlay permission rules. If you need device automation for testing, use testing frameworks rather than shipping an accessibility service to consumers. Choosing the narrowest API for the job reduces policy risk."
        ],
        "bullets": [
          "Collect personal or sensitive data from other apps without clear disclosure and consent.",
          "Bypass security controls, permission dialogs, or user intent.",
          "Automate actions in other apps in ways that violate policy or another service's rules.",
          "Change device settings or perform actions the user did not knowingly request.",
          "Hide the service's behaviour or describe it vaguely as \"optimisation\" or \"smart assistance.\""
        ]
      },
      {
        "heading": "Declaring an Accessibility Service in Your App",
        "body": [
          "An accessibility service is declared in the manifest with the BIND_ACCESSIBILITY_SERVICE permission and an intent filter for android.accessibilityservice.AccessibilityService. It also needs an XML configuration file describing events, feedback type, and capabilities.",
          "Example:\n<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<accessibility-service\n    xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    android:accessibilityEventTypes=\"typeWindowStateChanged|typeWindowContentChanged\"\n    android:accessibilityFeedbackType=\"feedbackGeneric\"\n    android:accessibilityFlags=\"flagReportViewIds\"\n    android:canRetrieveWindowContent=\"true\"\n    android:description=\"@string/accessibility_service_description\"\n    android:notificationTimeout=\"100\" />",
          "Request only the event types and capabilities you need. If you do not need window content, do not set canRetrieveWindowContent=\"true\". If you do not perform gestures, do not claim gesture capability. Reviewers and users can see that a service is broad, and unnecessary capability undermines a narrow declaration."
        ]
      },
      {
        "heading": "Implementing the Service Responsibly",
        "body": [
          "Your service class extends AccessibilityService. Keep its behaviour predictable, limited to the declared purpose, and easy for the user to stop by disabling the service in Android settings or through an in-app control that guides them there.",
          "Example:\nimport android.accessibilityservice.AccessibilityService\nimport android.view.accessibility.AccessibilityEvent\n\nclass MyAccessibilityService : AccessibilityService() {\n\n    override fun onAccessibilityEvent(event: AccessibilityEvent?) {\n        if (event == null) return\n        // Handle only the event types required for the declared feature.\n        // Do not collect or transmit screen content beyond that purpose.\n    }\n\n    override fun onInterrupt() {\n        // Stop ongoing feedback or actions when the system interrupts the service.\n    }\n}",
          "Avoid logging screen text, passwords, messages, or financial content. Accessibility events can include sensitive information from other apps. If your feature must process content, process the minimum necessary, preferably on device, and explain any transmission in your disclosure, privacy policy, and Data safety section. Never send accessibility-derived data to advertising or analytics SDKs as a side effect."
        ]
      },
      {
        "heading": "Disclosure, Consent, and Play Console Declaration",
        "body": [
          "Users enable accessibility services in Android settings, but that system step does not replace your own explanation. Before directing a user to settings, show a clear in-app disclosure explaining what the service can access, what actions it can perform, why the feature needs it, and how to turn it off. Obtain affirmative consent to proceed. Do not describe the service only as \"enable to continue\" or hide the real capability behind friendly branding.",
          "In Play Console, complete the accessibility service declaration accurately. Identify whether the app is designed for accessibility, describe the core feature, and explain why the AccessibilityService API is required. If a video is requested or helpful, show the disclosure, the settings enablement flow, the feature working, and how the user disables it. Use a test account and build that match the submitted version.",
          "Your store listing should also be consistent. If the listing markets automation, scraping, auto-clicking, or bypassing restrictions while the declaration claims accessibility, reviewers will notice the mismatch. Screenshots, description, disclosure, declaration, and actual behaviour must align."
        ]
      },
      {
        "heading": "Alternatives to Consider First",
        "body": [
          "Before committing to accessibility, check whether a narrower Android API solves the problem:",
          "These alternatives are not automatically policy-free, but they are usually easier to justify than broad accessibility access."
        ],
        "bullets": [
          "Use NotificationListenerService for notification access with user permission.",
          "Use the photo picker or document picker for user-selected files.",
          "Use app links, intents, or share sheets to interact with other apps with user intent.",
          "Use device admin or managed-device APIs only for legitimate enterprise or device-management use cases and their own policies.",
          "Use shortcuts, widgets, tiles, or assistant integrations for quick actions inside your own app."
        ]
      },
      {
        "heading": "Pre-Submission Checklist",
        "body": [
          "Confirm the service is essential, capabilities are minimal, disclosure appears before settings, consent is affirmative, data handling is documented, and the declaration matches the shipped feature. Test disabling the service and confirm your app degrades gracefully instead of trapping the user in a loop.",
          "Also inspect the final APK or AAB for accessibility service declarations introduced by SDKs. A third-party SDK can add a service you did not write, and you are still responsible for what ships in your app.",
          "Before submission, scan the exact build you plan to upload. A free scan at checkmyapk.com covers 1 app or website and can help you spot declared services and permissions before Google Play review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<application\n    android:label=\"@string/app_name\">\n\n    <service\n        android:name=\".MyAccessibilityService\"\n        android:exported=\"true\"\n        android:label=\"@string/accessibility_service_label\"\n        android:permission=\"android.permission.BIND_ACCESSIBILITY_SERVICE\">\n        <intent-filter>\n            <action android:name=\"android.accessibilityservice.AccessibilityService\" />\n        </intent-filter>\n        <meta-data\n            android:name=\"android.accessibilityservice\"\n            android:resource=\"@xml/accessibility_service_config\" />\n    </service>\n</application>",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can any app use AccessibilityService if the user enables it?",
        "a": "No. User enablement is necessary but not sufficient. Google Play policy limits accessibility service use to allowed purposes and requires declaration and clear disclosure."
      },
      {
        "q": "Do I need to declare an accessibility service from an SDK?",
        "a": "Yes, if it ships in your app, you are responsible for it. Inspect the merged manifest, understand why the SDK includes it, and remove the SDK or service if the use is not justified."
      },
      {
        "q": "What should my disclosure explain?",
        "a": "Explain what screen content the service can access, what actions it can perform, the specific feature purpose, any data collection or sharing, and how the user can disable the service. ---"
      }
    ]
  },
  {
    "slug": "google-play-vpn-service-policy-declaration",
    "title": "VPN Service Policy on Google Play: Declaration Requirements for VPN Apps",
    "metaTitle": "Google Play VPN Service Policy and Declaration | CheckMyAPK",
    "metaDescription": "Google Play VPN policy explained: VpnService declaration, allowed uses, data handling, disclosure, and mistakes that cause VPN app rejection during review.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "google play vpn service policy declaration"
    ],
    "excerpt": "VPN apps can intercept device traffic, so Google Play requires a clear core purpose, declaration, and honest data-handling disclosure. Here is what to prepare.",
    "summaryPoints": [
      "VpnService must be the core functionality of the app, not a hidden side feature.",
      "Declare VPN use in Play Console and explain the feature, data handling, and user controls.",
      "Do not collect or share traffic data for advertising, analytics, or sale in violation of policy.",
      "Show clear in-app disclosure and obtain consent before establishing a VPN connection."
    ],
    "sections": [
      {
        "heading": "Why VPN Apps Get Extra Scrutiny",
        "body": [
          "Android's VpnService API lets an app create a virtual network interface and route device traffic through it. A legitimate VPN can protect traffic on untrusted networks, provide remote access to an organisation's network, filter content at a user's request, or support privacy and security features. The same position in the network path could also be used to inspect traffic, redirect users, inject content, or collect browsing data.",
          "Because of that power, Google Play's VPN service policy requires that VPN functionality be the core purpose of the app and that developers declare their use. A general utility, cleaner, browser, or rewards app that quietly adds a VPN tunnel for data collection is exactly the pattern policy is meant to stop.",
          "Before building, define the VPN feature in one sentence a user would recognise: for example, \"This app provides a VPN connection the user starts to encrypt traffic between the device and our VPN servers.\" If you cannot explain the feature without mentioning advertising, traffic monetisation, or bypassing restrictions in deceptive ways, reconsider the design."
        ]
      },
      {
        "heading": "Core Functionality and Allowed Uses",
        "body": [
          "Your store listing, app name, screenshots, and first-run experience should make the VPN purpose obvious. Users should not discover only in settings that the app routes their traffic. The main feature should be starting, stopping, and managing the VPN connection, or a closely related security or network function where the tunnel is essential.",
          "Google Play policy also restricts how VPN traffic data may be handled. In particular, developers must not collect personal and sensitive data through the VPN tunnel for purposes unrelated to providing the VPN service, and must not sell or share that data for advertising or similar purposes. Read the current policy text before launch, because VPN requirements include specific data-handling prohibitions that go beyond a generic privacy policy.",
          "Be careful with SDKs. An analytics, attribution, or advertising SDK inside a VPN app creates questions about what data leaves the device and whether tunnel-derived information could be exposed. Keep the data flow simple, documented, and limited to what the VPN service needs."
        ]
      },
      {
        "heading": "Declaring VpnService in the Manifest",
        "body": [
          "A VPN service extends android.net.VpnService, is protected by BIND_VPN_SERVICE, and declares the android.net.VpnService intent action.",
          "The user must approve the VPN connection through the system dialog returned by VpnService.prepare(). Do not try to bypass that consent, imitate the system dialog, or start the tunnel before approval.",
          "Example:\nimport android.app.Activity\nimport android.content.Intent\nimport android.net.VpnService\nimport android.os.Bundle\nimport androidx.activity.result.contract.ActivityResultContracts\nimport androidx.appcompat.app.AppCompatActivity\n\nclass VpnActivity : AppCompatActivity() {\n\n    private val prepareVpn =\n        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->\n            if (result.resultCode == Activity.RESULT_OK) {\n                startVpnService()\n            } else {\n                // User declined. Do not start the VPN.\n                showVpnDeclinedMessage()\n            }\n        }\n\n    private fun requestVpnConsent() {\n        val intent: Intent? = VpnService.prepare(this)\n        if (intent != null) {\n            prepareVpn.launch(intent)\n        } else {\n            // Consent already granted for this app.\n            startVpnService()\n        }\n    }\n\n    private fun startVpnService() {\n        startService(Intent(this, MyVpnService::class.java))\n    }\n\n    private fun showVpnDeclinedMessage() {\n        // Explain that the VPN feature cannot run without consent.\n    }\n}",
          "Your service implementation must handle connection setup, teardown, errors, and user-initiated stop correctly. When the user disconnects, stop routing traffic and close the tunnel promptly. A VPN that appears off in the UI but continues running is a serious trust and policy problem."
        ]
      },
      {
        "heading": "Disclosure Before Connection",
        "body": [
          "The Android system VPN dialog is important, but it is not a substitute for your own clear explanation. Before requesting consent, tell the user that the app will create a VPN connection, what traffic it will handle, the purpose of the tunnel, what data is collected, and how to disconnect.",
          "Keep the disclosure prominent and specific. If you operate the VPN servers, say so. If a third party provides the infrastructure, disclose that relationship in your privacy policy and, where relevant, in-app. If you keep connection logs, account data, diagnostics, or abuse-prevention records, describe the categories and retention approach accurately instead of claiming \"no logs\" as a slogan you cannot support.",
          "Avoid absolute security claims. A VPN encrypts traffic between the device and the VPN endpoint; it does not make a user anonymous in every context, protect against malware, or secure data after it leaves the VPN server. Marketing that overpromises can create policy, consumer-protection, and trust problems."
        ]
      },
      {
        "heading": "Play Console Declaration",
        "body": [
          "In Play Console, complete the VPN service declaration for the app. Describe the core VPN feature, why VpnService is required, and how users start and stop the connection. If reviewers need an account, subscription, configuration file, or server access to test, provide working test access and instructions. A reviewer who cannot establish the tunnel cannot verify the declared feature.",
          "Make sure the declaration matches the listing and the app. If the declaration says the app is a privacy VPN but the listing promotes traffic interception, ad injection, or data rewards, expect rejection. If the app has additional features, explain how they relate to the core VPN purpose rather than presenting unrelated tools that dilute it.",
          "Also complete the Data safety section and privacy policy consistently. Declare data collected through account creation, diagnostics, support, payments, and the VPN service itself according to current Play requirements. Do not claim no data is collected if your servers necessarily process IP addresses or connection metadata to provide the service; explain handling accurately."
        ]
      },
      {
        "heading": "Common VPN Rejection Reasons",
        "body": [
          "Frequent problems include VPN not being the core feature, missing or vague declaration, no clear disclosure, collecting traffic data for unrelated purposes, sharing data with third parties without proper disclosure, and test access that does not work. Another problem is using VpnService for a local filtering or firewall feature without explaining that traffic is processed on device and where, if anywhere, it is sent.",
          "Local-only VPN designs still use the VPN API and still need declaration. State clearly if traffic is filtered on the device and not sent to your servers. Then make sure SDKs and analytics do not contradict that claim.",
          "Before submission, test a fresh install: disclosure, system consent, connection, disconnect, permission revocation in settings, network change, and app restart. Confirm the status UI always reflects the real tunnel state.",
          "Finally, check the release package for the VPN service declaration and any unexpected services or permissions added by SDKs. A free scan at checkmyapk.com covers 1 app or website and can help verify what your APK declares before you submit."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<application\n    android:label=\"@string/app_name\">\n\n    <service\n        android:name=\".MyVpnService\"\n        android:exported=\"true\"\n        android:permission=\"android.permission.BIND_VPN_SERVICE\">\n        <intent-filter>\n            <action android:name=\"android.net.VpnService\" />\n        </intent-filter>\n    </service>\n</application>",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does a local firewall using VpnService need declaration?",
        "a": "Yes. If your app uses VpnService, complete the Google Play VPN declaration and explain the local processing clearly, even if traffic is not sent to a remote VPN server."
      },
      {
        "q": "Can I use VPN traffic data for advertising or analytics?",
        "a": "Google Play policy restricts collecting personal and sensitive data through the VPN tunnel and sharing or selling it for advertising and similar purposes. Design data handling around providing the VPN service only."
      },
      {
        "q": "Is the Android system VPN dialog enough disclosure?",
        "a": "No. Provide your own clear in-app explanation of the VPN connection, purpose, data handling, and disconnect controls before requesting system consent. ---"
      }
    ]
  },
  {
    "slug": "query-all-packages-permission-google-play-declaration",
    "title": "QUERY_ALL_PACKAGES Permission: When Google Play Allows Package Visibility",
    "metaTitle": "QUERY_ALL_PACKAGES Permission on Google Play | CheckMyAPK",
    "metaDescription": "When Google Play allows QUERY_ALL_PACKAGES, how to declare package visibility, and narrower queries alternatives for most Android apps on Google Play today.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "query all packages permission google play declaration"
    ],
    "excerpt": "QUERY_ALL_PACKAGES reveals the apps installed on a device. Google Play allows it only for specific core features, so most apps should use narrower package visibility instead.",
    "summaryPoints": [
      "QUERY_ALL_PACKAGES gives broad visibility into installed packages and is restricted by Google Play policy.",
      "Allowed uses centre on core features such as launchers, device search, antivirus, file managers, and similar tools, subject to current policy.",
      "Most apps should declare specific <queries> intents or packages instead of broad visibility.",
      "If you truly need it, complete the Play declaration and show the exact feature reviewers must test."
    ],
    "sections": [
      {
        "heading": "What QUERY_ALL_PACKAGES Does",
        "body": [
          "Android package visibility rules, introduced with Android 11, limit which other apps your app can see by default. Without broad visibility, calls such as PackageManager.getInstalledPackages() return a filtered set. Declaring QUERY_ALL_PACKAGES removes much of that filtering and lets your app query a broad list of installed packages.",
          "An installed-app list can reveal sensitive information: banking apps, health apps, dating apps, employer tools, religious apps, and other clues about a person. That is why Google Play treats broad package visibility as sensitive and restricts QUERY_ALL_PACKAGES to apps whose core functionality requires it.",
          "The permission is not a normal runtime permission users grant in a dialog. It is declared in the manifest, which makes declaration and review especially important. Users may not realise your app can enumerate their installed apps unless you explain it clearly."
        ]
      },
      {
        "heading": "When Google Play Allows It",
        "body": [
          "Google Play policy permits QUERY_ALL_PACKAGES only for specific core use cases. Examples historically include device search, antivirus and security apps, file managers, web browsers, launchers, and apps that manage or interact with installed apps as their main feature. Policy categories can change, so check the current Package Visibility policy and Play Console declaration form before relying on a category.",
          "The feature must be core, not a minor settings screen or a growth experiment. If your app's main purpose is shopping, fitness, messaging, or content, and you want the installed list for analytics, advertising, competitor detection, or personalisation, that is not a strong justification. Collecting an inventory of a user's apps for profiling is exactly the kind of use package visibility rules aim to prevent.",
          "Ask a hard question: would the app fail its main job without seeing all installed packages? A launcher needs to list launchable apps. An antivirus scanner may need to inspect installed packages. A backup or app-manager tool may need an inventory. A photo editor that wants to know whether a social app is installed for sharing usually does not need broad visibility; it can use a share intent and let Android show available targets."
        ]
      },
      {
        "heading": "Prefer Narrower Package Visibility",
        "body": [
          "For most apps, declare only the packages or intents you need to interact with using <queries> in the manifest. This is the privacy-preserving default and usually avoids a QUERY_ALL_PACKAGES declaration entirely.",
          "To check for a specific app or interact with a known package:",
          "To find apps that can handle a specific intent, declare the intent signature:",
          "Example:\n<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <queries>\n        <intent>\n            <action android:name=\"android.intent.action.VIEW\" />\n            <data android:scheme=\"https\" />\n        </intent>\n        <intent>\n            <action android:name=\"android.intent.action.SEND\" />\n            <data android:mimeType=\"image/*\" />\n        </intent>\n    </queries>\n</manifest>",
          "With those declarations, PackageManager queries for matching packages or intent handlers can return the relevant results without exposing the full installed list. Design features around intents where possible. For sharing, opening links, picking files, or launching a companion app, narrow visibility is normally enough.",
          "Also consider whether you need package visibility at all. Android choosers, share sheets, app links, and custom tabs often handle discovery for you. Removing a package query can be simpler and safer than narrowing it."
        ]
      },
      {
        "heading": "If You Truly Need Broad Visibility",
        "body": [
          "Declare the permission only when the core feature requires it:",
          "Example:\n<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <uses-permission android:name=\"android.permission.QUERY_ALL_PACKAGES\"\n        tools:ignore=\"QueryAllPackagesPermission\"\n        xmlns:tools=\"http://schemas.android.com/tools\" />\n</manifest>",
          "The tools:ignore attribute only silences a lint warning; it does not grant policy approval. You still need to complete the Google Play declaration and pass review.",
          "In code, query only what the feature needs and avoid uploading a full app inventory unless that upload is essential, disclosed, and covered by your privacy policy and Data safety declarations.",
          "Example:\nimport android.content.Context\nimport android.content.pm.ApplicationInfo\nimport android.content.pm.PackageManager\n\nfun getLaunchableApps(context: Context): List<ApplicationInfo> {\n    val packageManager = context.packageManager\n    val packages = packageManager.getInstalledApplications(\n        PackageManager.ApplicationInfoFlags.of(0)\n    )\n    return packages.filter { appInfo ->\n        packageManager.getLaunchIntentForPackage(appInfo.packageName) != null\n    }\n}",
          "Note that ApplicationInfoFlags APIs vary by Android version; use the overload appropriate for your minimum SDK and test on supported versions. The policy point matters more than the exact call: broad enumeration must serve the declared core feature.",
          "Do not collect package lists in the background for analytics. Do not send the list to advertising SDKs. Do not use installed-app data to infer sensitive traits. Even when broad visibility is allowed for a feature, using the resulting data for unrelated profiling can violate policy and user trust."
        ]
      },
      {
        "heading": "Completing the Play Declaration",
        "body": [
          "In Play Console, declare QUERY_ALL_PACKAGES use and identify the core feature that requires broad package visibility. Explain why narrower <queries> declarations are insufficient. For a launcher, that explanation is straightforward: the home-screen feature must display launchable installed apps chosen by the user. For an antivirus app, explain scanning or identifying installed packages as part of protection. For a file manager or app manager, explain the inventory feature users open the app to use.",
          "Provide reviewer access to the feature. If it is behind login, a paywall, device-owner setup, or a first-run wizard, give test credentials and instructions that reach it. Screenshots and listing text should show the feature prominently enough that its core status is credible. A declaration claiming app management while the listing markets an unrelated tool invites rejection.",
          "Your privacy policy and Data safety section should match actual handling. If the installed-app list stays on device, say so accurately. If package names are sent to a server for malware checks, compatibility, backup, or another core purpose, disclose the categories, purpose, and sharing. Do not claim on-device-only processing if an SDK receives the data."
        ]
      },
      {
        "heading": "Removing QUERY_ALL_PACKAGES Safely",
        "body": [
          "Many apps discover the permission came from an SDK rather than their own code. Inspect the merged manifest, find which library declares it, and check whether a newer SDK version or configuration removes it. If you must strip it, test the SDK feature that relied on package visibility.",
          "Example:\n<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:tools=\"http://schemas.android.com/tools\">\n    <uses-permission\n        android:name=\"android.permission.QUERY_ALL_PACKAGES\"\n        tools:node=\"remove\" />\n</manifest>",
          "Removing a permission an SDK expects can change its behaviour, so test release builds, not only debug builds. Then verify the final AAB or APK manifest. Source-code removal is not proof if manifest merging reintroduces the permission.",
          "Before submitting, scan the exact package you will upload. A free scan at checkmyapk.com covers 1 app or website and can help confirm whether QUERY_ALL_PACKAGES is present in the final build before Google Play review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <queries>\n        <package android:name=\"com.example.companion\" />\n    </queries>\n</manifest>",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is QUERY_ALL_PACKAGES a runtime permission?",
        "a": "No. It is declared in the manifest and controlled through Android package visibility rules and Google Play policy declaration, rather than a standard runtime permission dialog."
      },
      {
        "q": "Can I use it for analytics or advertising?",
        "a": "Broad installed-app visibility for profiling, advertising, or competitor detection is not a core-feature justification. Use narrower queries or remove the permission."
      },
      {
        "q": "What should I use instead for sharing or opening another app?",
        "a": "Use intents, choosers, app links, and specific <queries> declarations for the packages or intent handlers your feature needs. ---"
      }
    ]
  },
  {
    "slug": "request-install-packages-permission-google-play-policy",
    "title": "REQUEST_INSTALL_PACKAGES Permission: Google Play Policy for Installing Apps",
    "metaTitle": "REQUEST_INSTALL_PACKAGES: Play Policy Guide | CheckMyAPK",
    "metaDescription": "REQUEST_INSTALL_PACKAGES triggers strict Google Play review. Learn when installing APKs is allowed, how to declare it, and safer update alternatives.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "request install packages permission google play policy"
    ],
    "excerpt": "If your app can install other apps, Google Play treats it as high risk. Here is when REQUEST_INSTALL_PACKAGES is allowed, how to declare it, and what to use instead for normal updates.",
    "summaryPoints": [
      "Installing packages is restricted to apps whose core purpose needs it, such as app stores, enterprise device management, or backup/restore tools.",
      "You must declare the permission in Play Console and explain the core feature; vague justifications are refused.",
      "Normal self-updates should go through Google Play, not sideloaded APKs.",
      "Remove the permission from merged manifests if a library added it and your app does not install anything."
    ],
    "sections": [
      {
        "heading": "What REQUEST_INSTALL_PACKAGES does",
        "body": [
          "REQUEST_INSTALL_PACKAGES lets your app ask Android to install an APK file. Since Android 8, install permission is granted per app: the user must explicitly allow your app as an install source in system settings. That design exists because an app that can install other apps can bypass Play review, drop malware after approval, or silently replace itself with a different build. Google Play therefore reviews this permission under its sensitive permissions and device and network abuse policies, and expects a declaration in Play Console explaining the core functionality that requires it."
        ]
      },
      {
        "heading": "When Google Play allows it",
        "body": [
          "Play generally allows install capability only when installing apps is central to what your app does. Examples that can qualify include alternative app stores and app catalogues, enterprise mobility or device-management tools that provision work apps, file managers whose core feature includes managing APK files the user selected, and backup or restore tools that reinstall the user's own apps. Even then, the declaration must describe the user-facing feature, not a developer convenience. \"We need it for faster updates\" is not a core feature for the user; it is a distribution shortcut, and Play will refuse it."
        ]
      },
      {
        "heading": "When it will get you rejected",
        "body": [
          "Common refusal patterns are easy to recognise. A consumer app that downloads its own newer APK from a server to avoid Play review. A \"booster\" or \"cleaner\" that installs partner apps. An app that installs packages silently, in the background, or without a clear user action for each install. An app where the permission came from an SDK or plugin and nobody on the team knows why it is there. That last case is the most common and the easiest to fix: check your merged release manifest, find which library contributed the permission, and remove it if your app never installs anything."
        ]
      },
      {
        "heading": "Declare it correctly if you truly need it",
        "body": [
          "In Play Console, complete the sensitive permission declaration for install packages. State the core feature in one or two concrete sentences, describe the exact user flow, and be ready to provide a video showing a user initiating an install. The flow itself should be transparent: the user picks or confirms the package, sees what will be installed, and Android shows its own install confirmation. Never download and install in the background, never hide the source of the APK, and verify the signature and hash of anything you install so a compromised server cannot swap the payload.",
          "Remember the manifest namespace for the tools attribute: xmlns:tools=\"http://schemas.android.com/tools\" on the <manifest> element. After building, open the merged manifest for the release variant and confirm the final permission list matches your declaration. Reviewers judge the merged manifest, not your source file."
        ]
      },
      {
        "heading": "Safer alternatives for updates and distribution",
        "body": [
          "For normal app updates, use Google Play's own update flow: publish through Play and, if you want an in-app prompt, use the Play In-App Updates API for flexible or immediate updates. For enterprise distribution, use managed Google Play and a device policy controller rather than a consumer app installing APKs. For testing, use internal testing tracks or direct APK sharing outside your production listing instead of shipping install capability to every user. Each of these keeps you inside policy and removes a permission that otherwise invites extra review on every release."
        ]
      },
      {
        "heading": "Match the rest of your declarations",
        "body": [
          "A permission this sensitive must agree with your store listing, Data safety form, and privacy policy. If your listing never mentions installing apps but your build requests the permission, that mismatch alone can trigger rejection. Describe the feature where users can see it, explain it in your privacy policy if data is involved, and keep the declaration, listing, and build telling the same story.",
          "Before you submit, scan the exact release build you plan to upload so you can see the permissions, exported components, and SDKs actually inside it. A free scan at CheckMyAPK covers 1 app or website and shows findings in your browser, so you can remove an accidental install permission before Play review finds it for you."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<!-- Only if installing packages is your core feature -->\n<uses-permission android:name=\"android.permission.REQUEST_INSTALL_PACKAGES\" />\n\n<!-- If a library added it and you do not install apps, remove it -->\n<uses-permission android:name=\"android.permission.REQUEST_INSTALL_PACKAGES\"\n    tools:node=\"remove\" />",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can my app update itself by downloading an APK from my server?",
        "a": "Not on Google Play. Self-updating outside Play's mechanisms violates policy for most apps. Publish updates through Play and use In-App Updates for prompts."
      },
      {
        "q": "A plugin added REQUEST_INSTALL_PACKAGES. Am I responsible?",
        "a": "Yes. The merged manifest is your app. Remove the permission with tools:node=\"remove\" or drop the plugin, then verify the release build."
      },
      {
        "q": "Does the user still confirm each install?",
        "a": "Yes. Android requires the user to allow your app as an install source and confirm installs through system UI. Designing around that consent is a policy problem. ---"
      }
    ]
  },
  {
    "slug": "system-alert-window-permission-google-play-policy",
    "title": "Draw Over Other Apps: SYSTEM_ALERT_WINDOW Policy and Safer Alternatives",
    "metaTitle": "SYSTEM_ALERT_WINDOW: Play Policy & Alternatives | CheckMyAPK",
    "metaDescription": "SYSTEM_ALERT_WINDOW (draw over other apps) is heavily reviewed on Google Play. Learn allowed uses, declaration tips, and safer alternatives like bubbles.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "system alert window permission google play policy"
    ],
    "excerpt": "Overlay permission lets your app draw on top of everything else, which is exactly why Google Play restricts it. Here are the allowed uses and the modern alternatives that avoid the declaration entirely.",
    "summaryPoints": [
      "SYSTEM_ALERT_WINDOW is a special app access permission the user grants in system settings, not a normal runtime prompt.",
      "Play allows it only when overlays are core to the app, and expects a declaration.",
      "Chat heads should use the Bubbles API; calls should use full-screen intents and notifications correctly.",
      "Remove the permission if a library added it and your app shows no overlay."
    ],
    "sections": [
      {
        "heading": "Why overlays are sensitive",
        "body": [
          "SYSTEM_ALERT_WINDOW lets your app draw windows over other apps. Used well, it powers floating chat heads, screen recorders, and accessibility tools. Used badly, it enables tapjacking, fake login screens drawn over banking apps, and ads that cover the whole screen and cannot be dismissed. Because of that abuse history, Android treats \"draw over other apps\" as special app access: your app cannot just request it with a runtime dialog, the user must grant it on a system settings screen, and Google Play reviews whether your app genuinely needs it."
        ]
      },
      {
        "heading": "What Google Play expects",
        "body": [
          "Play's sensitive permissions policy expects a declaration when your app uses overlay capability, explaining the core feature that requires drawing over other apps. The feature must be user-facing and central, not a growth trick. Floating widgets that are the product, call overlays for VoIP apps, and accessibility or device-management tools are the kinds of use cases that can be justified. Interstitial ads, \"boost\" buttons floating over other apps, or keeping your brand visible after the user leaves your app are not. If the overlay is not the point of the app, expect refusal and plan an alternative."
        ]
      },
      {
        "heading": "Check whether you even need it",
        "body": [
          "Start with the merged release manifest. Overlay permission often arrives through ad SDKs, analytics libraries, or old floating-button plugins. If your app never draws outside its own windows, remove it:",
          "Then rebuild and confirm the merged manifest for the release variant no longer lists it. This single cleanup removes a declaration, a settings trip for users, and a common rejection reason."
        ]
      },
      {
        "heading": "Safer alternatives by use case",
        "body": [
          "Chat heads and ongoing conversations: use the Android Bubbles API, which is designed for person-to-person conversations and renders in a system-controlled surface. It needs notification permission and a properly configured shortcut, not overlay access.",
          "Incoming calls: use a high-priority notification with a full-screen intent, and declare USE_FULL_SCREEN_INTENT only if your app is genuinely a calling or alarm app, since Play restricts that too.",
          "Floating controls inside your own app: a draggable view inside your activity, a bottom sheet, or picture-in-picture for video covers most \"floating\" needs without leaving your window.",
          "Status and progress: ongoing notifications, Live Updates style notifications where supported, and widgets on the home screen communicate without covering other apps.",
          "Accessibility features: if the real need is helping users interact with the device, an accessibility service may be the correct API, but it carries its own strict Play policy and declaration. Do not use overlays to imitate accessibility behaviour."
        ]
      },
      {
        "heading": "If you keep the permission, do it properly",
        "body": [
          "Ask in context, after explaining why, and send the user to the system settings screen with Settings.ACTION_MANAGE_OVERLAY_PERMISSION for your package. Handle the return gracefully if they decline, and never block core functionality that does not need the overlay. Make the overlay easy to dismiss, never draw over system dialogs or permission prompts, never imitate another app's UI, and stop the overlay when the feature ends. In your Play declaration, describe the exact screen and user action, and include a video if asked. Your store listing should mention the floating feature so reviewers and users see the same story."
        ]
      },
      {
        "heading": "Test like a reviewer",
        "body": [
          "Install the release build on a clean device, deny the overlay access, and confirm the app still works. Grant it and confirm the overlay appears only where promised, dismisses cleanly, and never covers login screens of other apps. Then check that your Data safety form and privacy policy are consistent with anything the overlay feature collects.",
          "Finally, verify the shipped file rather than your intentions. A free scan at CheckMyAPK covers 1 app or website and shows the permissions and components inside your release build, so an accidental overlay permission is caught before submission instead of during review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<uses-permission android:name=\"android.permission.SYSTEM_ALERT_WINDOW\"\n    tools:node=\"remove\" />",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is SYSTEM_ALERT_WINDOW a runtime permission?",
        "a": "No. It is special app access granted by the user in system settings. Your app can direct the user there but cannot show a normal permission dialog for it."
      },
      {
        "q": "Can I use overlays for ads or promotions?",
        "a": "No. Covering other apps with ads or promotional floating buttons is the abuse pattern the policy targets and will be refused."
      },
      {
        "q": "What should chat apps use instead of overlay chat heads?",
        "a": "The Bubbles API, which is built for conversations and does not need overlay permission. ---"
      }
    ]
  },
  {
    "slug": "google-play-health-apps-declaration-health-connect",
    "title": "Health Apps Declaration on Google Play: Health Connect and Medical Claims",
    "metaTitle": "Health Apps Declaration on Google Play Guide | CheckMyAPK",
    "metaDescription": "Health apps on Google Play need a declaration, accurate medical claims, and careful Health Connect permissions. Here is how to comply and pass review.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play health apps declaration health connect"
    ],
    "excerpt": "Fitness, wellness, and medical apps face extra Google Play rules: a health declaration, limits on medical claims, and strict handling of Health Connect data. This guide walks through each requirement.",
    "summaryPoints": [
      "Apps with health features must complete the health apps declaration in Play Console and keep it accurate as features change.",
      "Medical claims must be truthful and supported; diagnosis or treatment claims raise the bar significantly.",
      "Health Connect permissions are granular, purpose-limited, and reviewed closely.",
      "Organization accounts are required for certain medical app categories."
    ],
    "sections": [
      {
        "heading": "Who counts as a health app",
        "body": [
          "Google Play's health policy covers apps that offer health-related features: fitness and activity tracking, nutrition, sleep, mental health support, period and fertility tracking, health records, telemedicine, and medical device companion apps. If your app reads or writes health data, makes health claims, or connects to Health Connect, assume the health declaration applies to you. In Play Console under App content, you declare the health features your app offers, and that declaration must match the app reviewers actually see. Adding a new health feature without updating the declaration is a common and avoidable rejection."
        ]
      },
      {
        "heading": "Medical claims: say only what you can support",
        "body": [
          "The fastest way to fail health review is overclaiming. Apps must not claim to diagnose, treat, cure, or prevent conditions unless they are properly regulated and can support the claim. Wellness language (\"track your sleep habits\") is very different from medical language (\"detect sleep apnea\"). Review your store listing, screenshots, in-app copy, and onboarding for claims, and remove anything that implies clinical accuracy you do not have. If your app provides health information, include clear disclaimers that it is not a substitute for professional medical advice, and encourage users to consult qualified professionals for medical decisions.",
          "Certain categories also require an organization developer account rather than a personal account, including many medical apps. Check this before you build your launch plan around a personal account; transferring apps and re-verifying identity later costs weeks."
        ]
      },
      {
        "heading": "Health Connect permissions done right",
        "body": [
          "Health Connect is Android's on-device health data store, and access is permissioned per data type: steps, heart rate, sleep, weight, and so on, with separate read and write grants. Request only the types your core features use, explain each one in your privacy policy and in-app rationale, and handle denial gracefully. Play reviews Health Connect usage closely, including whether your declared purposes match the data types requested. Requesting every data type \"just in case\" is a refusal pattern.",
          "Your app must also provide the required Health Connect permissions rationale activity so users can see why you access health data from system settings, and your privacy policy must describe what health data you access, how it is used, whether it leaves the device, and how users can delete it."
        ]
      },
      {
        "heading": "Data safety and privacy alignment",
        "body": [
          "Health data is sensitive data. Your Data safety form must declare health and fitness data collection and sharing accurately, including data collected by SDKs. If health data syncs to your backend, say so; if it stays on device, say that and make sure analytics SDKs are not quietly receiving it. Never sell health data, never use it for advertising, and encrypt it in transit and at rest. Account deletion must include health data stored server-side, with a web deletion path as Play requires for account apps."
        ]
      },
      {
        "heading": "Reviewer access and testing",
        "body": [
          "Provide a working test account with sample health data so reviewers can see the features you declared. If features need a paired device or Health Connect data, include instructions and, where possible, a demo mode with realistic sample values. Test the permission flow on a clean device: rationale, grant, deny, revoke in settings, and confirm the app degrades gracefully each time."
        ]
      },
      {
        "heading": "Pre-submission checklist",
        "body": [
          "Health features also raise the stakes on ordinary security: a leaked API key or an exposed endpoint in a health app exposes sensitive data. Before submitting, run a free scan at CheckMyAPK, which covers 1 app or website, to check your release build for leaked secrets, unsafe permissions, and exposed components."
        ],
        "bullets": [
          "Health declaration completed and matches current features.",
          "Listing and in-app claims reviewed; no unsupported diagnosis or treatment claims.",
          "Medical disclaimer present where health information is shown.",
          "Health Connect data types limited to core features, each explained.",
          "Privacy policy covers health data access, sharing, retention, and deletion.",
          "Data safety form declares health data accurately, including SDKs.",
          "Organization account used if your category requires it.",
          "Test account with sample data provided for reviewers."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<!-- Request only the Health Connect types your feature uses -->\n<uses-permission android:name=\"android.permission.health.READ_STEPS\" />\n<uses-permission android:name=\"android.permission.health.READ_HEART_RATE\" />\n<!-- Do not request types you do not use, e.g. READ_BLOOD_GLUCOSE -->",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does a simple step counter need the health declaration?",
        "a": "If it offers health or fitness features or accesses Health Connect, yes. Complete the declaration and keep it accurate."
      },
      {
        "q": "Can my wellness app say it detects a medical condition?",
        "a": "Only with proper regulatory status and evidence. Unsupported diagnosis claims are a leading cause of health app rejection and removal."
      },
      {
        "q": "Can I use health data for ads or analytics?",
        "a": "No. Health Connect data use is purpose-limited. Advertising use is prohibited, and analytics must not receive health data. ---"
      }
    ]
  },
  {
    "slug": "google-play-financial-apps-declaration-personal-loans",
    "title": "Financial Apps Declaration on Google Play: Personal Loans and Crypto Rules",
    "metaTitle": "Financial Apps Declaration: Play Rules Guide | CheckMyAPK",
    "metaDescription": "Financial apps on Google Play need a declaration, licences where required, and strict loan and crypto compliance. Learn the rules before you submit.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play financial apps declaration personal loans"
    ],
    "excerpt": "Banking, lending, crypto, and trading apps are among the most regulated categories on Google Play. This guide covers the financial declaration, personal loan rules, and crypto requirements.",
    "summaryPoints": [
      "Financial feature apps must complete the financial apps declaration and hold required licences in the countries they target.",
      "Personal loan apps face strict rules on repayment periods, disclosures, and prohibited practices.",
      "Crypto exchanges and wallets need licensing or registration where they operate and must declare it.",
      "Organization accounts are required for financial services apps."
    ],
    "sections": [
      {
        "heading": "Who must declare financial features",
        "body": [
          "Google Play requires a financial apps declaration for apps offering banking, loans, credit, buy-now-pay-later, trading, crypto exchanges and wallets, money transfer, insurance, and similar services. In Play Console under App content, you declare which financial features your app offers and provide licensing information where applicable. Financial services apps must be published from an organization account, not a personal account. If your app merely shows prices or educational content without facilitating transactions, you may fall outside the strictest rules, but you should still declare accurately and avoid implying you offer services you do not."
        ]
      },
      {
        "heading": "Licensing is the gate",
        "body": [
          "For regulated activities, Play expects you to hold the licences or registrations required in the countries where you offer the service, and to limit distribution to those countries. A lending app without a lending licence in its target market, or a crypto exchange operating where it is not registered, will be rejected or removed. Declare your licences honestly, keep the documentation current, and use Play's country targeting so the app is only available where you are authorised. Reviewers check that the declared entity, the licence, and the app's branding tell one consistent story."
        ]
      },
      {
        "heading": "Personal loan rules in detail",
        "body": [
          "Personal loan apps have specific, strict requirements. Loans must not require full repayment in 60 days or less from the date the loan is issued. Your listing and in-app disclosures must clearly show the minimum and maximum repayment period, the maximum annual percentage rate (APR) calculated consistently with local law, and a representative example of the total cost of the loan including fees. Deceptive practices are prohibited: no misleading claims about approval, no hidden fees, and no requiring access to contacts, photos, or other sensitive data as a condition of a loan beyond what policy allows. Loan apps also face restrictions in specific countries, including additional licensing and declaration requirements in markets such as India, Indonesia, the Philippines, and Nigeria. Check the current country-specific rules before targeting those markets.",
          "A compliant disclosure block looks like this in your listing and loan flow:",
          "Replace the numbers with your real terms, calculated the way local law requires, and make sure the in-app flow shows the same figures before the user accepts."
        ]
      },
      {
        "heading": "Crypto exchanges and wallets",
        "body": [
          "Crypto exchange and software wallet apps must declare their features and comply with licensing or registration requirements in each country they serve. Mining on device is prohibited. Apps must not facilitate deceptive crypto schemes, and any yield, staking, or investment claims must be accurate and lawful where offered. If your app is a non-custodial wallet, say so clearly, handle seed phrases with extreme care, never transmit them to your servers, and warn users about irreversible transactions."
        ]
      },
      {
        "heading": "Data, permissions, and user flow",
        "body": [
          "Financial apps are prime targets for fraud, so Play and users expect strong security: no sensitive permissions without core justification, no contact or SMS harvesting, encrypted transport everywhere, and careful session handling. Your Data safety form must declare financial data collection accurately, including SDKs for analytics, fraud prevention, and identity verification. Account deletion must work in-app and via a web link, while respecting legal record-retention duties you disclose to users.",
          "Provide reviewers a working test account that reaches the core flows without real money, and instructions for any KYC steps. If reviewers cannot get past identity verification, they cannot review the app, and rejection follows."
        ]
      },
      {
        "heading": "Pre-submission checklist",
        "body": [
          "Because financial apps handle money and identity data, a leaked key or exposed endpoint is especially damaging. Run a free scan at CheckMyAPK, covering 1 app or website, to check your release build for hardcoded secrets, cleartext traffic, and unsafe components before Play review."
        ],
        "bullets": [
          "Financial declaration completed; features declared accurately.",
          "Organization account; licences valid in every targeted country.",
          "Country targeting limited to authorised markets.",
          "Loan terms disclosed: repayment period, max APR, representative example.",
          "No prohibited loan practices or sensitive-data conditions.",
          "Crypto licensing declared; no on-device mining; claims lawful.",
          "Data safety, privacy policy, and permissions consistent.",
          "Test account reaches core flows for reviewers."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Representative example: Borrow 10,000 over 12 months at 18% APR.\nMonthly payment: 916.80. Total repayable: 11,001.60.\nMinimum repayment period: 3 months. Maximum: 24 months.\nMaximum APR: 24%. No prepayment fee.",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can a personal account publish a lending app?",
        "a": "No. Financial services apps require an organization developer account and applicable licences."
      },
      {
        "q": "What is the minimum loan repayment period on Play?",
        "a": "Personal loans must not require full repayment in 60 days or less from issuance, and terms must be disclosed with a representative example."
      },
      {
        "q": "Do crypto wallet apps need licences everywhere?",
        "a": "Requirements vary by country and by whether you custody funds or operate an exchange. Declare accurately and target only markets where you comply. ---"
      }
    ]
  },
  {
    "slug": "google-play-ai-generated-content-policy-reporting",
    "title": "AI-Generated Content Policy on Google Play: Reporting and Moderation Duties",
    "metaTitle": "AI-Generated Content Policy on Google Play | CheckMyAPK",
    "metaDescription": "Apps with AI-generated content on Google Play must let users report offensive output in-app and moderate it. Learn the duties and how to implement them.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play ai generated content policy reporting"
    ],
    "excerpt": "If your app generates text, images, or audio with AI, Google Play requires in-app reporting of offensive output and real moderation behind it. Here is what to build before you submit.",
    "summaryPoints": [
      "Apps that generate AI content must provide an in-app way to report offensive or harmful output without leaving the app."
    ],
    "sections": [
      {
        "heading": "What the policy requires",
        "body": [
          "Google Play's AI-generated content policy applies to apps that use AI to generate content such as text, images, audio, or video. The core requirement is simple to state and often missed: users must be able to report or flag offensive AI-generated content from inside the app, without having to leave the app or email support. A settings-page email link is not enough if the report action is not available where the content appears. Behind the button, you need moderation: a way to review reports, filter or block harmful output, and improve or restrict generation when problems repeat."
        ]
      },
      {
        "heading": "Design the report flow where content appears",
        "body": [
          "Put the report action on the generated output itself: a flag icon or overflow menu on each AI response, image, or audio clip. The flow should take seconds, offer clear categories (for example hateful, sexual, violent, misleading, or other), and confirm receipt. Capture the reported output and enough context to review it, while respecting your privacy disclosures about storing prompts and outputs.",
          "That simple flow satisfies the visible requirement. The invisible half, moderation, is what makes it real."
        ]
      },
      {
        "heading": "Moderation behind the button",
        "body": [
          "Route reports to a queue a human or a well-tuned automated system actually reviews. Track repeat patterns: prompts that reliably produce harmful output, categories spiking after a model change, and users abusing generation. Act on what you find: tighten system prompts, add input and output filters, block disallowed categories, and rate-limit or suspend abusive accounts. Keep records of actions taken; if Play asks how you moderate, \"we have a button\" is not an answer.",
          "Prevention matters as much as reaction. Use provider safety filters, maintain your own blocklists for clearly disallowed requests, and test your app with adversarial prompts before release. If your app generates images of people, add extra care around impersonation, non-consensual imagery, and minors, where policy and law are strictest."
        ]
      },
      {
        "heading": "Honest claims and labelling",
        "body": [
          "Do not market AI output as human, and do not claim accuracy your model does not have, especially for health, finance, or legal advice. Where confusion is likely, label AI-generated content as AI-generated. Impersonating real people, generating deceptive media presented as real, or helping users create fraud or spam violates policy beyond the AI rules and can end the listing."
        ]
      },
      {
        "heading": "Privacy and Data safety for prompts",
        "body": [
          "Prompts often contain personal data. Your privacy policy and Data safety form must say what you collect, whether prompts and outputs are stored, whether they are shared with an AI provider, and whether they are used for training. If a third-party model API processes user content, that sharing belongs in your declarations. Offer deletion that covers stored prompts and outputs, in-app and via the web path Play requires for account apps. Never put your model provider API key in the app binary; proxy calls through your backend so the key stays secret and you can enforce rate limits and filtering server-side."
        ]
      },
      {
        "heading": "Reviewer readiness",
        "body": [
          "Reviewers will generate content and look for the report action. Provide a test account with AI features unlocked, make sure generation works in the review environment, and do not hide reporting behind a paywall. Test the full loop yourself: generate, report, see the report in your moderation queue, act on it."
        ]
      },
      {
        "heading": "Pre-submission checklist",
        "body": [
          "AI features usually mean new endpoints and new keys, which means new ways to leak. Run a free scan at CheckMyAPK, covering 1 app or website, to check your release build and website for exposed keys and unsafe configuration before review."
        ],
        "bullets": [
          "Report action on every AI output surface, usable without leaving the app.",
          "Report categories and confirmation message in place.",
          "Moderation queue reviewed; repeat problems acted on.",
          "Input/output filtering and adversarial prompt testing done.",
          "AI content labelled where confusion is likely; claims honest.",
          "Privacy policy and Data safety cover prompts, outputs, and AI providers.",
          "API keys server-side only; rate limits enforced."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "AI response card\n  [Copy] [Regenerate] [Report]\n        |\n        v\nReport this content\n  ( ) Hateful or harassing\n  ( ) Sexual content\n  ( ) Violent content\n  ( ) Misleading or false\n  ( ) Other\n  [Submit report]  ->  \"Thanks. Our team will review this output.\"",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does the reporting requirement apply to a simple AI chatbot?",
        "a": "Yes. If your app generates AI content, users must be able to report offensive output in-app."
      },
      {
        "q": "Is an email address for reports enough?",
        "a": "No. Reporting must be available in the app where the content appears, without leaving the app."
      },
      {
        "q": "What if I use a third-party AI API with its own filters?",
        "a": "You are still responsible for your app. Add your own reporting and moderation, and declare the provider sharing in Data safety and your privacy policy. ---"
      }
    ]
  },
  {
    "slug": "google-play-user-generated-content-policy-moderation",
    "title": "User-Generated Content Policy: Moderation Systems Google Play Expects",
    "metaTitle": "UGC Policy on Google Play: Moderation Guide | CheckMyAPK",
    "metaDescription": "Apps with user-generated content on Google Play need terms, reporting, blocking, and active moderation. Learn the system Play expects before approval.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play user generated content policy moderation"
    ],
    "excerpt": "Comments, posts, profiles, chat, and uploads make your app a user-generated content app on Google Play, with moderation duties to match. Here is the system reviewers expect to see.",
    "summaryPoints": [
      "UGC apps must have terms prohibiting objectionable content, in-app reporting, user blocking, and active moderation."
    ],
    "sections": [
      {
        "heading": "What counts as user-generated content",
        "body": [
          "If users can create content other users can see, you have user-generated content: posts, comments, profiles, usernames, photos, videos, chat messages, reviews, forum threads, and shared creations. Google Play's UGC policy then requires a moderation system, not good intentions. Apps that launch social features without reporting, blocking, and enforcement are rejected, and apps that let abuse flourish after launch are removed."
        ]
      },
      {
        "heading": "The four required building blocks",
        "body": [
          "1. Terms that prohibit objectionable content. Your terms of service or community guidelines must clearly prohibit abusive, hateful, sexual, violent, and illegal content and behaviour, and users should agree to them before posting. Link the terms in the app and from your listing or website.",
          "2. In-app reporting. Every piece of UGC needs a report action where it appears: post, comment, profile, and message. Reporting should be quick, offer categories, and confirm receipt. A single support email buried in settings does not meet the bar.",
          "3. User blocking. Users must be able to block other users, which should hide the blocked user's content and stop contact such as messages and mentions. Blocking is a safety feature reviewers actively test.",
          "4. Active moderation. Reports must go somewhere real: a queue your team or automated systems review, with removal of violating content and consequences for repeat offenders, up to account suspension. Play expects timely action; a queue nobody reads is the same as no moderation."
        ]
      },
      {
        "heading": "Filtering before publication",
        "body": [
          "Reactive moderation alone struggles at scale. Add preventive layers: profanity and slur filters for text, image classification for uploads, spam and link controls, rate limits on posting and messaging, and new-account restrictions until trust is earned. Human review should handle appeals and edge cases, and your team needs tools to search content, view report history, and action accounts quickly."
        ]
      },
      {
        "heading": "Child safety and target audience",
        "body": [
          "If children are in your target audience, duties increase sharply under Play's Families and child safety policies: stricter content rules, limited data collection, no manipulative design, and careful handling of chat and UGC. Even for general audiences, child sexual abuse material and child exploitation are zero-tolerance, with legal reporting duties. Know your audience, set age gates honestly where required, and never design UGC features that put minors in contact with strangers without strong safeguards."
        ]
      },
      {
        "heading": "Privacy, data, and account controls",
        "body": [
          "UGC systems store a lot of personal data. Your Data safety form and privacy policy must cover user content, messages, and moderation records accurately. Account deletion must remove or anonymise the user's content according to your stated policy, with the web deletion path Play requires. Give users controls that reduce harm: private accounts, comment filters, muted words, and limits on who can message them."
        ]
      },
      {
        "heading": "Reviewer readiness",
        "body": [
          "Provide a test account that can post, comment, report, and block, plus a second account or sample content to report and block. Reviewers follow the flows your listing promises; if social features are core, they will test them. Make sure moderation tooling works in production, not only in staging, and that reports from the review build reach the real queue."
        ]
      },
      {
        "heading": "Pre-submission checklist",
        "body": [
          "Social features also expand your attack surface: upload endpoints, profile APIs, and media storage. Before submitting, run a free scan at CheckMyAPK, which covers 1 app or website, to check for exposed endpoints, leaked keys, and unsafe configuration in your release build."
        ],
        "bullets": [
          "Terms prohibit objectionable content; users agree before posting.",
          "Report action on posts, comments, profiles, and messages.",
          "Blocking hides content and stops contact; block list manageable.",
          "Moderation queue staffed or automated with timely review and audit log.",
          "Preventive filters for text, images, spam, and rate limits.",
          "Child safety duties assessed for your target audience.",
          "Data safety, privacy policy, and deletion cover UGC accurately.",
          "Test accounts let reviewers exercise report and block flows."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Post / comment / profile\n  [Report] [Block user]\n      |          |\n      v          v\n Moderation   Content hidden,\n queue with   contact stopped,\n SLA + audit  block list in\n log          settings",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does a comments section make my app a UGC app?",
        "a": "Yes. If users create content others can see, the UGC policy applies, including reporting, blocking, and moderation."
      },
      {
        "q": "Is automated filtering enough without human review?",
        "a": "Automation helps, but you still need timely review of reports, enforcement against repeat offenders, and handling of appeals and edge cases."
      },
      {
        "q": "What do reviewers test in UGC apps?",
        "a": "They typically post or view content, report it, block a user, and check that terms and controls exist and work with the test account provided. ---"
      }
    ]
  },
  {
    "slug": "login-wall-app-signup-flow-best-practices",
    "title": "Login Wall Killing Your App Signups? Secure Onboarding Flow Fixes",
    "metaTitle": "Login Wall Fixes: Secure App Onboarding Guide | CheckMyAPK",
    "metaDescription": "A login wall before users see value kills signups. Learn secure onboarding patterns: guest value first, register at the right moment, and safe auth UX.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "login wall app signup flow best practices"
    ],
    "excerpt": "Forcing account creation before users experience your app is the fastest way to lose them. Here is how to show value first and ask for signup at the moment it makes sense, without weakening security.",
    "summaryPoints": [
      "Let users reach a first success before requiring an account, wherever the product allows it."
    ],
    "sections": [
      {
        "heading": "Why login walls fail",
        "body": [
          "A login wall asks for trust before giving value. New users do not yet know whether your app solves their problem, but the wall demands an email, a password, and often a policy checkbox before showing anything. Many simply leave, and the ones who stay create throwaway credentials they forget, which later becomes support load and failed logins. The fix is not removing accounts; it is sequencing. Show the product, deliver a first win, then ask for an account when the account clearly benefits the user."
        ]
      },
      {
        "heading": "Pattern 1: Value first, account at the save point",
        "body": [
          "Let users explore, search, calculate, scan, or create something before signup. Require an account when they want to save results, sync across devices, publish, purchase, or continue past a free limit. At that moment your signup prompt can say exactly what the account unlocks: \"Create a free account to save this result and get 1 app or website scanned every month.\" A specific promise converts better than a generic wall, and users who sign up understand why they did."
        ]
      },
      {
        "heading": "Pattern 2: Guest session that upgrades cleanly",
        "body": [
          "Create a lightweight guest session on first launch so progress, preferences, and work in progress are stored locally or under an anonymous ID. When the user registers, migrate that state to the real account instead of discarding it. Losing work at signup is a betrayal users remember. Technically, keep guest data scoped and rate-limited on the server, and treat guest identity as untrusted for anything sensitive."
        ]
      },
      {
        "heading": "Pattern 3: Register-first, login-second",
        "body": [
          "When the prompt appears for a new user, default to registration, with login one tap away for returning users. Prefill nothing sensitive, use correct autofill hints (autoComplete=\"email\", autoComplete=\"new-password\" on web; autofill hints on Android), offer show/hide password, and validate inline instead of after submission. Require policy acceptance at registration, not on every login, and keep the checkbox visible rather than failing silently after submit."
        ]
      },
      {
        "heading": "Pattern 4: Reduce password pain safely",
        "body": [
          "Offer Sign in with Google and, where feasible, passkeys, which remove password creation and reset problems entirely. Keep email and password as an option with a working forgot-password flow. Never reveal whether an email is registered during reset or registration errors in ways that enable account enumeration, and rate-limit auth endpoints against credential stuffing. Security and conversion are not enemies here: the safest flows, passkeys and social sign-in, are also the fastest."
        ]
      },
      {
        "heading": "Pattern 5: Mobile details that decide completion",
        "body": [
          "On phones, the auth sheet must survive the keyboard: scrollable content, maximum height relative to the dynamic viewport, input text at least 16px on mobile web to avoid focus zoom, and touch targets of at least 44 to 48 pixels. Test on a small Android device with the keyboard open, in landscape, and with large font settings. More signups die from an unreachable button than from any policy."
        ]
      },
      {
        "heading": "Measure the funnel honestly",
        "body": [
          "Instrument privacy-safe events: onboarding start, first success, signup prompt shown, registration started, registration completed, login success, password reset requested. Do not send emails, passwords, or user content to analytics. Compare conversion before and after removing the wall, and watch downstream quality: activated users, retained users, and support tickets, not just raw signups. A wall removal that doubles signups but halves activation still wins if retained users grow; measure retained users to know."
        ]
      },
      {
        "heading": "Security checklist for the new flow",
        "body": [
          "Onboarding changes touch your most sensitive endpoints. Before shipping, run a free scan at CheckMyAPK, covering 1 app or website, to check your release build and site for exposed keys, missing security headers, and unsafe configuration."
        ],
        "bullets": [
          "Guest actions rate-limited and quota-checked server-side.",
          "Pending actions resume after signup instead of restarting.",
          "Auth endpoints rate-limited; generic errors prevent enumeration.",
          "Passwords hashed with a modern algorithm server-side; sessions expire and rotate.",
          "Account deletion available in-app and via web, as Play requires.",
          "Test account provided for Play reviewers that reaches core features."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "First launch -> guest session -> first success\n                                   |\n                    save / sync / limit reached\n                                   v\n                         register prompt with\n                         specific benefit\n                                   |\n                                   v\n                    guest data migrated to account",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should every app remove its login wall?",
        "a": "No. Banking, health, and enterprise apps may need accounts first. Most consumer and tool apps convert better by showing value before signup."
      },
      {
        "q": "What is the best moment to ask for registration?",
        "a": "At a value moment: saving, syncing, publishing, purchasing, or reaching a free limit, with a specific benefit stated in the prompt."
      },
      {
        "q": "Does guest mode create security risks?",
        "a": "It can if guest actions are unlimited. Scope guest permissions, rate-limit server-side, and migrate data safely at registration. ---"
      }
    ]
  },
  {
    "slug": "forgot-password-flow-security-reset-token-best-practices",
    "title": "Forgot Password Flow Security: Reset Tokens, Expiry and Enumeration Protection",
    "metaTitle": "Forgot Password Security: Token Best Practices | CheckMyAPK",
    "metaDescription": "Build a secure forgot password flow: hashed reset tokens, short expiry, single use, enumeration protection, and rate limiting. Full implementation guide.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "forgot password flow security reset token best practices"
    ],
    "excerpt": "Password reset is account recovery, which means it is also an account takeover path if built carelessly. Here is the secure design: hashed tokens, short expiry, single use, and generic responses.",
    "summaryPoints": [
      "Generate a cryptographically random token, store only its hash, expire it quickly, and make it single-use.",
      "Always return the same generic response so attackers cannot enumerate registered emails.",
      "Rate-limit reset requests and invalidate sessions after a successful reset.",
      "Never email passwords or predictable reset codes."
    ],
    "sections": [
      {
        "heading": "Why reset flows get attacked",
        "body": [
          "Whoever controls password reset controls the account. Attackers probe reset endpoints to learn which emails are registered, flood victims with reset emails, guess weak tokens, and reuse leaked reset links. A secure flow assumes all of that and still lets a legitimate user recover access in under a minute. The design below is the standard pattern used by mature products, adapted to email-based reset for a custom backend."
        ]
      },
      {
        "heading": "Step 1: Generic response, always",
        "body": [
          "When a user submits an email, respond identically whether or not the account exists: \"If an account exists for that email, a reset link is on its way.\" Do the same work in both branches as far as practical, and never return errors like \"email not found.\" Registration and login errors should follow the same principle where feasible, so your auth endpoints cannot be used as an account-existence oracle."
        ]
      },
      {
        "heading": "Step 2: Strong token, hashed at rest",
        "body": [
          "Generate at least 32 bytes from a cryptographically secure random source, encode it URL-safely, and email a link containing the raw token. Store only a SHA-256 hash of the token in your database, alongside the account ID and an expiry timestamp. If your database leaks, attackers get hashes they cannot turn into working links. Never store the raw token, and never derive tokens from timestamps, user IDs, or counters."
        ]
      },
      {
        "heading": "Step 3: Short expiry and single use",
        "body": [
          "Expire reset tokens within an hour, sooner for sensitive products. When a token is used, mark it consumed immediately and invalidate any other outstanding tokens for that account. If the user requests a new link, invalidate the previous one so only the latest email works. On the reset page, strip the token from the URL after reading it, keep it out of analytics and logs, and set referrer policy so the token does not leak to third parties."
        ]
      },
      {
        "heading": "Step 4: Verify, rehash, revoke sessions",
        "body": [
          "On submission, hash the presented token, look it up, and check expiry and single-use status with a generic error for every failure: \"This reset link is invalid or has expired.\" Hash the new password with a modern password hashing function such as Argon2id or bcrypt with appropriate cost, or scrypt with strong parameters if that is your stack. Then revoke existing sessions and refresh tokens so a stolen session does not survive the reset, and notify the user by email that their password changed."
        ]
      },
      {
        "heading": "Step 5: Rate limiting and abuse controls",
        "body": [
          "Rate-limit reset requests per IP and per email, with a cooldown between emails to the same address. This prevents inbox flooding and token-guessing at scale. Add CAPTCHA or equivalent friction only when abuse signals appear, so legitimate users are not punished. Log reset events for security monitoring without logging raw tokens."
        ]
      },
      {
        "heading": "Special cases",
        "body": [
          "Social-only accounts: if the account was created with Google sign-in and has no password, the reset email should explain that and direct the user to sign in with Google, while the public response stays generic.",
          "Email change and recovery: treat email change as sensitively as password reset: confirm from the old address where possible and notify both addresses.",
          "Support-assisted recovery: train support never to bypass the flow. Social engineering of support is a classic takeover path."
        ]
      },
      {
        "heading": "Test the flow like an attacker and a user",
        "body": [
          "Request resets for registered and unregistered emails and compare responses and timing. Reuse a consumed link, use an expired link, request two links and try the first, and confirm old sessions die after reset. Then test as a user on a phone: email arrives quickly, link opens the right screen, keyboard does not hide the submit button, and success lands somewhere sensible.",
          "Reset endpoints are part of your attack surface, along with the rest of your auth and website configuration. Run a free scan at CheckMyAPK, covering 1 app or website, to check for exposed keys, missing headers, and unsafe settings before attackers test your recovery flow for you."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "import { randomBytes, createHash } from 'node:crypto';\n\nconst rawToken = randomBytes(32).toString('base64url');\nconst tokenHash = createHash('sha256').update(rawToken).digest('hex');\nconst expiresAt = Date.now() + 60 * 60 * 1000; // 1 hour\n\nawait db.savePasswordReset({ userId, tokenHash, expiresAt, usedAt: null });\nconst resetUrl = `${appUrl}/reset-password?token=${rawToken}`;\nawait mailer.sendPasswordReset(email, resetUrl);",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How long should a reset token stay valid?",
        "a": "An hour or less is a good default. Shorter is safer; balance it against email delivery delays for your users."
      },
      {
        "q": "Should I store the reset token in the database?",
        "a": "Store only a hash of the token. The raw token exists only in the email link and the user's browser."
      },
      {
        "q": "What should the response say if the email is not registered?",
        "a": "Exactly the same generic message as for registered emails, so the endpoint cannot be used to enumerate accounts. ---"
      }
    ]
  },
  {
    "slug": "guest-mode-onboarding-app-try-before-signup",
    "title": "Guest Mode Onboarding: Let Users Try Before Signup Without Abuse",
    "metaTitle": "Guest Mode Onboarding Without Abuse: Guide | CheckMyAPK",
    "metaDescription": "Guest mode lets users try your app before signup and lifts activation. Learn quota design, abuse controls, and clean upgrade to a full account.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "guest mode onboarding app try before signup"
    ],
    "excerpt": "Letting users try before they sign up is one of the strongest onboarding patterns, if you control abuse. Here is how to design guest quotas, identity, and upgrade paths that stay secure.",
    "summaryPoints": [
      "Give guests a real first success with a clear, limited quota, such as one free scan or project.",
      "Enforce limits server-side using multiple signals, and refund quota on failed actions.",
      "Migrate guest work into the account at registration instead of discarding it.",
      "Ask for signup at the limit or save moment with a specific benefit."
    ],
    "sections": [
      {
        "heading": "Why guest mode works",
        "body": [
          "Most users decide in the first minute whether an app is worth an account. Guest mode respects that decision process: try the core feature, see a real result, then register to keep it and do more. Tools, scanners, editors, calculators, and content apps all benefit because the product itself is the pitch. The risk is abuse: free resources consumed by bots, quota farming, and spam. Good guest design gets the conversion benefit while keeping abuse boring and unprofitable."
        ]
      },
      {
        "heading": "Design the guest quota around one success",
        "body": [
          "Pick a quota that delivers one complete success, not a crippled demo. For a scanner, that might be 1 free app or website scan. For an editor, one project with export watermarked or limited. State the limit plainly before the user starts, show remaining quota in the UI, and when the limit is reached, present registration as the way to continue, with the benefit stated specifically. Hidden limits discovered after effort feel like a trap and destroy the trust guest mode was meant to build."
        ]
      },
      {
        "heading": "Enforce limits server-side, with layered signals",
        "body": [
          "Client-side counters are decoration. Enforce guest quotas on the server, keyed by several signals combined: a signed guest cookie or anonymous ID, IP address, and where appropriate device signals that respect privacy law and Play policy. No single signal is reliable: IPs are shared, cookies get cleared, and aggressive fingerprinting creates privacy and policy problems. Layered, proportionate signals plus rate limiting make casual abuse unrewarding without punishing legitimate users on shared networks.",
          "Order matters. Validate before consuming, check capacity before consuming, and refund on server failure. Burning a guest's only free action on your error is the fastest way to lose a future customer."
        ]
      },
      {
        "heading": "Keep guest identity untrusted",
        "body": [
          "Treat guests as anonymous and untrusted for anything sensitive. Guests should not publish publicly, message other users, access other people's data, or perform irreversible actions. Scope guest data to the guest session, expire it after a reasonable period, and never let a guest identifier become an authentication credential. When the user registers, migrate their guest work into the account after verifying the guest session, then retire the guest identity."
        ]
      },
      {
        "heading": "The upgrade moment",
        "body": [
          "Ask for registration when the account clearly helps: saving results, syncing devices, exceeding the guest quota, or unlocking paid features. Default the prompt to registration with login one tap away, support social sign-in and passkeys, and resume the pending action after signup instead of sending the user back to the start. If they decline, let them keep what guest mode already gave them; pressure tactics convert worse than a good product."
        ]
      },
      {
        "heading": "Abuse controls that do not punish users",
        "body": [],
        "bullets": [
          "Rate-limit guest endpoints per IP and per guest ID.",
          "Add CAPTCHA or proof-of-work only when abuse signals appear.",
          "Cap expensive operations for guests: file size, job priority, and concurrency.",
          "Monitor guest-to-signup conversion and abuse patterns; tune quotas from data.",
          "Block clearly malicious traffic at the edge, with an appeal path for false positives."
        ]
      },
      {
        "heading": "Privacy and policy",
        "body": [
          "Guest mode still collects data: IP addresses, device information, and whatever the user submits. Your privacy policy and Data safety form must cover guest data honestly, including retention and deletion. Do not use guest mode to dodge consent or data rules. On Google Play, provide reviewers a way to reach core features, whether through guest mode itself or a test account."
        ]
      },
      {
        "heading": "Measure what matters",
        "body": [
          "Track guest starts, first successes, quota hits, registration prompts shown, registrations completed, and retained users from guest versus direct signup. The goal is not more accounts; it is more retained, activated users at acceptable abuse cost. If guest users convert and retain, expand the quota carefully. If abuse dominates, tighten the expensive parts first.",
          "Guest endpoints are public attack surface by design, so verify them like it. Run a free scan at CheckMyAPK, covering 1 app or website, to check your release build and website for exposed keys, missing headers, and unsafe configuration before you open the guest door wider."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Guest request\n  -> validate input first (never burn quota on invalid requests)\n  -> check guest quota (cookie ID + IP bucket)\n  -> check capacity (queue full? reject before consuming quota)\n  -> run the job\n  -> success: consume quota\n  -> failure: refund quota, show a clear retry message",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How much should guests get for free?",
        "a": "One complete success is a good starting point: enough to prove value, limited enough to control cost and abuse. Tune from conversion and abuse data."
      },
      {
        "q": "How do I stop users clearing cookies to reset quota?",
        "a": "Combine signals: signed guest ID, IP bucket, and rate limits. Perfect prevention is impossible; make abuse unrewarding instead of punishing everyone."
      },
      {
        "q": "Should guest work survive registration?",
        "a": "Yes. Migrate guest results and progress into the new account. Discarding work at signup destroys trust and conversion. ---"
      }
    ]
  },
  {
    "slug": "pre-submission-security-scan-apk-before-play-review",
    "title": "Pre-Submission Security Scan: What to Check in Your APK Before Play Review",
    "metaTitle": "Pre-Submission APK Security Scan Checklist | CheckMyAPK",
    "metaDescription": "Before Google Play review, scan your release APK for leaked keys, unsafe flags, excess permissions, and exposed components. Full pre-submission checklist.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "pre submission security scan apk before play review"
    ],
    "excerpt": "Play review checks policy; attackers check your binary. A pre-submission security scan of the exact release APK catches leaked keys, debuggable flags, and excess permissions before either audience finds them.",
    "summaryPoints": [
      "Scan the exact release AAB/APK you will upload, not a debug build.",
      "Check secrets, manifest flags, permissions, exported components, network config, and SDKs.",
      "Align findings with Data safety, permissions declarations, and privacy policy.",
      "Fix criticals, rescan, and keep the report with your release records."
    ],
    "sections": [
      {
        "heading": "Why scan before submission",
        "body": [
          "Two audiences will examine your release build. Google Play review checks policy: declarations, permissions, Data safety accuracy, target API, and content rules. Attackers check the binary itself: hardcoded API keys, tokens, internal endpoints, debuggable flags, and exported components they can call from another app. A pre-submission security scan serves both audiences at once, because many policy problems and security problems are the same problems seen from different sides. Excess permissions are a declaration risk and an attack surface. A leaked key is a security incident and a sign your Data safety story may be incomplete."
        ]
      },
      {
        "heading": "Scan the exact artifact",
        "body": [
          "Build the release AAB or APK you intend to upload, with the same signing, shrinking, and obfuscation settings, and scan that file. Debug builds differ in exactly the ways that matter: debuggable enabled, no obfuscation, test endpoints, verbose logging. If you fix findings and rebuild, scan the new artifact again and upload the file you scanned. Version code discipline helps here: bump, build, scan, upload, in that order, every release."
        ]
      },
      {
        "heading": "The checklist",
        "body": [
          "Secrets and keys. Search the binary, resources, assets, and native libraries for API keys, tokens, passwords, private keys, and cloud credentials. Anything shipped in the app can be extracted with a decompiler in minutes. Move server-grade secrets behind your backend, restrict public keys by package and signature where the provider supports it, and rotate anything that has ever shipped.",
          "Manifest flags. Confirm android:debuggable is false in release, backups are controlled with explicit rules, and cleartext traffic is disabled with a network security config that enforces HTTPS.",
          "Permissions. Review the merged manifest, not just your source. Remove permissions plugins added that no feature uses, narrow broad permissions to modern alternatives, and prepare declarations for any restricted permissions that remain.",
          "Exported components. Every activity, service, receiver, and provider with android:exported=\"true\" is callable by other apps. Export only what must be public, guard sensitive components with permissions, and validate all incoming intents and deep links as untrusted input.",
          "Network and storage. Enforce TLS everywhere, consider certificate pinning for high-risk APIs, store tokens in Keystore-backed encrypted storage rather than plain preferences, and keep sensitive data out of logs.",
          "SDKs and dependencies. List every SDK in the build, check for known vulnerabilities, and confirm each one's data collection matches your Data safety form and privacy policy. Remove SDKs you no longer use; each one is code you ship and data you declare.",
          "Release hygiene. R8 shrinking and obfuscation enabled and verified, upload key backed up offline, Play App Signing enabled, target API at the current Play requirement, and version code higher than every previous upload."
        ]
      },
      {
        "heading": "Align the paperwork with the binary",
        "body": [
          "After fixing findings, re-read your declarations against the final build. Data safety answers should match the SDKs present. Permission declarations should match the merged manifest. The privacy policy should describe the data the app actually collects, including guest mode and analytics. Account deletion should work in-app and via web link, and reviewers should have a test account that reaches core features. Most rejections are mismatches between paper and binary; the scan is how you find them first."
        ]
      },
      {
        "heading": "Keep evidence with the release",
        "body": [
          "Save the scan report, the artifact hash, and the version code together in your release records. When a customer, enterprise reviewer, or Play asks what you checked, you have an answer. When a vulnerability is reported later, you can tell exactly which builds were affected. This habit costs minutes per release and pays off the first time anyone asks hard questions."
        ]
      },
      {
        "heading": "Run your pre-submission scan",
        "body": [
          "You do not need a security team to start. Upload your release APK to CheckMyAPK and run a free scan covering 1 app or website: leaked secrets, manifest flags, permissions, exported components, and website issues are checked and shown in your browser, with findings you can fix before Play review and before attackers decompile the same file. Fix the criticals, rescan the rebuilt artifact, and submit with confidence."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<application\n    android:debuggable=\"false\"\n    android:usesCleartextTraffic=\"false\"\n    android:networkSecurityConfig=\"@xml/network_security_config\">",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should I scan the AAB or the APK?",
        "a": "Scan the exact artifact you upload where possible. If your tooling takes APKs, generate a universal APK from the release AAB with bundletool and scan that, keeping signing and shrinking identical."
      },
      {
        "q": "Does a clean scan guarantee Play approval?",
        "a": "No. Approval also depends on policy, content, declarations, and reviewer access. A scan removes technical surprises so review focuses on what you control."
      },
      {
        "q": "How often should I scan?",
        "a": "Every release candidate, and again after fixing findings. Treat it like running tests: part of the release routine, not a one-time event. ---"
      }
    ]
  }
];
