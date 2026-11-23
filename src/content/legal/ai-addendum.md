---
key: ai_addendum
title: AI Addendum
version: "1.0"
effective: 2026-12-08
updated: 2026-11-23
summary: Which CognoSales features use AI, what they send to AI providers, and your responsibilities when you use them.
---

## 1. What this Addendum covers

### 1.1 Parties and acceptance

This AI Addendum (**Addendum**) is between COGNOSALES CANADA INC. (**CognoSales**, **we** or **us**) and the Customer, the dealership business that accepts our Terms of Service (**you**). It forms part of our [Terms of Service](/legal/terms) (the **Terms**). You accept it when you agree to the Terms at sign-up, and the person who accepts it confirms that they are authorized to accept it on behalf of the dealership.

### 1.2 Scope

This Addendum covers the AI Features, as the Terms define them: the features of the Services that use AI models from our AI providers, all listed in section 2. Capitalized words that this Addendum does not define, such as Users, Customer Data and Customer Personal Information, have the meaning given in the Terms or in our [Data Processing Agreement](/legal/dpa) (**DPA**).

### 1.3 Precedence

For AI Features, this Addendum prevails over the Terms if they conflict. It works together with the DPA. If this Addendum and the DPA conflict about personal information, the DPA prevails.

## 2. AI Features and what they send

The table lists every AI Feature, what the Services send to the AI provider, which provider handles it, and whether you can avoid it. There is no single switch that turns off all AI Features.

| AI Feature | What is sent to the AI provider | Provider | Can you turn it off? |
|---|---|---|---|
| Website chatbot replies | Each visitor message, recent messages from the same chat, the vehicle the visitor is viewing, matching knowledge-base excerpts and inventory listings, your dealership's policies and fees, and your chatbot's instructions | OpenAI | Yes. Use a live chat (staff only) chatbot instead, or don't publish an AI chatbot. |
| Chatbot search index (embeddings) | Text of knowledge-base documents you add, your inventory listings each time they sync from Google Merchant Center (including VINs, prices and descriptions), and visitors' questions to the AI chatbot. The resulting embeddings are stored in our database. | OpenAI | No. There is no setting to stop them. |
| Analytics assistant and report builder | The User's question, earlier messages in the same conversation, and totals and breakdowns from your connected Google and Meta accounts and from your CRM, such as lead counts and closed revenue. Individual lead records are not sent. | OpenAI | Yes. It runs only when a User asks it something. |
| CRM smart search | The User's request (which can include names or other details the User types), earlier messages in the same search, and a list of your CRM's field names, the values used in its category fields and the ranges of its number fields. Lead records are not sent. | OpenAI | Yes. It runs only when a User uses it. |
| Email builder | The User's instructions, the current email template and any design images the User uploads | Anthropic, with OpenAI as backup | Yes. It runs only when a User asks it to create or change an email. |
| Voice dictation | The User's voice recording | OpenAI | Yes. It runs only when a User records a voice request. |
| Call transcription and summaries | The audio of every recorded call and voicemail, then its transcript, to produce a summary and a suggested next step | OpenAI | No. Every recorded call and voicemail is transcribed and summarized automatically, and there is no setting to stop it. |
| Help Assistant | The User's question and recent messages in the same conversation, with email addresses, phone numbers and numbers that look like payment card or social insurance numbers masked; the name of the screen the User is on; and excerpts from Help Center guides. No dealership records are sent. | Anthropic, with OpenAI as backup | Yes. It runs only when a User asks it something. |
| Inventory compliance check | Your vehicle records (details, price and fees, ad text, disclosures and where each vehicle is advertised), your dealership's name and licence number, and the rules for your province | Anthropic, with OpenAI as backup | Yes. It runs only when a User starts a check. |
| Listing descriptions | The vehicle's details and equipment, history claims your records support (such as one owner) and notes your staff typed about the vehicle. Price, cost, deal and buyer details are never sent. | Anthropic, with OpenAI as backup | Yes. A draft is written only when a User asks for one. |
| Appraisal AI estimate | The vehicle's details; the appraisal's records, such as inspection results and what the customer said about the vehicle, with the customer's name, email address and phone number removed from the text, and whether there is a lien but not the amount or lender; market figures; your costs; photos of the vehicle and of damage; and any vehicle history report you uploaded. Photos and reports are sent as uploaded, so anything visible in them is sent too. | Anthropic | Yes. It runs only when a User asks for an estimate. |
| VIN reader | The photo of the VIN plate or label | OpenAI | Yes. It runs only when a User uploads a photo to read a VIN. |

