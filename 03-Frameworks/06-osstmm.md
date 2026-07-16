# OSSTMM

## Intro

Penetration testing is not limited to networks and web applications. Organizations also need to evaluate people, physical security, wireless technologies, telecommunications, and data networks. OSSTMM (Open Source Security Testing Methodology Manual) provides a structured methodology for measuring how well security works across all of these areas. This lesson explains what OSSTMM is, its main principles, how it is used during assessments, and when Objective 1.3 expects OSSTMM instead of other frameworks.

---

## What OSSTMM Is

Imagine you perform a penetration test and find no critical vulnerabilities. The firewall is configured correctly, the servers are patched, and the web application passes security testing.

Does that automatically mean the organization is secure?

Not necessarily. An attacker might simply walk into the building, connect a laptop to an unused network port, or convince an employee to reveal sensitive information. Security is more than software and networks. It also includes people, physical security, wireless communications, and other operational controls.

OSSTMM (Open Source Security Testing Methodology Manual) is an open-source methodology developed by ISECOM for measuring operational security. Instead of asking, **"What vulnerabilities exist?"**, it asks, **"Do the organization's security controls actually work when they are tested?"**

Unlike PTES, which defines the penetration testing lifecycle, or OWASP, which focuses on web application vulnerabilities, OSSTMM measures how well security controls work across the entire organization in real-world situations.

---

## Evidence-Based Testing

One of the most important ideas in OSSTMM is **evidence-based testing**. Every finding must be supported by real evidence instead of assumptions or opinions.

For example, imagine you report that a server room is insecure. Simply saying *"the door looks easy to open"* is not enough. Instead, you should collect evidence such as a photograph showing the unlocked door, access logs showing unauthorized entry, or documentation proving that security personnel never responded. Every conclusion should come from something you observed during testing.

## The Five Security Channels

Instead of focusing only on applications or networks, OSSTMM evaluates security across five operational channels.

| Channel | What It Covers |
|---------|----------------|
| **Human Security** | People, security awareness, social engineering, and personnel behavior. |
| **Physical Security** | Buildings, doors, locks, barriers, and physical access. |
| **Wireless Communications** | Wi-Fi, Bluetooth, RF, and other wireless technologies. |
| **Telecommunications** | Voice systems, VoIP, telephone infrastructure, and other communication technologies. |
| **Data Networks** | Networks, routers, switches, firewalls, servers, and data communications. |

The idea is simple: security is only as strong as its weakest channel. A company may have excellent network security, but if anyone can enter the server room without authorization or employees regularly fall for phishing attacks, the organization is still vulnerable.

## Trust and Visibility

OSSTMM also evaluates how people, devices, and systems interact with each other. It looks at trust relationships and determines whether security controls can actually be trusted.

Another important concept is **visibility**. A security control is useful only if the organization can detect when it fails. For example, installing security cameras helps only if someone monitors them and responds when suspicious activity occurs. A firewall is also less effective if nobody notices configuration changes or reviews security alerts.

---

## Using OSSTMM in an Engagement

During an OSSTMM assessment, testers evaluate the five security channels: Human Security, Physical Security, Wireless Communications, Telecommunications, and Data Networks. Every finding is supported by evidence showing how well each security control performs.

Unlike many penetration tests that simply produce a list of vulnerabilities, OSSTMM produces measurable results. This allows organizations to compare one assessment with another and determine whether their security has improved over time.

For example, an organization might compare the results of two assessments:

```text
2025 Assessment
Physical Security: 72%

2026 Assessment
Physical Security: 90%
```

This helps management identify trends, measure improvements, and decide where additional security investments are needed.

---

## Choosing the Right Framework

OSSTMM scenarios usually mention operational security, physical security, wireless communications, telecommunications, evidence-based testing, or evaluating security across multiple operational channels. These situations point to OSSTMM instead of frameworks such as OWASP or PTES. The OSSTMM certifications are **OPSA** (OSSTMM Professional Security Analyst) and **OPST** (OSSTMM Professional Security Tester).

For example, suppose a company wants to evaluate employee awareness, badge readers, server room security, Wi-Fi security, telephone systems, and network infrastructure as part of one assessment. The correct framework is OSSTMM because it measures security across the entire organization instead of focusing on only one technology.

However, testing a web application for SQL injection belongs to OWASP. Questions about the seven phases of a penetration test belong to PTES. OSSTMM focuses on measuring how well an organization's security controls work in practice.

---

## Wrap-Up

OSSTMM is a peer-reviewed methodology for measuring operational security across five channels: **Human Security, Physical Security, Wireless Communications, Telecommunications, and Data Networks**. It uses evidence-based testing to verify that security controls actually work and produces measurable, repeatable results that organizations can compare over time.

For Objective 1.3, choose OSSTMM when a scenario focuses on operational security, physical security, evidence-based testing, or evaluating security across multiple operational channels rather than only web applications or the penetration testing lifecycle.

---

## Further Reading

- ISECOM (OSSTMM publisher) — https://www.isecom.org/
- OSSTMM 3 — https://www.isecom.org/OSSTMM.3.pdf