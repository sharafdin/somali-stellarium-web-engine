# Threat Modeling with STRIDE and DREAD

During the Threat Modeling phase of the PTES lifecycle, the Maryooleey team analyzes the architecture of Hilaac Pay's new mobile application and API. They use **STRIDE** to identify potential threats and **DREAD** to prioritize them.

## Identifying Threats (STRIDE)

The team reviews the login mechanism and API communication.

* **Spoofing**: Can an attacker forge a session token to act as another user? 
* **Tampering**: Can an attacker modify the API request to change a payment amount in transit?
* **Repudiation**: If a user makes a transaction, is there a secure audit log to prevent them from denying they made it?
* **Information Disclosure**: Does the API leak PII (Personally Identifiable Information) in error messages?
* **Denial of Service**: Can an attacker flood the API with requests and take down the payment service?
* **Elevation of Privilege**: Can a standard user modify their profile to become an administrator?

*Finding:* The team identifies a potential **Tampering** threat where the mobile app sends payment amounts in plain text without a signature.

## Scoring the Threat (DREAD)

The team uses DREAD to score the severity of this Tampering threat (on a scale of 1-10 for each category):

* **Damage (9/10):** Changing payment amounts would cause massive financial loss and reputational damage.
* **Reproducibility (10/10):** The attack is easily reproducible by intercepting traffic with a proxy.
* **Exploitability (8/10):** It requires some technical skill to intercept and modify the request, but tools like Burp Suite make it straightforward.
* **Affected Users (10/10):** All users of the mobile app are potentially affected.
* **Discoverability (9/10):** The lack of a signature is easy to spot in the API requests.

**Average Score:** 46 / 50 = **9.2 (Critical Risk)**

By using STRIDE and DREAD, Maryooleey can definitively show Hilaac Pay why this architectural flaw must be prioritized before launch.
