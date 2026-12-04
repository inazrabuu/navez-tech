---
seo:
  title: "Managed SOC vs In-House Security Team: Cost and Coverage"
  description: "SOC as a service vs building an in-house security team: 24/7 staffing math, cost drivers, coverage, what a SOC needs from you, and how to choose."
title: "Managed SOC vs In-House Security Team: Cost and Coverage"
slug: managed-soc-vs-in-house-security
description: "SOC as a service vs building an in-house security team: 24/7 staffing math, cost drivers, coverage, what a SOC needs from you, and how to choose."
date: 2026-12-11
author: arman-rizal
category: cybersecurity
service: cybersecurity
tags: [soc as a service, managed soc, mdr, security operations center, in-house security team]
answer_summary: |
  For most mid-sized companies, a managed SOC (SOC as a service or MDR) is the realistic way to get 24/7 monitoring, because staffing round-the-clock shifts in-house takes several analysts plus tooling. An in-house SOC fits large, high-risk companies with budget and hiring reach. A hybrid, with an internal owner and an external SOC, suits most growing firms.
faq:
  - q: What is SOC as a service?
    a: SOC as a service is a security operations center run by an external provider. The provider collects logs and alerts from your systems, watches them around the clock, investigates suspicious activity and tells you, or acts, when something is wrong. You pay a recurring fee instead of hiring and equipping your own team.
  - q: What is the difference between a SOC, MDR and a SIEM?
    a: A SIEM is software that collects and correlates logs. A SOC is the team and process that uses tools like a SIEM to monitor and respond. MDR (managed detection and response) is a managed service that combines detection with active response, often built around EDR on your devices. Many providers sell a mix of all three.
  - q: Do we need 24/7 security monitoring?
    a: You need it when an attack outside office hours would seriously hurt you, for example if you hold sensitive personal data, run online payments or customer portals, or face client and regulator audits. If your basics (MFA, backups, patching) are not in place yet, fix those first, because monitoring cannot compensate for them.
  - q: What does a SOC provider need from us?
    a: Access to logs from your key systems, an up-to-date list of assets and users, named contacts who can make decisions, an agreed escalation path by severity, and an incident response plan. Without these, even a good SOC sees too little and cannot act fast.
  - q: How do we measure whether a SOC is working?
    a: Track mean time to detect (MTTD), mean time to respond (MTTR), alert volume, false positive rate and how much of your environment actually sends logs. Ask for these in monthly reports and review them with the provider every quarter.
  - q: Does UU PDP require a SOC?
    a: "Indonesia's Personal Data Protection Law (UU PDP) does not name a SOC, but it requires appropriate security measures and timely breach notification. You cannot notify on time about a breach you never detect, so monitoring and logging support your compliance. Confirm legal interpretations with your legal adviser."
share_image: share-soc-168-hours.png
draft: false
---

Sooner or later, every growing company asks the same question: who is watching our systems at 3am? Attackers don't keep office hours, and many incidents start on a weekend or a public holiday. The usual answers are to build an in-house security team, to buy **SOC as a service** from a provider, or to combine the two. This article compares those options on coverage, staffing, cost drivers and control, so you can choose with clear eyes. For the broader picture of managed security, start with our [managed cybersecurity services guide](/insights/managed-cybersecurity-services/).

One thing up front: navez does not run a 24/7 security operations center. We help companies decide whether they need one, prepare for it, choose a provider and work with it, and we cover the gaps with our security retainer. That is why this comparison has no product to push.

## Key takeaways

- **24/7 coverage is a staffing problem first.** A week has 168 hours, so round-the-clock monitoring takes several analysts, not one.
- **A managed SOC is the realistic route to 24/7 for most mid-sized companies,** because the provider spreads staff and tooling across many clients.
- **An in-house SOC gives the most control and business context,** but only large, high-risk companies usually justify it.
- **A SOC only sees what you give it.** Logs, an asset list, contacts and an incident plan matter as much as the provider you pick.
- **Fix the basics first.** Monitoring cannot make up for missing MFA, untested backups or unpatched systems.

## What is a SOC?

**A security operations center (SOC) is the team, processes and tools that monitor your systems for attacks and respond when something suspicious happens.** It is a function, not necessarily a room full of screens.

A SOC typically collects logs and alerts from servers, cloud accounts, email, firewalls and laptops, correlates them in a SIEM (security information and event management) platform, and has analysts triage what comes in. Real threats are investigated and escalated, and the SOC either contains them directly or tells your team exactly what to do.

## What is SOC as a service, managed SOC or MDR?

**SOC as a service (also called a managed SOC) is a SOC run by an external provider for several clients at once. MDR (managed detection and response) is a close cousin that focuses on detecting and actively stopping attacks, usually with EDR (endpoint detection and response) agents on your devices.**

The labels overlap and providers use them loosely. In practice, check three things rather than the name:

