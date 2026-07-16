# Regulations and Standards

## Intro

Two words get mixed up constantly in this space: *regulations* and *standards*. The difference is simple but important. Confusing them can cost a client money and a tester credibility. This lesson sorts them out and maps the major ones to the industries they govern.

---

## The Core Distinction

A **regulation** is a law. Break it and you face real penalties — fines, lawsuits, or loss of a license. A **standard** is a documented set of best practices. Violating a standard isn't breaking the law, but it can still cost you contracts.

Here's where it gets tricky: PCI DSS is a *standard*, not a law — but the card brands require it contractually, so for a merchant it's effectively mandatory. GDPR, on the other hand, is a real *regulation* with global reach and real consequences. So when a client says "we need this for PCI compliance," that's a standard driving the work. When they say "our HIPAA audit requires it," that's a regulation.

A quick way to keep them straight: **GDPR, GLBA, and HIPAA are regulations. PCI DSS and ISO 27001/27002 are standards.**

---

## GDPR

The EU's General Data Protection Regulation governs how personal data of EU citizens is handled — and it applies worldwide, not just inside Europe. A U.S. startup collecting EU email addresses is on the hook.

For a tester, that means any EU personal data you find during a test is a *regulatory* finding, not just a technical one. Handle it carefully. A Data Protection Officer may need to review the report. If testing turns up unencrypted EU citizen data, take it to legal and the DPO — never into a public write-up.

---

## GLBA

The Gramm-Leach-Bliley Act is the U.S. financial privacy law. It requires safeguards like encryption, access controls, and ongoing security assessments for institutions that handle consumer financial data.

This is why many banks and financial firms run annual pentests — GLBA is the reason. When it's the driver, scope focuses on the systems that touch financial data. The online banking and loan portals are in. Internal HR, which doesn't process financial data, is typically out.

---

## HIPAA

HIPAA protects U.S. healthcare data — protected health information, or PHI — through physical, administrative, and technical safeguards.

PHI is among the most sensitive data there is, so the stakes during testing are higher. Accidentally exposing it can trigger breach-notification requirements. Healthcare engagements often come with tighter NDAs.

---

## PCI DSS

The Payment Card Industry Data Security Standard protects cardholder data. Its Requirement 11 specifically calls for regular vulnerability scanning and penetration testing. That single requirement makes PCI the most common reason pentests get commissioned.

When PCI is the driver, the target is the cardholder data environment — the CDE. Reporting also changes: an SOW might reference PCI Requirement 11.3, and the report maps findings to PCI control objectives rather than just listing CVEs. Remember — PCI is a standard, not a law, but for any merchant that takes cards, it's mandatory in practice.

---

## ISO/IEC 27001 and 27002

These two go together, so learn them as a pair. **27001** defines the requirements for an Information Security Management System — the ISMS. **27002** provides the implementation guidance for the actual controls. The easy way to remember: 27001 is the *what*, 27002 is the *how*.

Clients certified against ISO may want findings mapped to specific Annex A controls. A weak-access-control finding, for example, gets mapped to its matching Annex A control so the compliance team has clean audit evidence.

---

## Reading the Stakeholders

Compliance isn't one conversation, because different stakeholders care about different things. The CISO focuses on risk. Legal focuses on liability. Operations focuses on uptime. Pre-engagement meetings have to address all of these at once.

The most useful question you can ask up front is: "Is this test driven by a compliance requirement, and which framework?" The answer shapes scope, methodology, and the format of the final report.

---

## Wrap-Up

The whole topic comes down to one distinction — laws versus standards — plus knowing which one governs which industry. GDPR for EU data, GLBA for finance, HIPAA for healthcare, PCI for payments. Exam scenarios describe an organization and expect you to pick the right framework before you even read the answer choices.

## Further Reading

- GDPR — https://gdpr.eu/
- HIPAA — https://www.hhs.gov/hipaa/
- GLBA — https://www.ftc.gov/business-guidance/privacy-security/gramm-leach-bliley-act
- PCI DSS — https://www.pcisecuritystandards.org/
- ISO/IEC 27001 — https://www.iso.org/isoiec-27001-information-security.html
- ISO/IEC 27002 — https://www.iso.org/standard/75652.html