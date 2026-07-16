# Frameworks Recap

## Intro

The CompTIA PenTest+ exam requires you to understand various industry frameworks, methodologies, and standards. Rather than memorizing every single detail of each one, it is more important to understand **why** each framework exists, **what** it is used for, and **how** it differs from the others.

This lesson provides a quick recap of the frameworks covered in this chapter, explains how they work together, and highlights key differences to help you choose the right framework for Objective 1.3 scenarios.

---

## The Frameworks at a Glance

* **MITRE ATT&CK** — A knowledge base of adversary **tactics and techniques**. Used for threat hunting, defense bypass, and attacker emulation.
* **OWASP Top 10** — The top 10 most critical **web application** security risks. Used when assessing web apps, APIs, and databases.
* **MASVS** — The Mobile Application Security Verification Standard. Used when assessing **mobile** applications (Android, iOS).
* **PTES** — The Penetration Testing Execution Standard. Defines the **seven phases** of a penetration test lifecycle (Pre-engagement to Reporting).
* **OSSTMM** — The Open Source Security Testing Methodology Manual. Focuses on **scientific, quantitative testing**, metrics, and measuring operational security.
* **CREST** — An international non-profit body that provides **accreditation** and establishes standardized, defensible testing practices.
* **STRIDE** — Microsoft's threat modeling framework used to **identify and categorize threats** (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege).
* **DREAD** — A risk assessment model used to **score and prioritize vulnerabilities** based on Damage, Reproducibility, Exploitability, Affected users, and Discoverability.
* **OCTAVE** — A risk assessment framework focused on organizational risk and identifying **critical business assets** rather than just technical vulnerabilities.
* **The Purdue Model** — A reference architecture for **Industrial Control Systems (ICS)** and Operational Technology (OT) that emphasizes network segmentation.

---

## How They Work Together

These frameworks are not mutually exclusive; they are often used together during a single penetration testing engagement.

For example, imagine you are hired to perform a penetration test on a company's web application:

1. You follow the **PTES** methodology to structure the engagement from pre-engagement interactions to the final report.
2. During threat modeling, you use **STRIDE** to identify potential threats to the application.
3. You use **DREAD** to score and prioritize the vulnerabilities you discover.
4. When testing the web application itself, you use the **OWASP Top 10** as your primary reference for finding and reporting flaws like SQL injection or broken access control.
5. If the engagement involves emulating a specific advanced persistent threat (APT), you map your attacks to the **MITRE ATT&CK** framework.

Each framework serves a specific purpose in the overall security lifecycle.

---

## Key Differences and "Look-Alikes"

The exam will often test your ability to distinguish between frameworks that seem similar but serve different purposes. 

### OWASP Top 10 vs. MASVS
* **OWASP Top 10** is for **web** applications. If the scenario mentions a browser, a web server, or SQL injection, choose OWASP.
* **MASVS** is for **mobile** applications. If the scenario mentions Android, iOS, mobile secure storage, or certificate pinning on a mobile device, choose MASVS.

### STRIDE vs. DREAD
* **STRIDE** is used to **identify and categorize** threats (e.g., "Is this a Spoofing attack or a Tampering attack?").
* **DREAD** is used to **score and prioritize** vulnerabilities after they have been identified (e.g., "How much Damage will this cause?").

---

## Wrap-Up

Understanding the core purpose of each framework will help you quickly eliminate incorrect answers on the exam. Look for key terms like "web" (OWASP), "mobile" (MASVS), "phases" (PTES), "metrics" (OSSTMM), "tactics" (MITRE ATT&CK), "industrial" (Purdue), or "critical assets" (OCTAVE) to point you in the right direction.