- **What is monitored:** only endpoints, or also cloud, email, identity and network logs?
- **Who acts:** does the provider isolate a laptop or disable an account, or only send you an alert?
- **When:** business hours, extended hours or truly 24/7, including holidays?

## How do managed SOC, in-house SOC and hybrid compare?

**A managed SOC wins on coverage, speed to start and breadth of expertise. An in-house SOC wins on control and business knowledge. A hybrid gives most mid-sized companies the best balance.**

| | In-house SOC | Managed SOC / MDR | Hybrid |
|---|---|---|---|
| Coverage hours | Office hours unless you staff full shifts | 24/7 by contract, including holidays | Provider covers 24/7, internal team covers office hours and decisions |
| Staffing | You hire, train and retain every analyst and a lead | Provider's analysts, shared across clients | One internal owner (or small team) plus the provider |
| Time to start | Often many months to hire, buy tools and tune | Weeks, once logs are connected | Weeks for the provider, longer for the internal role |
| Expertise breadth | Limited to the people you can hire | Broad, from seeing attacks across many clients | Broad, with internal context added |
| Knowledge of your business | Deep | Shallow at first, grows over time | Deep, through the internal owner |
| Tooling | You buy, run and maintain SIEM, EDR and threat intelligence | Usually included or bundled | Mostly the provider's, some of your own |
| Cost profile | High fixed cost: salaries, tools, training, turnover | Recurring fee that scales with users, devices and log volume | Smaller fixed internal cost plus a fee |
| Control | Full control over priorities and response | Defined by the contract and SLA | Shared, needs a clear split of responsibilities |
| Main risks | Key-person dependency, burnout on night shifts, hiring difficulty | Generic alerts, slow escalation, limited action rights | Unclear ownership when an incident crosses the line |
| Best for | Large companies with high risk, budget and a security leader | Mid-sized companies without security staff | Most growing companies with some IT capacity |

![3am on a Saturday: the same alert handled three ways. At 03:07 an admin signs in to your cloud email from an unknown country, then a forwarding rule is created on the finance mailbox. In-house team, office hours only: the alert lands in a queue nobody is watching, the attacker keeps reading finance email all weekend, and someone sees it on Monday at 08:00. Managed SOC, 24/7 by contract: an analyst triages the alert at 03:09, disables the account as a pre-agreed action at 03:15 and calls your named contact at 03:20. Hybrid, SOC at night and your owner by day: the SOC contains it at 03:09, your internal owner reviews it with business context at 08:00, and on Monday finance is warned and MFA is tightened. Example timeline for illustration; real response times depend on your contract.](soc-3am-saturday.svg)

## How many people does a 24/7 SOC need?

**Continuous coverage commonly takes five or more analysts plus a lead, before you count tools.** The math is simple and usually surprises people.

A week has 168 hours. One analyst works roughly 40 hours a week. Dividing gives a little over four people just to fill every seat once, with nobody on leave. Once you add annual leave, public holidays, sick days, training and the occasional resignation, the number commonly rises to five or more for a single seat around the clock. And one seat means one person alone at night, which many teams consider too thin for a serious incident.

![Who is watching your systems at 3am? A week has 168 hours. Office hours, Monday to Friday 08:00 to 17:00, cover 45 of them, leaving 123 hours with nobody watching, such as a suspicious admin login on Saturday at 03:00. 168 hours divided by the 40 hours one analyst works means more than 4 people to fill one seat once. Add leave, public holidays, sick days, training and resignations, and it takes 5 or more analysts plus a lead, before any tools. A managed SOC spreads those people and tools across many clients, which is why it is usually the realistic way for a mid-sized company to get 24/7 coverage.](soc-168-hours.svg)

On top of the analysts, an in-house SOC usually needs:

- **A lead or manager** to set priorities, tune detections and own escalation
- **Tooling:** a SIEM, EDR on devices, and often log storage that grows with data volume
- **Threat intelligence** to know what attackers are currently doing
- **Training and certification** so skills keep up with new attack techniques
- **Engineering time** to connect new systems and reduce noisy alerts

These are the real cost drivers, whatever the local salary level. A managed SOC spreads the same costs across many clients, which is why it is usually cheaper per company for round-the-clock coverage. Its own fee is driven by the number of users and devices, log volume, which sources are monitored, and whether the provider responds or only alerts. We don't quote figures here because they vary too much by scope. Ask providers to price the same scope so you can compare.

## What does a SOC need from you?

**A SOC can only detect what it can see and only act as fast as your side allows.** Before any SOC starts, in-house or managed, make sure you have:

- [ ] Logs from key systems: identity (email and SSO sign-ins), cloud accounts, servers, firewalls, endpoints and business-critical apps such as your ERP
- [ ] A current asset list: systems, cloud accounts, domains and where personal data lives
- [ ] A user list with admin accounts clearly marked, and leavers removed
- [ ] Named contacts with authority to decide, reachable outside office hours
- [ ] An escalation path agreed by severity: who is called, how fast and in what order
- [ ] Pre-agreed actions the SOC may take on its own, such as disabling an account or isolating a laptop
- [ ] An incident response plan, practised at least once in a tabletop exercise
- [ ] Tested backups, so containment is not undone by a failed restore

