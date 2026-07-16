# DREAD

## Intro

A penetration test often finds many security problems, but organizations usually cannot fix all of them at once. Some vulnerabilities are much more dangerous than others. DREAD is Microsoft's risk scoring model that helps security teams decide which findings should be fixed first. This lesson explains what DREAD is, its five scoring categories, how it is used to prioritize risks, and when Objective 1.3 expects DREAD instead of other frameworks.

---

## What DREAD Is

Imagine you complete a penetration test and find twenty vulnerabilities.

Should the client fix all twenty immediately?

Probably not.

Some vulnerabilities have a much bigger impact than others. Some are easy to exploit, while others require special conditions. Some affect every customer, while others affect only one administrator.

This is where **DREAD** helps.

DREAD is Microsoft's risk scoring model. Instead of identifying threats, it helps security teams **prioritize** them. It scores each finding using five categories and produces an overall risk score. The higher the score, the higher the priority.

Instead of asking, **"What threats exist?"**, DREAD asks, **"Which threats should we fix first?"**

---

## The Five DREAD Categories

DREAD scores every finding using five categories.

| Letter | Category | Simple Question |
|--------|----------|-----------------|
| **D** | Damage | How much damage could this cause? |
| **R** | Reproducibility | Can the attack be repeated easily? |
| **E** | Exploitability | How easy is it to exploit? |
| **A** | Affected Users | How many users are affected? |
| **D** | Discoverability | How easy is it to find the vulnerability? |

A simple way to remember them is by asking these five questions whenever you discover a vulnerability.

---

## Understanding DREAD

Imagine you discover a SQL injection vulnerability.

You evaluate it using the five DREAD categories.

```text
How much damage could it cause?
        ↓
Damage

Can the attack be repeated every time?
        ↓
Reproducibility

How easy is it to exploit?
        ↓
Exploitability

How many users could be affected?
        ↓
Affected Users

How easy is it for attackers to find?
        ↓
Discoverability
```

Each category is usually scored from **1 to 10**. The five scores are added together to produce a total risk score.

For example:

| Category | Score |
|----------|------:|
| Damage | 10 |
| Reproducibility | 9 |
| Exploitability | 9 |
| Affected Users | 8 |
| Discoverability | 8 |
| **Total** | **44** |

A score of **44** means the vulnerability should be treated as **Critical** and fixed immediately.

---

## Scoring Severity

The total DREAD score determines the overall severity.

| Total Score | Severity |
|-------------|----------|
| **40–50** | Critical |
| **30–39** | High |
| **20–29** | Medium |
| **10–19** | Low |

Higher scores mean higher priority for remediation.

For example, a public SQL injection that exposes customer data may receive a Critical score, while a missing security header on an internal application may receive a Low score.

The purpose of DREAD is not to find vulnerabilities. Its purpose is to help organizations decide **which vulnerabilities should be fixed first.**

---

## Using DREAD in an Engagement

DREAD is usually used after vulnerabilities have already been identified.

Once a penetration tester confirms the findings, each one can be scored using the five DREAD categories. The final scores help organizations prioritize remediation based on risk instead of trying to fix every issue at the same time.

Many organizations also use DREAD together with other frameworks. For example, STRIDE helps identify the type of threat, while DREAD helps decide how important that threat is.

---

## Choosing the Right Framework

DREAD scenarios usually mention **risk scoring**, **prioritization**, or the five DREAD categories.

For example:

- A vulnerability receives a score of **45** and must be fixed immediately.
- A client asks which findings should be fixed first.
- A security team compares vulnerabilities based on damage, exploitability, and affected users.

These situations point to DREAD.

A common mistake is confusing DREAD with STRIDE.

- **STRIDE** identifies the **type of threat**.
- **DREAD** determines the **priority of the threat**.
- **MITRE ATT&CK** describes attacker techniques.
- **PTES** defines the penetration testing lifecycle.

If the question asks you to score or prioritize risks, DREAD is usually the correct answer.

---

## Wrap-Up

DREAD is Microsoft's risk scoring model. It scores vulnerabilities using five categories: **Damage, Reproducibility, Exploitability, Affected Users, and Discoverability**. The total score helps organizations prioritize which vulnerabilities should be fixed first.

For Objective 1.3, choose DREAD when a scenario focuses on risk scoring, prioritizing findings, or the five DREAD categories. Questions about threat classification belong to STRIDE, attacker behaviors belong to MITRE ATT&CK, and penetration testing phases belong to PTES.

---

## Further Reading

- DREAD Risk Assessment (OWASP) — https://owasp.org/www-community/DREAD_Risk_Assessment_Model