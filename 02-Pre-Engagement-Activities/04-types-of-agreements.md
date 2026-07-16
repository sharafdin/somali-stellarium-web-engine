# Types of Agreements

## Intro

Before any testing starts, paperwork gets signed — and each document has its own job. Mix them up, whether on the exam or on a real engagement, and you end up with scope disputes, legal trouble, or leaked findings. There are four main agreement types plus the authorization letter. The goal here is to know the one-line purpose of each.

---

## NDA — Confidentiality

An NDA, or Non-Disclosure Agreement, is the contract that keeps sensitive information private.

You need it because of what you'll see during a test: customer data, passwords, source code, internal documents. The client needs written assurance that none of it leaves the engagement. So when you find a database backup sitting on a misconfigured server, the NDA shapes your response: you report the *finding* to the client, you don't copy the data around, and you don't talk about it publicly. What the NDA does *not* do is define scope or give permission to test. It's confidentiality, nothing more.

---

## MSA — The Ongoing Relationship

An MSA, or Master Service Agreement, sets the long-term business terms between a testing firm and a client.

Think of it as the umbrella that repeat clients sign once: payment terms, liability limits, intellectual property ownership. A bank that hires the same firm every year negotiates the MSA once, and each year's test gets its own SOW underneath it. The MSA covers the *relationship* — it says nothing about what gets tested on any particular project.

---

## SOW — This Specific Engagement

A SOW, or Statement of Work, defines one engagement: its scope, deliverables, timeline, and testing methods.

This is the document people reach for when there's a disagreement about what was actually tested. It might list the IP range 10.0.0.0/24, a two-week window, and a final PDF report as the deliverable — and anything outside that range is out of scope. On the exam, whenever a question asks "which document defines scope," the answer is the SOW.

---

## ToS — Usage Rules

Terms of Service spell out the rules for using a service or the deliverables — what the client can and can't do with what you hand over.

This comes up around report sharing. A client might want to pass your report to their auditors, and the ToS says whether that's allowed. It might also prohibit reverse-engineering the firm's scanning tools or sharing the report with third parties. Keep it separate from the others: ToS is usage rules, not confidentiality, not scope, not business terms.

---

## The Authorization Letter — Permission to Attack

The authorization letter is the signed document that gives you legal permission to test specific systems during a defined period.

This is the one that keeps you out of jail. Scanning and exploiting systems without it is illegal, and good intentions don't change that. A proper letter is signed by someone with real authority — the CISO, for example — and lists the authorized IP ranges, the approved dates, and emergency contacts. Your team carries it throughout the test. No authorization means no testing, period.

---

## How They Fit Together

None of these documents works alone. Engagements stack them, with each one covering a different concern. The value of learning them as a set is that you can instantly pick the right one — a scope dispute goes to the SOW, a confidentiality worry goes to the NDA, and so on.

For a new client, the typical flow goes in order:

```
NDA → MSA → SOW → ToS → Authorization Letter → Kickoff → Testing
```

The one-line summary worth memorizing: NDA is secrets, MSA is business terms, SOW is this project, ToS is usage rules, and the authorization letter is legal permission.

---

## Wrap-Up

Five documents, five jobs. The exam loves to ask which one handles a given concern, so lock in that one-line purpose for each and most scenario questions become straightforward.
