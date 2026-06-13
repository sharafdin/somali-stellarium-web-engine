# Types of Assessments

## Intro

"What are we testing?" is the question that shapes everything else — the methodology, the tools, the skills your team needs, and how the SOW is scoped. Each assessment type targets a different attack surface. On the exam, Objective 1.1 expects you to read the technology in a scenario and name the right assessment type.

---

## Let the Technology Decide

There's no such thing as a generic "pentest." The assessment follows the technology, and a single client might need network, web, cloud, and API assessments as separate work packages.

A vague, one-size-fits-all SOW is dangerous — it either misses an attack surface entirely or wastes budget on things that don't matter. Think of a fintech platform that's API-driven and sits behind a cloud load balancer. The real focus there is API security and cloud configuration, not a traditional internal network sweep. Build this habit: read the technology first, then choose the assessment type.

The rest of this lesson walks through the main types you'll be matching to scenarios.

---

## Network Assessment

A network assessment looks at the infrastructure layer — firewalls, routing, segmentation, and ACLs.

The key distinction is internal versus external. An internal assessment assumes the attacker already has a foothold inside. An external one models an attacker out on the internet. Same category, different scope.

---

## Wireless Assessment

Wireless is a specialized slice of network testing focused on Wi-Fi: weak encryption, rogue access points, evil-twin attacks, and deauthentication.

What sets it apart is that it often requires physical proximity, so scope must list the office locations and SSIDs.

---

## Application Assessment

An application assessment examines software — the code, its dependencies, the configuration, and how it behaves at runtime. It supports the secure development lifecycle rather than just probing from outside.

The attack surface here is the application layer, not the network. And "application" is broader than "web." Scope decides whether it's black-box or white-box and which environment is fair game — production or staging.

---

## Mobile Assessment

Mobile testing targets apps and their platforms — iOS and Android — looking at insecure storage, session handling, weak crypto, and the API backends behind them.

One thing to watch: the iOS and Android builds usually share a backend but differ in their platform-level controls, so both versions may need their own testing. Mobile almost always brings an API backend into scope along with the app and platform.

---

## Web Assessment

Web assessments target web applications — customer portals, e-commerce sites, admin dashboards — for the OWASP Top 10 class of issues: SQL injection, XSS, CSRF, broken authentication, and misconfigurations.

This is the most common assessment type you'll see. Scope is defined by URL, and you must call out subdomains and any connected API endpoints explicitly. A SQL injection flaw in the customer portal is a web finding — but `api.example.com` may be a separate surface that needs its own scope line.

---

## Cloud Assessment

A cloud assessment evaluates infrastructure and configuration on AWS, Azure, or GCP — misconfigurations, IAM problems, exposed storage, and missing logging.

Standard network scanning misses cloud-specific configuration flaws, which is why this can't just be folded into a network assessment. It takes platform expertise and an understanding of shared responsibility.

---

## API Assessment

API assessments test programmatic interfaces — REST, GraphQL — for weaknesses in authentication, authorization, and input validation.

APIs get overlooked because clients think of them as "just the backend," but mobile and web apps almost always have one in scope. The kind of flaw you're looking for: an API that lets user A read user B's records just by changing a parameter — a broken-authorization problem.

---

## Wrap-Up

It all comes back to matching technology to type: Wi-Fi points to wireless, S3 and IAM point to cloud, insecure mobile storage points to mobile, SQL injection in a portal points to web. Real engagements usually combine several types, each with its own scope section in the SOW.
