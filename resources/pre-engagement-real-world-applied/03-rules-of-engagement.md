# Rules of Engagement — Hilaac Pay Engagement

This is a **filled-in ROE** for the Hilaac Pay engagement, written the way a real one would appear
inside the SOW. It is the document itself, not an explanation. For the meaning of each section, see
[Rules of Engagement](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/06-rules-of-engagement.md).

> Attached to and incorporated into **SOW #SOW-2026-014**. Client: Hilaac Pay, Inc. Tester:
> Maryooleey. (Fictional sample for study.)

---

## 1. Authorized Activities

External network scanning, web application testing, API testing, and AWS cloud configuration
review against the targets in the [target list](./04-scope-and-target-list.md). Controlled
exploitation is permitted only within the windows and limits below.

---

## 2. Exclusions (off-limits even though nearby systems are in scope)

| Excluded system | Reason |
|-----------------|--------|
| Production payment database cluster (`10.20.30.0/24`) | Live cardholder data; outage risk |
| Live charge endpoint `POST /v1/charge` on `api.hilaacpay.com` | Real transactions; financial impact |
| `admin.hilaacpay.com` (internal admin portal) | Out of scope this engagement |
| Underlying AWS infrastructure (hypervisor, physical hosts) | AWS responsibility — see [shared responsibility](./04-scope-and-target-list.md#cloud-shared-responsibility) |

**Exclusions override scope.** If a host is in an authorized range but on this list, it is not
tested.

---

## 3. Testing Windows (time zone: EAT, UTC+3)

| Activity | Dates (2026) | Hours |
|----------|--------------|-------|
| Scanning & enumeration | Jul 13 – Jul 17 | 09:00 – 17:00 EAT, weekdays |
| Controlled exploitation | Jul 20 – Jul 24 | 20:00 – 02:00 EAT, to avoid peak payment traffic |

Acting outside these windows is a violation even if the target and technique are otherwise allowed.

---

## 4. Test Cases (sample)

- Can an unauthenticated user reach cardholder data through `api.hilaacpay.com`?
- Can the customer dashboard be accessed without valid authentication (auth bypass)?
- Are AWS S3 buckets or IAM roles misconfigured to allow public or excessive access?
- Is the external network exposing services that are not required (attack surface)?

Findings in the final report will be linked back to these test cases.

---

## 5. Goal Reprioritization

If testing reveals something more important than the planned objectives (for example, an exposed
VPN or leaked credentials), Maryooleey will **stop, document it, and request written approval** from
the CISO before shifting focus. No scope change happens without written approval.

---

## 6. Business Impact

Findings are rated on technical severity (CVSS) **and** business impact. A vulnerability on the
public payments path is treated as far more serious than the same issue on an internal,
low-traffic page, because of financial, regulatory (PCI DSS), and reputational consequences.

---

## 7. Risk Tolerance

Hilaac Pay has **low tolerance for disruption** to live payments. Disruptive or exploitation
activity is restricted to the evening window in Section 3. No action that risks a payment outage
may be taken during business hours.

---

## 8. Common Restrictions

- **No denial-of-service (DoS/DDoS)** testing of any kind.
- **No modification or deletion of production data.**
- **No phishing or social engineering** of Hilaac Pay staff without separate written approval.
- Captured credentials are stored in an **encrypted vault** and **destroyed within 7 days** of the
  final report.

---

## 9. Communications & Escalation

| Role | Name | Contact |
|------|------|---------|
| Tester lead | Mohamed Yusuf (Maryooleey) | primary point of contact |
| Decision maker | Abdullahi Warsame, CISO | scope/approval decisions |
| Emergency escalation | Omar Farah, Ops Lead | 24/7 phone — call if a system is impacted |

If any system becomes unavailable or behaves unexpectedly, Maryooleey **stops the activity and calls
Omar immediately** — an email read the next morning is not acceptable.

---

## 10. Tester Source IPs

All testing originates from: `198.51.100.20`, `198.51.100.21`. Hilaac Pay allowlists these so its
SOC can distinguish authorized testing from real attacks.

---

**If there is any doubt about whether an action is allowed, stop and check this ROE before
continuing.**
