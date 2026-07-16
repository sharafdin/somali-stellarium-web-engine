# The Purdue Model

## Intro

Many organizations operate Industrial Control Systems (ICS) that control factories, power plants, and other critical infrastructure, where a cyberattack can stop production or risk human safety. The Purdue Model provides a standard way to organize these industrial networks into security layers so organizations can safely separate business systems from operational ones. This lesson explains what the Purdue Model is, its levels, how it protects industrial environments, and when Objective 1.3 expects the Purdue Model instead of other frameworks.

---

## What the Purdue Model Is

Imagine a factory.

One part of the network runs email, Microsoft Office, and the company's ERP system. Another part controls conveyor belts, robotic arms, pumps, valves, and industrial machines.

Should these systems all be on the same network?

Definitely not.

If an attacker compromises an employee's laptop through phishing, they should **never** be able to reach the machines that control production.

The **Purdue Model** solves this problem by dividing an industrial network into several security levels. Each level has a different purpose, and communication between levels is carefully controlled.

Instead of asking:

> **"What vulnerabilities exist?"**

the Purdue Model asks:

> **"How should industrial systems be separated so attackers cannot easily move from business systems to operational systems?"**

Unlike PTES, which defines penetration testing phases, or STRIDE, which categorizes threats, the Purdue Model is a **network architecture model** for Industrial Control Systems (ICS).

---

## The Purdue Levels

The Purdue Model divides industrial environments into six main levels.

```text
Level 5 ─ Enterprise Network
          Corporate IT
          Email
          Cloud

        ↓

Level 4 ─ Business Operations
          ERP
          Planning
          Inventory

        ↓

Level 3.5 ─ Industrial DMZ
            Firewalls
            Jump Servers
            Proxies

        ↓

Level 3 ─ Manufacturing Operations
          Historians
          Production Management

        ↓

Level 2 ─ Supervisory Control
          SCADA
          HMIs
          Engineering Workstations

        ↓

Level 1 ─ Basic Control
          PLCs
          RTUs
          Controllers

        ↓

Level 0 ─ Physical Process
          Sensors
          Pumps
          Motors
          Valves
```

Each level has a specific responsibility.

### Level 0 — Physical Process

This is the real world.

It contains the physical equipment that performs work, such as:

* Sensors
* Motors
* Pumps
* Valves
* Conveyor belts

This is what the organization is ultimately trying to protect.

---

### Level 1 — Basic Control

Level 1 contains the devices that directly control the equipment at Level 0.

Examples include:

* PLCs (Programmable Logic Controllers)
* RTUs (Remote Terminal Units)
* Industrial controllers

These devices send commands like:

* Open valve
* Stop motor
* Increase pressure
* Turn on pump

---

### Level 2 — Supervisory Control

Level 2 allows operators to monitor and manage industrial processes.

Examples include:

* SCADA systems
* HMIs (Human Machine Interfaces)
* Engineering workstations

Engineers use these systems to monitor production and configure PLCs.

---

### Level 3 — Manufacturing Operations

Level 3 manages manufacturing activities instead of directly controlling machines.

Examples include:

* Production scheduling
* Manufacturing Execution Systems (MES)
* Historians
* Production reporting

This level connects industrial operations with business operations.

---

### Level 3.5 — Industrial DMZ

Between the business network and the industrial network sits the **Industrial DMZ**.

Think of it as a security checkpoint.

Instead of allowing business computers to communicate directly with industrial systems, all communication passes through this controlled zone.

The Industrial DMZ commonly contains:

* Firewalls
* Jump servers
* Proxy servers
* Data transfer services

Without this layer, attackers could move directly from the corporate network into industrial systems.

---

### Level 4 — Business Operations

Level 4 contains the business systems used at a single facility.

Examples include:

* ERP systems
* Inventory systems
* Planning systems
* Local business applications

These systems support the factory but do not directly control industrial equipment.

---

### Level 5 — Enterprise Network

Level 5 is the traditional corporate IT network.

Examples include:

* Email
* Internet access
* Active Directory
* Cloud services
* Headquarters systems

This is usually where attackers first gain access through phishing, malware, or stolen credentials.

---

## Why the Purdue Model Matters

The biggest goal of the Purdue Model is **segmentation**.

Each level acts as a barrier that slows attackers and protects the industrial process.

Imagine an attacker steals an employee's email password.

Without proper segmentation, the attacker could move like this:

```text
Employee Laptop
      ↓
Corporate Network
      ↓
Engineering Workstation
      ↓
PLC
      ↓
Factory Equipment
```

With a properly implemented Purdue Model, the Industrial DMZ and firewalls block that movement, making it much harder for an attacker to reach the operational technology (OT) network.

The idea is simple:

> **The farther an attacker moves toward Level 0, the greater the potential physical impact.**

---

## Using the Purdue Model During a Penetration Test

When testing an industrial environment, the Purdue Model helps testers understand where systems belong and how they should communicate.

Instead of asking only:

> **"Is this server vulnerable?"**

a tester also asks:

* Can Level 5 communicate directly with Level 2?
* Can business users reach PLCs?
* Is the Industrial DMZ properly separating IT and OT?
* Are engineering workstations isolated from the corporate network?

The goal is not only to find vulnerabilities but also to verify that the architecture protects critical industrial systems.

Because safety is extremely important, testers usually perform active testing only on the upper levels. Testing lower levels often requires approval and close coordination because disrupting a PLC or SCADA system could interrupt production or create safety risks.

---

## Choosing the Right Framework

The Purdue Model appears whenever a scenario involves industrial environments.

Common clues include:

* Industrial Control Systems (ICS)
* Operational Technology (OT)
* SCADA
* PLCs
* Manufacturing
* Power plants
* Water treatment facilities
* Industrial DMZ
* IT/OT segmentation

For example, suppose a company wants to verify that employees on the corporate network cannot directly access PLCs controlling factory equipment. This points to the Purdue Model because the question is about **network architecture and segmentation**, not vulnerabilities or penetration testing phases.

However, testing a web application belongs to OWASP, penetration testing lifecycle to PTES, and threat categorization to STRIDE. The Purdue Model exclusively focuses on organizing and protecting industrial networks.

---

## Wrap-Up

The Purdue Model is a reference architecture for Industrial Control Systems that divides industrial networks into Levels 0 through 5, with an Industrial DMZ (Level 3.5) separating operational technology from business networks. It protects critical industrial systems by controlling communication between layers and reducing the risk that attackers can move from corporate IT into operational technology.

For Objective 1.3, choose the Purdue Model whenever a scenario focuses on ICS environments, SCADA, PLCs, manufacturing, industrial segmentation, or IT/OT security.

## Further Reading

- ISA/IEC 62443 (ICS Security Standards) — https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards
- CISA Industrial Control Systems — https://www.cisa.gov/topics/industrial-control-systems
