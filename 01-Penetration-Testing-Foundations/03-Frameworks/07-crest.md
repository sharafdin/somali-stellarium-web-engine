# CREST

## Intro

Technical skills alone are not enough for a professional penetration test. Organizations often need proof that testing was performed by qualified professionals, using approved methods, within an agreed scope, and documented in a clear and reliable report. CREST (Council of Registered Ethical Security Testers) provides this professional assurance. This lesson explains what CREST is, its professional standards, how it supports penetration testing, and when Objective 1.3 expects CREST instead of PTES, OWASP, or MITRE ATT&CK.

---

## What CREST Is

Imagine two companies offer penetration testing services.

**Company A** has experienced testers, follows industry standards, clearly defines the testing scope, and delivers detailed reports with evidence and remediation recommendations.

**Company B** has unknown testers, runs automated vulnerability scans, and delivers a report with hundreds of findings but very little evidence or explanation.

Which company would you trust?

Most organizations would choose Company A. But how can they prove that a company is qualified to perform professional penetration testing? This is where **CREST** comes in.

CREST (Council of Registered Ethical Security Testers) is a global not-for-profit accreditation body for penetration testing and other cybersecurity services. Instead of defining how penetration testing is performed, CREST accredits security companies and certifies security professionals to show they meet recognized professional standards.

Think of CREST as a **quality seal** for penetration testing. Organizations can use CREST accreditation to identify companies that meet recognized industry standards for security testing and reporting.

One well-known certification is **CDPT (CREST Diploma in Penetration Testing)**, which recognizes advanced penetration testing knowledge, technical skills, and professional reporting.

---

## Professional Standards and Defensible Reporting

Professional penetration testing begins long before any technical testing starts. The client and the testing company must clearly agree on what will be tested and how the engagement will be carried out.

CREST expects these agreements to include the scope, objectives, Rules of Engagement (ROE), communication procedures, testing limitations, emergency contacts, and other important requirements. If new systems or assets are found during testing, they should not be tested until the scope is updated and approved. This protects both the client and the testing company.

CREST also emphasizes **defensible reporting**. Reports should include validated findings, supporting evidence, severity ratings, business impact, remediation recommendations, and any testing limitations.

For example, compare these two reports:

**Report A**

```text
Critical Vulnerability Found

Fix the server.
```

**Report B**

```text
Finding:
SQL Injection

Evidence:
Request and response
Screenshot

Business Impact:
Customer database exposure

Severity:
Critical

Recommendation:
Use parameterized queries.
```

The second report gives engineers, managers, auditors, and legal teams enough information to understand the finding and take action. This is the type of reporting CREST promotes.

---

## Using CREST in an Engagement

CREST does not define penetration testing phases, web application vulnerabilities, mobile security controls, or attacker behaviors. Instead, it helps ensure that recognized security frameworks are used professionally within agreed legal and business boundaries.

For example:

- **PTES** defines the penetration testing lifecycle.
- **OWASP** guides web application security testing.
- **MASVS** guides mobile application security testing.
- **MITRE ATT&CK** describes attacker behaviors and TTPs.

A CREST-accredited company may use all of these frameworks during the same engagement. CREST focuses on the quality of the work, professional conduct, and reliable reporting from planning to the final report and retesting.

---

## Choosing the Right Framework

CREST scenarios usually mention accredited companies, professional certifications, agreed scope, legally defensible reports, or recognized professional standards. These situations point to CREST instead of frameworks such as PTES, OWASP, or MITRE ATT&CK.

For example, suppose a government agency requires all penetration testing to be performed by a **CREST-accredited company**. This immediately points to CREST because the question is about **who is qualified to perform the work**, not **how the work is performed**.

Likewise, a scenario discussing professional certifications, agreed scope, validated findings, and defensible reporting also points to CREST. However, questions about web application vulnerabilities belong to OWASP, attacker behaviors belong to MITRE ATT&CK, and the seven phases of a penetration test belong to PTES.

---

## Wrap-Up

CREST is an accreditation body that promotes professional penetration testing through qualified organizations, certified professionals, agreed scope, approved methodologies, and defensible reporting. It helps organizations identify trusted penetration testing providers that meet recognized industry standards.

For Objective 1.3, choose CREST when a scenario focuses on accreditation, professional certifications, procurement requirements, agreed scope, or legally defensible penetration testing reports. Questions about web application risks belong to OWASP, attacker behaviors belong to MITRE ATT&CK, and penetration testing phases belong to PTES.

---

## Further Reading

- CREST — https://www.crest-approved.org/
- CREST Certifications — https://www.crest-approved.org/membership/crest-certifications/