import type { BlogPost } from './blogPostsApk';

export const HELPYOU99_45_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "google-play-policy-status-warning-fix",
    "title": "Google Play Policy Status Warning: How to Fix Before Your App Is Removed",
    "metaTitle": "Google Play Policy Status Warning: How to Fix It | CheckMyAPK",
    "metaDescription": "Got a Google Play policy status warning? Learn how to read the notice, fix the named policy, update declarations, and resubmit before your app is removed.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play policy status warning fix"
    ],
    "excerpt": "A policy status warning is Google giving you a deadline, not a final verdict. Read the exact policy, fix the root cause everywhere it appears, and submit a compliant update before the date in the notice.",
    "summaryPoints": [
      "Policy status in Play Console names the policy, the affected version, and the deadline.",
      "Fix the root cause in the app, listing, and declarations together — not just one screen.",
      "Remove the violation from every track, including old testing releases.",
      "Submit a new release with a higher version code and watch Policy status until it clears."
    ],
    "sections": [
      {
        "heading": "What a policy status warning actually means",
        "body": [
          "A Google Play policy status warning means Google found a policy issue in your app, listing, or declarations and is giving you time to fix it before stronger enforcement. Depending on the issue, the notice may say your app will be removed, limited in visibility, or blocked from updates if you do not act by a stated date. This is different from a rejection, where a new submission simply does not publish, and different from a removal, where the app is already unavailable to new users. A warning is the cheapest moment to fix a problem: your app is still live, your ratings and installs are intact, and Google has told you exactly which policy to look at.",
          "The mistake developers make is treating the warning email as the full diagnosis. The email paraphrases. The authoritative record is the Policy status page in Play Console, which names the policy, the app version or listing element involved, and sometimes includes evidence such as a screenshot or the specific permission, SDK, or text that triggered the issue."
        ]
      },
      {
        "heading": "Step 1: Read the notice in Play Console, not just the email",
        "body": [
          "Open Play Console, select the app, and go to Policy status. Write down four things: the exact policy name, the affected version code or listing field, the enforcement action threatened, and the deadline. Then open the linked policy page and read it in full. Many warnings that look vague in email become specific on the policy page — for example, a metadata warning may be about a single claim in your full description, while a permissions warning may name one restricted permission merged in by a library.",
          "Do not guess, and do not change ten unrelated things at once. If you fix the wrong thing, the warning stays, the deadline keeps approaching, and a second submission with the same violation can escalate enforcement."
        ]
      },
      {
        "heading": "Step 2: Find every place the violation lives",
        "body": [
          "Google's notices may not list every instance. A misleading claim can appear in the title, short description, full description, screenshots, feature graphic, and in-app paywall. A restricted permission can exist in your manifest, a plugin's merged manifest, and an old closed-testing release that is still active. A Data safety mismatch can involve the form, the privacy policy, and an SDK you added two releases ago.",
          "Audit the whole surface:"
        ],
        "bullets": [
          "Store listing in every language, including screenshots and promotional text.",
          "Merged release manifest: permissions, exported components, services, and SDKs.",
          "App content declarations: Data safety, ads, target audience, content rating, app access.",
          "Privacy policy URL: it must load publicly and match your declarations.",
          "Every track: production, open testing, closed testing, and internal testing releases that users can still install."
        ]
      },
      {
        "heading": "Step 3: Fix the root cause, not the symptom",
        "body": [
          "If a third-party SDK caused the issue, update or remove the SDK; editing only the declaration form will not hold if the app still behaves the same way. If a permission has no core feature behind it, remove it rather than writing a creative declaration. If a claim in your listing cannot be supported, delete the claim everywhere, including image text.",
          "A practical pre-submission checklist for warning fixes:"
        ]
      },
      {
        "heading": "Step 4: Submit a compliant update before the deadline",
        "body": [
          "Build a new release with a higher version code, upload it to the affected track, and send it for review. If the warning concerns the listing only, update the listing and send those changes for review from Publishing overview. Replace violating releases in testing tracks too — an old closed-track build with the same violation can keep the issue active even after production is fixed.",
          "After submitting, watch Policy status until the issue shows as resolved. Review can take hours to several days, so submit well before the deadline rather than on the last day. If you believe Google made an error, use the appeal link in the notice and explain, with evidence, where a reviewer can see that your app complies. Appeal and fix are different tools: appeal when the decision is wrong, fix when it is right. Doing neither and resubmitting an unchanged build is how warnings become removals."
        ]
      },
      {
        "heading": "Step 5: Prevent the next warning",
        "body": [
          "Add a policy check to your release routine: review new SDKs before adding them, re-check Data safety whenever dependencies change, keep reviewer credentials working, and scan the release build for permissions, exported components, and leaked secrets before upload. Policies change every year, and the cheapest warning is the one you never receive.",
          "Before your next submission, scan the exact APK or AAB you plan to ship at CheckMyAPK. The free scan covers 1 app or website and shows findings in your browser, so you can catch permission, manifest, and secret problems before they become a policy warning."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "[ ] Policy name and deadline copied from Policy status\n[ ] Violation searched in listing (all languages), screenshots, in-app text\n[ ] Merged manifest checked for permissions and SDKs\n[ ] Data safety, privacy policy, and declarations made consistent\n[ ] Old testing-track releases replaced or halted\n[ ] Release build tested on a clean device (login, core flow, deletion)\n[ ] New version code higher than every previous upload\n[ ] Resubmit note states exactly what changed",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How long do I have to fix a policy status warning?",
        "a": "The notice states the deadline, which varies by policy and severity. Treat the date in Play Console as hard and submit your fix days early to allow for review time."
      },
      {
        "q": "Does a warning affect my developer account standing?",
        "a": "A warning itself is a chance to fix the issue. Ignoring it until removal, or repeating the same violation, is what damages account standing."
      },
      {
        "q": "Should I appeal or fix?",
        "a": "Fix if the notice is correct. Appeal through the link in the notice only if you can show the app already complies, and point to exactly where a reviewer can verify it. ---"
      }
    ]
  },
  {
    "slug": "app-removed-from-google-play-reinstate",
    "title": "App Removed From Google Play: How to Get It Reinstated",
    "metaTitle": "App Removed From Google Play? How to Reinstate It | CheckMyAPK",
    "metaDescription": "Your app was removed from Google Play? Learn the difference between removal and rejection, how to fix the named policy, and how to submit a compliant update for reinstatement.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "app removed from google play reinstate"
    ],
    "excerpt": "A removed app is unavailable to new users, but removal is usually recoverable. Fix the exact policy Google named, clean every track, and submit a compliant update — or appeal if the decision was wrong.",
    "summaryPoints": [
      "Removal means new users cannot find or install the app; existing users generally keep it.",
      "Policy status names the violation; fix it in the app, listing, and declarations together.",
      "Submit a new compliant release for review to get reinstated.",
      "Appeal only when you can prove the app already complied."
    ],
    "sections": [
      {
        "heading": "Removed, rejected, suspended: know which one you are in",
        "body": [
          "Developers use these words interchangeably, but Google treats them differently. A rejection means a new app or update did not publish; if an older version was live, it stays live. A removal means the app itself is no longer available on Google Play for new users, usually because a published version or listing violates policy. A suspension is more serious and can affect the developer account. The enforcement email and the Policy status page tell you which action was taken, which policy was violated, and what you can do next. Read both before touching code.",
          "Removal feels final, but in most policy cases it is a fixable state: Google expects you to bring the app into compliance and submit an updated version for review. What turns a removal into a disaster is panic behavior — creating a new developer account, re-uploading the same app under a new package name, or resubmitting unchanged builds. Those moves can be treated as evasion and put the whole account at risk."
        ]
      },
      {
        "heading": "Step 1: Identify the exact policy and evidence",
        "body": [
          "In Play Console, open Policy status for the app. Note the policy name, the version code or listing element cited, and any evidence Google provides. Then read the linked policy page completely. Common removal causes include Data safety declarations that contradict SDK behavior, restricted permissions without a valid core use, misleading metadata, broken privacy policy links, missing account deletion, deceptive behavior, and impersonation or trademark issues in the listing.",
          "Do not stop at the cited instance. Google states that notices may not indicate every violation present. If your listing made an unsupported claim in English, it probably made it in every translation and in screenshot text too. Fix all of it in one pass."
        ]
      },
      {
        "heading": "Step 2: Fix the app, the listing, and the declarations together",
        "body": [
          "A compliant update usually touches three layers:",
          "Test the exact release build on a clean device: first launch, login with the reviewer test account, core features, purchase flow if any, and account deletion. Reviewers will repeat this journey; a crash or dead end during reinstatement review wastes days."
        ],
        "bullets": [
          "The app: remove unjustified permissions from the merged manifest, update or drop the offending SDK, fix broken flows, add missing account deletion, raise the target API level if required.",
          "The listing: rewrite misleading claims, replace screenshots that show features you do not have, correct the title and descriptions in every language.",
          "The declarations: make Data safety, ads, target audience, content rating, app access, and the privacy policy consistent with what the fixed app actually does."
        ]
      },
      {
        "heading": "Step 3: Clean every track",
        "body": [
          "Old releases in open or closed testing tracks can keep a violation alive. Replace or halt violating releases in all tracks so the only installable builds are compliant ones. Then build your fix with a version code higher than every previous upload — version codes can never be reused, even after a removal."
        ]
      },
      {
        "heading": "Step 4: Submit for review or appeal — choose correctly",
        "body": [
          "If the removal was correct, submit the compliant update and send it for review. Include a short, factual note describing the change: which policy, what you removed or corrected, and where the reviewer can see it. Then monitor Policy status until the issue clears and the app returns.",
          "If the removal was wrong — for example, Google flagged a permission your app does not request, or a claim your listing does not make — appeal through the link in the enforcement notice. State the facts, attach or reference evidence, and keep the tone professional. Appeals can take days, so do not appeal a correct removal just to buy time; fixing is faster."
        ]
      },
      {
        "heading": "Step 5: Protect the account after reinstatement",
        "body": [
          "Once reinstated, treat the cause as a process bug. Add dependency and permission review to your release checklist, re-check Data safety on every SDK change, keep the privacy policy URL monitored, and never let reviewer credentials expire. Repeated removals for the same policy escalate toward account-level enforcement, which is far harder to reverse than a single app removal.",
          "Before you resubmit, scan the fixed build at CheckMyAPK to verify the permissions, exported components, and secrets actually inside the file. The free scan covers 1 app or website, with findings shown in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Reinstatement checklist\n[ ] Policy and evidence read in Policy status\n[ ] Root cause fixed in code/SDKs, not only in forms\n[ ] Listing corrected in all languages, screenshots included\n[ ] Declarations and privacy policy consistent\n[ ] Testing tracks cleaned of violating releases\n[ ] Reviewer login tested today\n[ ] New version code, release build tested clean\n[ ] Submission note explains what changed",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can existing users still use a removed app?",
        "a": "Generally yes — removal stops new discovery and installs, while users who already installed the app usually keep it. They will not receive updates until the app is reinstated."
      },
      {
        "q": "How long does reinstatement take?",
        "a": "It depends on review queues and whether the fix is complete. A precise fix with a clear submission note is reviewed faster than a vague resubmission."
      },
      {
        "q": "Can I publish the same app under a new package name or account?",
        "a": "Do not. Republishing a removed app to evade enforcement can lead to account termination. Fix the original app and get it reinstated. ---"
      }
    ]
  },
  {
    "slug": "google-play-developer-account-terminated-appeal",
    "title": "Google Play Developer Account Terminated: Appeal Process and Mistakes to Avoid",
    "metaTitle": "Developer Account Terminated? Appeal Process Guide | CheckMyAPK",
    "metaDescription": "Google Play developer account terminated? Learn what termination means, how to appeal with evidence, and the mistakes that make reinstatement harder.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play developer account terminated appeal"
    ],
    "excerpt": "Account termination removes all your apps and blocks new accounts. Your only legitimate path is a factual, evidence-based appeal — and avoiding the evasion mistakes that close the door permanently.",
    "summaryPoints": [
      "Termination removes every app in the catalog and hides your listings and profile.",
      "Creating a new account to evade termination leads to that account being terminated too.",
      "Appeal through the link in the notice with specific evidence, not emotion.",
      "Prevention: fix warnings early and never repeat the same violation."
    ],
    "sections": [
      {
        "heading": "What account termination means",
        "body": [
          "Developer account termination is Google Play's most serious enforcement action. All apps in the account are removed, your store listings and developer profile are hidden, and you cannot publish or republish. Crucially, termination follows the developer, not just the account: opening a new developer account after termination is treated as evasion, and the new account can be terminated as well, without a refund of the registration fee. Related accounts — sharing payment details, devices, or other signals — can also be affected.",
          "Termination usually follows a pattern rather than a single small mistake: repeated policy violations, ignored warnings, deceptive behavior, malware or fraud, or attempts to evade earlier enforcement. Understanding which pattern Google believes it saw is the first step, because your appeal must address that belief with facts."
        ]
      },
      {
        "heading": "Step 1: Read the termination notice completely",
        "body": [
          "The enforcement email names the policy or policies involved and provides an appeal link. Read it slowly and list every cited issue. Check Policy status and your notification history for earlier warnings you may have missed — an appeal that ignores a trail of unanswered warnings reads as careless. Gather your own records: release history, declaration changes, SDK updates, and any correspondence with Google support.",
          "Do not create a new account, do not ask a friend to publish your app, and do not move the app to another account to \"keep it alive.\" Each of those is evasion and makes a successful appeal far less likely."
        ]
      },
      {
        "heading": "Step 2: Decide honestly whether an appeal has grounds",
        "body": [
          "An appeal is appropriate when you can show one of these:",
          "An appeal is not a place for promises without evidence, anger at Google, or arguments that the policy should not apply to you. Reviewers decide on facts they can verify."
        ],
        "bullets": [
          "Mistaken identity or false positive: the flagged behavior, permission, or content is not in your app, and you can prove it from the actual build and listing.",
          "Fixed root cause with evidence: the violation came from a specific SDK, library, or listing element that you have removed, and you can show before/after proof.",
          "Compromised account or build: you can document unauthorized access or a supply-chain problem and the steps you took to secure the account."
        ]
      },
      {
        "heading": "Step 3: Write an appeal that a reviewer can verify",
        "body": [
          "Use the appeal form linked in the notice. Structure it plainly:",
          "Keep it concise and factual. Attach evidence rather than describing it. If an SDK caused the violation, name it, show the version that contained the behavior, and show the build without it. If a listing claim was the problem, show the corrected listing in every language. If account security was involved, describe the compromise timeline and the protections now in place, such as hardware-key two-factor authentication and restricted team access.",
          "Submit one strong appeal rather than several weak ones. Repeated identical appeals do not speed anything up and can look like spam. After submitting, wait for the response; appeal reviews can take days or longer depending on complexity."
        ]
      },
      {
        "heading": "Step 4: While you wait, do not make it worse",
        "body": [
          "Do not publish the same apps elsewhere under new identities to route around Google Play enforcement, and do not contact reviewers through unofficial channels. Do keep your evidence organized, keep your privacy policy and account-deletion pages online (users still need them), and communicate honestly with your users about the app's status without blaming or speculating.",
          "If the appeal succeeds, you will typically need to bring every app into full compliance before republishing. Treat reinstatement as probation: audit all listings, declarations, permissions, and SDKs before submitting anything."
        ]
      },
      {
        "heading": "Prevention: termination is usually the end of a trail",
        "body": [
          "Most terminated developers can point to earlier warnings, rejections, or removals for related issues. The defenses are boring and effective: read every Policy status notice, fix warnings before deadlines, never resubmit unchanged builds, review new SDKs before adding them, keep Data safety and privacy policy accurate, and scan release builds for permissions and secrets before upload. One fixed warning is a nuisance; a pattern of ignored warnings is an account risk.",
          "Make pre-submission scanning part of that routine at CheckMyAPK. The free scan covers 1 app or website and reports the permissions, exported components, and leaked secrets inside your build, in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "1. Account and app identification (developer name, package names)\n2. The policy cited, in your own words, showing you understand it\n3. What actually happened, with dates and version codes\n4. Evidence: merged manifest, listing screenshots, SDK removal proof,\n   declaration screenshots, security steps taken\n5. What has changed permanently in your release process\n6. A clear request for reinstatement review",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I open a new developer account after termination?",
        "a": "No. Creating a new account to evade termination violates policy, and the new account can be terminated too, without a registration-fee refund."
      },
      {
        "q": "How many times can I appeal?",
        "a": "Submit one complete, evidence-based appeal through the link in the notice. Repeated identical appeals do not help; new evidence is what matters."
      },
      {
        "q": "Will my apps and ratings come back if the appeal succeeds?",
        "a": "If the account is reinstated, you can bring apps back into compliance and republish them. What is restored depends on Google's decision in your case, so do not promise users a date. ---"
      }
    ]
  },
  {
    "slug": "google-play-in-app-review-api-policy-fake-reviews",
    "title": "In-App Review API Policy: Why Fake Reviews and Rating Prompts Get Apps Flagged",
    "metaTitle": "In-App Review API Policy: Fake Review Mistakes | CheckMyAPK",
    "metaDescription": "Using rating prompts or buying reviews? Learn Google Play's in-app review rules, what counts as fake engagement, and how to ask for reviews the compliant way.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play in app review api policy fake reviews"
    ],
    "excerpt": "Google Play allows asking for reviews through the official In-App Review API — and bans manipulating ratings with fake reviews, incentives, or selective prompts that filter unhappy users.",
    "summaryPoints": [
      "Use the official Play In-App Review API; do not build custom star-rating dialogs that gate who reaches the store.",
      "Never buy, incentivize, or fabricate reviews, ratings, or installs.",
      "Do not prompt only users you expect to rate five stars while diverting unhappy users elsewhere.",
      "Ask after a positive moment, respect quotas, and never block core features behind a review."
    ],
    "sections": [
      {
        "heading": "The two rules developers confuse",
        "body": [
          "Google Play wants genuine user feedback, and it provides the In-App Review API so users can rate your app without leaving it. At the same time, Play policy prohibits fake engagement: manipulating ratings, reviews, or install counts through paid reviews, review exchanges, bots, incentives, or misleading prompts. Apps get flagged when they cross from \"asking\" into \"engineering the score.\"",
          "The most common violation is the custom pre-prompt: a dialog asks \"Are you enjoying the app?\" with five stars; users who tap four or five stars are sent to Google Play, while users who tap fewer are routed to a private feedback form. This selective filtering — sometimes called review gating — distorts the public rating and is exactly what policy targets. The official API exists partly to prevent this: Google controls the prompt design and frequency, and you do not learn what rating the user gave."
        ]
      },
      {
        "heading": "What is allowed",
        "body": [],
        "bullets": [
          "Triggering the official In-App Review flow after a meaningful positive moment, such as completing a task or reaching a milestone.",
          "Asking for feedback inside your app through your own support channel, as long as it does not replace or filter the public review path based on sentiment.",
          "Linking to your Play listing from your website or emails in a neutral way.",
          "Responding to reviews professionally in Play Console and fixing the issues users report."
        ]
      },
      {
        "heading": "What gets apps flagged",
        "body": [
          "Enforcement can include review removal, rating recalculation, listing visibility limits, and app or account action for repeated manipulation. Even if a service promises \"real users,\" paid engagement is still fake engagement under policy."
        ],
        "bullets": [
          "Bought or exchanged reviews: paying services, joining \"review for review\" groups, or using employees and family to post undisclosed positive reviews.",
          "Incentives: offering coins, premium time, discounts, or entries in exchange for a review or a five-star rating.",
          "Review gating: showing the store prompt only to users predicted to rate highly, or diverting unhappy users away from the public listing.",
          "Custom rating dialogs that imitate the Play prompt or pre-select five stars.",
          "Prompt abuse: showing the prompt at launch, after every action, or blocking features until the user reviews.",
          "Fake installs and engagement to inflate rankings, which Google detects through install-pattern analysis."
        ]
      },
      {
        "heading": "Implement the In-App Review API correctly",
        "body": [
          "Use the Play Core In-App Review library and let Google decide whether the prompt actually appears; the API enforces quotas, so calling it more often does not show it more often. Request the flow, launch it at a natural break, and continue your app regardless of the outcome — your code is not told whether the user reviewed or what score they gave.",
          "Trigger this after success moments, not during onboarding, checkout, error states, or time-sensitive tasks. Do not precede it with your own star dialog, and do not follow it with \"thanks for the five stars\" messaging, since you cannot know the rating. For testing, use the fake review manager in development builds so you do not burn real quota or train bad habits."
        ]
      },
      {
        "heading": "Earn reviews instead of engineering them",
        "body": [
          "The compliant growth loop is unglamorous: fix crashes, watch Android Vitals, reply to critical reviews with specifics, ship the fixes, and ask at genuine success moments. A smaller number of honest reviews with developer responses converts better than a suspicious wall of five stars, and it does not put the listing at risk.",
          "Trust also depends on the app itself being safe to install. Before your next release, scan the build at CheckMyAPK for leaked secrets, excess permissions, and unsafe flags. The free scan covers 1 app or website, with findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "val manager = ReviewManagerFactory.create(context)\nval request = manager.requestReviewFlow()\nrequest.addOnCompleteListener { task ->\n    if (task.isSuccessful) {\n        val reviewInfo = task.result\n        manager.launchReviewFlow(activity, reviewInfo)\n            .addOnCompleteListener { /* continue app flow either way */ }\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I ask users for a five-star review in my own dialog?",
        "a": "No. Custom prompts that steer users toward a specific rating, or filter who reaches Google Play based on sentiment, violate fake-engagement policy. Use the official In-App Review API."
      },
      {
        "q": "Why does the review prompt sometimes not appear?",
        "a": "Google enforces display quotas and eligibility rules. Your app requests the flow; Google decides whether to show it, and your code is not told the outcome."
      },
      {
        "q": "Are incentivized reviews allowed if users write honestly?",
        "a": "No. Offering rewards in exchange for reviews or ratings is prohibited regardless of what users write. ---"
      }
    ]
  },
  {
    "slug": "google-play-screenshot-feature-graphic-specs-sizes",
    "title": "Google Play Screenshot and Feature Graphic Specs: Sizes That Pass Review",
    "metaTitle": "Google Play Screenshot & Feature Graphic Specs | CheckMyAPK",
    "metaDescription": "Google Play screenshot sizes, feature graphic dimensions, icon specs, and the metadata mistakes that get listings rejected — with a pre-upload checklist.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play screenshot feature graphic specs sizes"
    ],
    "excerpt": "Wrong dimensions are the easy problem; screenshots that misrepresent your app are the rejection. Here are the exact specs for icons, feature graphics, and screenshots, plus the content rules behind them.",
    "summaryPoints": [
      "App icon: 512 × 512 px, 32-bit PNG with alpha, maximum 1 MB.",
      "Feature graphic: 1024 × 500 px, JPG or 24-bit PNG without alpha.",
      "Phone screenshots: 2–8 images, each side between 320 and 3840 px, longest side no more than twice the shortest.",
      "Screenshots must show the real app experience — no misleading claims, fake UI, or borrowed imagery."
    ],
    "sections": [
      {
        "heading": "The exact specs",
        "body": [
          "Google Play store listing graphics have fixed requirements, and Play Console rejects uploads that miss them:",
          "| Asset | Size | Format | Notes | |---|---|---|---| | App icon | 512 × 512 px | 32-bit PNG with alpha | Max 1 MB; full square, Google applies masking | | Feature graphic | 1024 × 500 px | JPG or 24-bit PNG, no alpha | Shown at the top of the listing and in promotions | | Phone screenshots | 2–8 images | JPG or 24-bit PNG, no alpha | Each side 320–3840 px; longest side ≤ 2× shortest | | 7-inch tablet screenshots | Up to 8 images | JPG or 24-bit PNG, no alpha | Same side limits as phone | | 10-inch tablet screenshots | Up to 8 images | JPG or 24-bit PNG, no alpha | Same side limits as phone | | Promo video | YouTube URL | Public or unlisted video | Must show the actual app, not only ads or logos |",
          "For phone screenshots, a practical export size is 1080 × 1920 px for portrait or 1920 × 1080 px for landscape, which sits comfortably inside the limits and stays sharp on modern devices. Keep file sizes reasonable so the listing loads quickly on slow connections."
        ]
      },
      {
        "heading": "Specs are only half the review",
        "body": [
          "Play Console validates dimensions automatically, but human and automated review also checks content under the metadata policy. Listings get rejected or limited when graphics:",
          "The safe pattern is simple: real screenshots from the current release build, short factual captions that describe what is on screen, and consistent branding. If a feature is behind a paywall or login, the screenshot should not imply it is free or instant for everyone."
        ],
        "bullets": [
          "Show UI, features, or content that does not exist in the app.",
          "Make unsupported claims in image text, such as \"#1 app,\" \"best,\" awards you did not win, or price and discount claims that are not true.",
          "Use another company's logo, characters, or screenshots to imply endorsement or affiliation.",
          "Are mostly text, keyword lists, or marketing banners with little actual app imagery.",
          "Show personal data, real user information, or inappropriate content for the app's rating.",
          "Use excessive capitalization, emojis, or repetitive keyword stuffing in overlay text."
        ]
      },
      {
        "heading": "A production workflow that avoids rework",
        "body": [
          "Capture screenshots from the release build, not a design mockup, on a clean device or emulator with demo data that contains no personal information. Use the same device frame style across the set, keep caption text large enough to read at thumbnail size, and order screenshots by the story a new user cares about: core result first, then key features, then trust details.",
          "Before uploading, run this checklist:",
          "Feature graphics deserve special care: they are cropped differently across surfaces, so keep logos and text away from the edges and avoid small print. Do not put a call to action like \"Install now\" in the graphic, and do not duplicate your app icon as the entire feature graphic."
        ]
      },
      {
        "heading": "Localize graphics, not just text",
        "body": [
          "If your listing is translated, screenshot captions should be translated too, and screenshots showing in-app text should match the language where feasible. A listing that is polished in English and careless in other languages still collects metadata warnings — Google reviews every localized version.",
          "Finally, remember that graphics sell the install, but the build has to deserve it. Scan your release APK at CheckMyAPK before publishing to catch leaked secrets, excess permissions, and unsafe flags. The free scan covers 1 app or website, with findings shown in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "[ ] Icon 512x512 PNG with alpha, under 1 MB\n[ ] Feature graphic 1024x500, no alpha, no critical text at edges\n[ ] 2-8 phone screenshots, sides within 320-3840 px, ratio within 2:1\n[ ] Screenshots from current release build, demo data only\n[ ] Captions factual, no \"#1/best/free\" claims you cannot support\n[ ] No third-party logos or borrowed imagery\n[ ] Tablet screenshots added if the app supports tablets\n[ ] Listing text and graphics consistent in every language",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How many screenshots does Google Play require?",
        "a": "At least 2 phone screenshots, and up to 8. Tablet screenshots are optional but recommended if your app supports tablets, since they affect how the listing appears on those devices."
      },
      {
        "q": "Can I use design mockups instead of real screenshots?",
        "a": "Framed real screenshots with captions are fine. Mockups that show UI or features not in the app are misleading metadata and can be rejected."
      },
      {
        "q": "Why was my feature graphic rejected if the size is correct?",
        "a": "Content rules still apply: no alpha channel, no misleading claims, no third-party branding, and no excessive text or keyword stuffing. ---"
      }
    ]
  },
  {
    "slug": "google-play-app-title-30-characters-policy",
    "title": "App Title 30 Characters: Google Play Title Policy and ASO Mistakes",
    "metaTitle": "App Title 30 Characters: Play Title Policy Guide | CheckMyAPK",
    "metaDescription": "Google Play app titles are limited to 30 characters. Learn the title policy rules, keyword-stuffing and trademark mistakes, and how to write a compliant, searchable title.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play app title 30 characters policy"
    ],
    "excerpt": "Thirty characters is all you get. A compliant title names your app clearly without keyword stuffing, fake claims, or someone else's trademark — and still tells users what the app does.",
    "summaryPoints": [
      "Google Play app titles are limited to 30 characters, including spaces.",
      "Keyword stuffing, misleading claims, and excessive capitalization or emojis violate metadata policy.",
      "Using another brand's name in your title risks impersonation and trademark enforcement.",
      "Put the brand first, one clear descriptor second, and move keywords to the description."
    ],
    "sections": [
      {
        "heading": "The 30-character limit and why it exists",
        "body": [
          "Google Play limits app titles to 30 characters. The limit exists because titles were being abused as keyword billboards: long strings of search terms, competitor names, and promotional claims that made listings unreadable and search results unfair. Thirty characters forces a choice — your brand name plus, at most, a short descriptor of what the app does.",
          "The limit applies per language. A title that fits in English may overflow in German or Hindi translations, so count characters in every localized listing, not just the default one. Play Console enforces the count at save time, but policy review looks at what the characters say."
        ]
      },
      {
        "heading": "Title mistakes that trigger metadata enforcement",
        "body": [
          "Enforcement ranges from a metadata warning with a deadline to limited visibility or rejection of the listing update. Because the title is the most visible field, it is also the most reviewed."
        ],
        "bullets": [
          "Keyword stuffing: \"Photo Editor, Collage Maker, Filter, Selfie, Beauty Camera\" is a keyword list, not a name. Repetitive or unrelated keywords in the title violate metadata policy.",
          "Misleading claims: \"#1,\" \"Best,\" \"Top Rated,\" \"Free\" when the app is not free, or awards and download counts you cannot support. Superlatives in titles are a classic warning trigger.",
          "Trademark and impersonation: putting a famous brand in your title to capture its searches — for example naming a chat app after a well-known messenger — risks impersonation enforcement and trademark complaints, even with \"for\" or \"unofficial\" attached.",
          "Excessive formatting: ALL CAPS titles, strings of emojis, decorative symbols, or repeated punctuation used to stand out in search results.",
          "Promotional text: \"Sale,\" \"50% off,\" \"New update,\" or seasonal promotions in the title. Promotions belong in the description and in-app, not the name.",
          "Price and ranking claims: \"Free Download,\" \"Editor's Choice\" when you were not selected, or star-rating claims in the title."
        ]
      },
      {
        "heading": "How to write a compliant, searchable title",
        "body": [
          "Use the pattern Brand: Short Descriptor or Brand – Descriptor, keeping the whole string within 30 characters:",
          "Choose the one descriptor that matches how users describe the job your app does, in plain words. Save secondary keywords for the short description (80 characters) and full description, where they can appear naturally in sentences. Do not repeat the same keyword across title, short description, and developer name to game ranking; metadata policy covers the whole listing, and repetition reads as stuffing.",
          "Check the title against your icon and first screenshot: together they should make the app's purpose obvious in search results without any claim you would have to defend. If your brand name alone is long, use the brand only and let the short description carry the descriptor."
        ]
      },
      {
        "heading": "Changing a title safely",
        "body": [
          "Title changes go through review like other listing changes, and frequent renaming confuses users and breaks brand recognition. When you do change it, update every language, keep the package name unchanged, and make sure your website, privacy policy, and support pages use the new name consistently. If a metadata warning forced the change, fix the same claims in descriptions and screenshot text at the same time, or the warning will return for the remaining fields.",
          "A clean title earns the tap; a clean build earns the install. Before publishing, scan your release APK at CheckMyAPK for leaked secrets, excess permissions, and unsafe configuration. The free scan covers 1 app or website, with findings in your browser."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Good:  \"CheckMyAPK: APK Scanner\"        (23 characters)\nGood:  \"NoteFlow – Simple Notes\"        (23 characters)\nBad:   \"Best Free Photo Editor Collage\" (31 characters + claims)\nBad:   \"WhatsApp Status Saver Pro\"      (trademark + impersonation risk)",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is the 30-character limit including spaces?",
        "a": "Yes. Every character counts, including spaces and punctuation, in each language version of the title."
      },
      {
        "q": "Can I put my main keyword in the title?",
        "a": "One natural descriptor is fine, such as \"Brand: APK Scanner.\" A list of keywords, repeated terms, or unrelated search phrases is keyword stuffing and violates metadata policy."
      },
      {
        "q": "Can I mention a competitor or famous app in my title?",
        "a": "No. Using another brand's name to attract its searches risks impersonation and trademark enforcement, even with words like \"for\" or \"unofficial.\" ---"
      }
    ]
  },
  {
    "slug": "google-play-short-description-keyword-stuffing",
    "title": "Short Description Keyword Stuffing: Google Play Metadata Mistakes That Cost Rankings",
    "metaTitle": "Google Play Short Description Keyword Stuffing Fixes | CheckMyAPK",
    "metaDescription": "Keyword stuffing your Google Play short description hurts trust and can trigger metadata policy issues. Write an 80-character line users actually tap.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play short description keyword stuffing"
    ],
    "excerpt": "Your 80-character short description is prime store real estate. Stuffing it with repeated keywords reads as spam, breaks metadata policy, and wastes the one line that decides the tap.",
    "summaryPoints": [
      "The short description allows 80 characters and appears in search results and on your listing.",
      "Repeated keywords, competitor names, and promotional claims violate Google Play metadata policy.",
      "One clear benefit plus one honest keyword beats a list of search terms every time.",
      "Audit your listing text the same way you audit your APK: before submission, not after a warning."
    ],
    "sections": [
      {
        "heading": "Why the short description matters so much",
        "body": [
          "On Google Play, the short description is the single line of text shown under your app title in search results and at the top of your store listing. You get 80 characters. That is roughly one short sentence. For most users scrolling through search results, that line — together with your icon, rating, and title — is the entire decision. They do not read your full description before deciding whether to tap. They read the short description, glance at the screenshots, and either open your listing or keep scrolling.",
          "Because the space is so small and so visible, developers are tempted to cram it with keywords: \"photo editor, photo filter, photo collage, photo maker, best photo app free.\" The logic seems sound — more keywords, more search matches. In practice it backfires twice. First, Google Play's metadata policy explicitly prohibits keyword stuffing, repetitive text, and irrelevant keywords in store listing text. Second, users read a stuffed line as spam. An app that cannot describe itself in one honest sentence looks low quality before it is even installed, and low tap-through rates hurt your listing far more than an extra keyword helps it."
        ]
      },
      {
        "heading": "What counts as keyword stuffing",
        "body": [
          "Google's metadata policy guidance calls out several patterns that get listings flagged, limited, or rejected during review:",
          "Any of these can trigger a metadata policy warning, and repeated violations can lead to listing changes being rejected or, in serious cases, removal. Even when enforcement does not act, the user-experience cost is real: a stuffed line converts worse than a clear one."
        ],
        "bullets": [
          "Repetitive keyword lists: repeating the same word or close variants separated by commas.",
          "Irrelevant keywords: terms for features your app does not have, added only to capture searches.",
          "Competitor or brand names: naming other apps or companies to borrow their search traffic, unless you genuinely integrate with them and can say so accurately.",
          "Promotional language: claims like \"best,\" \"#1,\" \"free download,\" sale announcements, or calls to action such as \"install now.\" Promotions belong in your full description with dates, not in the short description.",
          "Misleading claims: features, awards, or performance numbers you cannot support."
        ]
      },
      {
        "heading": "How to write a short description that works",
        "body": [
          "Treat the 80 characters as a headline, not a keyword field. A reliable formula is: what it does + for whom + one differentiator, with your single most important keyword woven in naturally.",
          "Weak, stuffed example (72 characters):",
          "Stronger example (74 characters):",
          "Example:\nEdit photos, apply filters and build collages — no watermark, works offline",
          "The second version still contains the words users search for — edit photos, filters, collages — but it reads like a promise to a human. It also adds two differentiators, no watermark and offline support, that answer the questions users actually have before installing.",
          "A few practical rules:"
        ],
        "bullets": [
          "Pick one primary keyword phrase and use it once, in natural language.",
          "Lead with the verb. Users scan for what the app does: track, edit, scan, learn, plan.",
          "Name the audience if it is specific. \"For delivery riders\" or \"for exam students\" qualifies the tap and reduces uninstalls from the wrong users.",
          "Drop superlatives and prices. \"Best,\" \"#1,\" and \"free\" add policy risk and no information; Play already shows pricing separately.",
          "Read it aloud. If it sounds like a list instead of a sentence, rewrite it."
        ]
      },
      {
        "heading": "A quick pre-submission checklist for listing text",
        "body": [
          "Example:\n[ ] Short description is 80 characters or fewer\n[ ] No word repeated more than twice; no comma-separated keyword lists\n[ ] No competitor names, awards, rankings, or \"#1 / best\" claims\n[ ] No \"free\", \"sale\", \"install now\", or other promotional text\n[ ] Every feature mentioned exists in the current release\n[ ] Title, short description, and screenshots tell the same story\n[ ] Full description expands on the short one instead of repeating it",
          "Run this check for every localized listing too. Keyword stuffing often sneaks back in through translations, where a translator or an old ASO tool pastes keyword lists into fields that were clean in English."
        ]
      },
      {
        "heading": "The same discipline applies inside the app",
        "body": [
          "Metadata honesty is really a release-quality habit: what you claim in the listing should match what the build actually does. That applies to permissions, data safety declarations, and security behavior just as much as to description text. Before you submit, scan the exact APK or AAB you are shipping at CheckMyAPK — the free scan covers 1 app or website and shows leaked keys, unsafe flags, and excess permissions in your browser, so your listing promises and your build agree with each other."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Photo editor photo filter photo collage maker best free photo app editor",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How long can a Google Play short description be?",
        "a": "The limit is 80 characters. Anything longer is cut off in Play Console, so write to the limit and count characters before saving."
      },
      {
        "q": "Does repeating keywords in the short description improve search ranking?",
        "a": "There is no reliable evidence it helps, and Google Play metadata policy prohibits keyword stuffing and repetitive text. A clear benefit statement that earns taps is the safer and more effective use of the space."
      },
      {
        "q": "Can I mention a competitor in my short description?",
        "a": "Only if the mention is accurate and relevant, for example a genuine integration. Naming competitors just to capture their searches is a metadata and impersonation policy risk. ---"
      }
    ]
  },
  {
    "slug": "google-play-content-rating-questionnaire-iarc-mistakes",
    "title": "Content Rating Questionnaire on Google Play: IARC Mistakes That Change Your Rating",
    "metaTitle": "Google Play Content Rating Questionnaire Mistakes | CheckMyAPK",
    "metaDescription": "Wrong answers on the IARC content rating questionnaire change your Google Play rating and audience. Avoid the common mistakes before you submit.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play content rating questionnaire iarc mistakes"
    ],
    "excerpt": "Your content rating comes from a questionnaire, not a reviewer’s opinion. Careless answers about violence, ads, user content, or data sharing quietly move your app into the wrong age band.",
    "summaryPoints": [
      "Google Play ratings come from the IARC questionnaire in Play Console.",
      "The rating is generated from your answers; inaccurate answers are a policy problem.",
      "User-generated content, in-app purchases, ads, and location sharing are the most-missed questions.",
      "Re-run the questionnaire whenever a release adds features, ads, or social functions."
    ],
    "sections": [
      {
        "heading": "How Google Play content ratings actually work",
        "body": [
          "Every app on Google Play needs a content rating, and that rating is produced by the International Age Rating Coalition (IARC) questionnaire inside Play Console. You answer questions about your app's content — violence, sexual content, language, gambling, controlled substances, and interactive elements — and IARC generates ratings for different regions: ESRB for North America, PEGI for Europe, and others, plus Google Play's own age bands.",
          "Because the rating is generated from your answers, accuracy is everything. Google treats deliberately or carelessly wrong answers as a policy issue, and ratings can be changed after review if the actual app does not match the declaration. A wrong rating also has practical consequences: an app rated for older users is hidden from family searches and child accounts, while an app rated too young that actually contains mature content risks complaints, removal from family programs, and enforcement."
        ]
      },
      {
        "heading": "Mistake 1: Answering for the app you planned, not the app you shipped",
        "body": [
          "Developers often complete the questionnaire early, when the app is a simple utility, then add chat, comments, ads, or a web view full of third-party content without updating the answers. The questionnaire must describe the current release, including content reachable inside the app — embedded web content, user posts, and ad creatives you do not control still count."
        ]
      },
      {
        "heading": "Mistake 2: Missing the interactive elements questions",
        "body": [
          "The questions most often answered wrong are not about violence; they are about interactive elements:",
          "Saying \"no\" to user-generated content while shipping a comment section is one of the fastest ways to get a rating corrected and a policy warning issued. If users can post it, it is user-generated content, even if you moderate it."
        ],
        "bullets": [
          "User-generated content: comments, profiles, uploads, chat, or usernames visible to others.",
          "User interaction: can users communicate or share content with each other?",
          "Location sharing: does the app share a user's location with other users?",
          "Digital purchases: in-app products and subscriptions.",
          "Unrestricted internet access: an in-app browser or open web view."
        ]
      },
      {
        "heading": "Mistake 3: Treating ads as invisible",
        "body": [
          "If your app shows ads, declare it. Ad networks can serve creatives you have never seen, including age-inappropriate ones if your ad settings are loose. The questionnaire asks about ads precisely because the rating must reflect the whole experience. Pair your answers with ad content controls in your ad network so the ads you serve match the rating you declared — especially if children are in your target audience, where ads rules are much stricter."
        ]
      },
      {
        "heading": "Mistake 4: Guessing on gambling and simulated gambling",
        "body": [
          "Real-money gambling, simulated gambling (casino-style games with no real money), loot boxes and other randomized paid items, and contests each have specific questions. \"Simulated gambling\" applies to many casual games that developers assume are exempt because no money changes hands. Answer based on mechanics, not on whether cash is involved, and remember that randomized in-app purchases also need odds disclosure under Play policy."
        ]
      },
      {
        "heading": "Mistake 5: Never re-running the questionnaire",
        "body": [
          "The rating is not a one-time setup step. Re-run the questionnaire whenever a release adds social features, chat, ads, purchases, new content categories, or a browser. A simple release checklist prevents drift:"
        ]
      },
      {
        "heading": "Fixing a wrong rating",
        "body": [
          "If you realize your answers were wrong, correct them in Play Console under App content → Content rating and submit the update. Do not wait for a warning. If Google changes your rating after review, read the notice, fix the underlying mismatch — either the answers or the app — and only then resubmit. Arguing for a lower rating while the app contains the content in question rarely succeeds and wastes review cycles."
        ]
      },
      {
        "heading": "Keep declarations and build in sync",
        "body": [
          "The content rating, data safety form, and permissions declaration all describe the same build from different angles, and reviewers compare them. Before submitting, verify what is actually inside your release file — SDKs, permissions, endpoints — with a free scan at CheckMyAPK. The free scan covers 1 app or website and helps you catch the ad SDK or social library you forgot you shipped, before it contradicts your declarations."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Release checklist — content rating\n[ ] New user-generated content or chat added? Re-run questionnaire\n[ ] Ads added or ad network changed? Confirm ads answer + ad settings\n[ ] In-app purchases or subscriptions added? Confirm purchases answer\n[ ] Location shared between users? Confirm location answer\n[ ] Web view / external links added? Confirm internet access answer\n[ ] Rating on listing still matches the audience we target?",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Who decides my Google Play content rating?",
        "a": "The IARC questionnaire generates it from your answers. Google can adjust the rating if review finds the answers do not match the app."
      },
      {
        "q": "Does user-generated content affect my rating?",
        "a": "Yes. Chat, comments, uploads, and other user content are interactive elements that must be declared and can raise the rating or require moderation systems."
      },
      {
        "q": "When should I retake the questionnaire?",
        "a": "Whenever a release changes content, ads, purchases, social features, or internet access — treat it as part of the release checklist, not a one-time form. ---"
      }
    ]
  },
  {
    "slug": "google-play-mixed-audience-target-audience-families-rules",
    "title": "Mixed Audience Apps on Google Play: Target Audience and Families Rules",
    "metaTitle": "Google Play Mixed Audience and Families Rules Guide | CheckMyAPK",
    "metaDescription": "Mixed audience apps on Google Play must follow Families policy for child users. Set target audience, age screening, ads, and data rules correctly.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play mixed audience target audience families rules"
    ],
    "excerpt": "If children are part of your audience — even alongside adults — Google Play applies Families rules to the child experience. Here is how mixed audience apps stay compliant.",
    "summaryPoints": [
      "Target audience declarations decide which policy rules apply to your app.",
      "Mixed audience apps must use an age screen and apply Families rules to children.",
      "Ads, data collection, and SDK choices are restricted for child users.",
      "Designing the child experience first is easier than retrofitting compliance."
    ],
    "sections": [
      {
        "heading": "What \"mixed audience\" means on Google Play",
        "body": [
          "In Play Console, under App content → Target audience and content, you declare the age groups your app targets. If you select only adult age groups, your app is treated as a general-audience app. If you select child age groups only, it is a child-directed app and must fully comply with Google Play's Families policy. The middle case is the mixed audience app: it appeals to both children and adults — think a drawing app used by kids and hobbyists, or a learning game parents also play.",
          "Mixed audience is where developers most often get caught out. They declare child age groups to appear in family searches, then build the app as if only adults use it: personalized ads, analytics SDKs collecting identifiers, social features, and purchase flows with no parental gate. Google Play requires the opposite approach: when a child is using your mixed audience app, the Families rules apply to that experience."
        ]
      },
      {
        "heading": "The age screen requirement",
        "body": [
          "Mixed audience apps must include a neutral age screen that asks the user's age before collecting data or showing ads, so the app can apply the right rules. Key points:",
          "A simple implementation pattern:",
          "Age thresholds and consent rules vary by country, so design the screen to be configurable rather than hard-coding one number for the world."
        ],
        "bullets": [
          "The age screen must be neutral: it should not encourage children to enter a false age, pre-select an adult age, or reward lying.",
          "It should appear before account creation, data collection, and ad loading — not buried in settings.",
          "Once a user identifies as a child, the app must not later treat them as an adult in the same install without a legitimate, neutral re-check.",
          "If you cannot reliably separate child and adult experiences, the safer option is to apply Families rules to everyone."
        ]
      },
      {
        "heading": "Ads and data rules for child users",
        "body": [
          "For users identified as children, Families policy restricts what your app may do:",
          "Your data safety form and privacy policy must describe this accurately, including how child data is handled."
        ],
        "bullets": [
          "Ads: only ads from Google Play certified ad networks, with no personalized advertising, no interest-based targeting, and ad content appropriate for children. In practice this usually means contextual ads with child-directed treatment flags set in your ad SDK.",
          "Data collection: collect the minimum data needed, do not collect personal information from children beyond what the policy allows, and never sell children's data. Identifiers used for advertising are a common violation.",
          "SDKs: every SDK in the build must be appropriate for child users. An analytics or attribution SDK that collects advertising IDs can make the whole app non-compliant for children, even if your own code collects nothing.",
          "Purchases: in-app purchases should sit behind a parental gate so children cannot buy without adult involvement."
        ]
      },
      {
        "heading": "Content and store listing rules",
        "body": [
          "The listing itself must not mislead. Screenshots, icons, and descriptions aimed at children must represent the actual child experience. If the app contains content unsuitable for children, it does not belong in a child age group declaration at all — remove the child age groups instead of hoping review will not notice. Content rating answers and target audience must agree: an app rated for older teens cannot simultaneously claim to target young children."
        ]
      },
      {
        "heading": "Decide your audience honestly",
        "body": [
          "Before declaring age groups, answer three questions:",
          "Example:\n1. Would a child reasonably want to use this app, and is it designed\n   or marketed in a way that appeals to children?\n2. Can we run a compliant child experience (age screen, ads, data,\n   SDKs, parental gate) and maintain it every release?\n3. If not, are we willing to target adults only and accept being\n   excluded from family discovery?",
          "If the answer to question 2 is no, choose adults-only targeting and make sure the app's design and marketing do not appeal primarily to children. Declaring child audiences you cannot serve compliantly is the riskiest option of the three."
        ]
      },
      {
        "heading": "Verify the build, not just the declarations",
        "body": [
          "Families compliance often fails at the SDK level: a forgotten analytics library quietly collecting identifiers from every user, including children. Scan your release APK at CheckMyAPK before submission — the free scan covers 1 app or website and surfaces the SDKs, permissions, and endpoints actually inside the file, so you can confirm nothing in the build contradicts your target audience declaration."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "// Show before ads, analytics, or account creation\nfun onAgeConfirmed(ageYears: Int) {\n    val isChild = ageYears < 13 // use the threshold for the user's region\n    preferences.edit().putBoolean(\"is_child_user\", isChild).apply()\n    if (isChild) {\n        disablePersonalizedAds()\n        disableAnalyticsIdentifiers()\n        enableParentalGateForPurchases()\n    }\n    proceedToApp()\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is a mixed audience app on Google Play?",
        "a": "An app that targets both children and adults. It must use a neutral age screen and apply Families policy rules — ads, data, SDKs, parental gates — whenever a child is using it."
      },
      {
        "q": "Can a mixed audience app show personalized ads?",
        "a": "Not to child users. Ads for children must come from certified ad networks with child-directed treatment and no personalization."
      },
      {
        "q": "What if I cannot separate child and adult experiences?",
        "a": "Either apply Families rules to all users or target adults only. Declaring child age groups without a compliant child experience risks enforcement. ---"
      }
    ]
  },
  {
    "slug": "google-play-sdk-index-compliant-third-party-sdks",
    "title": "Google Play SDK Index: How to Choose Compliant Third-Party SDKs",
    "metaTitle": "Google Play SDK Index: Choose Compliant SDKs | CheckMyAPK",
    "metaDescription": "The Google Play SDK Index shows which SDKs have policy issues and data safety guidance. Use it to choose compliant libraries before they cause rejections.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play sdk index compliant third party sdks"
    ],
    "excerpt": "Most policy surprises come from libraries, not your code. The Google Play SDK Index tells you which SDK versions have known issues and what data they collect — check it before every release.",
    "summaryPoints": [
      "The SDK Index lists popular Android SDKs with Play policy and data safety information.",
      "Play Console warns you when your app uses an SDK version with known issues.",
      "Each SDK's data collection counts as your app's data collection.",
      "Review SDKs on every release, not just when you first add them."
    ],
    "sections": [
      {
        "heading": "Why SDKs cause so many rejections",
        "body": [
          "A modern Android app is mostly other people's code: ads, analytics, crash reporting, payments, maps, social login, image loading. Each library can add permissions to your merged manifest, collect identifiers, contact servers, and change behavior between versions. Google Play holds you responsible for all of it. A data safety form that contradicts an SDK, a permission merged in by a plugin, or an outdated library with a known policy violation can each block a release — even when your own code is clean.",
          "That is why Google maintains the Google Play SDK Index: a public directory of widely used commercial and open-source Android SDKs, with information from SDK providers about their data collection, and signals from Google about versions that have known policy or security issues. It is the first place to check before adding a library, and the place Play Console points you to when a warning appears."
        ]
      },
      {
        "heading": "What the SDK Index tells you",
        "body": [
          "For listed SDKs, the index typically provides:",
          "Play Console integrates these signals directly. In the release and policy areas, you may see warnings naming an SDK and version in your app bundle, with a link to the index entry. Treat those warnings as release blockers: shipping a version Google has already flagged invites rejection."
        ],
        "bullets": [
          "Data safety guidance from the provider: what data the SDK collects and shares, which you use to complete your data safety form accurately.",
          "Version signals: whether specific versions are known to violate Play policy or contain security issues, and which version fixes the problem.",
          "Provider information and links to the SDK's own documentation and privacy disclosures.",
          "Families and ads suitability information for SDKs used in child-directed or ad-supported apps."
        ]
      },
      {
        "heading": "A practical SDK selection workflow",
        "body": [
          "Before adding an SDK:",
          "On every release:",
          "When Play Console warns about an SDK: update to the fixed version named in the warning, rebuild, and verify the warning clears. If no fixed version exists, remove or replace the SDK — submitting anyway with a known-flagged version rarely ends well."
        ],
        "bullets": [
          "Search the SDK Index for the library. If it is listed, read the provider's data safety guidance and note exactly what it collects.",
          "Check the latest version and whether older versions carry warnings. Always integrate a current, supported version.",
          "Confirm the SDK fits your audience. For child-directed or mixed audience apps, only use SDKs appropriate for children; for ads, use certified ad networks where required.",
          "Read the SDK's privacy documentation yourself. The index summarizes; the provider's docs are the source of truth for your data safety answers."
        ]
      },
      {
        "heading": "Data safety: SDKs count as your app",
        "body": [
          "The most common SDK-related rejection is a data safety mismatch: your form says no data is shared, while an ads or analytics SDK shares device identifiers. The SDK Index exists largely to prevent this. For each SDK, copy its declared collection and sharing into your data safety worksheet, then answer the form from the combined list. Repeat whenever you add, remove, or upgrade a library, because providers change collection behavior between versions."
        ]
      },
      {
        "heading": "Keep the dependency list short",
        "body": [
          "Every SDK is a policy surface, a security surface, and an app-size cost. Periodically audit your dependencies: remove duplicate analytics, unused ad adapters, and abandoned libraries that no longer receive updates. An unmaintained SDK will eventually accumulate a policy or security signal you cannot fix except by removal — better to remove it on your schedule than during a blocked release."
        ]
      },
      {
        "heading": "Verify what actually shipped",
        "body": [
          "Dependency lists describe intent; the merged manifest and the final APK describe reality, including transitive libraries pulled in by other SDKs. Before submitting, scan the release file at CheckMyAPK — the free scan covers 1 app or website and shows permissions, SDK fingerprints, and endpoints inside the build, so you can reconcile the SDK Index, your data safety form, and the shipped artifact before review does it for you."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "SDK release check\n[ ] List SDKs in the build (Gradle dependencies + merged manifest)\n[ ] Compare versions against SDK Index warnings\n[ ] Update any SDK with a policy/security signal before submitting\n[ ] Re-check data safety answers against current SDK guidance\n[ ] Remove SDKs no longer used (dead libraries still collect data)\n[ ] Confirm ad/analytics SDK settings match target audience",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the Google Play SDK Index?",
        "a": "A public directory of popular Android SDKs with provider data safety guidance and Google signals about versions with known policy or security issues."
      },
      {
        "q": "What should I do if Play Console warns about an SDK version?",
        "a": "Update to the fixed version named in the warning, or remove/replace the SDK if no fix exists, then rebuild and confirm the warning clears before submitting."
      },
      {
        "q": "Does an SDK's data collection count as my app's?",
        "a": "Yes. Google Play treats bundled SDK behavior as your app's behavior for data safety, permissions, and policy compliance. ---"
      }
    ]
  },
  {
    "slug": "google-play-release-notes-whats-new-policy",
    "title": "Release Notes Policy on Google Play: What's New Text Mistakes to Avoid",
    "metaTitle": "Google Play Release Notes: What's New Mistakes | CheckMyAPK",
    "metaDescription": "Google Play What's New release notes have policy rules: no keyword stuffing, no misleading claims, no promotions. Write notes users and reviewers accept.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "google play release notes whats new policy"
    ],
    "excerpt": "Release notes are store metadata, and metadata policy applies. Keyword lists, fake claims, and \"bug fixes\" forever waste the one update message every user sees.",
    "summaryPoints": [
      "What's New text is limited to 500 characters and covered by metadata policy.",
      "Keyword stuffing, competitor names, and promotional claims are prohibited.",
      "Specific, honest notes build trust and reduce update-related uninstalls.",
      "Localize release notes and keep them consistent with the actual changes."
    ],
    "sections": [
      {
        "heading": "Release notes are metadata, not a free text field",
        "body": [
          "Every Google Play release lets you write \"What's New\" text — up to 500 characters per language — shown on your store listing and in update prompts. Developers often treat it as an afterthought (\"bug fixes and performance improvements\") or, worse, as free keyword space. Both are mistakes. Release notes are store listing metadata, which means Google Play's metadata policy applies to them exactly as it applies to your title and descriptions: no keyword stuffing, no misleading claims, no irrelevant terms, no competitor names used to capture searches.",
          "Reviewers do read release notes, and policy-violating text can get a release rejected or force a listing change before rollout. Even when enforcement does not act, poor notes cost you: users deciding whether to update, and new users judging whether the app is maintained, both read What's New first."
        ]
      },
      {
        "heading": "Mistake 1: Keyword stuffing the notes",
        "body": [
          "This is the same violation as stuffing your short description, moved to a field developers assume nobody checks. Release notes should describe this release's changes, in sentences, for humans. If a word is there only for search, delete it."
        ]
      },
      {
        "heading": "Mistake 2: Claims the release does not support",
        "body": [
          "Announcing features that are not in the build, performance numbers you never measured, awards you did not win, or \"now completely free\" when purchases remain — all of these are misleading metadata. The most common version is copy-paste drift: notes written for a planned feature that slipped to the next release, shipped anyway. Write notes after the build is frozen, from the actual changelog."
        ]
      },
      {
        "heading": "Mistake 3: Promotions and calls to action",
        "body": [
          "Sale announcements, discount codes, \"install our other app,\" external links, and review begging (\"rate us 5 stars\") do not belong in What's New. Promotional content has its place in your full description with clear dates; release notes are for changes. Review manipulation language can also create problems under the ratings and reviews policy, so keep notes free of it entirely."
        ]
      },
      {
        "heading": "Mistake 4: The eternal \"bug fixes\"",
        "body": [
          "Example:\nWeak:   Bug fixes and performance improvements.\nBetter: Fixed crash when exporting large photos. Faster filter\n        preview on mid-range phones. New collage layouts.",
          "Generic notes are not a policy violation, but they signal an unmaintained app and give users no reason to update. Specific notes — what was fixed, what is new, what changed in behavior — reduce confused reviews after updates, especially when a release changes permissions, pricing, or flows users rely on. If an update removes a feature or changes data handling, say so plainly in the notes; surprises generate one-star reviews and policy complaints."
        ]
      },
      {
        "heading": "Mistake 5: Forgetting localization and consistency",
        "body": [
          "Release notes exist per language. Shipping updated English notes alongside stale translations that describe features from three versions ago creates contradictory metadata across locales — and each locale is judged on its own text. At minimum, update or clear notes in every language you actively support, and make sure translated notes do not reintroduce keyword lists or claims you removed from the English version."
        ]
      },
      {
        "heading": "A What's New template that works",
        "body": [
          "Example:\nWhat's New (max 500 characters)\n• New: <feature users asked for, in plain words>\n• Improved: <speed, design, or flow change>\n• Fixed: <specific bug, named the way users described it>\n• Note: <behavior, permission, or pricing change, if any>",
          "Four short lines, each verifiable in the build. If a release is genuinely only internal changes, one honest line — \"Stability fixes for Android 16 devices\" — beats a paragraph of filler."
        ]
      },
      {
        "heading": "Final check before rollout",
        "body": [
          "Example:\n[ ] Notes describe only changes in this exact build\n[ ] No keyword lists, competitor names, or superlative claims\n[ ] No promotions, external links, or review requests\n[ ] Permission, pricing, or feature-removal changes disclosed\n[ ] All supported locales updated or cleared\n[ ] Under 500 characters per language",
          "Pair honest notes with an honest build. Before rollout, scan the release APK at CheckMyAPK — the free scan covers 1 app or website and checks for leaked keys, unsafe flags, and permission changes, so the update you describe in What's New is the update users actually receive."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "text",
      "before": "// Before: apply the checks described in this guide",
      "after": "Bad:  photo editor filter collage maker best free photo app update\n      new filters photo editing app download now",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How long can Google Play release notes be?",
        "a": "What's New text is limited to 500 characters per language."
      },
      {
        "q": "Can I put keywords in release notes to improve search ranking?",
        "a": "No. Release notes are metadata covered by Google Play's metadata policy, which prohibits keyword stuffing and irrelevant terms."
      },
      {
        "q": "Is \"bug fixes and performance improvements\" allowed?",
        "a": "It is allowed but weak. Specific notes about what changed build more trust and reduce update-related complaints and uninstalls. ---"
      }
    ]
  }
];
