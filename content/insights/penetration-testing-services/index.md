---
seo:
  title: "Penetration Testing Services: Types, Process, How to Choose"
  description: "Penetration testing services explained: test types, the process step by step, black, grey and white box, what a good report contains and how to choose."
title: "Penetration Testing Services: Types, Process, and How to Choose"
slug: penetration-testing-services
description: "Penetration testing services explained: test types, the process step by step, black, grey and white box, what a good report contains and how to choose."
date: 2026-12-16
author: arman-rizal
category: cybersecurity
service: cybersecurity
tags: [penetration testing services, penetration test, pen test, web application security, cybersecurity]
answer_summary: |
  Penetration testing services are authorised, simulated attacks on your systems by security specialists, to find weaknesses before real attackers do. A good test starts with written scope and rules of engagement, combines manual testing with tools, and ends with a report ranked by severity and a retest of fixed findings.
faq:
  - q: How long does a penetration test take?
    a: It depends on scope. A single web application or API is usually tested over days, while a test covering several applications, networks and cloud accounts takes longer. Reporting and the retest come on top. Ask each provider for a timeline based on your actual scope.
  - q: How often should we do a penetration test?
    a: A common rhythm is once or twice a year for important systems, plus a test before a major launch, after significant changes, or when a client or regulator asks for a recent report. Regular vulnerability scanning covers the gaps in between.
  - q: Will a penetration test disrupt our operations?
    a: It should not, if it is planned properly. Timing, test intensity and contact people are agreed in the rules of engagement, risky tests can run outside business hours, and testing can run against a staging environment that mirrors production.
  - q: What is the difference between a penetration test and a vulnerability scan?
    a: A vulnerability scan is mostly automated and lists known weaknesses. A penetration test is led by people who try to exploit weaknesses and chain them together, to show what an attacker could actually reach. Most companies need both.
  - q: Is a penetration test required under Indonesia's PDP Law?
    a: UU PDP does not name penetration testing specifically, but it requires appropriate security for personal data. Regular testing of systems that hold personal data is a practical way to show you take that obligation seriously. Confirm legal interpretations with your legal adviser.
  - q: Does navez fix the vulnerabilities it finds?
    a: Yes, if you want us to. Our penetration tests include a report and a free retest of fixed findings, and we can also remediate the issues ourselves rather than only reporting them.
cover: pentest-client-request-scene.svg
cover_alt: "A procurement email from a new client asks for a completed security questionnaire, a penetration test report from the last 12 months and a summary of fixes and retest before the contract is signed, by Friday the 18th. On the calendar, contract signing is circled. The team asks: Friday? Do we even have one?"
share_image: share-pentest-client-request-scene.png
draft: false
---

A large client sends a security questionnaire and asks for a recent penetration test report. A new customer portal is about to go live. The board asks whether the company could be the next ransomware headline. These are the moments when most mid-sized companies first look for **penetration testing services**, and discover that offers range from a cheap automated scan with a logo on it to weeks of expert manual testing.

This guide explains what a penetration test is, the main types, how the process works, what a good report contains and how to choose a provider. For the bigger picture of managed security, start with our [managed cybersecurity services guide](/insights/managed-cybersecurity-services/).

## Key takeaways

- **A penetration test is an authorised, simulated attack** by people who think like attackers, not just an automated scan.
- **Choose the type by what you need to protect:** web applications and APIs, mobile apps, networks, cloud accounts or people.
- **Written scope and rules of engagement come first.** Testing without written authorisation is an attack, not a test.
- **The report and the retest are the product.** Findings ranked by severity, with evidence and clear fixes, then proof that the fixes work.
- **Ask who tests, how, and what happens after the report,** not only what it costs.

## What are penetration testing services?

**Penetration testing services are authorised, simulated attacks on your systems by security specialists, who try to find and exploit weaknesses before a real attacker does.** The goal is not a long list of theoretical issues but evidence of what an attacker could actually reach.

