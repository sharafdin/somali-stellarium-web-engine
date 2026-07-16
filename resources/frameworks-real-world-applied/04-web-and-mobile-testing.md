# Testing with OWASP and MASVS

During the Vulnerability Analysis and Exploitation phases, the Maryooleey team targets Hilaac Pay's web application and mobile application. They use different frameworks depending on the platform.

## Web Application (OWASP Top 10)

For the customer web portal, the team references the **OWASP Top 10**.

* **Action:** A tester enters a malicious payload (`' OR 1=1--`) into the login field.
* **Result:** The application returns a database error. The tester successfully extracts the username table.
* **Mapping:** This finding is documented in the report as **A03:2021-Injection**. 

* **Action:** A tester changes the `user_id` parameter in the URL from `105` to `106` and views another user's invoice.
* **Result:** Unauthorized access to data.
* **Mapping:** This finding is documented as **A01:2021-Broken Access Control**.

By mapping findings to the OWASP Top 10, Hilaac Pay's developers can easily look up standardized remediation advice.

## Mobile Application (MASVS)

For the new iOS and Android applications, the OWASP Top 10 is not sufficient because it doesn't cover device-level risks. The team uses **MASVS (Mobile Application Security Verification Standard)**.

* **Action:** The tester downloads the Android APK, decompiles it, and searches the source code. They find a hardcoded AWS API key.
* **Mapping:** This is documented under the **MASVS-CODE** (Code Quality and Build Setting Requirements) domain.

* **Action:** The tester runs the iOS app and checks the local SQLite database stored on the device. They find that session tokens are saved in cleartext instead of the secure iOS Keychain.
* **Mapping:** This is documented under the **MASVS-STORAGE** (Data Storage and Privacy Requirements) domain.

Using the right framework ensures that mobile-specific vulnerabilities are caught and categorized correctly.
