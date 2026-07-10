# STRIDE

## Intro

Before you exploit anything, it helps to think about the different types of threats a system might face. STRIDE is Microsoft's threat modeling framework, and it organizes security threats into six categories. Each category represents a different type of attack and the security property it targets. This lesson explains what STRIDE is, its six threat categories, how it is used during threat modeling, and when Objective 1.3 expects STRIDE instead of other frameworks.

---

## What STRIDE Is

Imagine your team is reviewing a new web application before it goes live.

Where do you begin?

Do you test for SQL injection first? Do you review authentication? Do you check for data leaks?

Without a structured approach, it is easy to overlook important security risks.

This is where **STRIDE** helps.

STRIDE is Microsoft's threat modeling framework. Instead of focusing on individual vulnerabilities, it helps developers and penetration testers think about the different **types of threats** a system might face before testing begins.

Instead of asking, **"Which vulnerability should I test first?"**, STRIDE asks, **"What kinds of attacks could happen to this system?"**

This makes STRIDE a **threat modeling** framework. It is commonly used during system design and during the **Threat Modeling** phase of a penetration test to identify possible threats before exploitation begins.

---

## The Six STRIDE Categories

STRIDE organizes threats into six categories. Each category protects an important security property.

| Letter | Threat | Security Property |
|--------|--------|-------------------|
| **S** | Spoofing | Authentication |
| **T** | Tampering | Integrity |
| **R** | Repudiation | Non-repudiation |
| **I** | Information Disclosure | Confidentiality |
| **D** | Denial of Service | Availability |
| **E** | Elevation of Privilege | Authorization |

A simple way to remember them is by asking one question for each category.

| Threat | Simple Question |
|---------|-----------------|
| **Spoofing** | Can someone pretend to be another user? |
| **Tampering** | Can someone change data without permission? |
| **Repudiation** | Can someone deny performing an action because there are no logs? |
| **Information Disclosure** | Can someone see information they should not see? |
| **Denial of Service** | Can someone stop the system from working? |
| **Elevation of Privilege** | Can someone gain higher permissions than they should have? |

These six questions form a simple checklist that helps identify security threats before detailed testing begins.

---

## Understanding STRIDE

Imagine you are reviewing an online banking application.

Instead of randomly testing the application, you walk through each STRIDE category one by one.

```text
Can someone pretend to be another customer?
        ↓
Spoofing

Can someone change account balances?
        ↓
Tampering

Can someone perform a transfer without leaving logs?
        ↓
Repudiation

Can someone view another customer's account details?
        ↓
Information Disclosure

Can someone make the banking website unavailable?
        ↓
Denial of Service

Can someone become an administrator?
        ↓
Elevation of Privilege
```

By asking these six questions, you can identify many security risks before searching for specific vulnerabilities. This makes STRIDE useful during both application design and penetration testing.

---

## Using STRIDE in an Engagement

STRIDE is usually used during **Threat Modeling**. Developers and penetration testers review a system and examine every important component using the six STRIDE categories.

For example, when reviewing an API they might ask:

- Can users spoof another user's identity?
- Can data be modified?
- Are important actions recorded in audit logs?
- Can sensitive information be exposed?
- Can attackers make the service unavailable?
- Can users gain administrator privileges?

This structured approach helps teams identify threats early and design better security controls before vulnerabilities are exploited.

---

## Choosing the Right Framework

STRIDE scenarios usually ask you to **classify a threat** into one of the six categories.

For example:

- A user pretends to be another user → **Spoofing**
- An attacker changes database records → **Tampering**
- A user denies making a transaction because there are no audit logs → **Repudiation**
- Sensitive customer records are exposed → **Information Disclosure**
- An attacker makes a website unavailable → **Denial of Service**
- A normal user gains administrator access → **Elevation of Privilege**

A common mistake is confusing STRIDE with other frameworks.

- **STRIDE** classifies different **types of threats**.
- **DREAD** prioritizes and scores security risks.
- **MITRE ATT&CK** describes attacker behaviors and techniques.
- **PTES** defines the penetration testing lifecycle.

If the question asks you to identify or classify a threat, STRIDE is usually the correct answer.

---

## Wrap-Up

STRIDE is Microsoft's threat modeling framework. It organizes security threats into six categories: **Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege**. These categories help developers and penetration testers identify security threats before or during testing.

For Objective 1.3, choose STRIDE when a scenario asks you to classify threats by type. Questions about scoring risks belong to DREAD, attacker behaviors belong to MITRE ATT&CK, and penetration testing phases belong to PTES.

---

## Further Reading

- Microsoft Threat Modeling (STRIDE) — https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats
- Microsoft Threat Modeling Tool — https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool