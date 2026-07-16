# Real World Applied — Frameworks

The lessons in the Frameworks chapter explain the *concepts* behind various industry standards, methodologies, and threat models. This folder shows those concepts applied to **a realistic engagement**, continuing the scenario from the Pre-Engagement chapter. Read a lesson, then read the matching artifact here to see what it actually looks like in practice.

> **Note:** Everything here is a fictional sample for learning. The company, people, and findings are invented. 

---

## The Scenario

Continuing with **Hilaac Pay, Inc.** (a small online payments startup), the fictional penetration testing firm **Maryooleey** has finished the pre-engagement phase. Now, the actual testing begins. 

Hilaac Pay's environment includes:
- A customer-facing web application.
- A new mobile application (iOS and Android).
- A backend API hosted on AWS.

To ensure a thorough and standardized assessment, Maryooleey's testers will rely on several industry frameworks to guide their methodology, threat modeling, testing, and reporting.

### Frameworks Used in this Scenario
In a real engagement, you do not use every single framework. You select the ones that fit the scope. For Hilaac Pay, we use:
- **CREST**: To ensure the chosen vendor is accredited and uses defensible practices.
- **PTES**: To guide the overall 7 phases of the engagement.
- **STRIDE & DREAD**: To identify and score specific threats during threat modeling.
- **OWASP Top 10**: To guide and map vulnerabilities for the web application.
- **MASVS**: To guide and map vulnerabilities for the mobile applications.
- **MITRE ATT&CK**: To emulate a real-world financial threat group and map their tactics.

### Frameworks NOT Used (and Why)
- **OSSTMM**: Focuses heavily on scientific, quantitative metrics. It is often too academic for a standard startup pentest, where PTES is more practical.
- **OCTAVE**: An *internal* business risk framework used by organizations to identify critical assets *before* they even hire a pentester. It's not a technical testing guide.
- **The Purdue Model**: A network architecture framework specifically for Industrial Control Systems (ICS) and factory equipment. Hilaac Pay is a software company and doesn't have an industrial environment.

---

## What's Inside

| File | What it shows | Based on lesson(s) |
|------|---------------|--------------------|
| [01-vendor-selection.md](./01-vendor-selection.md) | Why Hilaac Pay chose Maryooleey based on CREST accreditation | CREST |
| [02-engagement-methodology.md](./02-engagement-methodology.md) | How the team uses PTES to structure the engagement | PTES |
| [03-threat-modeling.md](./03-threat-modeling.md) | A practical example of using STRIDE and DREAD | STRIDE, DREAD |
| [04-web-and-mobile-testing.md](./04-web-and-mobile-testing.md) | Mapping findings to OWASP Top 10 and MASVS | OWASP, MASVS |
| [05-attacker-emulation.md](./05-attacker-emulation.md) | Using MITRE ATT&CK to emulate advanced threats | MITRE ATT&CK |
