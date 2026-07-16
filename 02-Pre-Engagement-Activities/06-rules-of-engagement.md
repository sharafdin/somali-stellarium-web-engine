# Rules of Engagement

## Intro

If authorization defines where testing is allowed, the Rules of Engagement (ROE) define how the testing should be performed. ROE help protect the client's operations while giving the pentesting team clear rules and boundaries. They are usually included in the Statement of Work (SOW) and are covered in PenTest+ Objectives 1.1 and 1.2.

---

## What ROE Are, and Where They Live

Rules of Engagement are formal instructions that describe the testing process, objectives, limitations, and incident procedures. They are usually written directly in the SOW or in a separate document referenced by the SOW.

A simple way to remember the difference is that scope defines what can be tested, while ROE define how the testing should be performed. These instructions must be documented because verbal guidance such as "don't break anything" provides no protection. A proper ROE includes testing phases, escalation contacts, and restrictions on techniques. For the exam, remember that ROE are normally part of the SOW.

---

## Exclusions

Even when an entire environment is included in scope, some systems may still be completely off-limits. These systems are called exclusions and often include domain controllers, ERP systems, medical devices, and production database clusters.

Exclusions always take priority over scope. A host may belong to an authorized network, but if it appears on the exclusion list, it must not be tested. For example, a hospital may allow testing of the clinical network while excluding infusion pumps and patient monitors. Scope defines the outer boundary, while exclusions identify the specific systems that must not be touched.

---

## Test Cases

Test cases are planned security scenarios based on known vulnerabilities, likely attack paths, and the client's concerns. They help turn the engagement into an organized assessment instead of random testing.

Test cases have two main purposes. First, they keep the team focused on the risks that matter most to the client. Second, they help demonstrate that the agreed objectives were completed. Test cases are often written as questions, and findings in the final report can be linked back to the specific test cases that produced them.

---

## Testing Windows

Testing windows define when pentesting activities are allowed. Different activities may have different schedules. For example, scanning may be allowed during one period while active exploitation is limited to another period to reduce the impact on business operations.

Time restrictions are just as important as technical restrictions. Even if a target is authorized and the technique is allowed, performing the action outside the approved time window is still a violation. Testing schedules should clearly define the days, times, and time zones because vague phrases such as "business hours" can cause misunderstandings.

---

## Goal Reprioritization

Sometimes a pentest reveals something unexpected that becomes more important than the original objectives. Because of this, the Rules of Engagement should include a formal process for changing priorities during the engagement.

Without a process for reprioritization, the tester faces two bad choices: either ignore an important finding or investigate it without permission. The correct solution is to obtain written approval and document the change before shifting focus. For example, if a web assessment discovers an exposed VPN, the team may request approval to spend more time assessing the VPN. Changes in priorities should always be approved and documented.

---

## Business Impact Analysis

Rules of Engagement often help determine how findings are evaluated. Organizations do not rely only on technical severity scores such as CVSS. They also consider operational impact, regulatory consequences, financial loss, and damage to the company's reputation.

Company leaders usually care more about the consequences of a vulnerability than its technical name or CVE number. For example, the same XSS vulnerability may have little impact on an internal HR application but could have serious consequences on a public payment portal. Business impact helps reports show the true importance of a finding instead of relying only on technical scores.

---

## Risk Tolerance

Risk tolerance describes how aggressive the testing can be and how much disruption the client is willing to accept. Some organizations allow highly realistic testing, while others only allow disruptive activities during maintenance windows.

Defining risk tolerance before the engagement prevents conflicts later. Different organizations have different requirements. For example, a hospital with strict uptime requirements needs a much more careful approach than a startup that accepts temporary outages. Some clients may even allow exploitation during business hours so their security team can practice detection. These decisions should be agreed upon during planning and documented in the ROE.

---

## Common Restrictions

Many engagements include common restrictions such as prohibiting denial-of-service attacks, preventing modification of production data, avoiding disaster recovery systems, and requiring approval before phishing executives. Rules may also define how captured credentials are stored and when they must be destroyed.

These restrictions exist to prevent acceptable testing from causing unacceptable damage. For example, captured administrator credentials may need to be stored in an encrypted vault and destroyed shortly after the engagement ends. Among all restrictions, denial-of-service testing is one of the most commonly prohibited activities.

---

## Wrap-Up

Rules of Engagement turn scope and authorization into a controlled testing process. Pentesters should understand exclusions, testing windows, risk tolerance, test cases, reprioritization, and business impact. Most importantly, if there is any uncertainty about whether a technique is allowed, stop and verify the Rules of Engagement before continuing instead of making assumptions.
