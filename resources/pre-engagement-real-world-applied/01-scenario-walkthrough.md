# Scenario Walkthrough — From First Call to Kickoff

This is the full pre-engagement timeline for **Hilaac Pay**, step by step. Notice that none of
this is testing yet — every step is **planning, legal, or scoping work**. The first scan does not
happen until the very end. (See [Pre-Engagement Activities](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/01-pre-engagement-activities.md) for
the planning-vs-testing distinction, and [Legal and Ethical](../../01-Penetration-Testing-Foundations/02-Pre-Engagement-Activities/05-legal-and-ethical.md) for why
authorization comes before anything else.)

The cast:

- **Client:** Hilaac Pay, Inc. — online payments startup, hosted on AWS, subject to PCI DSS.
- **Tester:** Maryooleey — lead tester **Mohamed Yusuf**.
- **Key client contacts:** CISO **Abdullahi Warsame** (decision maker), Ops Lead **Omar Farah**
  (emergency escalation).

---

## The Three Pillars to Watch

As you read, track the three pillars from Lesson 1. By kickoff, all three must be true:

- **Alignment** — everyone agrees on purpose and outcomes.
- **Legality** — signed, written permission to test exists.
- **Scope** — exact targets and exclusions are defined.

---

## Timeline

| Date (2026) | Step | What happens | Document / concept |
|-------------|------|--------------|--------------------|
| May 28 | **Intro call** | Hilaac Pay explains the PCI DSS requirement from its bank. Maryooleey explains its process. No sensitive details shared yet. | Alignment begins |
| Jun 02 | **NDA signed** | Before Hilaac Pay shares architecture and IP details, both sides sign a mutual NDA. | NDA — confidentiality |
| Jun 05 | **MSA signed** | The two companies agree on long-term legal and business terms (liability, payment, governing law). | MSA — long-term terms |
| Jun 08 | **Scoping call** | Hilaac Pay and Maryooleey walk through systems: web app, payments API, AWS account. They decide what's in and out. | Scope definition |
| Jun 12 | **SOW signed** | This specific project is documented: assessment types, deliverables, timeline, price, and the embedded Rules of Engagement. | SOW — this project's scope |
| Jun 15 | **Authorization letter signed** | Hilaac Pay's CISO signs a letter giving Maryooleey written legal permission to test the named targets during the agreed window. | Authorization — legal permission |
| Jul 10 | **Kickoff meeting** | Final confirmation of contacts, escalation path, testing windows, and the target list. Everyone works from the same documents. | Alignment + readiness |
| **Jul 13** | **Testing begins** | First scan runs. *This is the first technical action of the engagement.* | Technical testing (not pre-engagement) |

---

## Why the Order Matters

- The **NDA comes before the scoping call** — Hilaac Pay won't reveal its AWS layout and IP ranges
  to an outside firm without confidentiality protection first.
- The **SOW and ROE come before authorization** — you can't grant legal permission for work that
  hasn't been defined yet.
- The **authorization letter comes before any testing** — without it, running even a single scan
  could be illegal. This is the hard line between planning and doing.

By July 13, all three pillars are satisfied: the CISO and Maryooleey agree on goals (**alignment**),
a signed authorization letter exists (**legality**), and a validated target list with exclusions is
in hand (**scope**). Only then does the keyboard work start.

---

## What Comes Next

- The documents signed above → [Sample Agreements](./02-sample-agreements.md)
- The rules embedded in the SOW → [Rules of Engagement](./03-rules-of-engagement.md)
- The validated targets and exclusions → [Scope and Target List](./04-scope-and-target-list.md)
- The final go/no-go before July 13 → [Pre-Engagement Checklist](./05-pre-engagement-checklist.md)
