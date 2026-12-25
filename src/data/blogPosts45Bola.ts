import type { BlogPost } from './blogPostsApk';

export const BOLA45_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "android-root-detection-app-security",
    "title": "Root Detection in Android Apps: Checks, Limits, and False Positives",
    "metaTitle": "Android Root Detection: Checks, Limits & False Positives | CheckMyApk",
    "metaDescription": "Learn how Android root detection works, common checks, false positives, and honest limits. Scan your APK free on CheckMyApk to review security signals.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "android root detection"
    ],
    "excerpt": "Root detection can raise the cost of tampering, but it is not bypass-proof. Here are the common checks, where they fail, and how to avoid blocking genuine users.",
    "summaryPoints": [
      "Root detection combines several weak signals; no single check proves a device is rooted.",
      "Determined attackers can hide root with tools like Magisk denylists and hooking frameworks, so treat detection as risk scoring, not a wall.",
      "False positives on custom ROMs and older devices can lock out real customers — warn or step up verification instead of always hard-blocking."
    ],
    "sections": [
      {
        "heading": "What root actually changes",
        "body": [
          "On a normal Android phone, every app runs in its own sandbox. Your app can read its own private files, but it cannot read another app's private storage, inspect another app's memory, or change system behaviour. Rooting removes that boundary. A rooted device gives some process superuser (su) access, which means code outside your app can read your app's files, hook your functions while they run, modify your network traffic, or fake the answers your security checks receive.",
          "That is why banking, payment, DRM, and enterprise apps care about root. The risk is not that every rooted user is a criminal — many people root for customisation, backups, or to keep an old phone usable. The risk is that on a rooted device, your app can no longer trust its own environment. Secrets stored on the device, client-side checks, and even what the user sees on screen can be manipulated by something with higher privilege than your app."
        ]
      },
      {
        "heading": "The common checks, and what each one really proves",
        "body": [
          "Most root-detection code you will find online is a bundle of small heuristics. Each one is a signal, not proof:",
          "A typical Kotlin implementation looks like this:",
          "Notice the design: a score, not a yes/no verdict. That framing matters for everything that follows."
        ],
        "bullets": [
          "Build tags: Checking whether Build.TAGS contains test-keys suggests the system image was signed with test keys, which is common on custom ROMs. It does not prove root access exists.",
          "Known files: Looking for su binaries or root-management apps in paths such as /system/xbin/su, /sbin/su, or packages like Magisk's app. Modern root solutions are often systemless, so these files may not exist at all.",
          "Writable system paths: Testing whether directories that should be read-only, such as /system, are mounted read-write.",
          "Dangerous properties: Reading system properties such as ro.debuggable or ro.secure. A debuggable build is a warning sign, but it is also normal on developer devices and emulators.",
          "Executing su: Trying to run a command through su and seeing whether it succeeds. This can trigger a permission prompt for the user, which is a poor experience, and root managers can simply deny your app while allowing others."
        ]
      },
      {
        "heading": "Why detection is bypassable — honestly",
        "body": [
          "Any check that runs inside your app runs on a device the attacker may fully control. Tools such as Magisk's denylist (formerly MagiskHide) can hide root from selected apps. Hooking frameworks such as Frida or Xposed modules can intercept the exact functions your checks call — File.exists(), property reads, package queries — and return clean answers. An attacker who can patch your APK can simply remove the check entirely, which is why root detection must be paired with app-integrity and signature verification on the server side.",
          "Google's Play Integrity API is the platform-supported way to get a stronger signal: your server receives a signed verdict about whether the app binary is genuine and whether the device meets basic or strong integrity. Even that is not a guarantee — verdicts can be unavailable on some devices, and strong integrity depends on hardware-backed attestation that older phones lack. It raises the bar considerably compared with home-grown file checks, but no client-side or attestation signal makes an app \"hack-proof,\" and any vendor claiming otherwise should be treated with suspicion."
        ]
      },
      {
        "heading": "False positives: the cost nobody budgets for",
        "body": [
          "Aggressive root checks regularly block innocent users:",
          "If your app hard-blocks on one weak signal, your support inbox fills with one-star reviews from people who did nothing wrong. A safer pattern is graduated response: allow normal use, but require extra verification (re-authentication, biometric confirmation, lower transaction limits) when risk signals are present. Reserve hard blocks for genuinely high-risk actions, and always show a clear message explaining what happened and how the user can get help."
        ],
        "bullets": [
          "Phones running legitimate custom ROMs (for example, privacy-focused builds) may carry test-keys or unusual properties without giving apps root access.",
          "Some manufacturers ship devices with odd build properties or leftover engineering settings.",
          "Users who bought a second-hand phone may not even know it was modified.",
          "Developers and QA testers on debuggable builds get flagged by the same rules meant for attackers."
        ]
      },
      {
        "heading": "A practical approach",
        "body": [
          "Combine signals instead of trusting one. Prefer Play Integrity verdicts verified on your server over purely local checks, because local answers can be faked by the same root access you are trying to detect. Keep secrets and authorisation decisions on the server; never let \"device looks clean\" be the only thing protecting money movement or account recovery. Log detection outcomes (without collecting unnecessary personal data) so you can measure false-positive rates before tightening rules. And re-test after every release — root-hiding tools evolve, and checks that worked last year quietly stop working.",
          "Finally, scan your own APK before release. A security scan can surface debuggable flags, exposed components, weak storage, and other issues that make root-based attacks easier — the environment checks are only one layer.",
          "Try it free: Scan 1 app or website free on checkmyapk.com and review your APK's security signals before your users — or attackers — find them first."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import android.os.Build\nimport java.io.File\n\nobject RootSignals {\n    fun hasTestKeys(): Boolean =\n        Build.TAGS?.contains(\"test-keys\") == true\n\n    fun hasSuBinary(): Boolean {\n        val paths = listOf(\n            \"/system/bin/su\", \"/system/xbin/su\",\n            \"/sbin/su\", \"/su/bin/su\", \"/data/local/xbin/su\"\n        )\n        return paths.any { File(it).exists() }\n    }\n\n    fun score(): Int {\n        var score = 0\n        if (hasTestKeys()) score += 1\n        if (hasSuBinary()) score += 2\n        return score\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Can root detection be bypassed?",
        "a": "Yes. Root-hiding tools, hooking frameworks, and APK patching can defeat local checks. Detection raises the effort required; it does not make an app bypass-proof. Server-side verification and Play Integrity verdicts are stronger layers."
      },
      {
        "q": "2. Should I block rooted users completely?",
        "a": "Only if your risk model truly requires it, such as certain banking or DRM use cases. For most apps, a graduated response — warnings, extra verification, limited features — protects you without punishing legitimate users on custom ROMs."
      },
      {
        "q": "3. Is Play Integrity enough on its own?",
        "a": "It is the strongest mainstream signal available, but verdicts can be missing or weaker on older devices, and it says nothing about vulnerabilities inside your own code. Use it as one layer alongside secure storage, network security, and regular APK scanning. ---"
      }
    ]
  },
  {
    "slug": "android-emulator-detection-fraud-prevention",
    "title": "Emulator Detection for Fraud and Abuse Prevention in Android Apps",
    "metaTitle": "Android Emulator Detection for Fraud Prevention | CheckMyApk",
    "metaDescription": "Emulator detection helps reduce fraud and abuse in Android apps. Learn reliable signals, false positives, and limits, then scan your APK free today.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "android emulator detection"
    ],
    "excerpt": "Emulators let fraudsters create accounts and farm rewards at scale. Learn which emulator signals actually help, where they misfire, and why they belong in a risk score — not a hard block.",
    "summaryPoints": [
      "Emulators are a favourite tool for fake signups, referral farming, and automated abuse because they are cheap and scriptable.",
      "Build properties, missing sensors, and telephony gaps are useful signals, but each one can be spoofed or misfire on real devices.",
      "Combine emulator signals with server-side rate limits, Play Integrity, and behaviour analysis instead of blocking on a single check."
    ],
    "sections": [
      {
        "heading": "Why fraud teams care about emulators",
        "body": [
          "An Android emulator is a legitimate developer tool. It is also the cheapest way to run hundreds of \"phones\" from one computer. For attackers, that scale is the point: mass account creation, referral and signup-bonus farming, fake reviews, ad-click fraud, credential stuffing, and automated scraping of your app's API all become far easier when each fake user costs almost nothing and can be scripted end to end.",
          "If your app gives away anything valuable at signup — credits, trials, coupons, cashback — emulator traffic is often where the abuse starts. The goal of emulator detection is not to punish developers testing your app. It is to spot automation-scale abuse early enough to slow it down, add friction, or deny the reward, ideally before real money leaves your business."
        ]
      },
      {
        "heading": "The signals developers usually check",
        "body": [
          "Classic emulator detection reads device properties that emulators historically set to obvious values:",
          "Other common signals include:"
        ],
        "bullets": [
          "Missing or fake sensors: Real phones have accelerometers, gyroscopes, and magnetometers that produce noisy, constantly changing readings. Emulators may report no sensors, or perfectly static values.",
          "Telephony gaps: No SIM, no carrier name, generic device identifiers, or an inability to receive SMS — though plenty of real tablets share these traits.",
          "Emulator files and services: QEMU-related files, pipes, or properties such as ro.kernel.qemu.",
          "Battery and hardware oddities: A battery that never drains, no Bluetooth, or a camera that returns synthetic images.",
          "Play Integrity verdicts: Google's attestation can indicate whether the app is running on a genuine, certified device — a much stronger signal than local property checks, verified on your server."
        ]
      },
      {
        "heading": "The honest limits",
        "body": [
          "Every local signal above can be spoofed. Modern emulators and cloud device farms let operators set realistic model names, fingerprints, sensor noise, GPS locations, and even pass many integrity checks. Anti-detect setups exist precisely because property checks are easy to fake. Conversely, real users can look like emulators: Chromebooks running Android apps, tablets without telephony, budget phones with limited sensors, and users on custom ROMs can all trip naive rules.",
          "So emulator detection, like root detection, is a risk signal — not proof of fraud. Treating it as proof creates two failures at once: sophisticated attackers walk through, and genuine users on unusual hardware get blocked. Any tool or tutorial promising 100% emulator detection is overselling; the realistic goal is raising the attacker's cost per fake account until the abuse stops being profitable."
        ]
      },
      {
        "heading": "Where detection actually pays off",
        "body": [
          "The strongest setups combine several layers, most of them server-side:",
          "Also remember the legitimate cases: your own QA team, accessibility testers, and enterprise customers running managed environments may use emulators openly. Give support a way to review and whitelist mistaken blocks, and write the user-facing message so an honest person understands what to do next.",
          "One more practical point: keep your detection rules updateable from the server where possible. Emulator images, cloud farms, and spoofing tools change faster than your release cycle, and a rule hardcoded into an old APK version will keep misfiring — or keep being bypassed — long after you have learned better. Version your signals, review their hit rates monthly, and retire checks that no longer separate fraud from genuine users."
        ],
        "bullets": [
          "Risk scoring, not binary blocks. Add emulator signals to a score alongside IP reputation, signup velocity, device fingerprint reuse, and behaviour (how fast forms are completed, whether touch patterns look human).",
          "Friction at the valuable moment. Let people browse freely, but require phone verification, a waiting period, or manual review before a signup bonus or payout is released to a suspicious device.",
          "Rate limits and uniqueness checks. One reward per device, per payment instrument, or per verified identity is often worth more than any emulator check.",
          "Play Integrity on the server. Verify the signed verdict server-side for high-value actions; do not trust a boolean your app sends about itself.",
          "Measure before you enforce. Log signals in shadow mode first. If 8% of your genuine users score as \"emulators,\" your rules — not your users — are the problem."
        ]
      },
      {
        "heading": "Scan before you ship",
        "body": [
          "Emulator checks protect your business logic, but they do nothing for weaknesses inside the APK itself — hardcoded API keys, insecure storage, or exposed endpoints that let attackers skip your app entirely and call your backend directly. Reviewing those issues before release is just as important as spotting fake devices.",
          "Try it free: Scan 1 app or website free on checkmyapk.com and check your APK for security weaknesses that fraudsters could exploit alongside emulators."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import android.os.Build\n\nfun emulatorScore(): Int {\n    var score = 0\n    val fingerprint = Build.FINGERPRINT.lowercase()\n    val model = Build.MODEL.lowercase()\n    val manufacturer = Build.MANUFACTURER.lowercase()\n    val hardware = Build.HARDWARE.lowercase()\n    val product = Build.PRODUCT.lowercase()\n\n    if (fingerprint.startsWith(\"generic\") ||\n        fingerprint.contains(\"emulator\")) score++\n    if (model.contains(\"emulator\") ||\n        model.contains(\"android sdk built for\")) score++\n    if (manufacturer.contains(\"genymotion\")) score++\n    if (hardware.contains(\"goldfish\") ||\n        hardware.contains(\"ranchu\")) score++ // QEMU-based images\n    if (product.contains(\"sdk\") ||\n        product.contains(\"emulator\")) score++\n    return score\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Can emulator detection be bypassed?",
        "a": "Yes. Device properties can be spoofed, and cloud device farms use real hardware. Detection works best as one signal in a server-side risk score with rate limits and identity checks, not as a standalone guarantee."
      },
      {
        "q": "2. Will emulator checks block real users?",
        "a": "They can. Chromebooks, tablets without SIMs, and some budget or custom-ROM devices share emulator-like traits. Use graduated friction — extra verification instead of instant bans — and measure false positives before enforcing."
      },
      {
        "q": "3. Is Play Integrity better than checking Build properties?",
        "a": "Generally yes, because the verdict is signed by Google and verified on your server, making it harder to fake than local values. It still is not absolute proof, so combine it with behaviour and velocity signals. ---"
      }
    ]
  },
  {
    "slug": "android-flag-secure-screenshot-blocking",
    "title": "FLAG_SECURE in Android: Blocking Screenshots and Screen Recording — When to Use It, When Not To",
    "metaTitle": "FLAG_SECURE: Block Screenshots in Android Apps | CheckMyApk",
    "metaDescription": "FLAG_SECURE can block screenshots and screen recording in Android apps. Learn when to use it, when to avoid it, and its real limits before you ship.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "android flag_secure screenshot blocking"
    ],
    "excerpt": "One flag can stop screenshots, screen recording, and Recents thumbnails — but it also breaks legitimate sharing and support flows. Here is how FLAG_SECURE works and where it belongs.",
    "summaryPoints": [
      "FLAG_SECURE marks a window's contents as secure: screenshots and screen recording are blocked, and the Recents thumbnail is hidden.",
      "It fits banking, OTP, password, health, and private-document screens — not shopping, content, or support flows users legitimately capture.",
      "It does not stop a second camera pointed at the screen, rooted-device capture, or data leaking through other channels."
    ],
    "sections": [
      {
        "heading": "What FLAG_SECURE actually does",
        "body": [
          "FLAG_SECURE is a window flag from WindowManager.LayoutParams. When it is set on an activity's window, Android treats the window's surface as secure content. In practice that means three things: the user cannot take a screenshot of that screen (the system shows a \"can't take screenshot due to security policy\" message), screen-recording apps and casting capture a black screen instead of your content, and the app's thumbnail in the Recents overview is blanked so sensitive information does not linger there after the user switches apps.",
          "That last behaviour is easy to overlook and genuinely valuable. Many data leaks are not attacks at all — they are a bank balance, a medical report, or a one-time password visible in a Recents thumbnail on a phone handed to someone else."
        ]
      },
      {
        "heading": "How to enable it",
        "body": [
          "Set the flag early in onCreate(), before setContentView(), so no frame of sensitive content is ever rendered without protection:",
          "To remove it later — for example, when navigating from a secure screen to a shareable one within the same activity — call window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE). Prefer applying the flag per sensitive screen rather than app-wide, so the rest of your app keeps normal behaviour. If you use dialogs or bottom sheets showing sensitive data, remember they are separate windows; the flag on the activity does not automatically cover every popup, so apply it to those windows too where needed."
        ]
      },
      {
        "heading": "When you should use it",
        "body": [
          "FLAG_SECURE earns its place wherever a screenshot is itself a credential or a privacy breach:",
          "A good rule: if you would be upset to see that exact screen in someone else's photo gallery, protect it."
        ],
        "bullets": [
          "Banking and payment screens: balances, card numbers, transaction confirmations, UPI/payment PIN entry.",
          "Authentication secrets: OTP display, backup/recovery codes, password managers, private keys, seed phrases.",
          "Health and identity documents: medical reports, government ID views, insurance details.",
          "Private communications or enterprise data where your compliance or customer contracts require capture protection.",
          "DRM-adjacent content as a lightweight extra layer (real DRM needs proper media protection, not just this flag)."
        ]
      },
      {
        "heading": "When you should not use it",
        "body": [
          "Blocking screenshots everywhere feels secure and usually backfires:",
          "Overuse also trains users to see the security message as an annoyance rather than a meaningful signal on the screens that truly matter."
        ],
        "bullets": [
          "Shopping and content apps: Users screenshot products, prices, recipes, and articles to share or save. Blocking that kills organic sharing and frustrates customers for no security gain.",
          "Support and bug reports: \"Send us a screenshot of the error\" becomes impossible, so users photograph the screen with another phone — worse quality, same information exposed.",
          "Receipts and confirmations users legitimately keep: If people need a record, give them a proper share/export feature instead of forcing workarounds.",
          "Accessibility and testing: Some assistive and testing tools rely on screen capture. Blanket blocking can exclude users and slow your own QA."
        ]
      },
      {
        "heading": "The honest limits",
        "body": [
          "FLAG_SECURE is a platform courtesy enforced by the operating system, not a vault. It does not stop someone photographing the screen with a second phone — the classic \"analog hole.\" On a rooted device or with a modified system, capture protections can be bypassed, which is one reason high-risk apps combine it with root/integrity signals. It also does nothing about the data itself: if the same secret is stored in plain text, logged, sent over an insecure connection, or shown in a notification, blocking screenshots protects the window while the information leaks through the door. Malware with accessibility permissions may read screen content as text even when pixels are protected.",
          "So treat FLAG_SECURE as one layer: valuable, cheap to add, and worth using on the right screens — but never as proof that sensitive data is safe. Pair it with secure storage (encrypted, keystore-backed), careful logging, and server-side controls."
        ]
      },
      {
        "heading": "Before you ship",
        "body": [
          "Decide screen by screen, test that Recents thumbnails and recordings behave as expected on a real device, and make sure support has an alternative way for users to report problems on protected screens. Then review the rest of your APK's security posture, because screenshot blocking is only one item on the list.",
          "Try it free: Scan 1 app or website free on checkmyapk.com and review your APK for exposed data, weak storage, and other security issues before release."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import android.os.Bundle\nimport android.view.WindowManager\nimport androidx.appcompat.app.AppCompatActivity\n\nclass SecureActivity : AppCompatActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        window.setFlags(\n            WindowManager.LayoutParams.FLAG_SECURE,\n            WindowManager.LayoutParams.FLAG_SECURE\n        )\n        setContentView(R.layout.activity_secure)\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Does FLAG_SECURE block screen recording and casting too?",
        "a": "Yes. Protected windows appear black in screen recordings and casting, screenshots are refused, and the Recents thumbnail is hidden. It does not stop a camera pointed at the physical screen."
      },
      {
        "q": "2. Can FLAG_SECURE be bypassed?",
        "a": "On a normal, non-rooted device it is enforced by Android. Rooted or modified devices can circumvent it, so high-risk apps should combine it with integrity checks and server-side controls rather than relying on it alone."
      },
      {
        "q": "3. Should I enable FLAG_SECURE for my whole app?",
        "a": "Usually no. Apply it to genuinely sensitive screens — payments, OTPs, documents — and leave shopping, content, and support flows capturable. App-wide blocking frustrates users and breaks legitimate sharing without adding real security. ---"
      }
    ]
  },
  {
    "slug": "android-clipboard-security-sensitive-data",
    "title": "Clipboard Security in Android Apps: Sensitive Data Risks and Android 10+ Restrictions",
    "metaTitle": "Android Clipboard Security: Protect Sensitive Data | CheckMyApk",
    "metaDescription": "Clipboard data can leak passwords and OTPs. Learn Android 10+ clipboard restrictions, sensitive-data flags, and safer copy patterns for your app.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "3 min read",
    "keywords": [
      "android clipboard security"
    ],
    "excerpt": "A copied password sits on a shared clipboard other apps historically could read. Android 10+ tightened access — here is what changed and how to handle copied secrets safely.",
    "summaryPoints": [
      "The clipboard is a shared, persistent place: copied passwords, OTPs, and keys can outlive the moment and be pasted anywhere.",
      "Since Android 10, background apps cannot read the clipboard; only the focused app or the default keyboard can — but that is not complete protection.",
      "Mark sensitive clips with EXTRA_IS_SENSITIVE, auto-clear after a short time, and avoid putting secrets on the clipboard at all where possible."
    ],
    "sections": [
      {
        "heading": "Why the clipboard is a security problem",
        "body": [
          "The clipboard feels private because copying is something the user does deliberately. In reality it is a shared system buffer. Whatever your app places there — a password, a one-time code, a private key, a bank account number — stays there until something else replaces it, and the user can paste it into any app, chat, or website, sometimes by accident. Keyboard apps, clipboard-history tools, and cloud-sync features may store copies beyond the device. A secret that was protected by encryption in your storage becomes plain text the moment it is copied.",
          "Historically, the risk was worse: before Android 10, any app could read the clipboard in the background, and malicious apps did exactly that, harvesting copied passwords and cryptocurrency addresses — some even swapped copied wallet addresses for the attacker's. That history is why clipboard handling deserves deliberate design rather than being an afterthought."
        ]
      },
      {
        "heading": "What Android 10 and later changed",
        "body": [
          "Starting with Android 10 (API 29), an app can access clipboard data only if it has input focus or is the device's default input method editor (keyboard). Background apps silently reading the clipboard — the classic harvesting attack — no longer work. This was a major improvement, but read the fine print:",
          "Later versions added user-facing protections. Android 12 shows a notification when an app reads clipboard data copied from another app, making sneaky access visible. Android 13 introduced a sensitive-content flag (below) so the system can hide previews of copied secrets, and it also auto-clears clipboard history after a period. These help, but they depend on the device's Android version — much of the installed base runs older releases, so your app should not rely on the platform alone."
        ],
        "bullets": [
          "The keyboard can still see what is copied and pasted, so a malicious or overly data-hungry keyboard remains a risk users choose at system level.",
          "Any app the user pastes into receives the data, obviously — clipboard protection cannot fix a user pasting a password into a phishing site.",
          "Clipboard history and sync features on some devices and keyboards may retain entries longer than users expect.",
          "The data still persists until overwritten. A password copied in the morning may still be pasteable in the evening."
        ]
      },
      {
        "heading": "Marking sensitive clips correctly",
        "body": [
          "When you must copy sensitive data, label it. From Android 13 (API 33), ClipDescription.EXTRA_IS_SENSITIVE tells the system the clip contains sensitive content, so clipboard previews and history UIs hide it:",
          "Note what this does and does not do: it hides the preview; it does not encrypt the clip or stop the user (or their keyboard) from accessing it. It is a privacy courtesy, not a security boundary — still worth using, because shoulder-surfing a clipboard preview is a real, mundane leak."
        ]
      },
      {
        "heading": "Safer patterns for your app",
        "body": [],
        "bullets": [
          "Avoid the clipboard for secrets where you can. Offer in-app autofill, deep links, or direct handoff instead of \"copy this OTP.\" If the user never copies it, it cannot linger.",
          "Auto-clear after a short delay. If you copied a secret, schedule clearing it after 30–60 seconds — but only if the clipboard still contains your value, so you do not erase something the user copied afterwards. Password managers commonly do this; tell the user it will happen.",
          "Never auto-copy. Do not place passwords, tokens, or keys on the clipboard without an explicit user tap, and warn before copying genuinely sensitive material.",
          "Do not read the clipboard casually. Reading on every resume to \"helpfully\" detect codes or links triggers Android 12's access notification and erodes trust. Read only in direct response to a user action, such as tapping Paste.",
          "Validate what users paste. If your app accepts pasted addresses, codes, or payment details, show a clear confirmation of the destination before acting — this blunts address-swap attacks where clipboard content was altered.",
          "Keep secrets out of logs and analytics. A copied secret that also lands in a crash log defeats every clipboard precaution."
        ]
      },
      {
        "heading": "The honest bottom line",
        "body": [
          "Android 10+ restrictions closed the worst background-harvesting hole, and newer versions add visibility and preview-hiding. But the clipboard remains shared, persistent, and user-controlled by design. Any secret placed there should be treated as exposed to the device's keyboard, paste targets, and history features. Design so that copying a secret is rare, labelled, short-lived, and always the user's explicit choice — and make sure the rest of your app's data handling is equally careful.",
          "Try it free: Scan 1 app or website free on checkmyapk.com and check your APK for insecure storage, exposed data, and other weaknesses before you ship."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import android.content.ClipData\nimport android.content.ClipDescription\nimport android.content.ClipboardManager\nimport android.content.Context\nimport android.os.Build\nimport android.os.PersistableBundle\n\nfun copySensitive(context: Context, label: String, secret: String) {\n    val clipboard =\n        context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager\n    val clip = ClipData.newPlainText(label, secret)\n    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {\n        clip.description.extras = PersistableBundle().apply {\n            putBoolean(ClipDescription.EXTRA_IS_SENSITIVE, true)\n        }\n    }\n    clipboard.setPrimaryClip(clip)\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "1. Can other apps read my clipboard on modern Android?",
        "a": "Since Android 10, background apps cannot read the clipboard; only the app with input focus or the default keyboard can. The keyboard and any app the user pastes into still receive the data, so copied secrets are not fully private."
      },
      {
        "q": "2. What does EXTRA_IS_SENSITIVE do?",
        "a": "On Android 13+, it marks a clip as sensitive so the system hides it in clipboard previews and history. It does not encrypt the data or prevent pasting, so combine it with auto-clearing and minimal use of the clipboard for secrets."
      },
      {
        "q": "3. Should my app auto-clear copied passwords?",
        "a": "Yes, if your app places secrets on the clipboard, clear them after a short delay (commonly 30–60 seconds), checking first that the clipboard still holds your value. Tell users this will happen so it does not feel like a bug. ---"
      }
    ]
  },
  {
    "slug": "android-intent-injection-exported-components",
    "title": "Android Intent Injection via Exported Components: How to Validate Intents Safely",
    "metaTitle": "Android Intent Injection via Exported Components | CheckMyAPK",
    "metaDescription": "Android intent injection via exported activities, services and receivers: how attackers abuse unvalidated intents and how to validate extras safely.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "android intent injection exported components"
    ],
    "excerpt": "Any exported activity, service or receiver is a door other apps can knock on. If your code trusts the extras inside an incoming intent, another app can drive your app into screens and actions it was never meant to reach. Here is how intent injection works and how to validate safely.",
    "summaryPoints": [
      "Exported components accept intents from any app, so every extra, data URI and action must be treated as untrusted input.",
      "The classic bugs are intent redirection (forwarding a nested intent), unvalidated deep-link parameters, and privileged actions triggered without an identity check.",
      "Fix by exporting only what must be exported, protecting the rest with signature permissions, allow-listing values, and never starting a nested intent you received."
    ],
    "sections": [
      {
        "heading": "What intent injection actually is",
        "body": [
          "Android apps talk to each other with intents. When a component in your app is exported — android:exported=\"true\", or it has an intent-filter on older target SDKs — any other installed app can send it an intent, with any action, data URI and extras it likes. Intent injection is what happens when your code trusts that input: it reads a URL, an ID, a file path or even a whole nested intent from the extras and acts on it without checking who sent it or whether the values are sane.",
          "This is not a theoretical bug class. Exported activities that open arbitrary URLs in a WebView, exported services that perform account actions, and receivers that accept commands without checking the sender are found in real apps every year. The attacking app needs no permission at all in many cases, because your exported component does the privileged work on its behalf. That is the core problem: your app becomes a confused deputy, using its own permissions and logged-in session to do what the attacker asked."
        ]
      },
      {
        "heading": "The three patterns that cause most damage",
        "body": [
          "1. Intent redirection. Your activity receives an intent, extracts a nested intent from an extra such as next_intent, and calls startActivity() on it. An attacker wraps an intent for one of your *non-exported*, sensitive activities inside the extra. Because your own app starts it, Android allows it — the non-exported protection is bypassed completely. The same pattern with startService() or sendBroadcast() is equally dangerous.",
          "2. Unvalidated parameters. A deep-link activity reads user_id, amount, url or file from the intent and uses it directly: loading the URL in a WebView with JavaScript bridges enabled, opening the file path, or showing another user's data. The attacker does not need your UI; they construct the intent themselves.",
          "3. Privileged action without a sender check. An exported receiver or service performs a state-changing action — logout, delete, transfer, change settings — for whoever asks. If the action matters, the sender must be authenticated, not merely present."
        ]
      },
      {
        "heading": "First defence: export less, and protect what you export",
        "body": [
          "Since Android 12 (API 31), components with intent-filters must declare android:exported explicitly, which forced many teams to review this. Keep that discipline: default to exported=\"false\" for everything internal. For components that genuinely must be reachable by other apps, protect them with a signature-level permission so only apps signed with your key can call them, where that fits your use case.",
          "A signature permission is strong, but it only helps when the caller is your own app. A public deep link, a share target or a launcher activity must stay open to everyone — for those, validation is the defence."
        ]
      },
      {
        "heading": "Second defence: validate everything that arrives",
        "body": [
          "Treat intent extras exactly like network input. Check types defensively (a wrong type can crash you, and getParcelableExtra on untrusted data has a history of issues), allow-list values instead of block-listing, and never forward a received intent.",
          "Example:\nclass DeepLinkActivity : AppCompatActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n\n        // 1. Allow-list the destination; never start a nested intent\n        //    taken from extras (intent redirection).\n        val screen = intent.getStringExtra(\"screen\")\n        val allowed = setOf(\"home\", \"profile\", \"settings\")\n        if (screen !in allowed) {\n            finish(); return\n        }\n\n        // 2. Validate IDs as data, then check ownership on the server\n        //    or against the logged-in account before showing anything.\n        val userId = intent.getStringExtra(\"user_id\")\n        if (userId.isNullOrBlank() || !userId.matches(Regex(\"[A-Za-z0-9_-]{1,64}\"))) {\n            finish(); return\n        }\n\n        // 3. For URLs, parse and allow-list scheme + host before use.\n        val rawUrl = intent.getStringExtra(\"url\")\n        val uri = rawUrl?.let { Uri.parse(it) }\n        if (uri != null && (uri.scheme != \"https\" || uri.host != \"example.com\")) {\n            finish(); return\n        }\n\n        openScreen(screen, userId, uri)\n    }\n}",
          "A few rules that follow from this example. Never call startActivity, startService or sendBroadcast on an intent object that arrived inside another intent; if you must route, build a fresh explicit intent yourself from validated values. Strip dangerous flags and components from anything you forward. For file paths, resolve the canonical path and confirm it stays inside your app's directory. And remember that validation on the client does not replace authorization on the server: if a deep link names another user's record, the server must still refuse to return it."
        ]
      },
      {
        "heading": "Receivers and services need the same care",
        "body": [
          "Broadcast receivers are easy to forget. A manifest-declared exported receiver that trusts extras can be triggered by any app with sendBroadcast. If the broadcast is only meant for your own app, set exported=\"false\" or protect it with a signature permission, and prefer explicit intents with your package name when you send internal broadcasts. For services, check the calling UID where relevant with Binder.getCallingUid() in bound services, and verify the caller's package or signature before doing privileged work."
        ]
      },
      {
        "heading": "Honest limits",
        "body": [
          "Validation reduces risk; it does not make an exported surface risk-free. A public deep link will always be callable by other apps, so the screens behind it must be safe to open cold, without assuming a login flow already happened. Automated scans can list your exported components and flag risky patterns, but they cannot prove that every extra is validated correctly in every code path — that needs code review and testing with a second test app that actually sends hostile intents. Test that way before release: write a tiny attacker app, point it at each exported component, and see what it can make your app do."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<!-- Internal screen: not reachable from other apps -->\n<activity\n    android:name=\".AdminActivity\"\n    android:exported=\"false\" />\n\n<!-- Component only your own signed apps may call -->\n<permission\n    android:name=\"com.example.app.permission.INTERNAL\"\n    android:protectionLevel=\"signature\" />\n\n<service\n    android:name=\".SyncService\"\n    android:exported=\"true\"\n    android:permission=\"com.example.app.permission.INTERNAL\" />",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How do I know which of my components are exported?",
        "a": "Check your merged AndroidManifest for android:exported=\"true\" and for intent-filters, or upload your APK to a scanner that lists exported activities, services, receivers and providers with their permissions."
      },
      {
        "q": "Is exported=\"false\" enough to stop intent injection?",
        "a": "It stops other apps from calling that component directly, which removes most of the risk. It does not help if an exported component forwards untrusted intents or data into your internal components, so validation at the exported boundary still matters."
      },
      {
        "q": "Are deep links inherently unsafe?",
        "a": "No. Deep links are a normal feature, but every parameter must be validated and any sensitive action behind the link must still require authentication and authorization, exactly as if the user had navigated there manually. Free scan CTA: Scan 1 app or website free on checkmyapk.com — Free = 1 app or website. Upload your APK or paste your URL to see your exported components and other security findings with plain-language fix guidance. ---"
      }
    ]
  },
  {
    "slug": "android-exported-content-provider-security",
    "title": "Exported Android ContentProvider Security: Permissions, URI Grants and SQL Injection",
    "metaTitle": "Exported Android ContentProvider Security Guide | CheckMyAPK",
    "metaDescription": "Exported Android ContentProvider risks explained: permissions, URI grants and SQL injection via provider, with safe manifest and query examples.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "android exported content provider security"
    ],
    "excerpt": "An exported ContentProvider can hand your app's database to every other app on the phone. Permissions, URI grants and unsafe query building decide whether that is a feature or a breach. This guide shows the safe setup.",
    "summaryPoints": [
      "A provider with exported=\"true\" and no read/write permission lets any app query, insert, update or delete the data behind it.",
      "URI grants and grantUriPermissions must be narrow and temporary; broad grants leak files and rows beyond the one item you meant to share.",
      "Building SQL from the selection or sortOrder arguments without parameter binding opens SQL injection through the provider, even from apps with no permission of their own."
    ],
    "sections": [
      {
        "heading": "Why providers deserve special attention",
        "body": [
          "A ContentProvider is a structured doorway into your app's data, usually a SQLite database or files. Providers exist to share data between apps, which is exactly why mistakes here are serious: the whole point of the component is that other apps can reach it. If your provider is exported without protection, any installed app — including a malicious one with no dangerous permissions — can read the rows you expose and, if write access is open, change or delete them.",
          "The first question is always whether the provider needs to be exported at all. Providers used only inside your own app, including many created by libraries or for FileProvider, should not be generally accessible. Note the historical default: providers were exported by default when targetSdkVersion was 16 or lower; on modern target SDKs the default is not exported, but an explicit android:exported=\"true\" or a copied manifest snippet can still open one up. Always check the merged manifest, because library manifests merge into yours."
        ]
      },
      {
        "heading": "Set read and write permissions separately",
        "body": [
          "If other apps legitimately need your provider, protect it. You can require one permission for all access, or separate read and write permissions — separate is usually better, because read access is far more common than write access, and write access is where data destruction and injection of fake rows happen.",
          "With protectionLevel=\"signature\", only apps signed with your key can obtain the permission, which is the right choice for sharing within your own app family. If you truly serve third-party apps, use a dangerous permission so the user sees and approves the access — and then treat every caller as untrusted, because any app the user approves can call you. Never leave an exported provider with no permission simply because \"the data is not sensitive\"; row contents have a way of becoming sensitive later, and write access alone can corrupt your app's state."
        ]
      },
      {
        "heading": "URI grants: share one item, not the whole store",
        "body": [
          "Sometimes you want to give one app temporary access to one item — for example, letting a gallery or mail app read a single photo. That is what URI permission grants are for: android:grantUriPermissions=\"true\" on the provider plus FLAG_GRANT_READ_URI_PERMISSION on the intent, or an explicit grantUriPermission() call. The risk is breadth. Granting access to a directory-style URI, or setting grantUriPermissions on a provider that exposes your whole database, can hand out far more than the single row you intended.",
          "Keep grants narrow: grant the exact item URI, grant read unless write is truly required, and revoke with revokeUriPermission() when the share is done. In the manifest you can also limit which URI patterns are grantable with <grant-uri-permission> path patterns instead of opening every path. And use FileProvider for files rather than exposing raw file:// paths, with its XML paths limited to the specific directories you share."
        ]
      },
      {
        "heading": "SQL injection through the provider",
        "body": [
          "The subtler bug is inside your provider code. The query() method receives selection, selectionArgs and sortOrder from the caller. If you concatenate selection or sortOrder into SQL, a caller can inject SQL through your provider — reading tables you never meant to expose, or using subqueries to extract data row by row. Your app's database permissions do the work, so the attacking app needs none of its own.",
          "The safe pattern is to ignore caller-supplied SQL fragments as much as possible: match the URI to a known table and column set, bind values with ? placeholders, and allow-list sort columns.",
          "Example:\noverride fun query(\n    uri: Uri, projection: Array<String>?, selection: String?,\n    selectionArgs: Array<String>?, sortOrder: String?\n): Cursor? {\n    val db = dbHelper.readableDatabase\n    return when (uriMatcher.match(uri)) {\n        ITEMS -> {\n            // Allow-list projection and sort; never concatenate\n            // caller-supplied selection or sortOrder into SQL.\n            val safeProjection = projection?.filter { it in ALLOWED_COLUMNS }\n                ?.toTypedArray() ?: ALLOWED_COLUMNS.toTypedArray()\n            val safeSort = if (sortOrder in ALLOWED_SORTS) sortOrder else \"created_at DESC\"\n            db.query(\"items\", safeProjection, null, null, null, null, safeSort)\n        }\n        ITEM_ID -> {\n            // Bind the ID as a parameter instead of string-building.\n            db.query(\n                \"items\", ALLOWED_COLUMNS.toTypedArray(),\n                \"id = ?\", arrayOf(uri.lastPathSegment), null, null, null\n            )\n        }\n        else -> throw IllegalArgumentException(\"Unknown URI: $uri\")\n    }\n}",
          "Apply the same discipline in insert, update and delete: validate ContentValues keys against an allow-list so callers cannot write columns they should not touch (for example an is_admin or balance column), and bind every value as a parameter. Also validate the URI itself — path traversal in file-backed providers (../ segments) can escape your intended directory if you map URIs to file paths without canonical-path checks."
        ]
      },
      {
        "heading": "Honest limits",
        "body": [
          "Permissions and parameter binding close the known holes, but a provider that serves third-party apps remains an attack surface you must maintain: every new table, column or URI pattern needs the same review. Scanners can flag exported providers, missing permissions and broad URI grants from the manifest, but they cannot see whether your query() implementation concatenates SQL — that requires reading the code or testing with a hostile client app. Do both: scan the APK, then write a small test app that tries to read and write your provider without permission and with injection-style arguments, and confirm it fails."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<permission\n    android:name=\"com.example.app.permission.READ_DATA\"\n    android:protectionLevel=\"signature\" />\n<permission\n    android:name=\"com.example.app.permission.WRITE_DATA\"\n    android:protectionLevel=\"signature\" />\n\n<provider\n    android:name=\".data.AppProvider\"\n    android:authorities=\"com.example.app.provider\"\n    android:exported=\"true\"\n    android:readPermission=\"com.example.app.permission.READ_DATA\"\n    android:writePermission=\"com.example.app.permission.WRITE_DATA\" />",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "My provider is only for my own app. What should I set?",
        "a": "Set android:exported=\"false\". Your own app can still use it normally; other apps cannot reach it at all. This is the safest default and the right choice for most providers."
      },
      {
        "q": "What is the difference between permission, readPermission and writePermission?",
        "a": "permission guards all access. readPermission and writePermission guard reads and writes separately, so you can allow reading while keeping writes restricted to your own signed apps."
      },
      {
        "q": "Can SQL injection really happen through a ContentProvider?",
        "a": "Yes, if your provider builds SQL by concatenating the caller's selection or sortOrder. Binding values with placeholders and allow-listing columns and sort orders prevents it. Free scan CTA: Scan 1 app or website free on checkmyapk.com — Free = 1 app or website. Upload your APK to check for exported providers, missing permissions and other Android security findings with fix guidance. ---"
      }
    ]
  },
  {
    "slug": "android-backup-rules-data-extraction-android-12",
    "title": "Android Backup Rules and Data Extraction on Android 12+: dataExtractionRules Setup Guide",
    "metaTitle": "Android 12 Backup Rules: dataExtractionRules Guide | CheckMyAPK",
    "metaDescription": "Set up Android 12 backup rules correctly with dataExtractionRules and fullBackupContent to stop tokens and private data leaking into backups.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "android dataextractionrules backup rules android 12"
    ],
    "excerpt": "Android can back up your app's private files to the cloud and to device-transfer — including auth tokens you never meant to copy. On Android 12+ the rules changed. Here is how to configure dataExtractionRules correctly and keep secrets out of backups.",
    "summaryPoints": [
      "Auto Backup and device-to-device transfer copy app data by default; tokens, keys and sensitive files must be explicitly excluded.",
      "Android 12+ uses dataExtractionRules with separate cloud-backup and device-transfer sections; older versions use fullBackupContent.",
      "Exclude by domain and path, test with bmgr commands, and remember backup exclusion is not encryption — sensitive data still needs proper storage."
    ],
    "sections": [
      {
        "heading": "The problem: your private directory is not as private as you think",
        "body": [
          "Android's Auto Backup copies your app's data — shared preferences, databases and internal files — to the user's Google Drive backup, and device-to-device transfer copies it to a new phone during setup. Both are genuinely useful: users love opening your app on a new phone and finding their data already there. The security problem is that the default is to include almost everything, including things that should never leave the device: session tokens, refresh tokens, encryption keys stored in files, cached personal data, and flags like \"biometric unlock enabled\" that make no sense on a different device.",
          "If a backup is restored onto another device, or extracted in a forensic or rooted-device scenario, whatever you allowed into the backup travels with it. An attacker who obtains a restored copy of your app data may inherit a logged-in session without ever knowing the password. Backup rules are how you decide, file by file, what is allowed to travel."
        ]
      },
      {
        "heading": "What changed in Android 12",
        "body": [
          "Before Android 12, backup behaviour was controlled by android:allowBackup and an XML file referenced by android:fullBackupContent, which listed include and exclude rules. Android 12 (API 31) introduced android:dataExtractionRules, which separates two cases that used to be tangled together: cloud backup (<cloud-backup>) and device-to-device transfer (<device-transfer>). That separation matters because the risk differs: a cloud backup sits on a server and can be restored later, while device transfer moves data directly to a new phone the user is holding. You might reasonably allow more in device transfer than in cloud backup — for example, preferences in both, but never tokens in either.",
          "The compatibility rules are important. If your app targets Android 12 or higher, define dataExtractionRules; on Android 11 and lower devices, the system uses fullBackupContent if present. So for broad support you typically ship both files, pointing the manifest at each. If you set android:allowBackup=\"false\", Auto Backup is disabled entirely — simple and safe for sensitive apps, but users lose restore convenience, and note that on Android 12+ device-to-device transfer can still happen for some data unless your extraction rules say otherwise, which is another reason to define the rules explicitly rather than relying on one flag."
        ]
      },
      {
        "heading": "A correct setup",
        "body": [
          "Example:\n<!-- res/xml/data_extraction_rules.xml (Android 12+) -->\n<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<data-extraction-rules>\n    <cloud-backup>\n        <!-- Never back up auth tokens or keys to the cloud -->\n        <exclude domain=\"sharedpref\" path=\"auth_tokens.xml\" />\n        <exclude domain=\"file\" path=\"secret_keys/\" />\n        <exclude domain=\"database\" path=\"secure.db\" />\n        <!-- Non-sensitive preferences may be included -->\n        <include domain=\"sharedpref\" path=\"user_prefs.xml\" />\n    </cloud-backup>\n    <device-transfer>\n        <!-- Same exclusions for phone-to-phone transfer -->\n        <exclude domain=\"sharedpref\" path=\"auth_tokens.xml\" />\n        <exclude domain=\"file\" path=\"secret_keys/\" />\n        <exclude domain=\"database\" path=\"secure.db\" />\n    </device-transfer>\n</data-extraction-rules>",
          "Example:\n<!-- res/xml/backup_rules.xml (Android 11 and lower) -->\n<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<full-backup-content>\n    <exclude domain=\"sharedpref\" path=\"auth_tokens.xml\" />\n    <exclude domain=\"file\" path=\"secret_keys/\" />\n    <exclude domain=\"database\" path=\"secure.db\" />\n</full-backup-content>",
          "The domain values name the storage area: root, file, database, sharedpref and external. Paths are relative to that domain, and a trailing slash excludes a directory. Two practical warnings. First, exclude rules are easy to get subtly wrong — a wrong filename or domain silently excludes nothing, and the file is backed up anyway. List your actual files from a debug build and match names exactly, including the .xml extension for shared preferences. Second, when you add a new sensitive file later, the rules do not update themselves; make \"does this belong in backup?\" part of your code-review checklist."
        ]
      },
      {
        "heading": "What should never be in a backup",
        "body": [
          "As a rule of thumb, exclude: authentication and refresh tokens; passwords or password hashes you store locally; cryptographic keys and keystores you manage in files; biometric or PIN unlock state; and any cached data whose exposure would harm the user. Data encrypted with a key held in the Android Keystore is a special case — Keystore keys do not transfer, so backed-up ciphertext usually cannot be decrypted on the new device. That protects confidentiality but can also crash or confuse your app after restore if it expects readable data; handle undecryptable restored data gracefully by treating it as a fresh start.",
          "Also think about consistency: if your database is backed up but the token file is not, the restored app should land in a clean logged-out state, not a half-broken one. Design the restore path, do not discover it from user reports."
        ]
      },
      {
        "heading": "Test it, do not trust it",
        "body": [
          "You can verify backup behaviour on a test device with the backup manager shell commands: enable backup, run adb shell bmgr backupnow <your.package>, then restore onto a clean install and inspect what arrived. Check both that excluded files are absent and that included data restores correctly. Repeat the test whenever you change the rules or add sensitive storage."
        ]
      },
      {
        "heading": "Honest limits",
        "body": [
          "Backup rules control what Android copies; they do not encrypt your data at rest, stop a rooted device from reading your files, or protect data you send to your own servers. Cloud backups are encrypted in transit and at rest by Google, and on supported devices with a lock screen they can be end-to-end encrypted, but you should still assume backed-up data may one day be restored somewhere you do not control — hence excluding secrets rather than trusting the container. A scanner can flag allowBackup and missing rules from your manifest, but only you know which of your files are sensitive, so the exclusion list itself needs human review."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "xml",
      "before": "// Before: apply the checks described in this guide",
      "after": "<!-- AndroidManifest.xml -->\n<application\n    android:allowBackup=\"true\"\n    android:fullBackupContent=\"@xml/backup_rules\"\n    android:dataExtractionRules=\"@xml/data_extraction_rules\"\n    ... >",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should I just set allowBackup=\"false\"?",
        "a": "For highly sensitive apps that is a defensible choice, but users lose easy restore, and on Android 12+ you should still define data extraction rules to control device-to-device transfer. Many apps do better with backup enabled and secrets excluded."
      },
      {
        "q": "Do I need both fullBackupContent and dataExtractionRules?",
        "a": "If your app runs on Android 11 or lower as well as Android 12+, yes: older versions read fullBackupContent, Android 12+ reads dataExtractionRules. Keep the exclusion lists in sync."
      },
      {
        "q": "Are cloud backups encrypted?",
        "a": "Google encrypts backups in transit and at rest, with end-to-end encryption available on supported devices with a secure lock screen. Even so, exclude tokens and keys — encryption of the container is not a reason to copy secrets you do not need to copy. Free scan CTA: Scan 1 app or website free on checkmyapk.com — Free = 1 app or website. Upload your APK to check backup settings, exported components and other Android security findings with fix guidance. ---"
      }
    ]
  },
  {
    "slug": "android-biometric-authentication-security",
    "title": "Android Biometric Authentication Security: BiometricPrompt and Crypto-Bound Auth Done Right",
    "metaTitle": "Android BiometricPrompt Security Best Practices | CheckMyAPK",
    "metaDescription": "Implement Android BiometricPrompt securely in your app: crypto-bound authentication, strong biometrics, fallback risks and common mistakes to avoid.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "android biometricprompt security crypto bound authentication"
    ],
    "excerpt": "A fingerprint prompt that only flips a boolean in your code can be bypassed. Real biometric security binds authentication to a cryptographic key in the Android Keystore. Here is how to implement BiometricPrompt correctly and where fallbacks weaken it.",
    "summaryPoints": [
      "BiometricPrompt alone only reports success or failure; without a CryptoObject, a hooked or tampered app can fake that success.",
      "Crypto-bound auth ties a Keystore key to biometric unlock, so the sensitive operation itself cannot run without a real biometric match.",
      "Weak biometrics, device-credential fallback and long validity windows quietly downgrade security — choose them deliberately, not by default."
    ],
    "sections": [
      {
        "heading": "The boolean trap",
        "body": [
          "The most common biometric implementation looks like this: show BiometricPrompt, and in onAuthenticationSucceeded set isUnlocked = true and open the sensitive screen. It feels secure — the user touched the sensor — but cryptographically nothing has happened. The result is just a callback in your own process. On a rooted device, or in a repackaged copy of your app, that callback can be hooked or patched so success is reported without any finger at all. Tools for exactly this exist and are widely known.",
          "That does not mean biometrics are useless. It means the prompt must guard something real. The strong pattern is crypto-bound authentication: create a key in the Android Keystore that requires biometric authentication to use, wrap it in a BiometricPrompt.CryptoObject, and perform the sensitive operation — decrypting a token, signing a request — with that key only after the prompt succeeds. If the callback is faked, the operation still fails, because the Keystore itself refuses to use the key without a genuine biometric match enforced by the system and, on suitable hardware, the secure element or TEE."
        ]
      },
      {
        "heading": "Creating a biometric-bound key",
        "body": [
          "Three settings carry the security. setUserAuthenticationRequired(true) makes the Keystore enforce authentication. A validity duration of 0 in setUserAuthenticationParameters (API 30+; on older APIs use setUserAuthenticationValidityDurationSeconds(-1) for per-use auth) means every single use needs a fresh biometric, rather than \"unlocked for the next five minutes\". And setInvalidatedByBiometricEnrollment(true) destroys the key if a new fingerprint or face is enrolled, so someone who adds their own biometric to an unlocked phone cannot then open your app — your app detects the invalidated key and falls back to full login."
        ]
      },
      {
        "heading": "Showing the prompt with a CryptoObject",
        "body": [
          "Example:\nval keyStore = KeyStore.getInstance(\"AndroidKeyStore\").apply { load(null) }\nval secretKey = keyStore.getKey(\"biometric_key\", null) as SecretKey\nval cipher = Cipher.getInstance(\"AES/GCM/NoPadding\")\ncipher.init(Cipher.DECRYPT_MODE, secretKey, GCMParameterSpec(128, iv))\n\nval prompt = BiometricPrompt(\n    activity,\n    ContextCompat.getMainExecutor(activity),\n    object : BiometricPrompt.AuthenticationCallback() {\n        override fun onAuthenticationSucceeded(\n            result: BiometricPrompt.AuthenticationResult\n        ) {\n            // Use the authenticated cipher from the result,\n            // not a boolean flag, to decrypt the stored token.\n            val authedCipher = result.cryptoObject?.cipher ?: return\n            val token = authedCipher.doFinal(encryptedToken)\n            openSession(token)\n        }\n        override fun onAuthenticationError(code: Int, msg: CharSequence) {\n            // Handle cancel/lockout; do not unlock anything here.\n        }\n    }\n)\n\nval promptInfo = BiometricPrompt.PromptInfo.Builder()\n    .setTitle(\"Unlock\")\n    .setSubtitle(\"Confirm it's you\")\n    .setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_STRONG)\n    .setNegativeButtonText(\"Cancel\")\n    .build()\n\nprompt.authenticate(promptInfo, BiometricPrompt.CryptoObject(cipher))",
          "Before prompting, check BiometricManager.canAuthenticate(BIOMETRIC_STRONG) and handle the \"none enrolled\" and \"no hardware\" cases with a clear path to normal login instead of a dead end."
        ]
      },
      {
        "heading": "Strong vs weak biometrics, and the fallback question",
        "body": [
          "Android classifies biometrics as Class 3 (strong), Class 2 (weak) and Class 1 (convenience). Face unlock on many phones is only weak or convenience class, because it can be fooled more easily than a good fingerprint sensor. If you allow BIOMETRIC_WEAK, you accept that lower assurance — sometimes fine for a low-risk convenience unlock, not fine for payments or revealing stored credentials. Decide based on what the unlock protects, and state it in your threat model.",
          "Fallback deserves the same deliberateness. Adding DEVICE_CREDENTIAL to the allowed authenticators lets the phone PIN or pattern substitute for biometrics. That is convenient and sometimes required, but it means your app's security is now the strength of the device PIN, which may be 1234 and may be known to family members. If you allow device-credential fallback, do not also claim biometric-level assurance. Note also that with a crypto-bound key, the key's own authentication type must match what the prompt allows, or authentication will fail — keep the two configurations consistent."
        ]
      },
      {
        "heading": "Common mistakes to avoid",
        "body": [
          "Storing the \"unlocked\" state in plain shared preferences, so editing the file unlocks the app. Using a long validity window (for example 300 seconds) for a high-value action, so anyone holding the recently unlocked phone can act. Forgetting enrolment invalidation, so a newly added fingerprint inherits access. Encrypting the token with a key that does not require authentication and using the prompt only as a UI gate — that is the boolean trap with extra steps. And treating biometric success as server-side authentication: the server should still see a properly authenticated session; biometrics unlock local secrets, they do not replace your login protocol."
        ]
      },
      {
        "heading": "Honest limits",
        "body": [
          "Crypto-bound biometrics raise the bar substantially, but they do not make a compromised device safe: malware with accessibility access, a coerced user, or an unlocked phone in the wrong hands remain real risks, and biometric traits cannot be rotated like passwords if compromised. Hardware quality varies across the Android ecosystem, which is why the strong/weak distinction exists. A scanner can check your manifest permissions and flag some risky patterns, but whether your implementation is truly crypto-bound is a code-review question — verify it by reading the key spec and confirming the sensitive operation fails when authentication is bypassed in a test build. Also test the ordinary failure paths on a real device before release: cancelled prompts, repeated failed attempts and lockout, a removed fingerprint, and a fresh enrolment after setup. Users who hit a confusing dead end will look for a workaround, and a workaround that weakens authentication quietly undoes the protection you built. A clear recovery path back to full login keeps both security and usability intact."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "val keyGenerator = KeyGenerator.getInstance(\n    KeyProperties.KEY_ALGORITHM_AES, \"AndroidKeyStore\"\n)\nval spec = KeyGenParameterSpec.Builder(\n    \"biometric_key\",\n    KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT\n)\n    .setBlockModes(KeyProperties.BLOCK_MODE_GCM)\n    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)\n    .setUserAuthenticationRequired(true)\n    // Require a fresh biometric for every use of this key:\n    .setUserAuthenticationParameters(0, KeyProperties.AUTH_BIOMETRIC_STRONG)\n    // Invalidate the key if a new biometric is enrolled:\n    .setInvalidatedByBiometricEnrollment(true)\n    .build()\nkeyGenerator.init(spec)\nkeyGenerator.generateKey()",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is BiometricPrompt without a CryptoObject ever acceptable?",
        "a": "For low-risk convenience, such as re-showing already-visible content, it may be acceptable. For unlocking tokens, credentials, payments or sensitive data, use crypto-bound authentication so the Keystore enforces the biometric check."
      },
      {
        "q": "What happens if the user enrols a new fingerprint?",
        "a": "If you set setInvalidatedByBiometricEnrollment(true), your key is invalidated and decryption fails. Your app should catch that, delete the stale encrypted data and ask the user to log in fully again."
      },
      {
        "q": "Should I allow PIN fallback with biometrics?",
        "a": "Only deliberately. Device-credential fallback makes your app exactly as strong as the phone PIN. It improves usability and recovery, but it is a security downgrade you should choose consciously, not inherit from a sample. Free scan CTA: Scan 1 app or website free on checkmyapk.com — Free = 1 app or website. Upload your APK to review biometric, storage and other Android security findings with plain-language fix guidance. ---"
      }
    ]
  },
  {
    "slug": "android-in-app-update-security-play-core",
    "title": "Android In-App Updates Security: Don't Leave Users Stuck on a Vulnerable Version",
    "metaTitle": "Android In-App Update Security with Play Core | CheckMyAPK",
    "metaDescription": "Shipping a security fix is not enough if users never update. Use Play in-app updates, update priority and a server minimum-version check to close the gap.",
    "category": "Android APK",
    "owaspRef": "OWASP MASVS",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android in-app update security"
    ],
    "excerpt": "You fixed the vulnerability and shipped the update — but half your users are still on the old version. Play in-app updates, used with a clear forced-update strategy, are how you actually get the fix onto people's phones.",
    "summaryPoints": [
      "A patched release protects nobody until users install it; old versions keep known holes open for months.",
      "Play in-app updates offer flexible (background) and immediate (full-screen) flows; reserve immediate for real security fixes.",
      "Pair the update prompt with a server-side minimum-version check, a grace period, and honest limits — in-app updates only work for Play-distributed installs."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Every Android developer knows this graph: you ship version 2.4 with an important security fix, and weeks later your analytics still show a long tail of users on 2.1, 2.2 and 2.3. Some users turn off auto-update. Some are on metered data. Some simply never open the Play Store. From a security point of view, that tail is the problem. The vulnerability you fixed is publicly known the moment your release notes or a diff of the APK reveals it, and every user who has not updated is still exposed to exactly that bug — an exported component that should have been private, a WebView that accepted attacker-controlled URLs, a token stored in plain text, a TLS check that accepted any certificate. Attackers do not need a zero-day when a known, patched bug still runs on thousands of phones.",
          "This is why updating is a security feature, not just a growth feature. Google's Play In-App Updates library (part of the Play Core family) exists to close the gap between \"fix released\" and \"fix installed\" without sending the user out of your app to the Play Store listing."
        ]
      },
      {
        "heading": "The two update flows, and when each is justified",
        "body": [
          "The library offers two flows. The flexible flow downloads the update in the background while the user keeps using the app, then asks them to restart to install it. It is polite and low-friction, which makes it right for feature releases and non-urgent fixes. The immediate flow is a full-screen experience: the user must update before continuing to use the app. That is a strong tool, and using it for every release trains users to resent your app — and some will uninstall instead of updating. Reserve the immediate flow for releases that fix a genuine security problem, a data-loss bug, or a breaking server change. A good rule: if you would be uncomfortable with a user staying on the old version for another month, it is an immediate update; otherwise, flexible is enough.",
          "You do not have to decide blindly in code. Each release can carry an update priority from 0 (lowest) to 5 (highest), set through the Play Developer API when you create the release, and the client can read how many days the available update has been waiting (clientVersionStalenessDays). A sensible policy many teams use: priority 5 or a staleness above a set threshold triggers the immediate flow, medium priority shows the flexible flow, and low priority stays silent and lets Play's normal auto-update handle it."
        ]
      },
      {
        "heading": "Implementing the check correctly",
        "body": [
          "Add the dependency com.google.android.play:app-update-ktx (or the non-ktx app-update artifact), create an AppUpdateManager, and ask it for AppUpdateInfo. Only start a flow if an update is actually available and the flow type you want is allowed for this release. Handle the result: if the user declines a flexible update, do not nag on every screen — ask again later, for example on the next cold start after some days. For a flexible download, listen for the install state and prompt for restart once the status reaches DOWNLOADED; a downloaded-but-never-installed update protects nobody. Also handle the case where an immediate update was interrupted (for example the app was killed mid-flow): on resume, check whether an update is already in progress and restart the flow, otherwise users can end up in a half-updated state.",
          "Test this properly before shipping. In-app updates only work for apps installed from Google Play, so a debug build sideloaded from your laptop will report no update. Use internal app sharing or an internal test track with a higher version code, or use FakeAppUpdateManager in unit tests to simulate availability, download progress and user cancellation."
        ]
      },
      {
        "heading": "The server-side backstop: minimum supported version",
        "body": [
          "In-app updates reduce the tail; they do not eliminate it. A user can decline, be offline, be on a device without Play services, or have installed your APK from somewhere else. For a serious vulnerability, add a server-side minimum-version check: your API knows the oldest client version it will still serve, and below that it returns a clear \"please update\" response instead of data. This is the only mechanism that truly retires a vulnerable version, because it works regardless of how the app was installed. Use it with care — give a grace period after release (days, not minutes), show a friendly screen with a direct Play Store link rather than a cryptic error, and never use it so aggressively that users on old but working phones are locked out of an app they paid for without warning. Also plan for staged rollouts: if you halt a rollout because the new version has a crash, your minimum-version rule must not force everyone onto the broken build."
        ]
      },
      {
        "heading": "Honest limits",
        "body": [
          "In-app updates are not a force field. They do nothing for sideloaded installs, devices without Google Play, or users who simply refuse and stop opening the app. The immediate flow can still be abandoned by closing the app. And none of this helps if the fix itself is incomplete — updating users onto a still-vulnerable version just moves the problem. Treat in-app updates as one layer: ship correct fixes, prompt proportionally to the risk, retire dangerous versions on the server when you must, and keep an eye on your version-distribution graph after every security release until the vulnerable versions are actually gone.",
          "Free scan CTA: Not sure what an attacker would find in your current release? Run a free scan on checkmyapk.com — the Free plan covers 1 app or website, and the report shows the issues worth fixing (and pushing as an update) first."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import com.google.android.play.core.appupdate.AppUpdateManagerFactory\nimport com.google.android.play.core.appupdate.AppUpdateOptions\nimport com.google.android.play.core.install.model.AppUpdateType\nimport com.google.android.play.core.install.model.UpdateAvailability\n\nprivate val updateManager by lazy { AppUpdateManagerFactory.create(this) }\nprivate val updateLauncher = registerForActivityResult(\n    ActivityResultContracts.StartIntentSenderForResult()\n) { result ->\n    if (result.resultCode != RESULT_OK) {\n        // User declined or flow failed. For a critical security\n        // release, fall back to your minimum-version screen.\n    }\n}\n\nfun checkForSecurityUpdate() {\n    updateManager.appUpdateInfo.addOnSuccessListener { info ->\n        val available =\n            info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE\n        // Priority 4-5 = security-critical release (set via Play API)\n        val critical = info.updatePriority() >= 4\n        if (available && critical &&\n            info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)\n        ) {\n            updateManager.startUpdateFlowForResult(\n                info, updateLauncher,\n                AppUpdateOptions.newBuilder(AppUpdateType.IMMEDIATE).build()\n            )\n        }\n    }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Can I force every user to update with in-app updates?",
        "a": "Not completely. The immediate flow blocks use of the app until the update installs, but it only works for Play-distributed installs and a user can still close or uninstall the app. For a critical vulnerability, pair it with a server-side minimum-version check."
      },
      {
        "q": "When should I use the immediate flow instead of flexible?",
        "a": "Use immediate for security fixes, data-loss bugs, or breaking server changes — cases where staying on the old version is genuinely risky. Use flexible for normal feature releases so users do not learn to ignore or resent the prompt."
      },
      {
        "q": "Why does in-app update testing show \"no update available\" on my phone?",
        "a": "Usually because the app was sideloaded or installed from Android Studio rather than Google Play. Test through internal app sharing or an internal test track with a higher version code, or simulate the flow with FakeAppUpdateManager. ---"
      }
    ]
  },
  {
    "slug": "android-app-bundle-aab-split-apk-security",
    "title": "Android App Bundle and Split APK Security: What AAB Changes and What It Does Not",
    "metaTitle": "AAB & Split APK Security Explained for Android Devs | CheckMyAPK",
    "metaDescription": "App bundles and split APKs change how your app is delivered, not how safe it is. Dynamic modules, split integrity and sideloaded-split risks explained.",
    "category": "Play Store Compliance",
    "owaspRef": "Google Play Policy",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "android app bundle split apk security"
    ],
    "excerpt": "Publishing an Android App Bundle means Play generates split APKs per device. That helps size and delivery — but it is not a security feature, and dynamic feature modules bring their own integrity questions.",
    "summaryPoints": [
      "An AAB is a publishing format; Play generates a base APK plus configuration and feature splits signed with your key.",
      "Android verifies that all splits belong to the same app and signing certificate, but extracted splits can still be analysed and repackaged.",
      "Dynamic feature modules downloaded on demand must be treated as code delivery: verify state, handle missing splits, and never hide secrets in a module."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Since August 2021, new apps on Google Play must publish with the Android App Bundle (AAB) format instead of a single universal APK. Developers sometimes assume this also made their app harder to attack — after all, there is no longer one neat APK file to download. That assumption is wrong, and believing it leads teams to skip real protections. This article explains what splits actually are, what integrity guarantees Android gives you, and where the real risks sit."
        ]
      },
      {
        "heading": "What Play generates from your bundle",
        "body": [
          "Your .aab file is not installed on any phone. When you upload it, Google Play generates a set of split APKs and serves each device only the pieces it needs: a base APK with your core code and resources, configuration splits for the device's screen density, CPU architecture (ABI) and language, and feature splits for any dynamic feature modules you defined. A phone in India with an arm64 processor and Hindi locale gets a different combination than a tablet in Brazil. That is the whole point: smaller downloads, faster installs, fewer uninstalls. Delivery optimisation — not a security boundary.",
          "Dynamic feature modules deserve special attention because they change *when* code arrives. A module can be install-time (always delivered with the base), on-demand (downloaded later when the user opens that feature, via the Play Core split-install APIs), or conditional (delivered only when device conditions match, such as a minimum SDK or a hardware feature). On-demand delivery is genuinely useful — a rarely used video editor or AR feature does not need to bloat every install — but it means your app now downloads executable code after install, and you should treat that path with the same care as any other code-delivery channel."
        ]
      },
      {
        "heading": "Split integrity: what Android checks for you",
        "body": [
          "Android does enforce real integrity rules here. All splits of an app must share the same package name and be signed with the same certificate; the system refuses to install a split signed with a different key alongside your base APK. Split version codes must be consistent, and Play signs the generated APKs with your app signing key (under Play App Signing), so a third party cannot slip a modified feature split into a Play-delivered install. If a user tries to install a tampered split over your genuine app, the signature mismatch stops it.",
          "But notice what this does *not* prevent. Anyone can extract the installed splits from a device they control, or pull the generated APK set with tools like bundletool, and analyse the code exactly as they would a universal APK — decompilers handle split APKs fine. And an attacker can repackage your app with a *different* signing key and offer it as a fresh install on a third-party site; signature checks only protect updates to an existing install, not a first install on a phone that never had your app. This is the same situation as with a single APK. The bundle changed packaging, not the trust model."
        ]
      },
      {
        "heading": "Sideloaded splits and missing-module failures",
        "body": [
          "Split APKs also created a new class of broken and risky installs. Sideloading now requires installing the whole set together (adb install-multiple), and third-party sites that redistribute your app often ship incomplete or mismatched split sets. The result ranges from install failures to runtime crashes when code tries to load a class or resource from a split that is not there. From a security angle, the bigger issue is users installing your app from unofficial sources at all: those copies may be outdated (missing your latest security fixes), modified, or bundled with extra permissions. You cannot fully stop redistribution, but you can detect it — check the installer package name, and use Play Integrity verdicts (covered in our Play Integrity guide) to know whether the installed copy is the one Play recognises, then decide how your server responds.",
          "In your own code, never assume a dynamic module is present. Check installedModules before launching a feature, request the module if it is missing, and handle failure states — no network, user cancels, Play unavailable — with a clear message instead of a crash. Also remember that code in an on-demand module can access everything the base app can; a module is not a sandbox, so a secret placed in a rarely downloaded module is still a secret shipped to anyone who asks for it."
        ]
      },
      {
        "heading": "Practical hardening checklist",
        "body": [
          "Keep using the protections that actually matter, bundle or not: enable R8 shrinking and obfuscation for release builds, remove debug flags and test endpoints, keep secrets on your server, and sign with a key you protect properly (Play App Signing with a separate upload key is the safer default). Test your generated APK set with bundletool before release so missing-split crashes surface in QA, not in reviews. If you use on-demand modules, test the first-launch download on a slow connection and with Play services disabled. And monitor where installs come from; a sudden rise in non-Play installs of an old version is a signal worth investigating, because those users will never receive your security updates through the normal channel."
        ]
      },
      {
        "heading": "Honest limits",
        "body": [
          "An app bundle does not encrypt your code, does not stop decompilation, and does not stop repackaging for sideloading. Split signature checks protect the integrity of Play-delivered installs and updates — valuable, but narrow. Treat AAB as what it is: a delivery optimisation with a code-download feature attached. Your security still comes from server-side checks, careful key management, obfuscation as a speed bump, and getting updates to users quickly.",
          "Free scan CTA: Want to see what your published build exposes? Run a free scan on checkmyapk.com — the Free plan covers 1 app or website, and you get a plain-language report of the findings that matter."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import com.google.android.play.core.splitinstall.SplitInstallManagerFactory\nimport com.google.android.play.core.splitinstall.SplitInstallRequest\nimport com.google.android.play.core.splitinstall.model.SplitInstallSessionStatus\n\nfun openVideoEditor(context: Context) {\n    val manager = SplitInstallManagerFactory.create(context)\n    if (manager.installedModules.contains(\"video_editor\")) {\n        launchVideoEditor(context) // already on device\n        return\n    }\n    val request = SplitInstallRequest.newBuilder()\n        .addModule(\"video_editor\")\n        .build()\n    manager.registerListener { state ->\n        when (state.status()) {\n            SplitInstallSessionStatus.INSTALLED -> launchVideoEditor(context)\n            SplitInstallSessionStatus.FAILED ->\n                showError(\"Download failed. Check your connection and retry.\")\n            else -> showProgress(state.bytesDownloaded(), state.totalBytesToDownload())\n        }\n    }\n    manager.startInstall(request)\n        .addOnFailureListener { showError(\"Could not start download.\") }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is an AAB more secure than a universal APK?",
        "a": "No. Play generates split APKs from the bundle and signs them with your key, which protects update integrity, but the code can still be extracted and analysed exactly like a normal APK. AAB is a size and delivery optimisation."
      },
      {
        "q": "Can an attacker replace one of my feature splits with a malicious one?",
        "a": "Not on a genuine Play install — Android requires every split to share the app's signing certificate, so a differently signed split is rejected. The risk is a fully repackaged copy sideloaded as a fresh install, which signature checks cannot prevent."
      },
      {
        "q": "What happens if a dynamic module download fails or the split is missing?",
        "a": "Your code must handle it: check installedModules, request the module when needed, and show a clear error on failure. Assuming the module exists causes crashes, especially with sideloaded or incomplete split sets. ---"
      }
    ]
  },
  {
    "slug": "play-integrity-api-app-attestation-guide",
    "title": "Play Integrity API Guide: Setup, Verdicts, Server-Side Verification and Limits",
    "metaTitle": "Play Integrity API Setup & Verdicts Guide | CheckMyAPK",
    "metaDescription": "Play Integrity API explained: standard vs classic requests, reading app and device verdicts, verifying tokens on your server, and what it cannot prove.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "play integrity api app attestation"
    ],
    "excerpt": "Play Integrity tells your server whether requests come from your genuine, unmodified app on a trustworthy device. Used well it stops a lot of abuse; used alone or checked only on the client, it stops almost nothing.",
    "summaryPoints": [
      "Play Integrity returns a signed token your server verifies; never trust a verdict evaluated only inside the app.",
      "Read the app, device and account verdicts together and respond by risk level instead of one hard block.",
      "It is one signal, not user authentication and not a guarantee — rooted devices, emulators and replay attacks need server-side defences too."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Every public API eventually meets clients that are not your app: scripts replaying your endpoints, repackaged copies with ads injected, bots farming sign-up bonuses, emulators running your game by the thousand. The Play Integrity API is Google's answer to a narrow but important question — *is this request coming from my genuine app, installed from Google Play, running on a device that looks trustworthy?* Your app asks Play for an integrity token, sends it to your server, and your server verifies the signed verdict before deciding how much to trust the request. This guide covers setup, the two request types, how to read verdicts, and the limits you must design around."
        ]
      },
      {
        "heading": "Setup in Play Console and Google Cloud",
        "body": [
          "In Play Console, open your app's Play Integrity section (under Release / App integrity) and link a Google Cloud project; this is where quota and API access live. Enable the Play Integrity API in that project. For server-side decoding you will call Google's decodeIntegrityToken endpoint with credentials from a service account that has permission to use the API — keep those credentials on your server only, never in the app. On the client, add the dependency com.google.android.play:integrity (the -ktx variant if you prefer coroutines). Note that meaningful verdicts require the app to be distributed through Google Play with Play App Signing; a debug build sideloaded from Android Studio will return unevaluated or unrecognised results, which surprises many developers during testing. Use an internal test track for realistic verdicts, and the Play Console response-testing feature to simulate specific verdicts for your test accounts."
        ]
      },
      {
        "heading": "Standard vs classic requests",
        "body": [
          "The API offers two request types. Standard requests are the recommended default for most apps: you prepare a token provider once (which warms up Play's checks in the background), then request a token for each sensitive action, binding it to that action with a requestHash — a hash of the exact payload you are about to send, such as the transfer details or the sign-up data. Standard requests are fast and have generous quota. Classic requests use a server-generated nonce instead and are meant for lower-frequency, high-value checks; they carry tighter quota and more latency. For a typical app — protecting login, sign-up, purchases, or reward claims — standard requests with a well-chosen request hash are the right choice. Whichever type you pick, the binding value (hash or nonce) is what stops an attacker from capturing one good token and replaying it for a different action, so never skip it and never reuse the same value."
        ]
      },
      {
        "heading": "Verifying on the server — the step that makes it real",
        "body": [
          "The token means nothing until your server verifies it. Send the token with the request, then have your server call Google's decode endpoint (or decrypt locally for classic tokens with the keys from Play Console) and check every field: the package name must be yours, the timestamp must be fresh (tokens are short-lived — reject old ones), and the requestHash or nonce must match the action actually being performed. Only then look at the verdicts. Skipping server verification, or checking the verdict inside the app and sending your server a boolean like \"integrity\": true, gives an attacker a single value to forge — the entire point of the signed token is that only Google can produce it and only your server judges it."
        ]
      },
      {
        "heading": "Reading the verdicts",
        "body": [
          "The decoded payload contains several independent verdicts. App integrity (appRecognitionVerdict) tells you whether Play recognises the binary: PLAY_RECOGNIZED is your genuine, unmodified app; UNRECOGNIZED_VERSION means a modified or sideloaded copy; UNEVALUATED means Play could not judge, often because of network or device issues. Device integrity (deviceRecognitionVerdict) reports labels such as MEETS_DEVICE_INTEGRITY (a genuine, certified device), MEETS_BASIC_INTEGRITY, MEETS_STRONG_INTEGRITY (hardware-backed checks passed), and MEETS_VIRTUAL_INTEGRITY for approved emulators. Account details (appLicensingVerdict) reports LICENSED or UNLICENSED — whether the user actually obtained the app from Play. Newer fields can add app-access-risk and Play Protect signals. The key skill is combining them by risk: a PLAY_RECOGNIZED app on a device meeting basic integrity might be fine for browsing but not for claiming a cash reward; an UNEVALUATED verdict from a user on a flaky network should trigger a retry or a softer check, not an instant ban."
        ]
      },
      {
        "heading": "Responding without punishing real users",
        "body": [
          "Hard-blocking on a single verdict is the most common Play Integrity mistake. Legitimate users run custom ROMs, older devices without strong hardware attestation, or phones where Play services hiccup — and every false block is a one-star review and a support ticket. Design graduated responses: allow low-risk actions, add friction (extra verification, rate limits, delayed rewards) for medium risk, and reserve hard blocks for combinations that almost never occur legitimately, such as an unrecognised app binary attempting a payment. Log verdict distributions before enforcing anything, so your thresholds come from your real user base rather than guesses. Also plan for quota and outages: if the Integrity API is unreachable, your app should degrade gracefully for low-risk actions instead of locking everyone out."
        ]
      },
      {
        "heading": "Honest limits",
        "body": [
          "Play Integrity alone is not enough, and Google says so itself. It attests the app and device, not the human — it does not replace user authentication, authorisation checks, or rate limiting on your server. A determined attacker on a rooted device can sometimes obtain valid-looking verdicts or route requests through a farm of real devices; integrity raises the cost of abuse, it does not end it. Tokens must be bound to actions and checked for freshness, or replay makes them worthless. And verdicts are probabilistic signals with real false positives, so treating them as absolute truth will hurt genuine users. Used as one strong signal inside a server-side risk system — alongside auth, rate limits, and behaviour analysis — it is one of the most effective anti-abuse tools Android offers. Used as a single client-side if-statement, it is decoration.",
          "Free scan CTA: Before adding attestation, check what your current build exposes. Run a free scan on checkmyapk.com — the Free plan covers 1 app or website, with findings explained in plain language."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "kotlin",
      "before": "// Before: apply the checks described in this guide",
      "after": "import com.google.android.play.core.integrity.IntegrityManagerFactory\nimport com.google.android.play.core.integrity.StandardIntegrityManager\nimport com.google.android.play.core.integrity.StandardIntegrityManager.PrepareIntegrityTokenRequest\nimport com.google.android.play.core.integrity.StandardIntegrityManager.StandardIntegrityTokenRequest\nimport java.security.MessageDigest\n\nprivate var tokenProvider: StandardIntegrityManager.StandardIntegrityTokenProvider? = null\n\nfun prepareIntegrity(context: Context, cloudProjectNumber: Long) {\n    val manager = IntegrityManagerFactory.createStandard(context)\n    manager.prepareIntegrityToken(\n        PrepareIntegrityTokenRequest.builder()\n            .setCloudProjectNumber(cloudProjectNumber)\n            .build()\n    ).addOnSuccessListener { tokenProvider = it }\n}\n\nfun requestToken(actionPayload: String, onToken: (String) -> Unit) {\n    val hash = MessageDigest.getInstance(\"SHA-256\")\n        .digest(actionPayload.toByteArray())\n        .joinToString(\"\") { \"%02x\".format(it) }\n    tokenProvider?.request(\n        StandardIntegrityTokenRequest.builder()\n            .setRequestHash(hash)\n            .build()\n    )?.addOnSuccessListener { response -> onToken(response.token()) }\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is Play Integrity enough to secure my app's API on its own?",
        "a": "No. It attests that requests come from your genuine app on a trustworthy device, but it does not authenticate the user or authorise actions. Combine it with proper login, server-side authorisation, rate limiting and abuse monitoring."
      },
      {
        "q": "Why do I get UNEVALUATED or UNRECOGNIZED verdicts during development?",
        "a": "Because the build was probably sideloaded or debug-signed rather than installed from Google Play. Test through an internal test track with Play App Signing, and use Play Console's verdict simulation for specific test scenarios."
      },
      {
        "q": "Should I block users who fail device integrity?",
        "a": "Not automatically. Custom ROMs and older devices can fail strong checks while being legitimate users. Use graduated responses by risk — allow low-risk actions, add friction for medium risk, and hard-block only clearly abusive combinations. ---"
      }
    ]
  }
];
