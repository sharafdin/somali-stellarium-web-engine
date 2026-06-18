# Target Selection

## Intro

Scope defines the boundaries of the engagement, but target selection turns those boundaries into specific items that testers and tools can actually use. These targets may include CIDR ranges, domains, IP addresses, and URLs. Accurate target selection ensures that findings can be traced back to authorized systems, while poor target selection can cause unauthorized testing or missed assets. Precision is an important part of PenTest+ Objective 1.1.

---

## CIDR Ranges

CIDR notation is used to describe groups of IP addresses. For example, `192.168.1.0/24` contains 256 addresses, while `10.0.0.0/16` contains a much larger range. These notations appear frequently in Statements of Work and authorization documents, so understanding them is essential.

When a scope includes a range such as `203.0.113.0/28`, every address inside that range becomes part of the target list. Before scanning, the tester should verify that the range still belongs to the client and that the information is current. Using an outdated range can result in testing systems that are no longer owned by the organization.

> **Reference:** See the [IPv4 CIDR Chart](../../resources/IPv4_CIDR_Chart.md) for a quick lookup of how each prefix maps to a host count and subnet mask.

---

## Domains and Subdomains

Domains provide the human-readable names used during external assessments. A target may include a primary domain and several subdomains such as `www`, `mail`, `vpn`, `dev`, or `api`.

Subdomains are important because they often host completely different applications and services. The scope should clearly state whether subdomains are included or whether they must be listed individually. Discovering a new subdomain during reconnaissance does not automatically authorize testing it. Written approval is still required before interacting with newly discovered assets.

---

## Individual IP Addresses

Sometimes the client wants only certain systems tested instead of an entire network range. In those situations, individual IP addresses are specified rather than large CIDR blocks.

Using individual IP addresses helps ensure that the client's expectations match the engagement scope. Instead of listing only raw addresses, it is helpful to identify the purpose of each system, such as a domain controller or database server. CIDR ranges are used when entire networks matter, while individual IP addresses are used when only selected hosts are included.

---

## URLs

For web application assessments, URLs provide a more precise definition of scope. They identify specific hosts, paths, endpoints, and parameters within an application.

A single domain may contain multiple applications with different security requirements. For example, a customer portal may be in scope while an administrator portal is excluded. URLs provide the level of detail needed to distinguish between these applications.

---

## Building the Effective Target List

The effective target list is the final list that testers actually use during the engagement. It is created by combining the Statement of Work, authorization documents, and Rules of Engagement, then removing any exclusions.

The SOW and authorization documents must agree with each other, and exclusions defined in the ROE must be removed from the final list. After validation with the client, every tester works from the same documented target list to avoid confusion and scope violations.

---

## Staying Disciplined Mid-Test

During reconnaissance and scanning, it is normal to discover additional hosts and services. Discovering them is not a problem, but testing them without authorization is.

When new systems are found, they should be documented and reported to the client. Even if a target appears interesting, testing should not continue until written approval is received. Reconnaissance against authorized targets is acceptable, but taking action against out-of-scope assets requires approval.

---

## Wrap-Up

Target selection uses four main identifiers: CIDR ranges for network blocks, domains for external names, individual IP addresses for specific hosts, and URLs for web application components. Accurate target selection ensures that every finding in the final report can be traced back to an authorized asset and helps keep the engagement organized and legally compliant.
