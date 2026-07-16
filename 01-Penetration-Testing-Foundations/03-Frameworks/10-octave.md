# OCTAVE

## Intro

Not every system inside an organization is equally important, so before deciding what vulnerabilities to fix, organizations first need to know what is most valuable to the business. OCTAVE (Operationally Critical Threat, Asset, and Vulnerability Evaluation) is a risk assessment framework that helps organizations answer this by prioritizing critical assets over technical vulnerability severity. This lesson explains what OCTAVE is, its three phases, how it supports penetration testing, and when Objective 1.3 expects OCTAVE instead of other frameworks.

---

## What OCTAVE Is

Imagine a company hires you to perform a penetration test.

You discover they have:

* Hundreds of servers
* Dozens of web applications
* Thousands of employee computers
* Multiple databases

Should you spend the same amount of time testing every system?

Probably not.

A customer database is much more important than an internal training website. A payroll server is usually more valuable than a printer server. Some systems simply matter more to the business than others.

This is where **OCTAVE** comes in.

OCTAVE (Operationally Critical Threat, Asset, and Vulnerability Evaluation) is a risk assessment framework developed by Carnegie Mellon University's Software Engineering Institute (SEI). Instead of starting with vulnerabilities, OCTAVE starts with the organization's **critical assets**.

It asks:

> **What are our most valuable assets? What threats could affect them? What vulnerabilities put them at risk?**

Unlike PTES, which explains **how** to perform a penetration test, OCTAVE helps organizations decide **what should be protected first**.

---

## The Three OCTAVE Phases

OCTAVE divides the assessment into three simple phases.

```text
Identify Critical Assets
          ↓
Identify Vulnerabilities
          ↓
Develop Risk Management Strategy
```

Each phase builds on the previous one. You first identify what matters most, then evaluate the risks affecting those assets, and finally decide how those risks should be managed.

### Phase 1 – Identify Critical Assets

The first phase identifies the organization's most important assets.

These assets may include:

* Customer databases
* Patient records
* Banking systems
* Manufacturing systems
* Intellectual property
* Critical employees or business processes

For example:

```text
Hospital

Patient Records
Medication System
Emergency Services
```

or

```text
Bank

Customer Accounts
Online Banking
ATM Network
```

The goal is to answer one simple question:

> **What would seriously harm the organization if it were compromised or became unavailable?**

This phase usually involves business managers, department leaders, and IT staff because they understand what the organization depends on most.

---

### Phase 2 – Identify Vulnerabilities

Once the critical assets have been identified, the next step is to evaluate the systems protecting those assets.

This is where traditional security testing fits into OCTAVE.

Activities may include:

* Vulnerability scanning
* Penetration testing
* Configuration reviews
* Architecture reviews

For example, suppose the critical asset is the customer database.

```text
Internet
      ↓
Website
      ↓
Application Server
      ↓
Customer Database
```

Instead of testing random systems across the organization, the assessment focuses on the systems that protect the critical asset.

The question becomes:

> **Can an attacker reach or compromise one of our most valuable assets?**

This is where penetration testers often contribute technical findings to the overall OCTAVE assessment.

---

### Phase 3 – Develop a Risk Management Strategy

After identifying the vulnerabilities, the organization decides how to manage the risks.

Not every vulnerability can be fixed immediately, so OCTAVE helps prioritize them based on business impact rather than technical severity alone.

For example:

| Finding                 | Critical Asset    | Priority |
| ----------------------- | ----------------- | -------- |
| SQL Injection           | Customer Database | High     |
| Weak Password Policy    | HR Portal         | Medium   |
| Missing Security Header | Internal Wiki     | Low      |

The SQL injection is fixed first because it threatens one of the organization's most valuable assets.

The result is a practical risk management plan that explains which risks should be mitigated, accepted, transferred, or monitored.

---

## Using OCTAVE in an Engagement

OCTAVE is not a penetration testing methodology, but it guides where security efforts should be focused. A penetration tester may perform technical testing during Phase 2, but the assessment is guided by the critical assets identified during Phase 1 and the business priorities established during Phase 3.

For example, PTES defines the penetration testing lifecycle and OWASP guides web application testing, while OCTAVE identifies the organization's most important assets and helps prioritize risk based on business impact. These frameworks work together rather than replace one another.

---

## Choosing the Right Framework

OCTAVE scenarios usually mention critical business assets, organizational risk, business impact, self-directed risk assessments, or prioritizing security around what is most valuable to the organization. For example, a hospital identifying systems that need the highest level of security based on their importance to patient care points to OCTAVE.

However, questions about penetration testing phases belong to PTES, web application vulnerabilities to OWASP, threat categories to STRIDE, and vulnerability scoring to DREAD.

---

## Wrap-Up

OCTAVE is a risk assessment framework that helps organizations identify their most important assets, evaluate the threats and vulnerabilities affecting those assets, and prioritize security based on business impact. It follows three phases: identifying critical assets, identifying vulnerabilities, and developing a risk management strategy. 

For Objective 1.3, choose OCTAVE when a scenario focuses on organizational risk, critical business assets, business impact, or prioritizing security around what matters most to the organization.

## Further Reading

- OCTAVE (CERT/SEI) — https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=8419
- OCTAVE Allegro — https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=8422
