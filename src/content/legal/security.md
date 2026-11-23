---
key: security
title: Security Overview
version: "1.0"
effective: 2026-12-08
updated: 2026-11-23
summary: How we protect CognoSales and the data in it, from hosting and encryption to access controls, backups, incident response and vulnerability reports.
---

## 1. Our approach

This page describes how COGNOSALES CANADA INC. ("**CognoSales**", "**we**") protects the Services and the data in them today. It is information, not a contract: our commitments to customers are in our [Terms of Service](/legal/terms) and [Data Processing Agreement](/legal/dpa). Capitalized words, such as Services, Users, Customer Data and Seats, have the meaning given in the Terms of Service.

We describe only safeguards we have in place. We don't currently hold independent security certifications, such as SOC 2 or ISO 27001, or third-party audit reports. Everyone at CognoSales who can access Customer Data must keep it confidential and use it only to provide and support the Services.

## 2. Where your data lives

The app and its data run on Google Cloud in the United States, in the us-central1 region (Iowa): the database, file storage (such as call recordings and documents), the server that runs the app, and logs. Database backups are stored in a US multi-region location. We don't host data in Canada. Some features also use service providers in the United States and Canada (section 9).

## 3. Encryption

- **In transit.** Connections to app.cognosales.com and cognosales.com use HTTPS (TLS). The app connects to its database through Google's Cloud SQL Auth Proxy, which encrypts the connection.
- **At rest.** Google Cloud encrypts the database, file storage and backups at rest.
- **Credentials.** We also encrypt integration credentials, such as access tokens for connected services, and API secrets in our own application before storing them.
- **Passwords** are stored only as Argon2id hashes. **API keys and sign-in tokens** are stored only as one-way hashes.

## 4. Access control

- **Roles.** Each dealership has one Account Owner. Every other User is an Admin, with full access, or a Member, whose access is set tool by tool (for example Viewer, Editor or Full). The Account Owner and Admins manage who has access in **Account → Access Management**, as our [Terms of Service](/legal/terms) describe.
- **Sessions.** Sign-in tokens expire after 15 minutes and are renewed through a session cookie that scripts can't read. Sessions last up to 30 days.
- **Dealership isolation.** Each dealership's data is kept separate in our code: every request is limited to the dealerships the User belongs to. When the app starts, it checks that every kind of record holding dealership data is covered by this separation, and it refuses to start if one isn't.
- **Staff access.** Only authorized CognoSales staff can access our production systems. That access goes through Google Cloud's identity and access controls, and Google Cloud keeps audit logs of administrative activity. The app has no tool that lets staff sign in as a User.

## 5. Application security

- **Webhook signatures.** We check the signatures on incoming webhooks from Twilio, Twilio SendGrid, Meta and Stripe, and reject requests that fail the check.
- **Rate limits.** Public-facing endpoints, such as the website chatbot, lead intake and the Help Assistant, have rate limits.
- **Secrets.** Production secrets, such as encryption and signing keys, are kept in Google Secret Manager, not in our code. In production, the app refuses to start if a required security key is missing.
- **Deployments.** Changes reach production through an automated pipeline from our main code branch. The pipeline uses short-lived credentials instead of stored keys.

## 6. Backups and recovery

We back up the database daily and keep the last 30 daily backups. We can also restore the database to a point in time within the last 7 days. Backups are stored in a US multi-region location. When data is deleted from the live database, it leaves the backups as they expire, within 30 days.

## 7. Monitoring and logging

Our infrastructure sends application and server logs to Google Cloud Logging, and we have alerts for application errors and for high processor and memory use. Errors in the app, on our servers and in background jobs are also reported to PostHog, our error-monitoring provider, which alerts our team; anything in a report that looks like an email address or phone number is replaced first. Logs can contain limited personal information, such as email addresses, IP addresses and web addresses, and error reports can contain IP addresses and web addresses, so access to both is restricted. Application and server logs are kept for about 30 days, and error reports for up to 1 year.

## 8. Payments

Payments are made on Stripe's hosted checkout page. We never see or store card numbers. Stripe is certified to the Payment Card Industry Data Security Standard (PCI DSS).

## 9. Vendors

We use service providers to host and run the Services. They must protect the data and use it only to provide their services to us. Our [Subprocessors](/legal/subprocessors) page lists them with what they do and where.

## 10. Incident response

If we learn of a security incident affecting personal information, we will:

- investigate it and take steps to contain it and limit the harm;
- notify affected customers without undue delay, aiming to do so within 72 hours after we confirm the incident, as our [Data Processing Agreement](/legal/dpa) describes, and give them the information they need to meet their own obligations;
- notify regulators and affected individuals where the law requires us to, for information we control;
- keep a record of every breach of security safeguards, as Canadian privacy law requires.

## 11. Your part

Security is shared. Please:

- use a strong password that you don't use anywhere else;
- remove Users who leave your dealership, and reassign their Seats;
- make a User an Admin only if they need full access, and give each Member access only to the tools they need;
- keep your API keys secret, and replace a key if it may have been exposed;
- review your connected apps and integrations regularly, and disconnect the ones you no longer use;
- sign out on shared computers.

## 12. Reporting a vulnerability

If you believe you have found a security vulnerability in CognoSales, please tell us through [our contact page](https://cognosales.com/contact) or at {{SUPPORT_EMAIL}}. Please include:

- a description of the issue and where it is (the web address or feature);
- the steps to reproduce it;
- what an attacker could do with it;
- how we can contact you.

When you test, please:

- don't access, change or delete data that isn't yours, and stop as soon as you reach someone else's data;
- don't degrade the Services, for example with denial-of-service attacks, spam or automated scanning that affects other users;
- don't use social engineering or physical attacks against our staff or customers;
- give us reasonable time to fix the issue before you publish anything about it.

We will reply to confirm we received your report. We won't take legal action against good-faith research that follows these rules.

## 13. Questions

For security questions, email {{SUPPORT_EMAIL}}.
