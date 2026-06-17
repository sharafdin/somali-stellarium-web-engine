# Shared Responsibility Model

## Intro

In cloud environments, security is not handled by a single party. Responsibilities are shared between the cloud provider, the customer, and sometimes third-party vendors. For a pentester, understanding who is responsible for each part is important because it affects scope, authorization, coordination, and how findings are reported. This is an important topic in PenTest+ Objective 1.1.

---

## "Of the Cloud" vs. "In the Cloud"

The shared responsibility model is based on a simple distinction. The cloud provider secures **of the cloud**, which includes the physical data centers, hardware, networking infrastructure, hypervisors, and managed services. The customer secures **in the cloud**, including operating systems, applications, data, IAM policies, VPC settings, and logging.

This distinction is important because many customers incorrectly assume that the provider secures everything. Most vulnerabilities discovered during pentests are customer configuration mistakes rather than provider failures. For example, a public S3 bucket is usually caused by customer misconfiguration. Problems with hypervisor isolation would belong to the provider, but those are rare and generally prohibited from testing. For the exam, remember that **of the cloud** belongs to the provider, while **in the cloud** belongs to the customer.

---

## What the Provider Owns

Cloud providers are responsible for physical security, hardware, global networking infrastructure, hypervisor isolation, and maintaining certifications such as SOC 2 and ISO 27001.

A common misunderstanding is assuming that provider certifications automatically mean customer resources are secure. For example, AWS securing the S3 service does not mean the customer's S3 buckets are private. The provider ensures the service itself works securely, but the customer must configure encryption and restrict public access. Provider certifications only apply to the provider's responsibilities, not to customer configurations.

---

## What the Customer Owns

Customers are responsible for operating system patching, application security, encryption, IAM permissions, security groups, logging, backups, and data retention.

Most cloud vulnerabilities discovered during pentests are customer responsibilities. For example, exposing a database through a misconfigured security group is not an AWS failure because the service is functioning correctly. Similarly, excessive IAM permissions or disabled logging are customer mistakes. These are examples of failures **in the cloud**, and responsibility belongs to the customer.

---

## Where Third Parties Fit

Third-party vendors are responsible for securing their own SaaS platforms, integrations, and managed services. Security problems often appear where the responsibilities of the vendor and the customer overlap.

This affects pentesting because some vendors require separate authorization before testing their platforms, and many prohibit customer pentests entirely. For example, a SaaS CRM provider secures the platform itself, while the customer manages user permissions and MFA settings. Before testing any third-party service, always verify that testing is allowed.

---

## How the Service Model Shifts the Line

Responsibilities change depending on whether the service is IaaS, PaaS, or SaaS. In IaaS, customers manage the operating system and everything above it. In PaaS, the provider manages the operating system and runtime while the customer manages the application and data. In SaaS, the provider manages most of the infrastructure and the customer mainly manages users and data.

These differences affect the scope of a pentest. For example, EC2 instances in AWS require evaluating OS hardening and IAM settings. Platform services such as Azure App Service focus more on application security and configuration. SaaS products usually focus on access controls and tenant settings. As providers manage more components, customers become responsible for fewer layers.

---

## Your Role as the Tester

Regardless of the environment, the pentester's responsibility is to evaluate controls and correctly assign each finding to the party responsible for fixing it.

Incorrect attribution can send the problem to the wrong team and delay remediation. For example, a vulnerability caused by a vendor-hosted platform should be addressed by the vendor, not by changing the client's IAM settings. Every finding should be mapped to the organization that can actually resolve the issue.

---

## Planning a Cloud Test

Cloud engagements require additional planning before testing begins. Scope should clearly identify accounts, subscriptions, resource groups, and provider-specific requirements while matching the client's architecture documentation.

Following cloud provider policies is important because violating them may result in account suspension. A proper Statement of Work should identify specific AWS accounts, EC2 instances, S3 buckets, or resource groups instead of using vague statements like "test our AWS environment." Named resources create clear and authorized targets.

---

## Wrap-Up

The shared responsibility model defines who is responsible for each part of cloud security. Providers secure of the cloud, customers secure in the cloud, and third-party vendors secure their own services. Pentesters must correctly assign findings to the party that can fix them, focus testing on customer-controlled resources, and obtain proper authorization before testing any third-party platform.
