# Sample Agreements — Hilaac Pay Engagement

These are **compact sample excerpts** of the documents signed during the Hilaac Pay engagement, in
the order they were signed. Each one answers a different question. For the concepts behind each
document, see [Types of Agreements](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/04-types-of-agreements.md).

> **Fictional samples for study only — not legal templates.** Real documents are longer and must be
> reviewed by qualified legal counsel.

---

## 1. NDA — Non-Disclosure Agreement

**Answers:** *Will my secrets stay secret?* (confidentiality)

> **MUTUAL NON-DISCLOSURE AGREEMENT (excerpt)**
> Between **Hilaac Pay, Inc.** ("Disclosing Party") and **Maryooleey** ("Receiving Party").
> Effective date: 2026-06-02.
>
> 1. **Confidential Information** includes network diagrams, IP ranges, source code, credentials,
>    customer data, and all findings produced during the engagement.
> 2. The Receiving Party shall use Confidential Information solely to perform the engagement and
>    shall not disclose it to any third party.
> 3. Obligations survive for **three (3) years** after the engagement ends.
> 4. All test data and captured credentials shall be returned or securely destroyed on request.

---

## 2. MSA — Master Service Agreement

**Answers:** *What are the long-term rules between our two companies?* (ongoing business terms)

> **MASTER SERVICE AGREEMENT (excerpt)**
> Effective date: 2026-06-05. Governs all current and future engagements between the parties.
>
> - **Liability:** Each party's liability is limited to the fees paid for the engagement, except
>   for gross negligence or willful misconduct.
> - **Insurance:** Maryooleey maintains professional liability (E&O) coverage of $1,000,000.
> - **Payment terms:** Net 30 from invoice.
> - **Governing law:** Laws of the client's jurisdiction.
> - Individual projects are defined in separate Statements of Work under this MSA.

---

## 3. SOW — Statement of Work

**Answers:** *What exactly are we doing on this project?* (this engagement's scope and deliverables)

> **STATEMENT OF WORK #SOW-2026-014 (excerpt)**
> Under the MSA dated 2026-06-05. Signed 2026-06-12.
>
> - **Assessment types:** External network, web application, API, and cloud configuration review.
> - **Targets:** As defined in the attached [target list](./04-scope-and-target-list.md).
> - **Testing window:** 2026-07-13 through 2026-07-24 (details in the Rules of Engagement).
> - **Deliverables:** Findings report with risk ratings, executive summary, remediation guidance,
>   and a re-test of critical findings within 30 days.
> - **Rules of Engagement:** See attached ROE, incorporated into this SOW.
> - **Fee:** Fixed price, billed per MSA payment terms.

---

## 4. ToS — Terms of Service

**Answers:** *What are the rules for using the deliverables and platform?* (usage rules)

> **TERMS OF SERVICE (excerpt)**
>
> - The findings report is provided for Hilaac Pay's internal security use and its PCI DSS assessor.
> - Maryooleey's testing portal may be used only by named Hilaac Pay personnel.
> - Hilaac Pay shall not republish Maryooleey's methodology or tooling without written consent.

---

## 5. Authorization Letter — the centerpiece

**Answers:** *Are we legally allowed to test at all?* (written legal permission — the "get out of
jail" document). Without this signed, **no testing happens.**

> **HILAAC PAY, INC.**
> *Waberi, Mogadishu, Somalia · Authorization to Conduct Security Testing*
>
> Date: **2026-06-15**
>
> To Whom It May Concern,
>
> Hilaac Pay, Inc. authorizes **Maryooleey** and its named testers
> (**Mohamed Yusuf**, lead) to perform penetration testing against the systems listed in the attached
> target list (SOW #SOW-2026-014) during the period **2026-07-13 to 2026-07-24**.
>
> This testing is authorized by Hilaac Pay and includes scanning, enumeration, and controlled
> exploitation as limited by the Rules of Engagement. Testing of systems **not** on the attached
> target list, or any listed exclusion, is **not** authorized.
>
> Source IP addresses for the testing team are listed in the ROE. This authorization may be
> revoked in writing at any time.
>
> Signed,
>
> **Abdullahi Warsame**
> Chief Information Security Officer, Hilaac Pay, Inc.

---

## The Usual Order for a New Client

NDA → MSA → SOW → Authorization letter → Kickoff → Testing.
Confidentiality first, then long-term terms, then the specific project, then legal permission, then
work. This is exactly the order shown in the [scenario walkthrough](./01-scenario-walkthrough.md).
