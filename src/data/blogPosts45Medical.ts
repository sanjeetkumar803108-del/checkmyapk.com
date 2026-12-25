import type { BlogPost } from './blogPostsApk';

export const MEDICAL45_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "magic-link-login-security-guide",
    "title": "Magic Link Login Security: How to Build Email Sign-In Links Safely",
    "metaTitle": "Magic Link Login Security: How to Build Email Sign-In Links Safely | CheckMyAPK",
    "metaDescription": "Build magic link authentication safely with hashed single-use tokens, short expiry, rate limits, and protections against forwarding and prefetching.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "7 min read",
    "keywords": [
      "magic link authentication",
      "passwordless email login",
      "secure login tokens",
      "magic link expiry"
    ],
    "excerpt": "Magic links remove passwords but turn an email inbox into a sign-in key. Learn how to issue, store, expire, and redeem login links without creating an easy account-takeover path.",
    "summaryPoints": [
      "Secure magic link authentication requires high-entropy tokens stored as hashes, short lifetimes, single use, and careful handling of email scanners and cross-device sign-in.",
      "This guide covers token design, redemption flow, abuse controls, and user experience details that keep passwordless email login practical."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Magic link authentication lets a user sign in by clicking a link sent to their email address instead of typing a password. The appeal is obvious: no password to remember, no password database to protect in the usual way, and a sign-in flow that works well on mobile. The risk is equally clear once you look at the mechanics. Anyone who can read that email, forward it, guess the token, or trick the user into opening it in the wrong context may be able to sign in as that user. A magic link is a bearer credential delivered through email, so it must be designed with the same care as a session token. Short expiry and single use are necessary, but they are not the whole design."
        ]
      },
      {
        "heading": "Generate tokens that cannot be guessed or reused",
        "body": [
          "Create each token with a cryptographically secure random generator and enough entropy that guessing is infeasible. A common approach is at least 32 random bytes encoded in a URL-safe format. Do not derive the token from the email address, user ID, timestamp, or a predictable sequence, and do not use a short numeric code in a link unless you also apply strict attempt limits and a very short lifetime. The link should contain the raw token once, in the email, while your database stores only a hash of that token. If your database is exposed, stored hashes should not be directly usable as login links. Use a fast cryptographic hash such as SHA-256 for high-entropy random tokens, because the token itself is already unguessable; the goal is to avoid storing a usable secret, not to slow down password guessing.",
          "Store metadata beside the hash: the user or pending account it belongs to, purpose, creation time, expiry time, whether it has been used, the IP address and user agent that requested it if your privacy policy allows, and a request identifier that lets you invalidate related links. Separate purposes strictly. A sign-in link, an email-change confirmation, and an account-recovery link should not be interchangeable, even if they share code. When a new link is requested, decide whether older unused links for the same purpose remain valid. Invalidating previous links reduces the window for misuse, but it can frustrate users whose email arrives slowly or who request a second link by mistake. Many products keep only the newest link valid and tell the user to use the most recent email."
        ]
      },
      {
        "heading": "Set expiry and redemption rules deliberately",
        "body": [
          "A magic link should live for minutes, not days. Ten to fifteen minutes is a common range for sign-in, adjusted for your users and email delivery reliability. Longer lifetimes help users with slow inboxes but also give an attacker more time to use a forwarded or leaked link. Whatever lifetime you choose, enforce it on the server using server time, mark the token used atomically when it is redeemed, and reject it after first successful use. Atomic redemption matters: two simultaneous requests with the same token should not both create sessions. A database update that only succeeds when the token is still unused, followed by checking how many rows changed, is a reliable pattern.",
          "Email security scanners and link preview services complicate redemption. Some corporate mail gateways fetch links automatically to inspect them, which can consume a single-use token before the user clicks. To handle this, avoid completing sign-in on a simple GET request that a scanner might make. Instead, let the link open a confirmation page on your site with a button such as \"Continue sign-in\" that submits a POST request to redeem the token. Scanners that only fetch the page will not submit the form, while the real user completes one extra click. That page should not display sensitive account details before redemption, and it should explain that the link will sign the user in. This pattern also reduces accidental sign-in when a user forwards the email or opens it in a shared mailbox."
        ]
      },
      {
        "heading": "Protect the request endpoint from abuse and enumeration",
        "body": [
          "The endpoint that requests a magic link is public, so it needs abuse controls. Apply rate limits by email address, IP address, and overall volume, with progressive delays or a challenge after repeated requests. Without limits, attackers can flood a victim's inbox, exhaust your email quota, damage sender reputation, or use your service to send unwanted mail. Return the same generic response whether or not the email belongs to an existing account, such as \"If an account exists for that email, we sent a sign-in link.\" Keep response timing reasonably consistent, and do not reveal account status through different error messages, redirects, or page content.",
          "Decide what happens when the email does not belong to an account. Some products create an account automatically after the link is clicked, which is convenient for consumer sign-up. Others require registration first. If you auto-create accounts, make that clear in the email and on the confirmation page so a person who receives an unexpected link understands what clicking will do. Also consider disposable email domains, typo domains, and role addresses according to your product policy. Do not silently merge a magic-link sign-in with an existing password account in a way that bypasses your normal account-linking rules. Email ownership proves control of that inbox at that moment; how much authority that grants should match your account model."
        ]
      },
      {
        "heading": "Handle cross-device sign-in and session creation safely",
        "body": [
          "A common flow starts on a laptop and ends on a phone, because the user opens email on the phone. After redemption, the session is created in the browser that clicked the link, which may not be the device where the user wanted to work. Some products accept this and tell users to open the link on the device they want to use. Others add a pairing step: the original device shows a short code or waits for approval, and after the email link is confirmed, the user approves signing in the original device. If you implement pairing, bind the approval to the specific pending request, expire it quickly, and show enough context, such as approximate location or device type, for the user to recognize it. Never let a link redeemed on one device silently create sessions on unrelated devices.",
          "When redemption succeeds, create a fresh session using your normal session protections, rotate any pre-login session identifier, and record the sign-in event for security notifications. For sensitive accounts, notify the user about a new sign-in and provide a way to review and revoke active sessions. Consider requiring an additional factor or step-up check before high-risk actions if the account was accessed only through email, especially when the email account itself may be the weakest link. Magic links prove inbox control; they do not prove that the person also holds a hardware key, knows a password, or approved a specific transaction.",
          "The example below shows token creation and hashed storage in Node.js. The raw token goes only into the emailed link."
        ]
      },
      {
        "heading": "Write emails and pages that reduce mistakes",
        "body": [
          "The email itself is part of the security design. Use a recognizable sender name and domain, a clear subject line, the product name, the expiry time, and a warning not to forward the link. Tell the user to ignore the email if they did not request it. Avoid putting sensitive account information in the email, and do not include the raw token anywhere except the link. Links should go directly to your domain over HTTPS, not through an unfamiliar redirector that trains users to click odd URLs. If your email provider rewrites links for click tracking, understand how that affects token handling, scanner behavior, and user trust; for authentication email, many teams disable click tracking on the sign-in link.",
          "On the confirmation page, show the email address the link was sent to in a masked or careful form if that helps the user confirm they are signing into the right account, and provide a way to cancel. After sign-in, land the user where they expected to go, but validate any return URL against an allowlist of paths on your own site. An open redirect after authentication can send a newly signed-in user to a phishing page that imitates your product. Keep return destinations relative and internal unless you have a specific, reviewed reason to do otherwise.",
          "Use this checklist before launch:",
          "Magic links can be a good passwordless option when email is already central to your product and the account risk fits inbox-based authentication. Build the token lifecycle carefully, expect scanners and forwarding, and the flow can stay simple for users without becoming a standing invitation to attackers."
        ],
        "bullets": [
          "Generate at least 32 random bytes per token with a secure generator.",
          "Store only a hash of the token, with purpose, expiry, and used status.",
          "Expire links in minutes and redeem them atomically, exactly once.",
          "Use a confirmation page with POST redemption to survive email scanners.",
          "Rate-limit requests and return generic responses to prevent enumeration.",
          "Invalidate or manage older links when a new one is requested.",
          "Validate post-login return URLs and keep them on your own site.",
          "Log request and redemption events without logging raw tokens."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Planning a passwordless launch? CheckMyAPK can scan your website or API surface for issues such as leaked keys, weak headers, and CORS mistakes, or review an APK for risky manifest flags. Start with the Free plan, which gives you 1 app or website slot for your main sign-in domain."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "import { randomBytes, createHash } from \"node:crypto\";\n\nfunction createMagicLinkToken() {\n  const rawToken = randomBytes(32).toString(\"base64url\");\n  const tokenHash = createHash(\"sha256\").update(rawToken).digest(\"hex\");\n  return { rawToken, tokenHash };\n}\n\nasync function requestMagicLink(email) {\n  const { rawToken, tokenHash } = createMagicLinkToken();\n  await db.loginTokens.create({\n    email: email.toLowerCase(),\n    tokenHash,\n    purpose: \"sign_in\",\n    expiresAt: new Date(Date.now() + 15 * 60 * 1000),\n    usedAt: null,\n  });\n\n  const url = `https://example.com/auth/magic?token=${encodeURIComponent(rawToken)}`;\n  await mailer.sendSignInLink(email, url);\n  return { message: \"If an account exists, a sign-in link was sent.\" };\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "How long should a magic link stay valid?",
        "a": "For sign-in, minutes rather than hours or days is the right scale. Many products use about 10 to 15 minutes, then let the user request a fresh link. Enforce expiry on the server and make each link single-use."
      },
      {
        "q": "Why store a hash of the token instead of the token itself?",
        "a": "If the database is exposed, raw tokens could be used immediately to sign in. Storing a hash of a high-entropy random token means the stored value cannot be pasted into a link, while your server can still hash the presented token and compare it."
      },
      {
        "q": "What if an email scanner clicks the link before the user?",
        "a": "Avoid completing sign-in on the initial page load. Let the link open a confirmation page and require a button press that submits a POST request to redeem the token, so automated fetching does not consume the link."
      }
    ]
  },
  {
    "slug": "account-takeover-prevention-guide",
    "title": "Account Takeover Prevention: Protect Users After Login Too",
    "metaTitle": "Account Takeover Prevention: Protect Users After Login Too | CheckMyAPK",
    "metaDescription": "Strengthen account takeover prevention with risk-based login checks, MFA, session controls, change notifications, and a tested recovery process.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "6 min read",
    "keywords": [
      "account takeover prevention",
      "account security monitoring",
      "suspicious login detection",
      "session protection"
    ],
    "excerpt": "Account takeover rarely ends at the login form. This guide covers prevention across sign-in, sessions, account changes, support recovery, and incident response.",
    "summaryPoints": [
      "Account takeover prevention requires more than a strong login page: it combines phishing-resistant authentication, anomaly detection, protected account changes, and fast session revocation.",
      "This article maps the main takeover paths and the controls that limit damage when one factor fails."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Account takeover happens when an attacker gains control of a user's account, whether by using a reused password, phishing a code, hijacking a session, abusing recovery, or persuading support to reset access. Prevention is often framed as a login problem, but mature account takeover prevention treats the whole account lifecycle as the attack surface. Attackers look for the weakest path: an old mobile endpoint, an email-change flow that does not notify the old address, a support process that accepts easily found information, or a session that never expires. Defending only the password field leaves those paths open. A layered program makes initial access harder, detects suspicious access quickly, limits what a hijacked session can change, and helps the real user recover without giving the attacker a second chance."
        ]
      },
      {
        "heading": "Map the takeover paths for your product",
        "body": [
          "Start by listing how someone can become, or act as, an account holder. Typical paths include password sign-in, passwordless email links, social sign-in, passkeys, authenticator codes, backup codes, password reset, email or phone change, support-assisted recovery, API tokens, and long-lived mobile sessions. For each path, ask what proof is required, what an attacker would need to steal or guess, what notifications are sent, and what changes become possible immediately afterward. This inventory often reveals inconsistencies: the web login requires a second factor, but the legacy API does not; changing a password requires the current password, but changing the email address does not; support can reset security settings with information that appears in a data breach.",
          "Prioritize by impact. Accounts that can move money, publish content, access private data, administer a workspace, or change security settings deserve stronger controls than low-risk accounts. Administrators and support staff accounts should be treated as high value even if your product is consumer-facing, because one compromised staff account can affect many users. Document the required assurance for each sensitive action, not just for sign-in. Viewing a dashboard, exporting data, adding a team member, changing payout details, and disabling multi-factor authentication should not all require the same level of proof."
        ]
      },
      {
        "heading": "Strengthen authentication with phishing-resistant options",
        "body": [
          "Passwords remain common, so protect them with breached-password screening, secure storage, and resistance to automated guessing. But where possible, offer passkeys or hardware-backed authentication, because origin-bound credentials are much harder to phish than typed passwords and one-time codes. If you support authenticator-app codes, protect enrollment with re-authentication and notify the user when a new factor is added. SMS codes can be better than nothing for some users, yet they are exposed to SIM swap and interception risks; treat them as a weaker factor and avoid using SMS alone to authorize high-risk changes.",
          "Multi-factor authentication only helps if recovery does not bypass it. Backup codes should be random, shown once, stored hashed, and invalidated after use. Regenerating backup codes should require a strong session and should notify the user. If a user loses every factor, recovery should be proportionate to account value: verified email plus a waiting period may be enough for a low-risk account, while financial or admin accounts may need stronger identity checks and manual review. Whatever you choose, write it down and train support to follow it. Improvised recovery under pressure is a classic takeover path, because attackers are often more persistent and better rehearsed than legitimate users in distress."
        ]
      },
      {
        "heading": "Detect suspicious access and respond in proportion",
        "body": [
          "Detection begins with knowing what normal looks like. Record sign-in time, device and browser characteristics, approximate location, network type, authentication method, and whether the device was previously seen. Use those signals to score risk, but avoid treating any single signal as proof. Travel, VPN use, new phones, and shared networks are normal. A correct password from a new device in a new country at an unusual hour, followed immediately by an email change attempt, is a different pattern. Combine signals and respond in steps: allow, allow with notification, require step-up verification, restrict sensitive actions, or block and alert.",
          "Notify users about security-relevant events in a way they can act on. New-device sign-in, password change, email change, new authenticator enrollment, backup-code regeneration, and API token creation should generate a notice to the existing contact points, with a clear path to secure the account if the user does not recognize the activity. Notifications sent only to a newly changed email address are useless to the victim, so send change notices to the old address as well and consider a delay before the new address can be used for recovery. Keep notification content free of secrets and links that themselves grant access; direct users to open the app or type your domain rather than training them to click urgent security links."
        ]
      },
      {
        "heading": "Protect sessions and sensitive changes after login",
        "body": [
          "A hijacked session can be as useful as a stolen password. Use secure, HttpOnly, SameSite cookies for web sessions, rotate session identifiers after sign-in and privilege changes, and set idle and absolute lifetimes that match account sensitivity. Bind sessions to device signals cautiously: strict IP binding breaks mobile users, but a sudden change in device, location, and behavior can trigger step-up checks. Show users their active sessions with device, location, and last-active information, and let them revoke sessions individually or all at once. When a password is changed because of suspected compromise, revoke other sessions and refresh tokens by default.",
          "Sensitive changes deserve their own gate. Require recent re-authentication, ideally with a strong factor, before changing email, password, phone number, payout destination, security settings, or team ownership. Add cooling-off periods for the highest-risk changes where the product allows it, and notify existing contact points before the change takes full effect. For team products, require approval from another admin for ownership transfer or removal of the last admin. These controls do not stop an attacker from viewing data in a hijacked session, which is why detection and revocation still matter, but they can prevent a temporary intrusion from becoming permanent control.",
          "The policy sketch below shows how actions can require different assurance levels. Adapt the levels to your product and enforce them on the server for every client, including mobile and API access."
        ]
      },
      {
        "heading": "Prepare recovery and incident response before you need it",
        "body": [
          "When takeover is suspected, speed and consistency matter. Define how support verifies identity, what evidence is acceptable, when to freeze sensitive changes, how to revoke sessions and tokens, and how to restore contact information. Give support tools that show recent security events, active sessions, and change history, with access logged and limited to staff who need it. Support agents should never ask for a password, full one-time code, or private key, and users should be told that clearly so phishing attempts stand out.",
          "For confirmed incidents, preserve logs, identify affected accounts, force credential resets through verified channels, revoke sessions and API tokens, and review changes made during the compromise window. Communicate plainly: what happened, what data or actions were involved if known, what you have done, and what the user should do next. Avoid blaming users for password reuse while still encouraging a unique password, a password manager, and a stronger factor. After the incident, review which path the attacker used and close it. If recovery was abused, tighten recovery. If a legacy endpoint lacked controls, remove or upgrade it. If notifications went to the wrong address, fix the change flow.",
          "Use this prevention checklist:",
          "Account takeover prevention is not a single feature. It is the discipline of making every path into an account, and every powerful action inside it, require proof that matches the risk. Build those layers before an attack, and a stolen password or hijacked session is far less likely to become full control of a user's account."
        ],
        "bullets": [
          "Inventory every sign-in, recovery, and account-change path.",
          "Offer passkeys or strong MFA, and protect factor enrollment and reset.",
          "Screen passwords against breaches and monitor login anomalies.",
          "Notify old and new contact points about security changes.",
          "Require recent re-authentication for sensitive actions.",
          "Let users view and revoke active sessions and tokens.",
          "Add cooling-off periods for payout, ownership, and contact changes.",
          "Train support on a written recovery policy and log recovery actions.",
          "Rehearse incident response, including mass session revocation."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "A safer account system starts with knowing your exposed surface. With CheckMyAPK, you can scan a website or API for leaked keys, header gaps, and CORS problems, or check an APK for manifest flags, using the Free plan's 1 app or website slot for your highest-value target."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "yaml",
      "before": "// Before: apply the checks described in this guide",
      "after": "account_actions:\n  view_dashboard:\n    requires: authenticated_session\n  export_private_data:\n    requires: recent_reauthentication\n  change_email_or_password:\n    requires: recent_reauthentication\n    notify: old_and_new_contact\n    revoke_other_sessions: true\n  disable_mfa_or_add_authenticator:\n    requires: strong_factor\n    notify: existing_contact_points\n  change_payout_destination:\n    requires: strong_factor\n    cooling_off_period: 24h\n    notify: existing_contact_points",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the most effective single control against account takeover?",
        "a": "There is no single control that covers every path, but phishing-resistant authentication such as passkeys, combined with protected recovery, removes many common attacks. Pair it with anomaly detection, change notifications, and session revocation for defense in depth."
      },
      {
        "q": "Why notify the old email address when an email change occurs?",
        "a": "If an attacker changes the account email, notices sent only to the new address reach the attacker. Notifying the old address gives the real user a chance to object and secure the account before recovery control moves."
      },
      {
        "q": "What should happen after a suspected takeover?",
        "a": "Revoke sessions and tokens, reset credentials through a verified channel, review recent account changes, and notify the user with clear next steps. Preserve logs for investigation and fix the path the attacker used so the same method does not work again."
      }
    ]
  },
  {
    "slug": "linux-vps-server-hardening-checklist",
    "title": "Linux VPS Server Hardening Checklist for Small Teams",
    "metaTitle": "Linux VPS Server Hardening Checklist for Small Teams | CheckMyAPK",
    "metaDescription": "A practical linux server hardening checklist: SSH keys, firewall rules, automatic updates, least-privilege users, and backups that actually restore.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "linux server hardening",
      "VPS security checklist",
      "SSH hardening",
      "unattended security updates"
    ],
    "excerpt": "A fresh VPS is reachable by the whole internet within minutes. This linux server hardening checklist covers the settings that matter most.",
    "summaryPoints": [
      "Start with key-only SSH, a default-deny firewall, and a non-root admin user with sudo.",
      "Enable automatic security updates, remove services you do not use, and keep logs and backups off the box.",
      "Finish by testing restores and reviewing exposed ports from outside, because a checklist you never verify is only a hope."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Renting a VPS takes minutes, and so does the first automated scan against its IP address. Bots continuously probe new servers for weak SSH passwords, open database ports, and unpatched services. Linux server hardening is the work of closing those easy doors before someone else finds them. You do not need exotic tooling; you need a short list of settings applied consistently, verified from the outside, and revisited as the server's role changes."
        ]
      },
      {
        "heading": "Lock Down SSH and User Accounts",
        "body": [
          "SSH is the front door, so treat it that way. Create a named admin user for yourself, grant sudo, and stop logging in as root directly. Install your public key, confirm key login works in a second session, and only then disable password authentication and root login in sshd_config. Keeping the existing session open while you test prevents the classic self-lockout.",
          "Use a strong passphrase on your private key and store it in a password manager or hardware key where possible. Limit which users may log in with AllowUsers or AllowGroups, set a sensible MaxAuthTries, and consider fail2ban or an equivalent to slow repeated attempts — it is not a substitute for key-only auth, but it reduces noise and brute-force pressure. Review ~/.ssh/authorized_keys periodically and remove keys belonging to people or laptops that no longer need access. Every key is a standing credential; stale keys are a quiet risk."
        ]
      },
      {
        "heading": "Default-Deny Firewall, Minimal Exposed Services",
        "body": [
          "Turn on a host firewall such as UFW or nftables with a default-deny inbound policy, then open only the ports the server's job requires — typically SSH, HTTP, and HTTPS. Databases, caches, admin panels, and metrics endpoints should listen on localhost or a private network, not the public interface. If your cloud provider offers a network firewall as well, use both: the provider layer protects you even if the host rules are edited badly.",
          "Then audit what is actually listening. Run ss -tulpn and account for every socket. Remove or disable services you do not use; each running daemon is patching burden and attack surface. After changes, scan the server from an external machine to confirm that what you think is exposed matches what the internet sees. Internal checks alone miss provider-level rules and IPv6 surprises — remember that a service bound to all interfaces may be reachable over IPv6 even if your IPv4 rules look tight."
        ]
      },
      {
        "heading": "Patch Automatically and Remove What You Do Not Need",
        "body": [
          "Most server compromises exploit known vulnerabilities with available fixes. Enable automatic security updates (for example unattended-upgrades on Debian/Ubuntu) so critical patches land without waiting for someone to remember, and reboot when a kernel update requires it — schedule a maintenance window rather than deferring indefinitely. Keep a simple record of what is installed and why; servers accumulate packages over years, and every unused package is another advisory to track.",
          "Prefer software from your distribution's repositories or the vendor's official repository, verify package signatures, and be careful with install scripts piped from the internet into a root shell. If you must use one, download it, read it, and pin a version. The same caution applies to adding third-party apt repositories: each one is a new party who can ship code to your server."
        ]
      },
      {
        "heading": "Least Privilege for Services and Files",
        "body": [
          "Run each application under its own unprivileged user, with file permissions that keep one service from reading another's configuration and secrets. Web servers should not be able to write to application code directories; uploads should land in a dedicated directory where script execution is disabled. Review sudo rules so they grant specific commands where practical rather than unrestricted root for every account, and require a password for sudo on interactive admin accounts unless you have a considered reason not to.",
          "Kernel and network sysctl settings can add depth — for example ignoring ICMP redirects, logging martian packets, and enabling SYN cookies — but apply them from a known-good baseline for your distribution rather than copying random lists. Test changes; an aggressive setting that breaks your networking at 2 a.m. teaches the wrong lesson."
        ]
      },
      {
        "heading": "Logging, Backups, and Recovery",
        "body": [
          "You cannot investigate what you did not record. Keep authentication and system logs, rotate them so the disk does not fill, and ship copies off the server so an attacker who gains root cannot erase the only evidence. At minimum, review failed login summaries and disk usage weekly, or alert on them automatically.",
          "Backups are part of hardening, not a separate topic. Back up configuration and data to a different location with separate credentials, encrypt backups at rest, and — the step everyone skips — test a restore onto a fresh machine. A backup that has never been restored is a hypothesis. Document the rebuild procedure: if this VPS disappeared tonight, what would you run, in what order, and where are the secrets needed to do it?",
          "A compact starting point for the SSH and firewall pieces looks like this. Adapt names and ports to your environment, and test SSH in a second session before closing the first."
        ]
      },
      {
        "heading": "The Checklist, in Order",
        "body": [
          "Hardening is not a one-time ceremony. New services get installed, temporary firewall openings become permanent, and team members leave. A short checklist reviewed on a schedule keeps a small VPS boring — and boring servers are the ones that stay yours."
        ],
        "bullets": [
          "Update all packages; enable automatic security updates.",
          "Create a named admin user with sudo; install SSH keys; disable root and password login.",
          "Enable a default-deny firewall; open only required ports; verify from outside, including IPv6.",
          "Remove unused services and packages; confirm every listening socket has an owner and a reason.",
          "Run applications as dedicated unprivileged users; tighten file and sudo permissions.",
          "Ship logs off-box; alert on auth failures and disk pressure.",
          "Back up off-server with separate credentials; test a full restore.",
          "Re-run this list quarterly and whenever the server's role changes."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Once your server is hardened, check what the public can still see: a free CheckMyAPK scan reviews your website or API surface for issues like exposed keys, missing security headers, and permissive CORS, and scans Android APKs for risky manifest flags. The Free plan gives you 1 app or website slot — point it at your production domain first."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "bash",
      "before": "// Before: apply the checks described in this guide",
      "after": "# Create an admin user and install your public key first, then:\nsudo tee /etc/ssh/sshd_config.d/99-hardening.conf >/dev/null <<'EOF'\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes\nAllowUsers deploy\nMaxAuthTries 3\nX11Forwarding no\nEOF\nsudo sshd -t && sudo systemctl reload ssh\n\n# Default-deny firewall: only SSH and web traffic inbound\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow OpenSSH\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable\nsudo ufw status verbose\n\n# See what is actually listening\nsudo ss -tulpn",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should I change the SSH port from 22?",
        "a": "Moving SSH to a non-standard port reduces log noise from automated scanners, but it is not a security control by itself and can complicate tooling. Key-only authentication, no root login, and a firewall matter far more; change the port only if the quieter logs are worth it to you."
      },
      {
        "q": "Are automatic updates safe for production servers?",
        "a": "Automatic security updates are generally safer than unpatched known vulnerabilities, especially for internet-facing services. Limit them to security updates, test on a staging box if you have one, and plan reboots for kernel updates instead of letting them wait indefinitely."
      },
      {
        "q": "What is the single most common VPS mistake?",
        "a": "Leaving a database, cache, or admin service listening on a public interface with weak or no authentication. Bind internal services to localhost or a private network, and confirm exposure with an external port scan after every change."
      }
    ]
  },
  {
    "slug": "database-security-best-practices",
    "title": "Database Security Best Practices for Web Applications",
    "metaTitle": "Database Security Best Practices for Web Applications | CheckMyAPK",
    "metaDescription": "Database security best practices: least-privilege accounts, private networking, encryption in transit and at rest, and backups you can restore.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "database security best practices",
      "database least privilege",
      "encrypt data at rest",
      "database backup security"
    ],
    "excerpt": "Your database holds the data attackers actually want. These database security best practices protect it without slowing your application down.",
    "summaryPoints": [
      "Keep databases off the public internet, give the application its own least-privilege account, and encrypt connections and storage.",
      "Patch the database engine, separate duties between app, migration, and read-only users, and protect backups with the same care as production.",
      "Finally, log access and test restores so a bad day stays recoverable."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Application bugs come and go, but the database is where the lasting value sits: user records, orders, tokens, and business data. That makes database security best practices less about exotic attacks and more about disciplined basics — who can connect, from where, with what permissions, and what happens to copies of the data once they leave the primary server. Get those right and many common breach paths close before they start."
        ]
      },
      {
        "heading": "Keep the Database Off the Public Internet",
        "body": [
          "The simplest and most effective control is network placement. A production database should listen only on a private network, a localhost interface, or a cloud security group that admits traffic solely from your application servers. It should never accept connections from the whole internet, even with a strong password, because exposed database ports are scanned constantly and a single leaked or guessed credential then becomes a direct path in.",
          "Apply the same thinking inside the network. Segment environments so a staging application cannot reach the production database, and so a compromised web server cannot reach unrelated internal systems. If developers need access for debugging, provide it through a bastion host or VPN with individual accounts and logging, not by opening the database port to office or home IP addresses that change and get forgotten. Review firewall and security-group rules on a schedule; temporary openings have a way of becoming permanent."
        ]
      },
      {
        "heading": "Separate Accounts With Least Privilege",
        "body": [
          "Your application should connect as its own database user with only the permissions it needs on only the schemas it uses — typically select, insert, update, and delete on specific tables. It should not be able to drop tables, create users, read other applications' databases, or act as a superuser. If the application is compromised, least privilege limits how much damage the stolen connection can do.",
          "Use separate accounts for separate jobs. Migrations run with a DDL-capable account that is used only during deploys. Reporting and analytics use a read-only account, ideally against a replica, so a heavy query or a leaked reporting credential cannot modify production data. Human administrators get individual accounts, never a shared admin login, so audit logs can attribute actions to a person and access can be revoked when someone leaves. Disable or remove default and unused accounts, and set strong, unique passwords or certificate authentication for every account that remains."
        ]
      },
      {
        "heading": "Encrypt in Transit and at Rest",
        "body": [
          "Database connections should use TLS with certificate verification, even inside a private network. Private networks reduce exposure; they do not make plaintext credentials and query results safe from a compromised neighbouring host or a misrouted connection. Configure the server to require encrypted connections where your engine supports it, and configure clients to verify the server certificate rather than accepting any certificate presented.",
          "Encrypt storage at rest using your cloud provider's encrypted volumes or the database's transparent data encryption, with keys managed in a KMS where possible. Understand what this does and does not do: at-rest encryption protects against stolen disks and snapshots, not against an attacker using valid application credentials. For especially sensitive fields, consider application-level encryption so plaintext exists only in the application, accepting the trade-offs in searchability and key management that come with it. Whatever layer you choose, protect and rotate the keys, and make sure losing a key does not mean losing the data."
        ]
      },
      {
        "heading": "Patch, Configure, and Reduce Surface",
        "body": [
          "Keep the database engine patched on a planned cadence, including minor releases that fix security issues, and test upgrades against a restored copy before production. Review configuration defaults: disable features you do not use, such as remote file access, unnecessary extensions, or verbose error details returned to clients. Turn off public or anonymous access modes, and confirm that sample databases and default users from installation are gone.",
          "Set sensible limits — connection counts, statement timeouts, and idle session timeouts — so a misbehaving client or an attacker with a low-privilege account cannot exhaust the server for everyone else. For PostgreSQL, enabling row-level security can add a useful second layer for multi-tenant data, but only when policies are tested as carefully as application code; an untested policy is either a lockout or a false sense of safety."
        ]
      },
      {
        "heading": "Protect Backups Like Production",
        "body": [
          "Backups are complete copies of your most sensitive data, often stored with weaker controls than the database itself. Encrypt backups, store them in a separate account or location with separate credentials, restrict who can download or delete them, and retain them only as long as you need. An attacker who cannot read the live database may happily take an old snapshot from a forgotten storage bucket, and ransomware operators specifically hunt backups to remove your recovery option.",
          "Test restores regularly onto an isolated environment, and time them. You need to know that the backup is complete, that the restore procedure works with current versions, and how long recovery actually takes. Document who can authorise a restore and where the encryption keys live. The day you need a backup is the worst day to discover it was silently failing for a month.",
          "The PostgreSQL example below shows the account-separation pattern: an application role with narrow grants, a read-only reporting role, and TLS required for network connections in pg_hba.conf.",
          "Example:\n# pg_hba.conf — require TLS for network connections from the app tier only\nhostssl  appdb  app_user   10.0.1.0/24  scram-sha-256\nhostssl  appdb  reporting  10.0.2.0/24  scram-sha-256"
        ]
      },
      {
        "heading": "Log Access and Review It",
        "body": [
          "Enable database audit or connection logging at a level you will actually review: successful and failed logins, privilege changes, and schema changes are high-value events. Ship logs off the database host so they survive compromise of the server itself, and alert on anomalies such as logins from new networks, mass exports, or permission grants outside a deploy window. Be careful not to log sensitive query parameters or full result sets; logs become another copy of the data and need the same protection.",
          "Finally, review access quarterly. List every account, its privileges, and its last login; remove what nobody can justify. Database security decays quietly as projects end and people move on, and a short recurring review is what keeps least privilege true in practice rather than only on the day you set it up."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Your database may be private while your public surface still leaks clues about it. A free CheckMyAPK scan checks your website or API for exposed keys, security headers, and CORS settings, and reviews Android APKs for manifest flags. With the Free plan's 1 app or website slot, you can verify your main domain in minutes."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "sql",
      "before": "// Before: apply the checks described in this guide",
      "after": "-- Application role: data access only, no DDL, no superuser\nCREATE ROLE app_user LOGIN PASSWORD 'use-a-secret-manager-value';\nGRANT CONNECT ON DATABASE appdb TO app_user;\nGRANT USAGE ON SCHEMA public TO app_user;\nGRANT SELECT, INSERT, UPDATE, DELETE\n  ON ALL TABLES IN SCHEMA public TO app_user;\nALTER DEFAULT PRIVILEGES IN SCHEMA public\n  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_user;\n\n-- Reporting role: read-only\nCREATE ROLE reporting LOGIN PASSWORD 'use-a-secret-manager-value';\nGRANT CONNECT ON DATABASE appdb TO reporting;\nGRANT USAGE ON SCHEMA public TO reporting;\nGRANT SELECT ON ALL TABLES IN SCHEMA public TO reporting;",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should my application connect to the database as the owner or superuser?",
        "a": "No. The application should use a dedicated account limited to the data operations it needs on its own schema. Owner and superuser accounts should be reserved for administration and migrations, used briefly and logged, so a compromised application cannot drop tables or create new users."
      },
      {
        "q": "Is encrypting the database volume enough?",
        "a": "Volume or transparent encryption protects against stolen disks and snapshots, which is worthwhile, but it does not stop an attacker who obtains valid credentials or exploits the application, because the database decrypts data for legitimate queries. Combine it with private networking, least privilege, and TLS."
      },
      {
        "q": "How often should I test database restores?",
        "a": "Test on a regular schedule — monthly is a reasonable starting point for many teams — and after major version or backup-tool changes. Each test should restore into an isolated environment, verify data integrity, and record how long recovery took."
      }
    ]
  },
  {
    "slug": "audit-logging-without-leaking-secrets",
    "title": "Audit Logging Best Practices Without Leaking Secrets",
    "metaTitle": "Audit Logging Best Practices Without Leaking Secrets | CheckMyAPK",
    "metaDescription": "Audit logging best practices that record who did what without leaking passwords, tokens, or personal data into your log files.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "5 min read",
    "keywords": [
      "audit logging best practices",
      "secure application logging",
      "log redaction",
      "security event logging"
    ],
    "excerpt": "Good audit logs answer who did what, when. Bad ones become a second database of secrets. Here is how to get the first without the second.",
    "summaryPoints": [
      "Log security-relevant events with actor, action, target, outcome, and time, in a structured format that is easy to search.",
      "Redact secrets and personal data before anything is written, protect logs in transit and at rest, and restrict who can read them.",
      "Retain logs long enough to investigate, alert on high-value events, and test that redaction actually works."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "When something goes wrong — a disputed account change, a suspected compromise, a customer asking who exported their data — audit logs are how you answer with facts instead of guesses. But logs are also one of the easiest places to accidentally create a new problem: a debug statement that prints an authorization header, an error handler that dumps a full request body, a third-party tool that faithfully stores every password reset token. Audit logging best practices are about capturing enough to investigate while making sure the log itself never becomes the breach."
        ]
      },
      {
        "heading": "Decide What Counts as an Audit Event",
        "body": [
          "Audit logs are not application debug logs, and mixing the two makes both worse. Define the security-relevant events your product must record: authentication successes and failures, password and email changes, permission and role changes, API key creation and revocation, data exports, billing changes, and administrative actions taken on behalf of users. For each event, record a consistent set of fields: a timestamp in UTC, the actor (user or service account ID), the action, the target resource, the outcome, and contextual data such as IP address and a request or correlation ID that ties the event to application logs.",
          "Structured logging — JSON or another machine-readable format with stable field names — pays off the first time you need to search across services or feed events into an alerting tool. Free-text messages with values embedded in sentences are hard to query and easy to leak through, because whatever a developer interpolates into the string ends up stored. Prefer an event schema with named fields, and review changes to that schema the way you review API changes."
        ]
      },
      {
        "heading": "Never Log Secrets or Sensitive Payloads",
        "body": [
          "The rule is simple: passwords, session tokens, API keys, reset links, authorization headers, and full payment details must never be written to logs, at any level, including debug and error paths. The most common leaks are not deliberate; they come from logging entire request objects, headers, or error responses from upstream services. Log identifiers and outcomes instead of payloads — user_id, key_id (the public identifier, not the secret), result: denied — and you keep the investigative value without the exposure.",
          "Personal data needs the same discipline. Email addresses, phone numbers, and free-text user content may occasionally be necessary for an investigation, but default to IDs and minimise what you store. Every field in a log is data you must protect, retain, and potentially disclose, so collect it on purpose. Where you need to correlate events involving a sensitive value without storing it, a keyed hash (HMAC) of the value lets you match occurrences without keeping the value itself."
        ]
      },
      {
        "heading": "Redact at the Source, and Test the Redaction",
        "body": [
          "Redaction should happen in your logging library or a shared wrapper before anything is written, not as a cleanup job afterwards — by then the secret has already travelled to disk, aggregators, and backups. Maintain an allowlist approach where practical: log known-safe fields explicitly rather than serialising whole objects and hoping a denylist catches every sensitive key. Denylists still help as a second layer for common names such as password, token, authorization, and cookie, applied recursively to nested objects.",
          "Then test it. Write unit tests that pass objects containing secrets through your logger and assert the output does not contain them, and add a CI check that greps new code for risky patterns such as logging request headers. Periodically search your stored logs for token-shaped strings; finding one is a signal to fix the source and rotate the exposed credential, because a secret in a log must be treated as compromised. If a real secret does land in logs, rotate it first and purge or restrict the affected log data according to your retention tooling."
        ]
      },
      {
        "heading": "Protect Logs in Transit and at Rest",
        "body": [
          "Logs deserve the same protection as the data they describe. Send them over TLS to your aggregator, encrypt storage at rest, and restrict read access to the people who need it for support, security, or operations — broad internal access to logs quietly becomes broad access to user activity. Separate duties where you can: the people who can deploy code should not automatically be able to delete the audit trail of what the code did.",
          "Make audit logs append-only or tamper-evident where your platform supports it, whether through object-lock storage, write-once buckets, or hash chaining. An attacker who gains application access will look for the logs; if they can edit history, your investigation starts from fiction. At minimum, ship logs off the application host promptly so compromising one server does not erase the record of how it was compromised."
        ]
      },
      {
        "heading": "Retention, Alerting, and Review",
        "body": [
          "Keep audit logs long enough to investigate incidents that are discovered late — many teams retain security events for a year or more — while balancing storage cost and data-minimisation duties. Document the retention period, enforce it automatically, and make sure deletion actually happens, including in backups and exports. Indefinite retention \"just in case\" steadily grows the blast radius of a log-store compromise.",
          "Logs nobody reads are only useful after the fact, so alert on the events that should never be routine: repeated authentication failures against one account, privilege grants outside deploy windows, bulk exports, audit-log access itself, and gaps in log delivery from a service. Tune alerts so they are rare enough to be believed. Finally, review a sample of audit events monthly: are the fields complete, is anything sensitive creeping in, and could you reconstruct a real incident from what is recorded? That small habit keeps the system honest.",
          "The example below shows a small structured audit logger in Node.js that allowlists fields and redacts known-sensitive keys before writing."
        ]
      },
      {
        "heading": "A Short Implementation Checklist",
        "body": [
          "Done well, audit logging is quiet insurance: invisible on normal days, decisive on the one day you need to know exactly what happened — and never the reason that day got worse."
        ],
        "bullets": [
          "Define audit events and a stable, structured schema with actor, action, target, outcome, and time.",
          "Log identifiers and outcomes; never log passwords, tokens, headers, or full payloads.",
          "Redact in the logging layer with an allowlist plus a sensitive-key denylist, and unit-test it.",
          "Ship logs off-host over TLS; encrypt at rest; restrict and audit read access.",
          "Make storage append-only or tamper-evident where possible.",
          "Set and enforce a retention period, including backups and exports.",
          "Alert on privilege changes, bulk exports, auth-failure spikes, and log-delivery gaps.",
          "Search stored logs periodically for leaked secrets; rotate anything found."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "While you tighten logging, verify your public surface too: run a free CheckMyAPK scan to check your website or API for leaked keys, security headers, and CORS issues, or scan an Android APK for risky manifest flags. The Free plan includes 1 app or website slot, enough to cover your main production property."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "js",
      "before": "// Before: apply the checks described in this guide",
      "after": "const SENSITIVE = new Set([\n  \"password\", \"token\", \"authorization\", \"cookie\", \"api_key\", \"secret\",\n]);\n\nfunction redact(value) {\n  if (Array.isArray(value)) return value.map(redact);\n  if (value && typeof value === \"object\") {\n    return Object.fromEntries(\n      Object.entries(value).map(([k, v]) =>\n        SENSITIVE.has(k.toLowerCase()) ? [k, \"[REDACTED]\"] : [k, redact(v)]\n      )\n    );\n  }\n  return value;\n}\n\nfunction audit(event, fields) {\n  // Allowlist: only these fields are ever recorded\n  const { actorId, action, targetId, outcome, ip, requestId } = fields;\n  const entry = {\n    ts: new Date().toISOString(),\n    event,\n    actorId,\n    action,\n    targetId,\n    outcome, // \"success\" | \"denied\" | \"failure\"\n    ip,\n    requestId,\n  };\n  process.stdout.write(JSON.stringify(redact(entry)) + \"\\n\");\n}\n\n// Usage: record identifiers and outcomes, never payloads or secrets\naudit(\"api_key.created\", {\n  actorId: \"user_123\",\n  action: \"create\",\n  targetId: \"key_abc\", // public key ID only, not the secret value\n  outcome: \"success\",\n  ip: req.ip,\n  requestId: req.id,\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "What is the difference between audit logs and application logs?",
        "a": "Application logs help developers debug behaviour and performance. Audit logs record security-relevant actions — who did what to which resource, with what outcome — in a structured, tamper-resistant form suitable for investigations and accountability. Keep them conceptually separate even if they share infrastructure."
      },
      {
        "q": "How long should audit logs be retained?",
        "a": "Long enough to investigate incidents discovered late; many teams keep security audit events for at least a year, subject to legal and contractual requirements. Whatever period you choose, document it, enforce deletion automatically, and protect the logs throughout their life."
      },
      {
        "q": "What should I do if a secret was written to logs?",
        "a": "Treat the secret as compromised: rotate or revoke it immediately, fix the logging code that emitted it, add a test so it cannot recur, and purge or restrict access to the affected log data. Deleting the log line alone is not enough, because copies may exist in aggregators and backups."
      }
    ]
  },
  {
    "slug": "fix-stack-trace-error-information-disclosure",
    "title": "Fix Stack Trace and Error Information Disclosure in Your API",
    "metaTitle": "Fix Stack Trace and Error Information Disclosure in Your API | CheckMyAPK",
    "metaDescription": "Stop stack trace disclosure in production. Learn secure error handling, generic API responses, logging, and testing steps that hide internal details.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "stack trace disclosure",
      "error information disclosure",
      "verbose error messages",
      "secure error handling"
    ],
    "excerpt": "A helpful error message for developers can become a map for attackers in production. Learn how to return safe, generic errors while keeping full detail in private logs.",
    "summaryPoints": [
      "Stack traces, SQL errors, file paths, and framework banners reveal how an application is built and where it breaks.",
      "This guide shows how to separate public error responses from private diagnostics, configure production error handling, and test every error path before release."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "When an API fails, the response should help the client decide what to do next without teaching an attacker how the server works. Stack trace disclosure happens when an unhandled exception, debug page, database error, or framework error handler returns internal detail to the caller. That detail can include absolute file paths, function and class names, library versions, SQL fragments, environment names, request parameters, and sometimes configuration values. None of that information helps a legitimate API consumer fix a malformed request, but it can shorten reconnaissance considerably.",
          "An attacker who sees a path such as a deployment directory, a database table name, or the exact exception type can choose more targeted payloads. Error messages also confirm whether a route, parameter, or internal service exists. For example, different responses for “user not found,” “database connection failed,” and “invalid token format” may reveal account existence or backend dependencies. The goal is not to make errors useless. The goal is to return a stable, documented error contract to clients and keep diagnostic detail in access-controlled logs."
        ]
      },
      {
        "heading": "What counts as sensitive error information",
        "body": [
          "Treat anything that describes implementation rather than the client's mistake as private. Stack traces are the obvious case, but verbose errors also include SQL syntax messages, ORM query text, hostnames of internal services, cloud resource names, operating system details, and framework version banners. A JSON response that echoes a full exception object is just as risky as an HTML debug page. The same applies to health endpoints that expose dependency addresses, build paths, or environment variables when a check fails."
        ]
      },
      {
        "heading": "Separate the public response from private logs",
        "body": [
          "Design one error envelope for the whole API. A practical shape contains a machine-readable code, a short human-readable message, and a correlation or request identifier. The client can quote that identifier in a support request, and your team can find the full exception in logs without exposing it in the response. Do not put the exception class, SQL statement, or internal hostname in the envelope. Keep codes stable so clients do not need to parse prose.",
          "Log the full detail server-side with structured fields: timestamp, request identifier, route template rather than raw sensitive URL values, status code, exception type, stack trace, and relevant non-secret context. Protect those logs like production data. Restrict access, set retention, and redact authorization headers, cookies, passwords, tokens, and personal data before logs leave the application. A safe public response loses much of its value if the same stack trace is copied into a public issue tracker or an unprotected log bucket."
        ]
      },
      {
        "heading": "Configure production error handling deliberately",
        "body": [
          "Every framework has a development mode that is helpful locally and dangerous publicly. Ensure production configuration disables debug pages and detailed exception rendering, and verify the setting in the deployed environment rather than trusting a local file. Environment variables can be missing, overridden, or set differently per service, so the safe behavior should be the default when configuration is absent. A service should fail closed to generic errors, not fall back to verbose output.",
          "Centralize handling in middleware or a global exception handler. Individual routes often forget a try/catch branch, and a database or downstream client error can bubble up with its original message. The central handler should map known domain errors to documented status codes and messages, then map everything unexpected to a generic 500 response. It should also handle errors thrown by authentication, body parsing, file handling, and upstream calls, because those paths are common sources of leaked detail.",
          "The example below shows the pattern in a Node.js style handler. It returns a correlation identifier and a generic message for unexpected failures, while logging the real error privately. Adapt the field names to your API standard, but keep the separation intact."
        ]
      },
      {
        "heading": "Cover the edges: gateways, workers, and default pages",
        "body": [
          "The application is not the only component that can talk too much. Reverse proxies, API gateways, load balancers, and static file servers have default error pages that may disclose product names and versions. Replace or suppress those pages where the platform allows it, remove unnecessary version headers, and make gateway errors match your API error format. A polished application response followed by a verbose proxy page still leaks information."
        ]
      },
      {
        "heading": "Test error paths like an attacker would",
        "body": [
          "Add automated tests that force failures and assert on what the response must not contain. Send malformed JSON, invalid identifiers, oversized payloads, unexpected content types, and requests that trigger downstream timeouts in a test environment. Check that responses contain no stack frames, file paths, SQL text, environment names, or exception class names. Snapshot tests for the public error envelope help catch accidental format changes during refactors.",
          "A short release checklist keeps this from regressing:"
        ],
        "bullets": [
          "Debug mode and detailed exception pages are disabled in production, with safe defaults if configuration is missing.",
          "A central handler maps unexpected errors to a generic response with a request identifier.",
          "Only explicitly public domain errors expose their message text.",
          "Logs capture full diagnostics with secrets redacted and access restricted.",
          "Gateway, proxy, and default server error pages do not disclose versions or internal paths.",
          "Tests force common failures and assert that responses contain no internal detail.",
          "Support staff can trace a request identifier from a user report to the private log entry."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Want a quick outside view of what your site or API exposes? Run a free CheckMyAPK scan to check your website/API surface and APK for issues such as leaked keys, manifest flags, headers, and CORS problems. The Free plan includes 1 app or website slot, so you can start with the asset that matters most."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "app.use((err, req, res, next) => {\n  const requestId = req.id || crypto.randomUUID();\n\n  if (err.isPublic) {\n    return res.status(err.status).json({\n      error: { code: err.code, message: err.message, requestId }\n    });\n  }\n\n  logger.error({ requestId, err }, \"Unhandled API error\");\n  return res.status(500).json({\n    error: {\n      code: \"internal_error\",\n      message: \"Something went wrong. Please try again later.\",\n      requestId\n    }\n  });\n});",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Is it ever safe to return a stack trace from an API?",
        "a": "Only in a local or tightly access-controlled development environment. In production, return a generic error with a request identifier and keep the stack trace in restricted logs, even for authenticated users, because accounts and tokens can be compromised."
      },
      {
        "q": "What should a good API error response contain?",
        "a": "A stable machine-readable code, a short message describing what the client can do, the appropriate HTTP status, and a correlation identifier for support. It should not contain exception types, SQL, file paths, internal hostnames, or echoed secret values."
      },
      {
        "q": "How do I find verbose errors I may have missed?",
        "a": "Force failures in a production-like environment: malformed bodies, invalid IDs, wrong content types, and downstream timeouts. Inspect application, gateway, and default server responses, and add automated tests asserting that internal detail never appears."
      }
    ]
  },
  {
    "slug": "bot-protection-captcha-for-apis",
    "title": "Bot Protection and CAPTCHA for APIs: A Practical Guide",
    "metaTitle": "Bot Protection and CAPTCHA for APIs: A Practical Guide | CheckMyAPK",
    "metaDescription": "Build bot protection for your API without blocking real users. Learn where CAPTCHA fits, risk signals, challenge design, and abuse testing.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "bot protection api",
      "captcha for api",
      "automated abuse prevention",
      "bot mitigation"
    ],
    "excerpt": "Bots target signup, login, search, and checkout APIs at machine speed. Learn how to layer bot protection and CAPTCHA so abuse gets expensive while legitimate clients keep working.",
    "summaryPoints": [
      "Effective bot protection for an API is layered: identify abusive traffic patterns, challenge only risky requests, and protect the endpoints bots value most.",
      "This guide explains where CAPTCHA helps, where it does not, and how to verify challenges safely on the server."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "Automated traffic is not automatically abusive. Search crawlers, uptime monitors, partner integrations, and your own mobile app all make programmatic requests. The problem is automation that creates fake accounts, stuffs credentials, scrapes content at scale, enumerates resources, or burns expensive compute. A good bot protection api strategy distinguishes those behaviors from legitimate use and raises the cost of abuse without punishing everyone else.",
          "CAPTCHA is one tool in that strategy, not the whole strategy. A challenge on a web form can slow bulk account creation, but an API endpoint that accepts direct requests needs server-side controls behind it. If the only protection is a widget in the browser, an attacker can skip the browser entirely and call the API. Every control described here should be enforced, or at least verified, on the server."
        ]
      },
      {
        "heading": "Start by naming the abuse you are preventing",
        "body": [
          "Different endpoints attract different bots. Signup and trial creation invite fake accounts. Login invites credential stuffing. Password reset and email verification invite spam and enumeration. Search, pricing, and listing endpoints invite scraping. Coupon, referral, and voting endpoints invite fraud. Expensive report generation or AI-backed endpoints invite cost abuse. Listing your high-value endpoints and the abuse each one enables tells you where friction is worth adding and where it would only hurt conversion."
        ]
      },
      {
        "heading": "Use layered signals instead of a single gate",
        "body": [
          "No single signal reliably separates bots from people. IP reputation helps but shared networks, mobile carriers, and VPNs mix good and bad traffic. User agent strings are trivially forged. Request speed matters, yet a fast user on a good connection is not a bot. Strong systems combine weak signals into a risk decision: velocity per account and network, failure ratios, device and browser characteristics where available, geographic consistency, account age, and behavior within a session.",
          "Apply the response in proportion to risk. Low-risk requests pass. Medium-risk requests might face tighter quotas, extra verification, or a challenge. High-confidence abuse can be blocked or given a generic failure that reveals little about the detection logic. Graduated responses reduce false positives and deny attackers a clean oracle: if every blocked request returns a detailed reason, they can tune their traffic until it passes."
        ]
      },
      {
        "heading": "Put CAPTCHA where a human is actually present",
        "body": [
          "CAPTCHA works when a person is interacting through a browser or app and the protected action is valuable enough to justify friction. Signup, login after repeated failures, password reset, and checkout are common placements. Showing a challenge on every login annoys users and trains them to solve challenges reflexively; showing one after risk signals appear focuses friction where it earns its keep. Accessibility matters as well: provide alternatives for users who cannot complete a visual challenge, and test the flow with assistive technology."
        ]
      },
      {
        "heading": "Verify challenges correctly on the server",
        "body": [
          "The most common CAPTCHA failure is verifying it only in the client. The browser or app obtains a token from the challenge provider and sends it with the request; your server must send that token to the provider's verification endpoint, check the result, and only then perform the protected action. Tokens are typically short-lived and single-use, so reject expired or replayed tokens and bind verification to the specific action where the provider supports action names or hostnames.",
          "Keep the provider secret key on the server, never in frontend code or a mobile app. Set a timeout on the verification call so a slow provider does not hang your endpoint, and log verification outcomes without logging the secret or full token. The example below shows the essential server-side check in generic form."
        ]
      },
      {
        "heading": "Protect the account lifecycle, not just the front door",
        "body": [
          "Bots that get past signup become tomorrow's abuse. Verify email ownership before granting valuable capabilities, delay sensitive features for brand-new accounts, and watch for clusters of accounts sharing devices, networks, or payment instruments. When abuse is confirmed, act on the cluster, not only the single account that tripped a rule, and make sure bans cannot be trivially evaded by changing one field.",
          "Login defense deserves special care because credential stuffing uses real passwords from other breaches. Combine challenge escalation after failures with breached-password screening at signup and reset, and encourage or require stronger authentication for sensitive accounts. Keep error messages generic so the login endpoint does not confirm which usernames exist. Monitor success rates: a sudden rise in successful logins from unfamiliar networks can signal a stuffing run that is working."
        ]
      },
      {
        "heading": "Test, tune, and watch for false positives",
        "body": [
          "Bot defenses decay as attackers adapt, so treat tuning as ongoing work. Track challenge solve rates, block rates, signup conversion, login success, and support complaints together; a defense that stops abuse by stopping customers is not working. Review sampled blocked traffic regularly to catch false positives, especially from shared networks, accessibility tools, and regions your team does not test from.",
          "Rollout sequence:"
        ],
        "bullets": [
          "Inventory high-value endpoints and the specific abuse each one attracts.",
          "Instrument traffic and outcomes to build a baseline before blocking anything.",
          "Add edge protections for volumetric and obvious scanner traffic.",
          "Escalate to CAPTCHA or extra verification based on combined risk signals.",
          "Verify every challenge token on the server, single-use and short-lived.",
          "Harden the account lifecycle with verification, delayed privileges, and cluster analysis.",
          "Monitor conversion and false positives alongside abuse metrics, and tune thresholds with data."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Before bots find the weak spots, see your public surface the way a scanner does. CheckMyAPK offers a free scan of your website/API surface and APK, covering areas such as leaked keys, manifest flags, headers, and CORS. Your Free plan comes with 1 app or website slot to get started."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "javascript",
      "before": "// Before: apply the checks described in this guide",
      "after": "async function verifyChallenge(token, remoteIp) {\n  const body = new URLSearchParams({\n    secret: process.env.CAPTCHA_SECRET,\n    response: token,\n    remoteip: remoteIp\n  });\n  const res = await fetch(\"https://provider.example/siteverify\", {\n    method: \"POST\",\n    body,\n    signal: AbortSignal.timeout(3000)\n  });\n  const data = await res.json();\n  return data.success === true;\n}\n\n// In the protected handler:\nif (!(await verifyChallenge(req.body.captchaToken, req.ip))) {\n  return res.status(400).json({ error: { code: \"challenge_failed\" } });\n}",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Does adding CAPTCHA to my signup form protect the API?",
        "a": "Not by itself. Attackers can call the API directly and skip the form. The server must verify the challenge token before creating the account, and alternate routes such as older API versions must enforce the same check."
      },
      {
        "q": "When should I show a CAPTCHA instead of showing it to everyone?",
        "a": "Escalate to a challenge when risk signals appear, such as repeated login failures, unusual velocity, or suspicious network patterns. Risk-based challenges focus friction on likely abuse and keep the normal flow fast for legitimate users."
      },
      {
        "q": "What if the CAPTCHA provider goes down?",
        "a": "Decide the fallback in advance. Low-risk actions may proceed with extra monitoring, while high-risk actions may be rejected or queued. Set timeouts on verification calls and test the outage behavior before it happens in production."
      }
    ]
  },
  {
    "slug": "api-gateway-security-best-practices",
    "title": "API Gateway Security Best Practices for Production APIs",
    "metaTitle": "API Gateway Security Best Practices for Production APIs | CheckMyAPK",
    "metaDescription": "Secure your API gateway with authentication, quotas, request validation, logging, and backend protection. Practical api gateway security best practices.",
    "category": "Web & API",
    "owaspRef": "OWASP Top 10",
    "publishedAt": "2026-12-25",
    "readTime": "4 min read",
    "keywords": [
      "api gateway security",
      "api gateway authentication",
      "gateway rate policies",
      "secure api architecture"
    ],
    "excerpt": "An API gateway is a powerful single entry point, and a valuable target. These practices help it enforce security consistently without becoming the weakest link.",
    "summaryPoints": [
      "API gateway security means using the gateway to authenticate clients, enforce quotas and payload limits, validate requests, and protect backends from direct access.",
      "This guide covers configuration, identity propagation, logging, and the mistakes that quietly undo gateway protections."
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": [
          "An API gateway sits between clients and your backend services, routing requests, applying policies, and presenting one consistent entry point. That position makes it an excellent place to enforce security uniformly: authentication, quotas, request size limits, and logging can be applied once instead of being reimplemented in every service. It also makes the gateway a high-value target and a potential single point of misconfiguration. Good api gateway security treats the gateway as a control plane for policy and a hardened piece of infrastructure in its own right.",
          "The central principle is defense in depth. The gateway should stop obviously invalid or unauthorized traffic early, but backend services must not blindly trust anything that arrives through it. If a backend can be reached directly, or if it accepts identity claims without verification, the gateway's policies become decoration. The practices below keep both layers honest."
        ]
      },
      {
        "heading": "Authenticate at the gateway, authorize in context",
        "body": [
          "The gateway is the right place to verify client credentials: API keys for partner integrations, OAuth access tokens for user-delegated access, and mutual TLS for service-to-service calls where appropriate. Validate tokens fully, including signature, issuer, audience, and expiry, rather than merely checking that a token is present. Reject malformed credentials early with generic errors that do not reveal which part failed.",
          "Authentication answers “who is calling,” but authorization answers “may they do this to that resource.” Route-level scopes and roles can be enforced at the gateway, yet resource-level decisions usually need application context, such as whether this user owns that order. Enforce coarse policy at the gateway and fine-grained checks in the service. Skipping the service-level check because “the gateway already authenticated them” is how authenticated users end up accessing each other's data.",
          "When the gateway forwards identity to backends, do it in a way backends can verify. Signed tokens or mutually authenticated connections with short-lived assertions are safer than plain headers that any caller could forge. Strip inbound headers that claim internal identity before adding your own, so a client cannot inject a header such as an internal user ID and have it passed through untouched. Backends should accept identity assertions only from the gateway's authenticated channel."
        ]
      },
      {
        "heading": "Lock down the path to backends",
        "body": [
          "Gateway policies only matter if traffic must pass through the gateway. Place backends in private network segments, restrict security groups or firewall rules so only the gateway can reach service ports, and require authentication on service-to-service calls. Periodically scan your public surface for forgotten direct routes: old load balancers, staging hostnames, debug ports, and cloud endpoints created during incidents have a habit of outliving their purpose.",
          "Apply the same thinking inside the platform. Admin interfaces for the gateway itself, including its configuration API and dashboard, should never be publicly reachable without strong authentication and network restrictions. Gateway configuration is effectively code that decides who may reach what, so changes should go through version control, review, and audit logging. A compromised gateway admin account can reroute or expose every API behind it."
        ]
      },
      {
        "heading": "Enforce quotas, payload limits, and timeouts",
        "body": [
          "A gateway is the natural place to protect backends from overload, whether the cause is abuse or a buggy client retry loop. Set request size limits appropriate to each route; a JSON endpoint rarely needs to accept multi-megabyte bodies, and upload routes should have explicit caps. Limit header count and size, reject absurdly long URLs, and cap concurrent connections per client where the platform supports it.",
          "Quotas should be tied to authenticated identity, not only IP address, so one abusive account cannot hide behind address rotation and many legitimate users behind one shared address are not punished together. Tier quotas by plan or client type, return clear quota headers and retry guidance, and make sure quota counters fail in a predictable way if the counting store is unavailable. For expensive endpoints, stricter per-route limits protect both availability and your cloud bill."
        ]
      },
      {
        "heading": "Validate requests and normalize what backends receive",
        "body": [
          "Schema validation at the gateway catches malformed requests before they consume backend resources. Validate content types, required fields, and basic types for public routes, and reject requests that do not match the published contract. This does not replace application-level validation of business rules, but it narrows the input space every backend must handle and produces consistent error responses.",
          "The configuration sketch below illustrates the policy bundle for one protected route: authentication required, identity headers stripped and replaced, payload capped, quota applied per client, and a tight upstream timeout. Syntax varies by product; the policy intent is what matters."
        ]
      },
      {
        "heading": "Protect data in transit and in logs",
        "body": [
          "Terminate TLS with modern protocol versions and strong cipher configuration, keep certificates automated so they never expire into an outage, and encrypt the gateway-to-backend hop as well, especially across shared networks. Verify upstream certificates rather than disabling verification for convenience; an unverified internal hop invites interception by anything that gains a foothold in the network. Forward client certificate or token information only through the verified identity mechanism described earlier."
        ]
      },
      {
        "heading": "Govern routes and versions like an attack surface",
        "body": [
          "Finally, test the gateway as an attacker sees it. Confirm unauthenticated requests are rejected, forged internal headers are stripped, oversized payloads fail cleanly, quotas trigger at the expected threshold, backends refuse direct connections, and error responses reveal no internal hostnames or versions. Repeat after major configuration changes, because gateway policy is easy to break with a single misplaced rule."
        ]
      },
      {
        "heading": "Check your app or website free",
        "body": [
          "Ready to check what your public API surface reveals? Run a free CheckMyAPK scan covering your website/API surface and APK, including checks such as leaked keys, manifest flags, headers, and CORS. The Free plan gives you 1 app or website slot to start with."
        ]
      }
    ],
    "codeDiff": {
      "filename": "example",
      "language": "yaml",
      "before": "// Before: apply the checks described in this guide",
      "after": "routes:\n  - path: /v1/orders\n    methods: [GET, POST]\n    auth:\n      required: true\n      token_validation: { issuer: \"https://auth.example.com\", audience: \"orders-api\" }\n    request:\n      max_body_bytes: 65536\n      strip_headers: [\"X-Internal-User\", \"X-Internal-Role\"]\n    quota:\n      per_client_per_minute: 300\n    upstream:\n      timeout_ms: 5000\n      retries: 0\n      tls_verify: true",
      "verifyCommand": "Run a free CheckMyAPK scan (Free = 1 app or website) and re-scan after fixing."
    },
    "faqs": [
      {
        "q": "Should authorization happen at the gateway or in the backend service?",
        "a": "Both. Enforce coarse policy such as scopes and roles at the gateway, and resource-level checks, such as whether a user owns a specific record, in the service where the context exists. Authentication at the gateway never replaces service-level authorization."
      },
      {
        "q": "How do I stop clients from bypassing the gateway?",
        "a": "Place backends on private networks that only the gateway can reach, authenticate service-to-service calls, and scan regularly for forgotten direct routes such as old load balancers or staging hostnames. Backends should also verify identity assertions instead of trusting plain headers."
      },
      {
        "q": "What should gateway logs contain, and what should they avoid?",
        "a": "Log route templates, status, latency, client identity, and request identifiers for correlation. Avoid authorization headers, API keys, cookies, full bodies, and sensitive query parameters, since gateway logs are widely shipped and long retained."
      }
    ]
  }
];
