# Legal and Ethical Considerations

## Intro

Pentesting without permission is illegal. Authorization is what makes the work legal, while ethics guide how you should behave after receiving that authorization. PenTest+ Objectives 1.1 and 1.2 focus on important topics such as authorization, disclosure, personal responsibility, and escalation procedures.

---

## Authorization Is the Foundation

Authorization is official written permission to perform a pentest. It usually comes in the form of an authorization letter signed by someone who has real authority over the systems included in the scope.

Both written permission and proper authority are essential. Verbal approval from the wrong person does not protect you. Without authorization, activities such as scanning and exploitation become unauthorized access. A proper authorization letter should list the authorized IP ranges, testing dates, and emergency contacts, and the pentesting team should keep that document throughout the engagement.

---

## What a Good Letter Spells Out

An unclear authorization letter can be almost as dangerous as having no authorization at all. General statements like "test our IT systems" can create disputes when you access systems that the signer does not actually control.

A proper authorization letter should clearly define the scope, authorized testers, schedule, data handling, and reporting requirements. For example, a marketing department may approve testing of the public website, but it cannot authorize testing of backend databases that belong to another team. Testing those databases would exceed your authorization, regardless of what the email said.

---

## CFAA and Your Personal Liability

Many testers underestimate the legal risks involved. Laws such as the U.S. Computer Fraud and Abuse Act (CFAA) make unauthorized access to protected systems illegal. If authorization is missing or unclear, the person performing the test may be personally responsible.

Good intentions do not provide legal protection. Finding an important vulnerability does not justify testing systems that were never authorized. For example, exploiting a database that was not included in the authorization letter can expose the tester to legal consequences. If authorization is unclear, stop and ask for clarification before continuing. The responsibility is personal.

---

## Reporting and Disclosure

Most findings should be reported to the client through the normal reporting process. However, some findings are too important to wait until the final report. Evidence of an active attack or a serious compliance issue should be escalated immediately.

Pentesters are responsible for reporting facts and urgent findings, but they do not decide whether customers or regulators must be notified about a breach. Those decisions belong to legal counsel and management. For example, if logs show someone actively stealing data, the client should be notified immediately through the escalation process instead of waiting for the final report.

---

## Acting Ethically

Receiving authorization allows you to perform testing, but it does not give you permission to damage systems or handle sensitive information carelessly. The main goal is always to minimize harm.

In practice, you should only collect enough evidence to prove a vulnerability exists. Sensitive information should be hidden in reports, and testing artifacts should be deleted according to the agreed procedures. For example, if you discover SQL injection, retrieving a single record is enough to demonstrate the issue. Downloading the entire customer database is unnecessary and unethical.

---

## The Escalation Path

An escalation path defines who should be contacted, in what order, and through which communication methods when unexpected situations occur during testing. This may include outages, security alerts, or discoveries outside the approved scope.

These procedures are created before testing begins because emergencies are not the right time to make decisions. A good Rules of Engagement document may require testing to stop after an unexpected outage until the client confirms that it is safe to continue. Planning these actions in advance prevents confusion during incidents.

---

## Authorization Is Ongoing

Receiving approval at the beginning of an engagement does not provide unlimited permission. Changes in scope, timeline extensions, or newly discovered targets all require additional written approval.

Many testers make mistakes during reconnaissance. Discovering a new server or subdomain does not automatically make it part of the engagement. The discovery should be documented, approved, and officially added to scope before testing begins.

---

## Wrap-Up

Authorization separates professional pentesting from illegal activity. Approval must come from someone with proper authority, and the scope must be clearly defined. Critical findings should be escalated immediately, and authorization should be maintained throughout the engagement instead of being treated as a one-time approval. For the PenTest+ exam, any testing performed without proper authorization should be considered illegal.