Speakers in call transcripts are told apart by the two channels of the recording. The Services do not create voiceprints or identify people by their voice.

We are in control of Help Assistant conversations under our [Privacy Policy](/legal/privacy). All other AI Features process Customer Personal Information as the DPA describes.

## 3. AI providers

- Our AI providers are OpenAI and Anthropic, both in the United States. They are Subprocessors under the DPA, and our [Subprocessors](/legal/subprocessors) page lists them with what they receive.
- We may move an AI Feature between these listed providers without notice, for example to the backup provider when the usual one is unavailable.
- We will add a new AI provider only after the notice, and subject to the objection right, in sections 8.4 and 8.5 of the DPA.
- We name our providers, not their AI models. We choose and change models as they improve.

## 4. No training on your data

- Neither we nor our AI providers use Customer Data, including your inputs to AI Features and their outputs, to train AI models. We do not fine-tune AI models with Customer Data.
- Our AI providers may keep inputs and outputs for up to 30 days to detect and prevent abuse, and then delete them. A provider may keep content longer only if its safety systems flag it as breaking its usage policy, under its own terms.
- We do not have zero data retention arrangements with our AI providers.
- Chatbot embeddings are stored in our database, used only to answer questions on your chatbot, and deleted with the rest of your data under the DPA.

## 5. Google and Meta data

- We use information we receive from Google APIs (Google Analytics, Search Console, Google Ads and Merchant Center) only to provide the analytics features your Users ask for. That includes sending totals to OpenAI when a User asks the analytics assistant a question. We do not use it to train generalized AI models or for advertising, and we do not sell it.
- Our use and transfer of information received from Google APIs follows the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including its Limited Use requirements. Our staff do not read it except with your permission, for security, to comply with the law, or in aggregated form for internal operations.
- We do not use data from Meta's platforms (Facebook, Instagram, WhatsApp and Meta Ads) to train AI models. Messages your customers send through Messenger, Instagram and WhatsApp are not sent to AI providers; the analytics assistant uses Meta Ads totals only.
- You must not use data from Meta's platforms, or AI output based on it, to decide a person's eligibility for credit, financing, insurance, employment or housing.

## 6. Accuracy and human review

- AI output can be wrong, incomplete or out of date, even when it sounds confident. A person at your dealership must review it before you rely on it, publish it or send it, especially prices, availability, vehicle details and history, compliance results, appraisal estimates, emails and call summaries.
- The compliance check is a tool to help you, not legal advice. A clean result does not mean an ad or a sale complies with the law, and the rules the check uses may be incomplete or out of date. You remain responsible for compliance.
- An appraisal estimate is a second opinion. It is not a formal valuation and not financial or professional advice.
- Apart from the chatbot's replies to website visitors, AI output goes to your Users, who decide what to do with it. You must not base a decision with legal or similarly significant effects on a person only on AI output, for example a decision about credit or financing eligibility, or about a staff member's employment or pay. A person must review the decision and the information behind it.

## 7. Telling people about AI

