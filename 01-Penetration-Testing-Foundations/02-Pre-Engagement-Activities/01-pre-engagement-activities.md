# Pre-Engagement Activities

## Intro

Pre-engagement is everything that happens before the first scan or exploit. This is where you get everyone on the same page, handle the legal side, and lock down scope so the test doesn't go wrong. Objectives 1.1 and 1.2 are in this chapter. The key skill is knowing the difference between planning and hands-on testing.

---

## Planning vs. Technical Testing

There are two kinds of work: what you do *before* you touch anything, and what you do *to* the systems. Pre-engagement is the first kind — planning, scoping, agreements, authorization, and stakeholder meetings. Technical testing is the second — recon, scanning, exploitation, active assessment.

The exam often mixes the two in a scenario, so practice sorting them. Signing an NDA and defining IP ranges? Pre-engagement. Running nmap or exploiting SQL injection? Technical testing.

---

## The Three Pillars

Every engagement rests on three foundations. Keep them as a checklist:

- **Alignment** — stakeholders agree on the purpose and expected outcomes
- **Legality** — written permission to test actually exists
- **Scope** — exact targets and exclusions are defined

If any one of these is missing, something breaks. No alignment leads to disappointed clients. No legality means illegal testing. No scope leads to gaps or overreach. In practice they come together — the CISO wants risk reduced, legal wants signed authorization, the network team wants exact CIDR blocks. Pre-engagement is where all three get sorted out. Objective 1.1 is essentially a summary of this foundation.

---

## The Key Documents

A few standard documents appear on almost every engagement. Each one answers a different question:

- **NDA** — confidentiality
- **MSA** — long-term business terms
- **SOW** — this project's scope and deliverables
- **ToS** — usage rules
- **Authorization letter** — legal permission to test

Match the concern to the document. Scope dispute? That's the SOW. Worried about confidentiality? The NDA. Need legal cover to test at all? The authorization letter. For a new client, they usually flow in order: NDA, then MSA, then SOW, then authorization letter, then kickoff, then testing. One document, one job. We cover each agreement type fully in [Types of Agreements](./04-types-of-agreements.md).

---

## Communication and Risk Controls

Signatures aren't the whole story. Pre-engagement also sets up what keeps a test from causing a crisis: escalation paths (who to call when something breaks), exclusions (systems that are off-limits), testing windows (when testing is allowed), and a clear look at the risk to the tester if an outage happens.

New testers often skip the escalation path. If your exploit takes down a production server at 2 AM, an email that gets read in the morning is useless. You need a name and a number agreed on in advance. Same with timing: if trading systems can't be touched during market hours, that goes into the SOW or ROE before testing starts, not after. These controls aren't optional — they're the difference between a professional engagement and an incident.

---

## Defining Scope

Scope must be precise. Vague scope fails in both directions — you either test systems you weren't authorized to touch, or you miss assets the client assumed were covered.

So scope gets written in concrete terms: CIDR ranges for networks, domains and subdomains for external presence, URLs for web apps, and clear exclusions for anything off-limits. "The internal network" is not scope. "10.0.0.0/16 except 10.0.50.0/24, the backup VLAN" is. Dev and staging subdomains get listed by name, not assumed. The rule that keeps you safe: if it isn't in the SOW, don't test it without a written amendment.

---

## Working With Stakeholders

A pentest touches a lot of people, and they don't all care about the same things. Technical staff, executives, legal, and operations each see the engagement differently. Good communication means speaking to each group in their own terms.

Talk risk and coverage with the CISO. Talk IP ranges and firewall rules with the network engineer. Talk authorization and data handling with legal. A solid kickoff leaves you with named contacts for technical questions, emergency escalation, and status updates. That collaboration across testers, clients, and stakeholders is what Objective 1.2 is about.

---

## Wrap-Up

Pre-engagement isn't the test — it's the foundation the test stands on. Keep the three pillars in mind, know which document handles which concern, and stay clear on the line between planning and hands-on work. The rest of this chapter covers each piece one at a time: regulations, assessment types, agreements, legal and ethical considerations, rules of engagement, target selection, and the cloud shared responsibility model.
