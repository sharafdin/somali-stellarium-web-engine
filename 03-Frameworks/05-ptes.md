# PTES

## Intro

Organizations often have different ideas about what a penetration test should include. Some expect only vulnerability scanning, while others expect a full assessment with exploitation and reporting. PTES (Penetration Testing Execution Standard) removes this confusion by defining the complete lifecycle of a professional penetration test. This lesson explains what PTES is, its seven phases, how it works with other frameworks, and when Objective 1.3 expects PTES instead of other frameworks.

---

## What PTES Is

PTES (Penetration Testing Execution Standard) is a framework that defines the complete process of a professional penetration test. Instead of focusing on a single activity such as scanning or exploitation, PTES organizes the entire engagement into a structured lifecycle, beginning with planning and ending with reporting.

Different organizations may have different expectations of what a penetration test includes. Some think it only means scanning for vulnerabilities, while others expect exploitation and post-exploitation activities. PTES removes this confusion by defining a complete methodology that describes every phase of a professional engagement from start to finish.

---

## The Seven PTES Phases

PTES divides a penetration test into seven phases. Each phase has a specific purpose, and together they provide a complete methodology for planning, performing, and documenting a professional penetration test.

Professional engagements following PTES use this lifecycle:

```text
Pre-Engagement Interactions
           ↓
Intelligence Gathering
           ↓
Threat Modeling
           ↓
Vulnerability Analysis
           ↓
Exploitation
           ↓
Post-Exploitation
           ↓
Reporting
```

The first three phases prepare the engagement. **Pre-Engagement Interactions** define the scope, Rules of Engagement (ROE), authorization, and schedule. **Intelligence Gathering** collects information about the target, while **Threat Modeling** decides which attack paths should receive the most attention.

The next three phases perform the technical work. **Vulnerability Analysis** identifies and validates weaknesses. **Exploitation** demonstrates the impact of confirmed vulnerabilities, and **Post-Exploitation** evaluates what an attacker could do after gaining access, such as privilege escalation or lateral movement. The final phase, **Reporting**, documents the findings, evidence, business impact, and remediation recommendations.

### How Threat Modeling Fits

One difference between the general penetration testing lifecycle and PTES is the **Threat Modeling** phase. It sits between **Intelligence Gathering** and **Vulnerability Analysis**, helping testers decide where to focus their efforts before technical testing begins.

**Intelligence Gathering** is about collecting information. You build a map of the environment without deciding where to attack.

For example, you might discover:

```text
vpn.company.com
mail.company.com
portal.company.com

Azure
Okta
Windows Active Directory
```

At this point, you only know **what exists**.

**Threat Modeling** begins after the information has been collected. Now you ask:

> **If I were a real attacker, what would I target first?**

Suppose the client is a bank. Based on your intelligence, you decide the most realistic attack path is:

```text
VPN
      ↓
Active Directory
      ↓
Domain Admin
      ↓
File Server
```

Nothing has been attacked yet. You're simply planning the most realistic and valuable attack path before beginning technical testing.

This attack path becomes the testing plan. The next phase, **Vulnerability Analysis**, looks for weaknesses along that path before any exploitation begins.

This is why PTES includes **Threat Modeling** as its own phase. Collecting information and deciding how to use that information are two different activities.

## Using PTES in an Engagement

PTES provides the overall structure for a penetration test, but other frameworks are used during specific phases. OWASP helps evaluate web application security during Vulnerability Analysis and Exploitation. MASVS provides guidance for mobile application testing. MITRE ATT&CK describes attacker behaviors used during Threat Modeling, Exploitation, and Post-Exploitation. CREST focuses on professional standards and report quality throughout the engagement.

These frameworks work together rather than replacing one another. PTES defines **when** each phase happens, while OWASP, MASVS, MITRE ATT&CK, and CREST provide guidance for **what** to test or **how** to perform specific parts of the engagement.

---

## Choosing the Right Framework

PTES scenarios usually mention the seven phases of a penetration test, such as Pre-Engagement Interactions, Intelligence Gathering, Threat Modeling, Vulnerability Analysis, Exploitation, Post-Exploitation, or Reporting. Questions about scope, Rules of Engagement (ROE), authorization, or the complete penetration testing methodology also point to PTES.

A common mistake is choosing PTES when the scenario actually focuses on web application vulnerabilities (OWASP), mobile application security (MASVS), or attacker behaviors and TTPs (MITRE ATT&CK). If the scenario describes the complete penetration testing lifecycle or the seven PTES phases, PTES is the correct framework.

---

## Wrap-Up

PTES defines the complete lifecycle of a professional penetration test through seven phases: Pre-Engagement Interactions, Intelligence Gathering, Threat Modeling, Vulnerability Analysis, Exploitation, Post-Exploitation, and Reporting. These phases help ensure that testing is planned, performed, and documented in a consistent and professional way.

For Objective 1.3, choose PTES when a scenario describes the end-to-end penetration testing process, the seven phases, or the overall penetration testing methodology. OWASP focuses on web application risks, MASVS focuses on mobile applications, MITRE ATT&CK focuses on attacker behaviors, and CREST focuses on professional assurance and accreditation.

---

## Further Reading

- PTES — http://www.pentest-standard.org/
- PTES Technical Guidelines — http://www.pentest-standard.org/index.php/PTES_Technical_Guidelines