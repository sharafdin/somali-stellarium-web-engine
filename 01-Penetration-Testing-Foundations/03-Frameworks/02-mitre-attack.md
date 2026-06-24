# MITRE ATT&CK

## Intro

When defenders and testers need a shared language for how real attackers operate, they use MITRE ATT&CK. It is not a pentest methodology like PTES, and it is not a web vulnerability framework like OWASP. Instead, it is a knowledge base that documents attacker behaviors using tactics, techniques, and procedures collected from real-world attacks. This lesson explains the structure of ATT&CK, its matrices, how testers use it, and when it should be selected under Objective 1.3.

---

## What ATT&CK Is

MITRE ATT&CK stands for Adversarial Tactics, Techniques, and Common Knowledge. It is maintained by MITRE, a nonprofit research organization, and serves as a continuously updated catalog of how attackers behave in Enterprise, Mobile, and ICS environments.

ATT&CK was created to support threat-informed testing. Traditional vulnerability testing focuses on finding weaknesses, while threat-informed testing focuses on understanding how real attackers would behave. ATT&CK provides real-world techniques along with identifiers, descriptions, detection guidance, and mitigation recommendations.

ATT&CK improves reporting by allowing testers to describe the entire attack chain instead of simply saying that access was obtained. For example, a report can show Initial Access through phishing, Execution through PowerShell, Persistence through a scheduled task, and Credential Access through hash dumping. This helps the SOC understand exactly which detections should be improved. ATT&CK is a TTP knowledge base used for adversary emulation and threat modeling. It does not define engagement phases like PTES, and it does not define web application risk categories like OWASP.

---

## Tactics, Techniques, and Procedures

Tactics, Techniques, and Procedures form the foundation of MITRE ATT&CK. Tactics represent the attacker's objective, or the reason behind an action, and appear as the columns in the ATT&CK matrix. Techniques are the methods used to achieve those objectives. Procedures are the real-world implementations used by specific threat groups or malware families to carry out those techniques.

Exam scenarios love to describe a behavior without naming the tactic, so recognizing the category on sight saves you time. Phishing attachments, exploiting a public-facing app, and using valid accounts from a breach are all **Initial Access**. Scheduled tasks, registry changes, and web shells are **Persistence**. Pass-the-hash and abusing remote services are **Lateral Movement**. Whenever you see "TTPs" on the exam, your mind should jump straight to ATT&CK.

---

## The Three Matrices

MITRE ATT&CK is organized into three matrices based on the environment being targeted. The Enterprise matrix covers Windows, Linux, macOS, cloud platforms, and network devices. The Mobile matrix covers iOS and Android environments. The ICS matrix covers industrial control systems and operational technology environments.

Choosing the correct matrix shows that you understand the environment being assessed. Corporate networks and Active Directory environments usually use the Enterprise matrix. Mobile applications often use the Mobile matrix and may also use MASVS for control verification. Industrial environments such as manufacturing plants, water utilities, and critical infrastructure use the ICS matrix. These environments are frequently discussed together with the Purdue Model.

---

## Threat-Informed Testing

Threat-informed testing uses MITRE ATT&CK to create realistic attack scenarios based on the client's industry, technology environment, and the threat groups that commonly target similar organizations. The goal is to simulate attacks that are likely to occur in the real world.

Organizations often already know about their vulnerabilities, but they may not know whether their security team can detect and respond to a realistic attack. A tester might simulate a ransomware campaign using spear-phishing for Initial Access, malicious scripts for Execution, obfuscation for Defense Evasion, and data encryption for Impact. ATT&CK determines which attacker behaviors should be simulated, while the Rules of Engagement determine how and when testing is performed. Every technique still requires proper authorization.

---

## Why Defenders Love ATT&CK

ATT&CK makes pentest reports easier for defenders to understand. By mapping activities to ATT&CK technique IDs, blue teams can identify which attacks occurred and improve their detection systems.

This mapping helps defenders tune SIEM rules, verify whether alerts are working, and apply the mitigations recommended by ATT&CK. For example, reporting OS Credential Dumping (T1003) provides much more useful information than simply saying "we dumped credentials." Organizations also use ATT&CK during purple team exercises to test their detections after incidents such as ransomware attacks. Testers simulate techniques like PowerShell execution or scheduled-task persistence, record which alerts fired, and identify detection gaps. All of these activities must still follow the approved scope, authorization, and Rules of Engagement.

---

## Choosing the Right Framework

Different frameworks serve different purposes. PTES focuses on the pentest lifecycle, OWASP focuses on web application risks, CREST focuses on professional standards, and MITRE ATT&CK focuses on attacker behaviors and TTPs.

ATT&CK scenarios describe attacker behavior such as phishing for Initial Access, credential dumping for Credential Access, and scheduled tasks for Persistence. They do not describe vulnerability categories or engagement phases. Questions about pentest phases belong to PTES, while questions about web vulnerabilities belong to OWASP. A simple rule is that if the scenario describes what an attacker does, ATT&CK is usually the answer. Since ATT&CK changes over time, focus on stable concepts such as tactics, techniques, matrices, and threat-informed testing instead of memorizing individual technique IDs.

---

## Wrap-Up

MITRE ATT&CK is the industry's shared framework for understanding attacker behavior. You should know the difference between tactics, techniques, and procedures, understand the Enterprise, Mobile, and ICS matrices, and know how testers use ATT&CK for threat-informed planning, realistic attack emulation, and defender-friendly reporting. ATT&CK works alongside PTES, OWASP, and CREST instead of replacing them. For Objective 1.3, if a scenario mentions TTPs, adversary emulation, or technique mapping, the correct answer is usually MITRE ATT&CK.

## Further Reading

- MITRE ATT&CK — https://attack.mitre.org/
- ATT&CK Enterprise Matrix — https://attack.mitre.org/matrices/enterprise/
- ATT&CK for ICS — https://attack.mitre.org/matrices/ics/
- ATT&CK Navigator — https://mitre-attack.github.io/attack-navigator/
