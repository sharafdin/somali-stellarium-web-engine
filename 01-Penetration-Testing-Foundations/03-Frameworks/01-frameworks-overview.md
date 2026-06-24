# Frameworks Overview

## Intro

Frameworks are organized references that help guide how security testing is planned, performed, and explained. Objective 1.3 depends heavily on them, but the exam usually does not ask you to memorize control IDs. Instead, it asks you to choose the framework that best fits a specific situation. This lesson answers four practical questions: what frameworks are, why they are important, when you should use them, and how the frameworks in this chapter are different from one another. Each framework will be explained in its own lesson later.

---

## What a Framework Is

A security framework is a structured set of rules, methodologies, or reference materials that shape how testing is planned and carried out.

Professional pentests should be repeatable, explainable, and defensible. Frameworks provide a common structure for both the tester and the client. Different frameworks serve different purposes. Some define the entire engagement process, others focus on web application risks, and others describe attacker behavior. A framework is not a tool like Nmap or Burp Suite. Frameworks tell you what to focus on and how to explain your findings, while tools are used to perform the actual technical work.

---

## Why They Matter

Frameworks provide consistency, industry alignment, quality assurance, and clear communication with clients and defenders.

Without that structure, different testers may produce very different results for the same environment. Frameworks provide a common reference that makes findings easier to explain and allows assessments to be compared over time. However, frameworks only guide professional judgment. They do not replace it, and they never override the scope, Rules of Engagement, or time restrictions of a specific engagement.

---

## When to Use Them

Frameworks are used when planning methodology, deciding which areas to focus on, mapping findings to recognized categories, performing threat modeling, or meeting client and regulatory requirements.

The most important rule is to select the framework whose primary purpose matches the scenario. A web application assessment requires an application-risk framework, attacker simulation requires an adversary-behavior framework, and a complete engagement process requires a methodology framework.

---

## How the Frameworks in This Chapter Differ

The frameworks in this chapter belong to different categories, and understanding those categories is the easiest way to answer exam questions correctly. Many mistakes happen when students confuse similar frameworks, such as web versus mobile security, lifecycle frameworks versus attacker behavior frameworks, or threat categories versus threat scoring. Always focus on what the scenario is asking about and choose the framework that matches that category.

The following table shows the purpose of each framework covered in this chapter.

| Primary Focus                                     | Framework    | Main Question It Answers                |
| ------------------------------------------------- | ------------ | --------------------------------------- |
| Attacker behavior                                 | MITRE ATT&CK | How do attackers behave?                |
| Web security risks                                | OWASP Top 10 | What are common web vulnerabilities?    |
| Mobile security controls                          | MASVS        | How are mobile apps secured?            |
| Pentest lifecycle                                 | PTES         | How is a pentest organized?             |
| Operational security measurement (incl. physical) | OSSTMM       | How is security measured?               |
| Professional standards and reporting              | CREST        | How is quality maintained?              |
| Threat categories                                 | STRIDE       | What types of threats exist?            |
| Threat prioritization                             | DREAD        | Which threats are more important?       |
| Organizational risk assessment                    | OCTAVE       | How does an organization evaluate risk? |
| ICS/OT segmentation                               | Purdue Model | How are industrial networks separated?  |

---

## Wrap-Up

Frameworks provide structure for professional security testing and support Objective 1.3. You should understand what frameworks are, why they are useful, when to use them, and which category each framework belongs to. The following lessons explain each framework individually, so there is no need to memorize everything at once. Use the framework table as a roadmap to connect the lessons together rather than trying to memorize it by itself.

## Further Reading

- MITRE ATT&CK — https://attack.mitre.org/
- OWASP — https://owasp.org/
- MASVS — https://mas.owasp.org/MASVS/
- PTES — http://www.pentest-standard.org/
- OSSTMM — https://www.isecom.org/OSSTMM.3.pdf
- CREST — https://www.crest-approved.org/
- STRIDE (Microsoft) — https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats
- DREAD (OWASP) — https://owasp.org/www-community/DREAD_Risk_Assessment_Model
- OCTAVE — https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=8419
- Purdue Model (ICS/OT) — https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards
