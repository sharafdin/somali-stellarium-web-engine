# Pre-Engagement Checklist — Hilaac Pay Engagement

The practical "before we test" checklists for the Hilaac Pay engagement. These tie together
everything from this chapter into things a tester actually ticks off. Nothing on the first scan
happens until every box is checked. (Concepts: [Pre-Engagement Activities](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/01-pre-engagement-activities.md)
and [Regulations and Standards](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/02-regulations-and-standards.md).)

> Reusable template — the boxes below are filled for the Hilaac Pay example.

---

## 1. Documents Signed

- [x] NDA signed (2026-06-02)
- [x] MSA signed (2026-06-05)
- [x] SOW signed, with ROE attached (2026-06-12)
- [x] ToS acknowledged
- [x] **Authorization letter signed by an authorized signer** (Abdullahi Warsame, CISO, 2026-06-15)

---

## 2. Legal & Authorization

- [x] Authorization letter names the testers and the exact date range
- [x] Signer has authority to approve testing (CISO)
- [x] Authorization covers every target on the list — and nothing beyond it
- [x] A way to revoke authorization in writing is understood
- [x] Tester source IPs documented (`198.51.100.20`, `198.51.100.21`)

---

## 3. Compliance (Regulations & Standards)

- [x] **PCI DSS** identified as the driving requirement (cardholder data in scope)
- [x] Cardholder data handling rules confirmed (no copying production card data)
- [x] Report format meets what the PCI assessor needs
- [ ] Any data-residency / privacy constraints confirmed with legal *(N/A this engagement)*

---

## 4. Scope Validation

- [x] SOW target list and authorization letter match exactly
- [x] All ROE exclusions removed from the working target list
- [x] CIDR range `203.0.113.0/28` re-verified as client-owned at kickoff
- [x] Cloud shared-responsibility boundary understood (test client config, not AWS)
- [x] One documented target list shared with all testers

---

## 5. Communications & Escalation

- [x] Primary contact confirmed (Mohamed Yusuf, Maryooleey lead)
- [x] Decision maker confirmed (Abdullahi Warsame, CISO)
- [x] **Emergency escalation has a name AND a 24/7 phone number** (Omar Farah, Ops Lead)
- [x] Client SOC has allowlisted tester source IPs
- [x] Status-update cadence agreed

---

## 6. Rules of Engagement Confirmed

- [x] Testing windows agreed, with time zone (EAT/UTC+3)
- [x] Exclusions list reviewed by both sides
- [x] Restrictions clear (no DoS, no prod data changes, no phishing without approval)
- [x] Reprioritization process agreed (stop, document, get written approval)
- [x] Credential storage/destruction rule agreed (encrypted vault, destroy within 7 days)

---

## 7. Go / No-Go Before First Scan (2026-07-13)

| Check | Status |
|-------|--------|
| All documents signed | ✅ |
| Authorization letter in hand | ✅ |
| Target list validated, exclusions removed | ✅ |
| Escalation contact reachable | ✅ |
| Inside an approved testing window | ✅ |

**All green → testing is authorized to begin.** If any box is missing or in doubt, **stop and
resolve it before scanning** — that is the entire point of pre-engagement.