A tester combines tools with manual work: reading how your application behaves, trying to bypass logins and access controls, and chaining small weaknesses into a real attack path. That human element is what separates a penetration test from a vulnerability scan. Our [penetration testing glossary entry](/insights/glossary/penetration-testing/) gives the short definition, and the hub explains the [difference between a vulnerability assessment and a penetration test](/insights/managed-cybersecurity-services/#whats-the-difference-between-a-vulnerability-assessment-and-a-penetration-test) in a side-by-side table.

## What types of penetration testing are there?

**The main types are web application and API, mobile application, external network, internal network, cloud configuration and social engineering tests.** Each answers a different question about where you are exposed.

| Type | What is tested | Typical question it answers | When it matters most |
|---|---|---|---|
| Web application and API | Websites, customer portals, admin panels and the APIs behind them | Can an outsider log in as someone else, see other customers' data or change prices and orders? | Before launching a portal, and when clients ask for a report |
| Mobile application | Android and iOS apps, their local storage and the APIs they call | Does the app leak data or trust the phone more than it should? | Apps that handle payments, health or personal data |
| External network | Everything reachable from the internet: servers, VPNs, email and remote access | What can an attacker find and reach from outside? | Always, as a baseline for internet-facing systems |
| Internal network | What can be reached from inside the office network or a compromised laptop | If one device is infected, how far can the attacker get? | Companies with offices, branches, servers or factory systems |
| Cloud configuration | Cloud accounts, storage, identity and access settings (for example AWS or Google Cloud) | Is any data public by mistake, and are permissions too wide? | Companies running core systems in the cloud |
| Social engineering | Phishing simulations and other tests of how staff respond | Would someone click, share a password or approve a fake request? | After awareness training, and in finance and HR teams |

Most companies start with the systems that hold customer data or money, usually a web application or API, then widen scope over time.

## What is the difference between black box, grey box and white box testing?

**The difference is how much the testers know before they start: nothing (black box), a normal user's access (grey box), or full documentation and code (white box).**

- **Black box:** testers start with only a company name or a URL, like an outside attacker. Realistic, but time is spent on discovery rather than depth.
- **Grey box:** testers get user accounts for the roles you care about, such as customer, staff and admin. This is the most common choice for web applications because it tests what logged-in users could abuse.
- **White box:** testers get architecture documents, configuration and sometimes source code. It finds the most issues per day of testing and suits critical systems.

For a customer portal, grey box usually gives the best value: a real attacker can often sign up as a customer, so testing from a logged-in account reflects real risk.

## How does a penetration test work, step by step?

**A professional penetration test follows a clear sequence: scope and authorise, plan, test, report, fix and retest.**

1. **Scope.** Agree what is in and out: applications, APIs, IP ranges, cloud accounts, user roles and environments (production or staging).
2. **Written authorisation and rules of engagement.** Who approves the test, testing windows, allowed techniques, what to do if testers find something critical, and emergency contacts on both sides.
3. **Reconnaissance.** Testers map the target: pages, endpoints, technologies, exposed services and user roles.
4. **Testing.** Manual testing supported by tools, covering access control, authentication, input handling, business logic and configuration. Web testing is usually structured around the OWASP Top 10 and the OWASP Application Security Verification Standard (ASVS).
5. **Immediate escalation.** Critical findings, such as exposed customer data, are reported straight away instead of waiting for the final report.
6. **Report.** Findings ranked by severity, with evidence, business impact and clear fixes.
7. **Remediation.** Your team, the original developer or the testing partner fixes the issues.
8. **Retest.** Testers confirm each fix works and update the report, so you can share a clean summary with clients or auditors.

Testing can run against a staging environment that mirrors production when that reduces risk, as long as the scope makes the difference clear.

## What should a good penetration test report contain?

**A good report lets management understand the risk in a minute and lets developers fix each issue without guessing.** Check that a sample report includes:

- **An executive summary** in plain language: overall risk, the most serious findings and what to do first
- **Scope and method:** what was tested, when, from which accounts, and what was out of scope
- **Findings ranked by severity** (for example critical, high, medium, low), using a recognised rating method
- **Evidence for every finding:** steps to reproduce, requests and responses or screenshots
- **Business impact:** what an attacker could actually do, in your context
- **Clear, specific fixes,** not generic advice copied from a scanner
- **Retest results** showing which findings are fixed and which remain

Be wary of reports that are mostly scanner output, list hundreds of "informational" items, or contain no evidence that a person tested your business logic.

![What one finding in a good report looks like: management sees the risk in a minute, and developers can fix it without guessing. A grey-box test report of a customer portal and API lists findings by severity: 1 critical, 2 high, 4 medium and 3 low, with 7 of 10 fixed and confirmed on retest, including every critical and high, plus a summary letter to share with a client or auditor. Finding F-01, critical: any customer can see other customers' invoices. What we found: changing the invoice number in the portal's address opened another customer's invoice, because the server didn't check who it belonged to. Evidence: signed in as test customer A, opened /portal/invoices/10482 and received customer B's invoice with name, address and total. Business impact: names, addresses and prices of every customer are exposed, personal data UU PDP requires you to protect, and a deal-breaker in a client's security review. How to fix: before returning an invoice, check on the server that it belongs to the signed-in customer, and apply the same check to quotes and orders. Status: fixed, retested 12 December. Example finding for illustration, severity counts are made up.](pentest-report-finding.svg)

## How do you choose a penetration testing provider?

**Choose a provider that scopes carefully, tests manually, writes reports your team can act on and stays to retest, then check it with a sample report and a reference.** Ask every provider you shortlist:

- [ ] Will you agree scope and rules of engagement in writing before any testing?
- [ ] How much of the test is manual, and how much is automated scanning?
- [ ] Who exactly will test, and what experience and qualifications do they have?
- [ ] Can we see an anonymised sample report?
- [ ] Which standards do you follow, for example OWASP Top 10 and ASVS for web applications?
- [ ] How do you rate severity, and how will you escalate a critical finding during the test?
- [ ] Is a retest of fixed findings included, and for how long after the report?
- [ ] Can you help fix what you find, or only report it?
- [ ] How do you protect our data, credentials and the findings themselves?
- [ ] Can you test against staging, and how do you avoid disrupting production?
- [ ] Will you provide a summary letter we can share with clients or auditors?

Tester qualifications are worth asking about, but a strong sample report and a clear method tell you more than a list of certificates.

## What drives the cost of a penetration test?

**Cost is driven mainly by scope and depth: how many systems, user roles and environments are tested, and how much of the work is manual.** We deliberately leave out numbers, because two quotes for "a penetration test" can describe very different amounts of work.

The drivers to compare across quotes:

- **Number of targets:** applications, APIs, mobile apps, IP addresses and cloud accounts
- **Size and complexity:** pages, endpoints, user roles and business workflows
- **Approach:** black, grey or white box
- **Manual depth:** expert testing days versus automated scanning
- **Environment and timing:** staging or production, and any out-of-hours testing
- **Reporting needs:** management summary, client-shareable letter, retest
- **Remediation help:** whether the provider also fixes issues

A quote that is far cheaper than others is usually a scan, not a penetration test. Compare what is included, not only the price.

![A quote that is far cheaper than others is usually a scan, not a penetration test. Arman Rizal, Founder, navez.tech.](pentest-quote-card.svg)

## Do you need a penetration test for UU PDP or client audits?

**Indonesia's Personal Data Protection Law (UU PDP) requires appropriate security for personal data but does not name penetration testing, while enterprise clients and banks often ask for a recent test report outright.** In practice, testing the systems that hold personal data is one of the clearest ways to show you take security seriously.

If your website collects personal data, see [what UU PDP means for your company website](/insights/uu-pdp-company-website/). Legal interpretations should always be confirmed with your legal adviser.

## What does a penetration test look like in practice?

**Here is a typical scenario we help with, and how our engagement model works.**

A company is close to signing a large client, a bank or multinational, which sends a security questionnaire and asks for a recent penetration test report on the customer portal. The company has never had one, and the deadline is close. We agree scope, timing and rules of engagement in writing, then test the portal, its APIs and login flows for common and business-logic vulnerabilities. Findings are reported by severity with clear fixes, we help the team remediate, then retest and provide a summary letter the company can share with the client. Read the full scenario: [pass a client's security review before signing a contract](/use-cases/website-penetration-test/).

How our penetration tests work:

- **Scoped and authorised:** scope, timing and rules of engagement agreed in writing first
- **Planned to avoid disruption,** and run against staging where appropriate
- **A report ranked by severity,** with evidence and clear fixes
- **A free retest of fixed findings**
- **Fixing, not only reporting:** we can remediate what we find, from access control and configuration to email security

Testing works best alongside the basics: role-based access and multi-factor sign-in, which we built into the [health lab's ERP](/work/health-lab-erp/), close many of the doors testers usually walk through. The same applies to ERP projects in general, see the [ERP implementation guide](/insights/erp-implementation-guide/).

## How does penetration testing fit with ongoing security?

**A penetration test is a snapshot, so pair it with ongoing monitoring and regular scanning.** Systems change every month: new features, new users, new cloud settings. A test shows where you stood on the day it was run.

For many mid-sized companies the realistic rhythm is regular vulnerability scanning, a penetration test once or twice a year and before major launches, and someone accountable for watching alerts. Whether that someone is an internal team or a provider is covered in our comparison of [managed SOC vs an in-house security team](/insights/managed-soc-vs-in-house-security/).

## What's the short version?

Penetration testing services are authorised, simulated attacks that show what a real attacker could reach. Pick the type by what you need to protect, insist on written scope and rules of engagement, judge providers by their method and sample report, and make sure the engagement ends with fixes and a retest, not just a PDF. Learn more about our [cybersecurity service](/services/cybersecurity/).

{{< cta title="Need a penetration test before a launch or a client audit?" text="Book a 30-minute call. We'll help you scope the test, explain what we would check and how we report, and agree the rules of engagement in writing." >}}
