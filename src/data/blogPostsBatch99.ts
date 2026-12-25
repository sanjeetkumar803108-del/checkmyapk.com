// HelpYou 99 batch (2026-12-24): Play Store compliance articles.
// Verified against existing slugs/topics; overclaims softened and the free
// scan wording corrected to 1 app/website before conversion. Not yet wired
// into the blog index.
import type { BlogPost } from './blogPostsApk';

export const HELPYOU99_BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-was-my-app-rejected-on-google-play",
    title: "Why Was My App Rejected on Google Play? 12 Fixes Before You Resubmit",
    metaTitle: "Why Was My App Rejected on Google Play? | CheckMyAPK",
    metaDescription: "App rejected on Google Play? Check 12 common reasons — Data safety, permissions, target API, account deletion — and fix each before you resubmit.",
    category: "Play Store Compliance",
    owaspRef: "MASVS-PLATFORM-1",
    publishedAt: "2026-12-24",
    readTime: "7 min read",
    keywords: [
      "why was my app rejected on google play",
      "google play rejection reasons",
      "play console policy status",
      "app rejected fix resubmit",
      "google play review rejection"
    ],
    excerpt: "Most Google Play rejections are declaration problems, not code quality. Work through the 12 common triggers, fix the exact policy named in Play Console, and resubmit with a clear note.",
    summaryPoints: [
      "Read the exact policy in Play Console Policy status before changing anything.",
      "Data safety mismatches, unjustified sensitive permissions, broken reviewer login, missing account deletion, and an old target API cause many first rejections.",
      "Fix the named issue, note what changed in two sentences, and scan the release APK before resubmitting."
    ],
    sections: [
      {
        heading: "Why was my app rejected on Google Play?",
        body: [
          "If you are asking \"why was my app rejected on Google Play?\", the answer is almost never your code quality. Most rejections are declaration problems: your Data safety form does not match what your app and its SDKs actually collect, a sensitive permission has no justification, the reviewer cannot log in, account deletion is missing, or your target API level is too old. The rejection email and the Policy status page in Play Console name the exact policy. Fix that specific issue, write a short note describing the change, and resubmit. Below are 12 common triggers behind many first rejections, in the order developers usually hit them."
        ]
      },
      {
        heading: "1. Read the exact policy first",
        body: [
          "Open Play Console → Policy status. Google cites the policy and the app version it applied to. The email paraphrases; the policy page is the source of truth. Do not guess and do not change ten things at once — repeat rejections can escalate to strikes."
        ]
      },
      {
        heading: "2. Data safety form does not match the app",
        body: [
          "This is one of the most common mismatches. Declaring \"no data collected\" while shipping Firebase Analytics, AdMob, a crash reporter, or an auth SDK is a contradiction Google can detect. List every SDK in your build, check each vendor's data disclosure (the Google Play SDK Index helps), and answer the form from that list — not from memory. Your privacy policy must say the same thing in the same words."
        ]
      },
      {
        heading: "3. Sensitive permissions without justification",
        body: [
          "SMS and call log, background location, all-files access, broad photo/video access, and QUERY_ALL_PACKAGES need a declaration explaining the core feature, often with a video demo. Open your merged release manifest — plugins merge permissions you never asked for — and remove every permission you cannot explain in one sentence. Use narrower alternatives where they exist: photo picker instead of broad media access, approximate location instead of precise, foreground-only instead of background."
        ]
      },
      {
        heading: "4. The reviewer cannot log in",
        body: [
          "If any part of your app needs sign-in, declare it under App access and provide working credentials. Create a dedicated test account that never expires, needs no two-factor codes, and has realistic sample data. A broken demo login is a common, avoidable rejection reason."
        ]
      },
      {
        heading: "5. Account deletion is missing",
        body: [
          "If users can create an account, they must be able to delete it inside the app and through a web page, without reinstalling. The delete action must remove server-side data, not just sign the user out. Add the web deletion link in Play Console too."
        ]
      },
      {
        heading: "6. Target API level is too old",
        body: [
          "Since 31 August 2026, new apps and app updates must target Android 16 (API level 36) or higher, with lower minimums only for Wear OS, Automotive, TV, and XR. Check targetSdk in your Gradle config — and check the artifact you actually uploaded, because bumping the config and uploading an older bundle is a classic mistake."
        ]
      },
      {
        heading: "7. Privacy policy missing or inconsistent",
        body: [
          "Your privacy policy URL must load (HTTP 200), be on a domain you control, and match your Data safety answers: what you collect, why, who you share it with, how users delete it, and how to contact you."
        ]
      },
      {
        heading: "8. Metadata and listing problems",
        body: [
          "Screenshots must come from the real app, the description must not promise features that do not exist, and the content rating questionnaire must be completed honestly. Misleading store graphics are a frequent, avoidable rejection."
        ]
      },
      {
        heading: "9. WebView-only app with no added value",
        body: [
          "An app that is only a wrapper around a website, with no native functionality, can be rejected under minimum functionality. Add genuine app value or reconsider the wrapper."
        ]
      },
      {
        heading: "10. Payments outside Google Play Billing",
        body: [
          "Unlocking digital content through an outside payment page can be treated as steering around Play Billing and rejected. Sell digital tiers through Play Billing in the Play build, or hide external payment links there."
        ]
      },
      {
        heading: "11. Closed testing groundwork skipped",
        body: [
          "For personal developer accounts created after 13 November 2023, production access requires a closed test with at least 12 testers opted in for 14 consecutive days. Plan this before your launch date, not after."
        ]
      },
      {
        heading: "12. Release build never tested clean",
        body: [
          "Test the exact release AAB offline on a clean device: first launch, login, core flow, account deletion. Debug builds hide problems reviewers find in minutes."
        ]
      },
      {
        heading: "Before you resubmit: a 30-minute routine",
        body: [
          "One more step catches what forms cannot: scan the release APK itself for leaked API keys, debuggable flags, cleartext traffic, and exported components before a reviewer — or an attacker — finds them. You can run a free scan for 1 app or website at CheckMyAPK (https://checkmyapk.com): upload the APK, review the findings in your browser, and fix the criticals before you resubmit."
        ],
        bullets: [
          "Policy status read; exact policy identified.",
          "Data safety answers match every SDK in the merged manifest.",
          "Permissions limited to features that exist.",
          "Reviewer credentials tested today.",
          "Account deletion works in-app and on the web.",
          "Privacy policy URL loads and matches the form.",
          "Uploaded AAB targets API 36.",
          "Resubmit note states what changed, in two sentences."
        ]
      }
    ],
    codeDiff: {
      filename: "android/app/src/main/AndroidManifest.xml",
      language: "xml",
      before: "<uses-permission android:name=\"android.permission.READ_SMS\" />\n<uses-permission android:name=\"android.permission.ACCESS_BACKGROUND_LOCATION\" />",
      after: "<!-- Removed: no core feature needs SMS or background location -->\n<uses-permission android:name=\"android.permission.ACCESS_COARSE_LOCATION\" />",
      verifyCommand: "./gradlew :app:processReleaseMainManifest && grep -i \"uses-permission\" app/build/intermediates/merged_manifest/release/AndroidManifest.xml"
    },
    faqs: [
      {
        q: "How long does Google Play review take after a rejection fix?",
        a: "It varies from hours to several days. A precise fix plus a clear resubmit note is faster than a vague resubmission."
      },
      {
        q: "Will repeated rejections get my account banned?",
        a: "Repeated policy violations can escalate from rejection to removal and strikes. Fix the named policy properly instead of resubmitting unchanged builds."
      },
      {
        q: "Does a security scan guarantee Play approval?",
        a: "No tool can guarantee approval. A scan removes the technical surprises — leaked secrets, unsafe flags, excess permissions — so review becomes about your declarations, which you control."
      }
    ]
  },
  {
    slug: "google-play-data-safety-form-mismatch-fix",
    title: "Google Play Data Safety Form Mismatch: How to Fix It SDK by SDK",
    metaTitle: "Fix Google Play Data Safety Mismatch | CheckMyAPK",
    metaDescription: "Data safety form does not match your app? Fix it SDK by SDK: list every library, check what it collects, and align form, privacy policy, and manifest.",
    category: "Play Store Compliance",
    owaspRef: "MASVS-PRIVACY-1",
    publishedAt: "2026-12-24",
    readTime: "6 min read",
    keywords: [
      "data safety form mismatch google play fix",
      "google play data safety form",
      "sdk data collection declaration",
      "play sdk index",
      "data safety privacy policy match"
    ],
    excerpt: "A Data safety mismatch means your declaration contradicts what your app and its SDKs actually collect. List every SDK, check each vendor's disclosure, and answer the form from that list.",
    summaryPoints: [
      "Bundled SDKs count as your app — analytics, ads, crash, auth, and payment libraries all collect something.",
      "Answer the form from a dependency list and the merged manifest, not from memory.",
      "Make the privacy policy say the same thing, and re-check the form on every release."
    ],
    sections: [
      {
        heading: "What a Data safety mismatch actually means",
        body: [
          "A Data safety mismatch means your declaration contradicts observed behavior. Google compares your form against what your app and every bundled SDK collect and share, and against your privacy policy. Analytics, crash reporting, ads, payments, and authentication SDKs all collect something. If your form says \"no data collected\" while Firebase Analytics sends app activity off the device, that is a mismatch — and it is one of the most common Play rejection reasons developers hit."
        ]
      },
      {
        heading: "Step 1: List every SDK in the build",
        body: [
          "Do not work from memory. List dependencies from Gradle, pubspec.lock, or package.json native plugins, then open the merged release manifest to see SDKs and permissions plugins pulled in transitively. Typical collectors: Firebase Analytics/Crashlytics, AdMob and mediation adapters, Sentry, RevenueCat, social login SDKs, attribution SDKs."
        ]
      },
      {
        heading: "Step 2: Check what each SDK collects",
        body: [
          "For each SDK, read the vendor's Data safety guidance in the Google Play SDK Index. Note three things per SDK: data types collected (for example device IDs, app interactions, crash logs), whether data is shared with third parties, and security practices (encryption in transit, deletion support). SDKs count as your app — \"my library did it\" is not a defense."
        ]
      },
      {
        heading: "Step 3: Answer the form from the list",
        body: [
          "In Play Console → App content → Data safety, declare collection and sharing per data type, the purpose (analytics, app functionality, advertising), and whether collection is optional. Even apps that collect nothing must complete the form; only internal-testing-only apps are exempt."
        ]
      },
      {
        heading: "Step 4: Make the privacy policy say the same thing",
        body: [
          "Your privacy policy must name the same data, purposes, and third parties, plus how users request deletion and contact you. If the form says you share device IDs for advertising and the policy says you share nothing, one of them is wrong — fix the inconsistency before a reviewer flags it."
        ]
      },
      {
        heading: "Step 5: Remove what you do not need",
        body: [
          "Every SDK you remove is a declaration you no longer owe. Drop unused analytics, duplicate crash reporters, and ad adapters you never enabled. Fewer collectors means a simpler form and fewer mismatches next release."
        ]
      },
      {
        heading: "Step 6: Re-check on every release",
        body: [
          "Adding one library can change your answers. Make \"Data safety review\" a release checklist item next to version bump and changelog, and re-run it whenever dependencies change."
        ]
      },
      {
        heading: "Common mismatch patterns",
        body: [],
        bullets: [
          "\"No data collected\" + AdMob: advertising ID collection and sharing must be declared.",
          "Crash logs forgotten: Crashlytics/Sentry collect crash logs and device info.",
          "Auth SDK data: email address and user IDs from sign-in must be declared.",
          "Location from a plugin: a maps or printer plugin merged a location permission; either remove it or declare location honestly."
        ]
      },
      {
        heading: "Verify before you submit",
        body: [
          "Install the release build, use it like a reviewer, and watch what leaves the device. Then scan the APK for the SDKs, permissions, and endpoints actually inside it — a free scan for 1 app or website at CheckMyAPK (https://checkmyapk.com) helps you review the merged picture in your browser, so your form describes the app you shipped, not the app you remember building."
        ]
      }
    ],
    codeDiff: {
      filename: "android/app/build.gradle",
      language: "groovy",
      before: "dependencies {\n    implementation 'com.google.firebase:firebase-analytics'\n    implementation 'com.google.android.gms:play-services-ads' // unused\n}",
      after: "dependencies {\n    implementation 'com.google.firebase:firebase-analytics' // declared: app activity, device IDs\n    // removed unused ads SDK: no advertising ID to declare\n}",
      verifyCommand: "./gradlew :app:dependencies --configuration releaseRuntimeClasspath"
    },
    faqs: [
      {
        q: "Do I need the Data safety form if I collect no data?",
        a: "Yes. Every app on Google Play needs a completed form, including closed and open testing tracks."
      },
      {
        q: "Are SDKs really my responsibility?",
        a: "Yes. Google treats bundled SDK behavior as your app's behavior."
      },
      {
        q: "How often should I update the form?",
        a: "Whenever you add, remove, or upgrade an SDK that collects data — treat it as part of the release, not an annual chore."
      }
    ]
  },
  {
    slug: "target-api-level-36-google-play-requirement",
    title: "Target API Level 36 Requirement: How to Update Your App for Google Play",
    metaTitle: "Target API Level 36 Google Play Requirement | CheckMyAPK",
    metaDescription: "Google Play requires target API 36 (Android 16) for new apps and updates. Check targetSdk in native, Flutter, React Native, and Expo, and fix upload blocks.",
    category: "Play Store Compliance",
    owaspRef: "MASVS-PLATFORM-1",
    publishedAt: "2026-12-24",
    readTime: "6 min read",
    keywords: [
      "target api level 36 google play requirement",
      "android 16 targetSdk 36",
      "play console target api upload block",
      "flutter target sdk 36",
      "expo android 16 target api"
    ],
    excerpt: "Since 31 August 2026, new apps and updates must target Android 16 (API 36), with lower minimums for Wear OS, Automotive, TV, and XR. Check the uploaded artifact, not just your config.",
    summaryPoints: [
      "Phone and tablet apps: target API 36 since 31 August 2026; the extension window closed 1 November 2026.",
      "Wear OS and Automotive need API 35; TV and XR need API 34.",
      "Bump compileSdk with targetSdk, test Android 16 behavior changes, and verify the AAB you actually upload."
    ],
    sections: [
      {
        heading: "The requirement, in one line",
        body: [
          "Since 31 August 2026, new apps and app updates on Google Play must target Android 16 (API level 36) or higher. Wear OS and Android Automotive apps must target API 35 or higher; Android TV and XR apps API 34 or higher. The optional extension window closed on 1 November 2026. If your uploaded AAB targets API 35 or lower, Play Console blocks the release — this is an upload block, not a review opinion."
        ]
      },
      {
        heading: "Check the artifact, not just the config",
        body: [
          "The classic mistake: bump targetSdkVersion in the project, then upload an older signed bundle. Play Console's release page shows the target SDK it detected in the uploaded artifact. Trust that number. Locally, bundletool can print the manifest of the exact AAB you are about to upload."
        ]
      },
      {
        heading: "Native Android (Kotlin/Java)",
        body: [
          "In android/app/build.gradle (or build.gradle.kts):",
          "android {     compileSdk 36     defaultConfig {         targetSdk 36     } }",
          "Then work through Android 16 behavior changes: edge-to-edge display insets, predictive back callbacks, permission and background limits. Test on an Android 16 device or emulator, not only your daily phone."
        ]
      },
      {
        heading: "Flutter",
        body: [
          "Check android/app/build.gradle — many templates read flutter.targetSdkVersion from the Flutter SDK. Upgrade Flutter to a version whose default target is 36, or set the value explicitly. Then rebuild the AAB; a hot restart does not change the manifest."
        ]
      },
      {
        heading: "React Native and Expo",
        body: [
          "Check android/build.gradle for targetSdkVersion in buildscript.ext, or android/variables.gradle in Capacitor projects. For Expo, upgrade the Expo SDK to a release targeting API 36 and regenerate native projects if you use prebuild. Old React Native versions often cannot target the newest API without an upgrade — plan this yearly, every August."
        ]
      },
      {
        heading: "After the bump: test what changed",
        body: [],
        bullets: [
          "Edge-to-edge: content hiding under status/navigation bars.",
          "Predictive back: custom back handling behaving differently.",
          "Permissions: photo picker and notification flows.",
          "Background work: jobs and alarms under new limits.",
          "Login, payments, and account deletion on a clean install."
        ]
      },
      {
        heading: "Older apps and visibility",
        body: [
          "Existing apps that are not updated must target at least API 35 to stay available to new users on newer Android versions; apps that fall further behind can stop appearing to those users. Even if you are not shipping features, an annual target API update keeps your listing discoverable and your update path open."
        ]
      },
      {
        heading: "Verify the final build",
        body: [
          "Before uploading, confirm the AAB's target SDK, then scan the release build for the problems a target bump can expose — new exported-component rules, cleartext endpoints, leaked keys. A free scan for 1 app or website at CheckMyAPK (https://checkmyapk.com) checks the exact file you ship and shows findings in your browser."
        ]
      }
    ],
    codeDiff: {
      filename: "android/app/build.gradle",
      language: "groovy",
      before: "android {\n    compileSdk 35\n    defaultConfig {\n        targetSdk 35\n    }\n}",
      after: "android {\n    compileSdk 36\n    defaultConfig {\n        targetSdk 36\n    }\n}",
      verifyCommand: "bundletool dump manifest --bundle=app-release.aab | grep -i targetSdkVersion"
    },
    faqs: [
      {
        q: "What target API level does Google Play require now?",
        a: "API 36 (Android 16) for new apps and updates since 31 August 2026, with lower minimums for Wear OS/Automotive (35) and TV/XR (34)."
      },
      {
        q: "I changed targetSdk but Play still blocks me. Why?",
        a: "You probably uploaded an older bundle. Check the target SDK shown on the Play Console release page for that artifact."
      },
      {
        q: "Does compileSdk need to change too?",
        a: "Yes — set compileSdk 36 alongside targetSdk 36 so you can use current APIs and lint checks."
      }
    ]
  },
  {
    slug: "google-play-sensitive-permissions-rejected",
    title: "App Permissions That Get You Rejected: SMS, Background Location, All Files Access",
    metaTitle: "Google Play Sensitive Permissions Rejected | CheckMyAPK",
    metaDescription: "SMS, background location, all-files access, and broad media access trigger Play declarations. Audit your merged manifest and remove what you cannot justify.",
    category: "Play Store Compliance",
    owaspRef: "MASVS-PLATFORM-1",
    publishedAt: "2026-12-24",
    readTime: "6 min read",
    keywords: [
      "google play sensitive permissions declaration rejected",
      "background location declaration play console",
      "manage external storage rejected",
      "query all packages declaration",
      "merged manifest permissions audit"
    ],
    excerpt: "Restricted permissions need a declaration tied to a core feature — and plugins merge permissions you never asked for. Audit the merged release manifest and remove or narrow everything you cannot justify.",
    summaryPoints: [
      "SMS/call log, background location, all-files access, broad media access, and QUERY_ALL_PACKAGES each have a policy gate.",
      "Reviewers judge the merged manifest, including permissions plugins pulled in.",
      "Remove with tools:node=\"remove\", use narrower APIs, and declare honestly what remains."
    ],
    sections: [
      {
        heading: "Why permissions cause rejections",
        body: [
          "Some permissions are restricted because they expose sensitive user data. Google Play requires a declaration explaining the core feature that needs them, and refuses most apps that cannot justify them. The trap: plugins merge permissions into your release manifest that you never requested. A printer plugin can bring location; an ads adapter can bring broad storage. Reviewers judge the merged manifest, not your intentions."
        ]
      },
      {
        heading: "The restricted list to check first",
        body: [],
        bullets: [
          "SMS and Call Log — only for core SMS/call functionality, with declaration.",
          "Background location — needs prominent disclosure, consent, declaration, and often a video demo.",
          "All files access (MANAGE_EXTERNAL_STORAGE) — usually refused unless file management is the core feature.",
          "Broad photo/video access — use the photo picker instead.",
          "QUERY_ALL_PACKAGES — only for apps that genuinely need package visibility.",
          "Exact alarms, accessibility, device admin — each has its own policy gate."
        ]
      },
      {
        heading: "Step 1: Open the merged manifest",
        body: [
          "In Android Studio, open your app manifest and switch to the Merged Manifest tab for the release variant. List every permission and which library contributed it. If you cannot explain a permission in one sentence tied to a user-visible feature, it is a rejection risk."
        ]
      },
      {
        heading: "Step 2: Remove or narrow",
        body: [],
        bullets: [
          "Remove unused permissions with tools:node=\"remove\" in your manifest when a library forces them in.",
          "Cap legacy permissions with android:maxSdkVersion where newer Android versions do not need them (for example legacy Bluetooth).",
          "Replace broad access with narrow APIs: photo picker for images, approximate location for city-level features, foreground-only location instead of background, scoped storage instead of all-files access."
        ]
      },
      {
        heading: "Step 3: Declare honestly what remains",
        body: [
          "For each restricted permission you keep, complete the Play Console declaration: the core feature, why narrower alternatives do not work, and a video demo showing the feature in use. Vague declarations (\"for better experience\") are refused; specific ones (\"background location tracks delivery riders during active shifts, shown in the video\") are far more likely to pass."
        ]
      },
      {
        heading: "Step 4: Match Data safety and privacy policy",
        body: [
          "Permissions imply data. If you hold background location, your Data safety form and privacy policy must declare location collection and sharing consistently. A permission your form does not mention is a mismatch rejection waiting to happen."
        ]
      },
      {
        heading: "Step 5: Ask at the right moment",
        body: [
          "Request sensitive permissions in context, after a short in-app explanation, not on first launch. Reviewers and users both punish permission walls — and uninstalls follow."
        ]
      },
      {
        heading: "Verify the shipped file",
        body: [
          "Your source manifest is not what reviewers see; the merged release manifest is. Scan the release APK with a free scan for 1 app or website at CheckMyAPK (https://checkmyapk.com) to review the permissions, exported components, and SDKs inside the file you upload, then remove anything you cannot justify before Play asks."
        ]
      }
    ],
    codeDiff: {
      filename: "android/app/src/main/AndroidManifest.xml",
      language: "xml",
      before: "<!-- merged in by a plugin, never requested -->\n<uses-permission android:name=\"android.permission.MANAGE_EXTERNAL_STORAGE\" />",
      after: "<uses-permission android:name=\"android.permission.MANAGE_EXTERNAL_STORAGE\"\n    tools:node=\"remove\" />",
      verifyCommand: "./gradlew :app:processReleaseMainManifest && grep -i MANAGE_EXTERNAL_STORAGE app/build/intermediates/merged_manifest/release/AndroidManifest.xml || echo removed"
    },
    faqs: [
      {
        q: "My plugin added a permission I do not use. Am I responsible?",
        a: "Yes. The merged manifest is your app. Remove it with tools:node=\"remove\" or drop the plugin."
      },
      {
        q: "Do I always need a video demo for background location?",
        a: "Play commonly asks for one. Record the core feature using background location and keep the declaration specific."
      },
      {
        q: "Is approximate location easier to get approved?",
        a: "Yes. If your feature works with approximate or foreground-only location, use it and skip the background declaration entirely."
      }
    ]
  },
  {
    slug: "google-play-account-deletion-requirement",
    title: "Account Deletion Requirement on Google Play: In-App + Web Link Setup",
    metaTitle: "Google Play Account Deletion Requirement | CheckMyAPK",
    metaDescription: "Apps with accounts need in-app account deletion and a web deletion link on Google Play. Set up real server-side deletion, not just logout.",
    category: "Play Store Compliance",
    owaspRef: "MASVS-PRIVACY-1",
    publishedAt: "2026-12-24",
    readTime: "5 min read",
    keywords: [
      "google play account deletion requirement",
      "in-app account deletion android",
      "web account deletion link play console",
      "delete account data safety",
      "account deletion policy google play"
    ],
    excerpt: "If users can create an account, Google Play requires deletion inside the app and through a web page — and both paths must actually delete server-side data, not just sign the user out.",
    summaryPoints: [
      "Two paths are required: in-app deletion and a public web deletion page, without reinstalling.",
      "Deletion must remove server-side profile, content, and tokens; disclose any legally retained data and period.",
      "Keep the Data safety form, privacy policy, and deletion page telling one story."
    ],
    sections: [
      {
        heading: "The rule",
        body: [
          "If your app lets users create an account, Google Play requires two deletion paths: inside the app, and through a web page where users can request deletion without reinstalling. Both must actually delete the account and associated user data. A \"delete\" button that only signs the user out, or a web form nobody reads, fails review."
        ]
      },
      {
        heading: "In-app deletion that passes",
        body: [
          "Test it with a fresh account on the release build, the way a reviewer will."
        ],
        bullets: [
          "Put Delete account in settings, findable without support tickets.",
          "Confirm with password or re-authentication for sensitive accounts.",
          "Delete server-side data: profile, content, tokens, and third-party linkages. Define what you must retain by law (for example transaction records) and say so plainly.",
          "Sign the user out everywhere and invalidate refresh tokens.",
          "Show a clear completion state — not an error, not a silent logout."
        ]
      },
      {
        heading: "The web deletion page",
        body: [
          "Publish a simple page on your own domain where a user can request deletion: app name, developer name, steps to delete in-app, and a form or email route for web requests, including what data is deleted, what is kept, and the retention period. Add this URL in Play Console under App content → Data safety / account deletion. The page must load publicly (HTTP 200) — a login wall in front of the deletion page defeats its purpose."
        ]
      },
      {
        heading: "Match Data safety and privacy policy",
        body: [
          "Your Data safety form asks whether users can request deletion; answer yes only when both paths work. Your privacy policy must describe the same process. Three documents, one story."
        ]
      },
      {
        heading: "Reviewer access",
        body: [
          "Provide a working test account under App access so the reviewer can reach settings and see the delete flow. If deletion requires email confirmation, say so in the instructions and make sure the test account's inbox is reachable or the flow completes in-app."
        ]
      },
      {
        heading: "Common failures",
        body: [],
        bullets: [
          "Delete button hidden behind support chat.",
          "Deletion only clears local storage; server account survives.",
          "Web link points to a generic contact page with no deletion steps.",
          "Deletion works, but the Data safety form says it does not (or the reverse).",
          "Social-login accounts cannot delete because the flow assumes a password."
        ]
      },
      {
        heading: "Ship it safely",
        body: [
          "Account deletion touches auth, storage, and backups — exactly the places security bugs hide. After wiring the flow, run a free scan for 1 app or website at CheckMyAPK (https://checkmyapk.com) on your release APK to review common security findings, and check your website's security headers, before reviewers and users test deletion for real."
        ]
      }
    ],
    codeDiff: {
      filename: "app/settings/delete-account.tsx",
      language: "tsx",
      before: "async function onDelete() {\n  await signOut(); // account and server data still exist\n}",
      after: "async function onDelete(password: string) {\n  await reauthenticate(password);\n  await api.delete('/account'); // server deletes profile, content, tokens\n  await signOutEverywhere();\n}",
      verifyCommand: "curl -I https://your-domain.example/delete-account"
    },
    faqs: [
      {
        q: "Does every app need account deletion?",
        a: "Only apps that let users create accounts. No accounts, no deletion requirement — but your Data safety form must still be accurate."
      },
      {
        q: "Can deletion take a few days?",
        a: "A short, stated processing period is acceptable if the request path works and data is actually deleted. Say the period on the web page."
      },
      {
        q: "What about data I must keep legally?",
        a: "Keep only what the law requires, for the stated period, and disclose it in the policy and deletion page."
      }
    ]
  },
  {
    slug: "version-code-already-used-google-play-fix",
    title: "Version Code Already Used / AAB Upload Errors on Google Play: How to Fix",
    metaTitle: "Version Code Already Used: Google Play Fix | CheckMyAPK",
    metaDescription: "Version code already used or AAB upload errors blocking your release? Fix versionCode, signing, target API, and bundle errors step by step.",
    category: "Play Store Compliance",
    owaspRef: "MASVS-CODE-1",
    publishedAt: "2026-12-24",
    readTime: "6 min read",
    keywords: [
      "version code already used google play fix",
      "aab upload errors google play",
      "increase versioncode flutter react native",
      "wrong signing key play console",
      "android app bundle upload error"
    ],
    excerpt: "Once a version code is used in any Play track it can never be reused, even after discarding the release. Bump it, rebuild, and verify the new AAB — plus fixes for signing, target API, and 64-bit errors.",
    summaryPoints: [
      "versionCode must increase for every upload; versionName is only the user-visible string.",
      "Changing config without rebuilding changes nothing — upload the fresh AAB and check Play Console's detected version code.",
      "Sign with the registered upload key, target API 36, and ship 64-bit native libraries."
    ],
    sections: [
      {
        heading: "What \"version code already used\" means",
        body: [
          "Google Play identifies every uploaded bundle by its integer versionCode. Once a version code has been used in any track — production, closed, open, or internal — it can never be reused, even if you discard the release. The fix is simple: increase the version code, rebuild, and upload the new AAB. The mistakes are in *where* you change it and whether the rebuilt file actually carries the new number."
        ]
      },
      {
        heading: "Step 1: Increase versionCode (and versionName)",
        body: [
          "Native Android, android/app/build.gradle:",
          "defaultConfig {     versionCode 42        // must be higher than every previous upload     versionName \"1.4.2\"   // user-visible, free format }",
          "Flutter, pubspec.yaml: version: 1.4.2+42 — the number after + is the version code. React Native: versionCode in android/app/build.gradle. Expo: android.versionCode in app.json, or let EAS auto-increment with autoIncrement: true in your build profile."
        ]
      },
      {
        heading: "Step 2: Rebuild the AAB, upload the new file",
        body: [
          "Changing config without rebuilding changes nothing. Build a fresh release AAB, confirm the file timestamp, and upload that file. Play Console shows the version code it detected before you roll out — check it matches your bump."
        ]
      },
      {
        heading: "Other AAB upload errors and fixes",
        body: [
          "\"Your APK or Android App Bundle is signed with the wrong key.\" You signed with a different upload key than the one registered. Sign with the original upload key, or request an upload key reset in Play Console if it is lost. With Play App Signing, Google holds the distribution key; you must still sign uploads with your registered upload key.",
          "\"Target API level too low.\" New apps and updates must target API 36 (Android 16) since 31 August 2026. Bump compileSdk and targetSdk, test behavior changes, rebuild.",
          "\"Bundle contains code or resources that could be optimized / native code not 64-bit.\" Ship 64-bit native libraries (arm64-v8a) alongside any 32-bit ones. Update old native dependencies that only ship armeabi-v7a.",
          "\"Upload a signed bundle\" / debug-signed AAB. Release builds must be signed with your upload key, not the debug keystore. Check signingConfig in the release build type.",
          "\"Version code X has already been used\" after a discard. Discarding a draft does not free the version code. Bump again — version codes are cheap, use them freely. Many teams use date-based codes (for example 2026122401) to never collide.",
          "App bundle too large / split errors. Use Play Asset Delivery for large assets, remove unused resources with shrinkResources, and check for duplicated native libraries from plugins."
        ]
      },
      {
        heading: "A release routine that prevents upload errors",
        body: [],
        bullets: [
          "Bump versionCode + versionName; commit the bump.",
          "Build release AAB; verify signing and target SDK in the artifact.",
          "Upload to internal track first; read Play Console's detected version code and target API.",
          "Promote the same artifact — never rebuild between tracks.",
          "Keep upload keystore backed up offline; losing it means a reset request and delay."
        ]
      },
      {
        heading: "Verify before you upload",
        body: [
          "Upload errors waste review cycles, but silent problems — leaked API keys, debuggable flags, excess permissions — waste users. Scan the exact AAB/APK you are about to ship at CheckMyAPK (https://checkmyapk.com): a free scan covers 1 app or website, with findings in your browser, so you can fix criticals before Play or an attacker finds them."
        ]
      }
    ],
    codeDiff: {
      filename: "android/app/build.gradle",
      language: "groovy",
      before: "defaultConfig {\n    versionCode 41 // already used in closed testing\n    versionName \"1.4.1\"\n}",
      after: "defaultConfig {\n    versionCode 42 // higher than every previous upload\n    versionName \"1.4.2\"\n}",
      verifyCommand: "./gradlew :app:bundleRelease && bundletool dump manifest --bundle=app/build/outputs/bundle/release/app-release.aab | grep -i versionCode"
    },
    faqs: [
      {
        q: "Can I reuse a version code if I delete the release?",
        a: "No. Once used in any track, a version code is burned forever. Increment and rebuild."
      },
      {
        q: "What is the difference between versionCode and versionName?",
        a: "versionCode is the integer Play uses to order releases; versionName is the string users see. Only versionCode must increase."
      },
      {
        q: "How do I avoid collisions across my team?",
        a: "Auto-increment in CI or EAS, or use date-based version codes. Never hand-edit from memory on release day."
      }
    ]
  }
];