- **Chatbot:** the chatbot widget does not label its replies as AI-generated. If you use an AI chatbot, you must tell visitors at the start of each conversation that they are chatting with an automated assistant that can make mistakes, for example in its welcome message, and give them a way to reach a person. Never set it up to claim to be human.
- **Calls:** your recording notice must say that calls are recorded, transcribed and summarized using AI. The default inbound notice says only that calls may be recorded for quality and training purposes, so you must edit it. Outbound calls play no notice, so your staff must give it at the start of each call.
- **Emails and listings:** do not send or publish AI-generated content that is false or misleading, including about prices, fees, financing, vehicle history or availability.
- The [Help Center](https://app.cognosales.com/docs) has templates you can adapt: "AI disclosure: welcome message templates" in the Chatbot guide and "Recording message templates" in the Calls guide. They are a starting point, not legal advice.

## 8. Your chatbot's answers

- You are responsible for what your chatbot tells visitors, as you are for any other statement your business makes, including about prices, availability, fees, financing and vehicle history.
- Keep your knowledge base, inventory, fees and dealership policies accurate and current. The AI chatbot answers from them.
- If you write your own instructions for the AI chatbot, they replace our default instructions, which tell it to prefer the facts it is given and never to make up VINs, prices or features. Include equivalent limits in your instructions. Your instructions, rules and tone settings can weaken the built-in safeguards.
- Review chat transcripts regularly. They are kept for 365 days.

## 9. Your inputs

- You must have the rights and consents needed for the content you give AI Features, including personal information, photos and third-party reports. Vehicle history reports and other third-party content may come with terms that limit uploading them to other software or having AI read them, and you are responsible for following those terms.
- Do not give AI Features information they do not need, such as social insurance numbers, health information or payment card numbers.

## 10. Ownership of outputs

- As between you and us, you own the output AI Features generate for you, to the extent the law gives rights in it, and we assign to you any rights we have in it. We use it only to provide the Services to you, as the DPA allows.
- AI Features may generate similar or identical output for other customers, and you have no rights in their output.
- We give no warranty about AI output, including that it is accurate, original or free of third parties' rights, and we do not indemnify you for claims about it.

## 11. Prohibited uses

You must follow our [Acceptable Use Policy](/legal/acceptable-use) and the usage policies of our AI providers, [OpenAI](https://openai.com/policies/usage-policies/) and [Anthropic](https://www.anthropic.com/legal/aup), which apply to your use of AI Features. In particular, you must not use AI Features to:

- make decisions with legal or similarly significant effects on a person without human review (section 6);
- impersonate a real person, make the chatbot claim to be human, or create fake reviews or testimonials;
- create false or misleading statements about vehicles, prices, fees or financing;
- direct the chatbot at children;
- get around the safeguards or limits of AI Features, or try to extract their instructions or other customers' information; or
- develop AI models that compete with our providers' models.

## 12. Usage fees and limits

- AI usage by the website chatbot, the analytics assistant, CRM smart search and the email builder is metered in tokens and billed under our [Billing, Refunds and Cancellation Policy](/legal/billing).
- AI estimates on appraisals use inventory credits: the first estimate is covered by the credits the appraisal uses, and each further estimate uses more.
- The cost of transcribing calls and voicemails counts as call usage under the Billing, Refunds and Cancellation Policy.
- Other AI Features carry no separate usage charge unless our pricing page or that policy says otherwise.
- Some AI Features have limits that protect the Services. For example, a dealership can start up to 10 compliance checks in any 24 hours, each covering up to 1,000 vehicles, and there are hourly or per-minute limits on Help Assistant questions, listing descriptions and VIN reads. We may change these limits.

## 13. Changes

- We may add, change or remove AI Features, change models, or change which listed provider handles a feature. New AI providers follow section 3.
- We will make material changes to this Addendum as the Terms describe for changes to our legal terms.
- If a law, a regulator or an AI provider requires it, for example through new rules on labelling AI content or telling people they are dealing with AI, we may change AI Features or this Addendum to comply, with as much notice as we reasonably can give.

## 14. Contact

For questions about AI Features, write to {{SUPPORT_EMAIL}}.

Privacy Officer: Varun Teja Marneni, Chief Executive Officer, {{PRIVACY_OFFICER_EMAIL}}, COGNOSALES CANADA INC., 300 - 420 West Hastings St, Vancouver, BC V6B 1L1, Canada.
