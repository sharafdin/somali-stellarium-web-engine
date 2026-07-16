# Attacker Emulation with MITRE ATT&CK

Hilaac Pay is concerned about financial threat groups (like FIN7) and asks Maryooleey to emulate their tactics during the engagement. The team uses the **MITRE ATT&CK** framework to plan and report their attacks.

## Emulating the Adversary

The team reviews the ATT&CK matrix for techniques commonly used by financial threat actors.

1. **Initial Access:** The team sends a targeted spearphishing email with a malicious Word document to Hilaac Pay's finance department.
   * *ATT&CK Mapping:* T1566.001 (Phishing: Spearphishing Attachment)
2. **Execution:** An employee opens the document, and a macro executes a PowerShell payload.
   * *ATT&CK Mapping:* T1059.001 (Command and Scripting Interpreter: PowerShell)
3. **Credential Access:** The payload dumps credentials from the employee's machine.
   * *ATT&CK Mapping:* T1003.001 (OS Credential Dumping: LSASS Memory)
4. **Exfiltration:** The team packages a sample of sensitive data and sends it out over an encrypted channel.
   * *ATT&CK Mapping:* T1048 (Exfiltration Over Alternative Protocol)

## Reporting

In the final report, Maryooleey provides an ATT&CK heatmap. Instead of just listing "we sent a phishing email," they map every action to the specific ATT&CK TTPs (Tactics, Techniques, and Procedures). 

This allows Hilaac Pay's blue team (defenders) to take the report and test their own Detection and Response capabilities against those exact MITRE ATT&CK techniques, answering the question: *"Could our SIEM have detected T1059.001?"*
