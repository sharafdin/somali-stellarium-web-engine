# MASVS

## Intro

Mobile applications store banking information, health records, location data, and authentication tokens. Testing them with only web security checklists misses mobile-specific risks such as local storage, platform APIs, reverse engineering, and offline behavior. MASVS, the Mobile Application Security Verification Standard, provides a framework for evaluating mobile application security. This lesson explains what MASVS is, its major domains, how assessments are performed, and when Objective 1.3 expects MASVS instead of OWASP Top 10 or MITRE ATT&CK.

---

## What MASVS Is

MASVS is the Mobile Application Security Verification Standard published by OWASP. It provides security requirements and verification criteria for Android and iOS applications.

Mobile security is different from web security because mobile devices introduce additional attack surfaces such as local storage, device keystores, deep links, push notifications, backups, and client-side binaries that can be reverse engineered. MASVS helps evaluate these areas that are not covered by traditional web checklists. When a scenario focuses on Android or iOS controls, secure storage, certificate pinning, or mobile-specific protections, MASVS is usually the correct framework.

## Topic 2: Major MASVS Domains

MASVS organizes mobile security requirements into eight domains: STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, and PRIVACY. These domains cover the major security areas that should be reviewed in Android and iOS applications.

STORAGE focuses on protecting data stored on the device. CRYPTO covers encryption and key management. AUTH focuses on authentication and authorization. NETWORK protects data in transit and includes TLS and certificate pinning. PLATFORM deals with operating system interactions such as permissions, intents, deep links, and WebViews.

CODE focuses on secure coding practices and third-party SDKs. RESILIENCE covers defenses against reverse engineering, tampering, rooting, and debugging. PRIVACY focuses on consent, data collection, retention, and sharing. Together, these domains provide a complete framework for evaluating mobile application security.

## Running a MASVS Assessment

A MASVS assessment combines static analysis and dynamic analysis on approved applications and devices. Testers may inspect binaries, perform testing on emulators and physical devices, monitor network traffic with permission, and test deep links and inter-process communication. Every finding should be mapped to the appropriate MASVS domain.

For example, static analysis may discover hardcoded API keys, dynamic testing may reveal tokens stored in cleartext, and network analysis may identify missing certificate pinning. These findings are then mapped to domains such as CRYPTO, STORAGE, NETWORK, or PRIVACY so developers can track remediation efforts. MASVS can also be used together with PTES for the engagement lifecycle and with MITRE ATT&CK Mobile for attacker emulation.

The required security level depends on the application's risk. A banking application usually needs stronger controls than a low-risk internal application. Testing should always reflect the sensitivity of the app instead of treating every application the same way.

---

## Choosing the Right Framework

MASVS scenarios usually involve Android or iOS applications and mention topics such as secure storage, certificate pinning, jailbreak detection, or other mobile security controls. A common mistake is selecting the OWASP Top 10 when the question is actually asking about mobile application verification.

For example, session tokens stored in cleartext belong to the STORAGE domain, bypassable certificate pinning belongs to NETWORK, and insecure Android components belong to PLATFORM. However, a browser-based web application with broken access control belongs to the OWASP Top 10, not MASVS. Hybrid applications often require both frameworks because MASVS covers the mobile platform and local storage, while OWASP covers the backend web application.

---

## Wrap-Up

MASVS is OWASP's mobile security verification standard and contains eight domains: STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, and PRIVACY. It is used for native and hybrid mobile applications when a scenario involves Android or iOS devices, secure storage, certificate pinning, or other mobile security controls.

For Objective 1.3, MASVS is usually the correct framework when the target is a mobile application. Web application risks point to the OWASP Top 10, pentest phases point to PTES, and attacker behaviors point to MITRE ATT&CK.

## Further Reading

- OWASP MASVS — https://mas.owasp.org/MASVS/
- OWASP Mobile Application Security Testing Guide (MASTG) — https://mas.owasp.org/MASTG/

