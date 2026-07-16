# OWASP

## Intro

Web applications are among the most attacked systems in every industry. Customers, employees, and partners use them every day, and a single application flaw can expose sensitive data or business functions. OWASP (Open Web Application Security Project) provides a common framework for understanding and prioritizing these risks. This lesson explains what OWASP is, why the Top 10 is important, the major risk categories, and when Objective 1.3 expects OWASP instead of another framework.

---

## What OWASP Is

OWASP is a nonprofit organization that works to improve software security. It provides standards, testing guides, cheat sheets, tools, and other resources used by security professionals and developers.

Its main value is that it gives everyone a shared language. Clients, auditors, and developers already understand OWASP categories, so using those categories in your methodology and reports makes communication easier and helps speed up remediation. For example, reporting **Broken Access Control — IDOR on the `user_id` parameter** immediately tells developers what type of issue they are dealing with because they already know that category from training and security standards. This is much easier than using custom names that developers must first understand.

---

## The Top 10

The OWASP Top 10 is a regularly updated list of the most critical web application security risks. It is based on real-world data and community experience.

The purpose of the Top 10 is to help organizations prioritize their security efforts. Companies have limited time and budget, so they do not need a list of every possible vulnerability. Instead, they need to know which risks should be addressed first. During a short web application assessment, testers usually focus on common and high-impact problems such as broken access control, injection, session weaknesses, cryptographic failures, and security misconfigurations before spending time on rare edge cases.

Another important thing to remember is that the OWASP Top 10 changes over time. New risks appear and categories may change as technology evolves. Because of this, you should focus on understanding the major categories and how to test them instead of memorizing the exact ranking from a specific version of the Top 10.

---

## Major OWASP Top 10 Categories

The OWASP Top 10 2025 identifies the most important web application risks seen in modern environments. The current categories are Broken Access Control, Security Misconfiguration, Software Supply Chain Failures, Cryptographic Failures, Injection, Insecure Design, Authentication Failures, Software or Data Integrity Failures, Security Logging and Alerting Failures, and Mishandling of Exceptional Conditions. These categories represent the weaknesses that organizations should prioritize during web application assessments.

Some categories focus on authorization and configuration problems, such as Broken Access Control, Security Misconfiguration, Insecure Design, and Authentication Failures. Others focus on protecting data and software, including Cryptographic Failures, Software Supply Chain Failures, and Software or Data Integrity Failures. Injection remains one of the most common attack methods, while Security Logging and Alerting Failures reduce an organization's ability to detect attacks. Mishandling of Exceptional Conditions covers situations where applications fail to safely handle unexpected errors or abnormal conditions.

Together, these categories provide a common language for testers, developers, and organizations. During a web application assessment, findings are mapped to these categories so that vulnerabilities can be communicated clearly and remediation efforts can be prioritized effectively.

---

## Using OWASP in an Engagement

The OWASP Top 10 works best as a structured checklist inside a larger pentest methodology, not as a complete methodology by itself

A typical process looks like this:

```
Scope + ROE
      ↓
Recon and Mapping
      ↓
Testing by OWASP Category
      ↓
Validation
      ↓
Severity Rating
      ↓
Report with OWASP Labels and Business Impact
```

OWASP does not define the entire pentest lifecycle. PTES tells you when activities should happen during the engagement, and ATT&CK describes attacker behavior. OWASP focuses on which web application risks should be prioritized. During a web assessment, testers evaluate access control, authentication, injection, cryptography, security misconfigurations, insecure design, software supply chain risks, integrity controls, logging and alerting, and how the application handles unexpected conditions. Findings are then reported using OWASP categories. As a simple rule, web application risks point to OWASP, mobile applications point to MASVS, and seven engagement phases point to PTES.

---

## Choosing the Right Framework

OWASP scenarios usually describe web application vulnerabilities such as IDOR, SQL injection, weak password storage, exposed admin panels, or vulnerable libraries. In these situations, the question is usually asking for the correct OWASP category or the framework that applies to the finding. A common mistake is choosing OWASP when the scenario actually describes mobile applications (MASVS), attacker behaviors and TTPs (MITRE ATT&CK), or the seven phases of a pentest (PTES).

For example, changing a numeric ID and accessing another user's invoice is Broken Access Control. A database error after entering a single quote points to Injection. Passwords stored with unsalted MD5 are Cryptographic Failures. When a question compares OWASP categories with ATT&CK techniques, vulnerabilities such as Broken Access Control and Cryptographic Failures belong to OWASP, while attacker behaviors belong to ATT&CK.

---

## Wrap-Up

OWASP provides a shared vocabulary and priority list for web application security testing. You should understand the major Top 10 categories, map findings to the correct categories, and explain their business impact. The OWASP Top 10 should be used as a checklist within an authorized engagement and a complete pentest methodology, not as a replacement for legal authorization or PTES. For Objective 1.3, OWASP is usually the correct framework when a scenario describes web application risks or common vulnerability types.

## Further Reading

- OWASP — https://owasp.org/
- OWASP Top 10 — https://owasp.org/www-project-top-ten/
- OWASP Testing Guide — https://owasp.org/www-project-web-security-testing-guide/
