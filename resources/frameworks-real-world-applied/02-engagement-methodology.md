# Applying PTES to the Engagement

Maryooleey uses the **Penetration Testing Execution Standard (PTES)** as the overarching methodology for the Hilaac Pay engagement. This ensures nothing is missed and the client receives a high-quality assessment.

Here is how the 7 phases of PTES apply to this specific assessment:

1. **Pre-engagement Interactions**: (Already completed). The team signed the NDA, MSA, SOW, and Rules of Engagement with Hilaac Pay. Scope was defined to include the web app, mobile app, and API.
2. **Intelligence Gathering**: The testers passively collect information about Hilaac Pay's infrastructure. They find exposed AWS S3 buckets and employee LinkedIn profiles.
3. **Threat Modeling**: The team sits down to identify what assets Hilaac Pay values most (the cardholder data) and models potential attacks using STRIDE and DREAD.
4. **Vulnerability Analysis**: The team runs automated scanners against the web application and performs manual analysis of the mobile app to identify potential flaws like SQL injection or insecure local storage.
5. **Exploitation**: The testers exploit a discovered vulnerability in the API to gain unauthorized access to test data, proving the vulnerability is real.
6. **Post-Exploitation**: After gaining access, the testers attempt to pivot to other systems or escalate privileges to see how much access they can achieve (while strictly adhering to the ROE).
7. **Reporting**: The team compiles an executive summary and a technical report, detailing all findings and mapping them to frameworks like OWASP and MITRE ATT&CK.

By following PTES, the Maryooleey team ensures a structured and repeatable process.
