# Scope and Target List — Hilaac Pay Engagement

This is the applied version of three lessons at once: which **assessment types** were chosen
([Types of Assessments](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/03-types-of-assessments.md)), the precise **target list**
([Target Selection](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/07-target-selection.md)), and who owns what in the cloud
([Shared Responsibility Model](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/08-shared-responsibility-model.md)).

> Attached to SOW #SOW-2026-014. (Fictional sample for study — addresses use the reserved
> documentation ranges from RFC 5737.)

---

## 1. Scope Worksheet

| Question | Answer |
|----------|--------|
| What is being tested? | Hilaac Pay's external payments platform |
| Assessment types | External network, web application, API, cloud configuration |
| Hosting | Amazon Web Services (single account, one region) |
| Compliance driver | PCI DSS annual test required by acquiring bank |
| Testing window | 2026-07-13 to 2026-07-24 (see [ROE](./03-rules-of-engagement.md#3-testing-windows-time-zone-eat-utc3)) |
| Authorized by | Abdullahi Warsame, CISO ([authorization letter](./02-sample-agreements.md#5-authorization-letter--the-centerpiece)) |

---

## 2. Effective Target List (IN scope)

The list testers actually work from. Built from the SOW + authorization letter, with ROE exclusions
removed.

**CIDR range**

- `203.0.113.0/28` — Hilaac Pay external edge (16 addresses). Verified still owned by client on
  2026-07-10.

**Individual IP addresses** (with purpose, not just raw addresses)

| IP | Purpose |
|----|---------|
| `203.0.113.10` | Web/API gateway (load balancer) |
| `203.0.113.11` | Customer dashboard front end |

**Domains and subdomains**

- `www.hilaacpay.com` — marketing + customer login
- `api.hilaacpay.com` — payments API
- `dashboard.hilaacpay.com` — customer dashboard

**URLs** (for web/API precision)

- `https://dashboard.hilaacpay.com/login`
- `https://api.hilaacpay.com/v1/` (read/test endpoints **except** the live charge endpoint below)

---

## 3. Exclusions (OUT of scope)

Removed from the target list even though some sit inside in-scope ranges:

- Production payment database cluster — `10.20.30.0/24`
- Live charge endpoint — `POST /v1/charge` on `api.hilaacpay.com`
- Internal admin portal — `admin.hilaacpay.com`
- AWS-owned infrastructure (see shared responsibility below)

> **Discovering a new subdomain or host during recon does not authorize testing it.** New assets
> are documented and reported; written approval is required before touching them.

---

## 4. Cloud Shared Responsibility

Because Hilaac Pay runs on AWS, it can only authorize testing of the parts **it** controls. AWS
owns the rest. (See [Shared Responsibility Model](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/08-shared-responsibility-model.md).)

| Layer | Owner | In this engagement? |
|-------|-------|---------------------|
| Physical data center, hardware | AWS | No — not Hilaac Pay's to authorize |
| Hypervisor / virtualization | AWS | No |
| Guest OS, patching, configuration | Hilaac Pay | Yes |
| Application & API code | Hilaac Pay | Yes |
| IAM, security groups, S3 bucket policies | Hilaac Pay | Yes (cloud config review) |
| Customer/cardholder data | Hilaac Pay | Tested only via in-scope app paths |

**Key point:** Hilaac Pay cannot grant permission to attack AWS's infrastructure. The engagement
tests Hilaac Pay's *configuration and code* on top of AWS, not AWS itself. DoS against AWS is also
prohibited by AWS policy and by the [ROE](./03-rules-of-engagement.md#8-common-restrictions).

---

## 5. Validation Before Testing

Before July 13, the lead tester confirmed:

- The SOW target list and the authorization letter **match exactly**.
- All ROE exclusions are **removed** from the working list.
- The `203.0.113.0/28` range still belongs to Hilaac Pay (re-verified at kickoff).
- Every tester works from this one documented list — no improvising.

Continue to the final pre-flight: [Pre-Engagement Checklist](./05-pre-engagement-checklist.md).