This preparation is where many companies need help, and it is work navez does: asset and data mapping, logging set-up, incident response planning and UU PDP readiness. If you run AI agents, add their actions and tool calls to the log sources too, because agents create new things to monitor. See [agentic AI for business](/insights/agentic-ai-for-business/) for how we keep agents safe.

## How do you evaluate a SOC provider?

**Ask concrete questions about response, scope and exit, and get the answers in the contract.** Use these with every provider on your shortlist:

- **Response times:** what are the SLAs to acknowledge and respond, by severity, and are they measured from detection or from the alert?
- **What counts as an incident:** how do they decide what to escalate, and can you tune that?
- **Who acts at 3am:** do their analysts contain threats themselves, or do they phone you and wait?
- **Coverage:** which log sources and systems are included, and what costs extra?
- **Reporting:** what do monthly reports show, and are they readable by management?
- **Data residency:** where are your logs stored and processed, and for how long? This matters for UU PDP.
- **Access:** what access do they need to your systems, and how is it protected?
- **Exit:** do you get your logs, detection rules and documentation back if you leave?

Be wary of a provider that sells a tool licence and calls it a SOC, or that cannot show a sample incident report.

## Which metrics show a SOC is working?

**Measure speed, noise and coverage, and review them every quarter.**

| Metric | What it tells you | What to look for |
|---|---|---|
| MTTD (mean time to detect) | How long an attack runs before someone notices | Falling over time, reported per severity |
| MTTR (mean time to respond) | How long from detection to containment | Within the contract SLA, with real examples |
| Alert volume | How much noise reaches analysts and your team | Stable or falling as detections are tuned |
| False positive rate | Share of alerts that turn out to be harmless | Falling, so real threats aren't buried |
| Log source coverage | How much of your environment actually sends logs | Close to your full asset list, gaps named |
| Escalations to you | How often your team is pulled in | Few, clear and actionable |

## When don't you need a SOC yet?

**If the basics are not in place, a SOC will mostly watch preventable problems happen.** Put these first:

- MFA on email, cloud and admin accounts
- Tested, protected backups
- Patching and hardening of internet-facing systems
- Email security (SPF, DKIM, DMARC)
- A penetration test of what faces the internet, with fixes retested (see [penetration testing](/insights/glossary/penetration-testing/) and our [website penetration test use case](/use-cases/website-penetration-test/))

Our [managed cybersecurity services guide](/insights/managed-cybersecurity-services/) sets out the full priority order. A small company with little sensitive data may also be well served for a while by business-hours monitoring of its most important systems, plus a security retainer: ongoing monitoring of your security posture (not round-the-clock alert handling), quarterly reviews and on-call help when something looks wrong. That is what navez offers. When the risk justifies 24/7, you then add a managed SOC on solid ground.

## How does UU PDP affect the decision?

**Indonesia's Personal Data Protection Law (UU PDP) requires appropriate security and timely breach notification, and both depend on knowing what is happening in your systems.** It does not prescribe a SOC, but logging, monitoring and a breach response plan are hard to do without. Check where a provider stores your logs, since they can contain personal data, and confirm legal interpretations with your legal adviser. Read [what UU PDP means for your company website](/insights/uu-pdp-company-website/) and our [UU PDP readiness use case](/use-cases/pdp-law-readiness/).

## What does this look like in practice?

**Security that a SOC can rely on starts in how systems are built.**

**A health laboratory.** When we implemented one system from registration to result for an independent health lab, we built in role-based access with multi-factor sign-in for administrators, encryption in transit and at rest, tested off-site backups and audit logs of who viewed or changed each patient record. A penetration test ran before go-live, with every finding fixed and retested, and UU PDP preparation was done with the lab's legal adviser. Those audit logs are exactly the kind of source a SOC needs to see. Read the [health lab case study](/work/health-lab-erp/).

**Our own website.** We apply the same discipline to ourselves: strict security headers, a published [responsible disclosure policy](/security/) with a `security.txt` file, and the admin area behind an extra login layer.

## What's the short version?

An in-house SOC gives full control but needs several analysts, a lead and a full tool stack to cover 168 hours a week. SOC as a service gets most mid-sized companies to 24/7 coverage faster and more affordably, as long as you supply logs, contacts and a plan. A hybrid, with an internal owner and an external SOC, is the best fit for most. Fix the basics first, then choose. Learn more about our [cybersecurity service](/services/cybersecurity/).

{{< cta title="Not sure whether you need a SOC yet?" text="Book a 30-minute call. We'll look at your systems and risks, tell you honestly whether 24/7 monitoring is worth it now, and help you prepare for and choose a provider if it is." >}}
