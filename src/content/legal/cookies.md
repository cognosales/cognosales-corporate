---
key: cookies
title: Cookie Policy
version: "1.0"
effective: 2026-12-08
updated: 2026-11-23
summary: The cookies and browser storage used on cognosales.com, app.cognosales.com and the chat widget on dealership websites, and how to control them.
---

## 1. Summary

This policy explains the cookies and similar browser storage used by COGNOSALES CANADA INC. ("**CognoSales**", "**we**"). A cookie is a small file a website stores in your browser. Websites can also keep information in your browser's local storage (localStorage, which stays until it is cleared) and session storage (sessionStorage, which is deleted when you close the tab). We call all of these "**cookies and storage**".

In short:

- **cognosales.com** sets no cookies and has no analytics or advertising trackers.
- **app.cognosales.com** uses one sign-in cookie and browser storage that the app needs to work or that remembers your settings. It uses PostHog analytics only if you allow it.
- **The chat widget** that dealerships put on their websites stores information in visitors' browsers. The dealership is responsible for telling its visitors (section 5).

We don't use advertising cookies or tracking pixels on our website or in our app. Our [Privacy Policy](/legal/privacy) explains how we handle personal information.

## 2. cognosales.com

Our website sets no cookies and uses no browser storage to track you, and it has no analytics, advertising or social media trackers. It loads its fonts from Google Fonts, so Google receives your IP address and browser details when a page loads. Google's [privacy policy](https://policies.google.com/privacy) applies to that information.

## 3. app.cognosales.com

### 3.1 What the app uses

We group cookies and storage into three types: **strictly necessary** (the app can't work without them), **functional** (they remember your settings and work in progress) and **analytics** (they help us understand how the app is used, and only with your permission).

| Name | What it does | Type | How long |
|---|---|---|---|
| refresh_token (cookie) | Keeps you signed in and renews your session. Scripts on the page can't read it. | Strictly necessary | 30 days, or until you sign out |
| access_token (localStorage) | Shows our servers that you are signed in. Each token expires after 15 minutes and is replaced while you use the app. | Strictly necessary | Removed when you sign out |
| cognosales_return_to (localStorage); cognosales_pending_plan and login_success_message (sessionStorage) | Take you back to the page or plan you chose after you sign in, and show sign-in messages | Strictly necessary | Until used, or until you close the tab |
| cognosales_analytics_consent (localStorage) | Remembers whether you allowed analytics | Strictly necessary | Until you change your choice or clear your browser data |
| active_dealership_id and selected_dealership_ids (localStorage) | Remember which dealership or dealerships you are working in | Functional | Until you clear your browser data |
| crm_saved_presets (localStorage); crm_filters_v2, crm_date_range_v2 and crm_filter_panel_open (sessionStorage) | Remember your saved CRM views, filters and date range | Functional | Saved views until you delete them or clear your browser data; the others until you close the tab |
| crm_add_customer_draft (sessionStorage); conv-draft:[conversation ID] (localStorage) | Keep an unsent new-customer form or inbox reply so you don't lose it. These can contain customer details you typed. | Functional | The new-customer draft until you close the tab; reply drafts until you send or clear them |
| help_assistant_session (sessionStorage) | Keeps your recent Help Assistant conversation (up to 30 messages) | Functional | Until you close the tab or sign out |
| radar_onboarding_complete:[dealership ID], inventory2.paymentFit.loan and user_id (localStorage); inventory2_held_notice_hidden (sessionStorage) | Remember small things: that you finished an introduction, the loan settings you last used in the payment calculator, the identifier the email builder uses for your saved templates, and a notice you closed | Functional | Until you clear your browser data; the closed notice until you close the tab |
| PostHog: ph_[project key]_posthog (a cookie on app.cognosales.com only, and a localStorage entry), __ph_opt_in_out_[project key] and PostHog's other ph_ entries in localStorage and sessionStorage; analytics_user_id (localStorage) | Product analytics: how the app is used, linked to your user account once you sign in (section 3.2). analytics_user_id remembers which user this browser last identified, so a different person signing in on the same computer gets a separate analytics identity. | Analytics | Set only after you allow analytics. Up to 1 year. Deleted when you choose "No thanks" or turn analytics off; analytics_user_id is also deleted when you sign out. |

### 3.2 Analytics (PostHog)

PostHog is our product analytics provider. It stays off until you allow it. When the app first asks, the notice says: "We'd like to use analytics cookies (PostHog) to understand how CognoSales is used and improve it. They stay off unless you allow them." You can choose "Allow analytics" or "No thanks"; both are equally easy. Your choice is kept in your browser as cognosales_analytics_consent.

If you allow analytics, PostHog records how you use the app: the pages you open and leave, what you click (including repeated clicks and clicks that get no response), heatmaps of where people click and scroll, how quickly pages load and how long the app's requests take, errors in the app and requests that fail, and your device and browser details. It also records session replays, which show how you moved through the app. In a replay, all text on the screen and everything typed into fields is masked, and the app's network requests are kept without their contents, headers or query strings. Once you sign in, PostHog links these records to your user account: it receives your user ID, name and email address, whether your email address is verified and how many dealerships you can access, and the dealership you are working in (its name, status and the tools it has turned on, and your role there). Before an event is sent, we remove query strings and fragments from web addresses and replace anything else that looks like an email address or phone number with a placeholder, so that customer details shown in the app aren't sent. Nothing is recorded on pages that a dealership's customers open, such as shared vehicle comparisons, or on pages opened from one-time links, such as password resets. PostHog processes this data in the United States. If you choose "No thanks" or turn analytics off later, PostHog stops collecting and we delete its cookies and browser storage.

**Reports from our servers.** Whatever you choose, our servers send PostHog reports of errors in the app and in our background jobs, and a daily count of each dealership's activity. These use no cookies or storage in your browser. If you have allowed analytics, the app also tells our servers your analytics identifier, so that an error they report while handling your request is linked to your session. Our [Privacy Policy](/legal/privacy) describes these reports.

If we haven't turned analytics on in the app, the notice doesn't appear and PostHog doesn't run in your browser.

### 3.3 Third-party services in the app

- **Meta (Facebook SDK).** Only when someone at a dealership who is allowed to add integrations starts connecting WhatsApp on the Integrations page, the app loads Meta's Facebook SDK so you can sign in to Meta. Meta may set its own cookies, and the SDK sends basic app events to Meta. [Meta's cookie policy](https://www.facebook.com/privacy/policies/cookies/) applies.
- **Stripe Checkout.** When you pay, you go to a checkout page on Stripe's own website. Stripe may set cookies there under [Stripe's cookie policy](https://stripe.com/legal/cookies-policy). We don't load Stripe's scripts in our app.
- **Images hosted elsewhere.** Some screens show pictures stored by other services, such as vehicle photos from a dealership's listing feed or YouTube video preview images. Those services receive your IP address and browser details when the picture loads.

## 4. Your choices

- **The cookie notice.** When the app first asks, choose "Allow analytics" or "No thanks".
- **Settings.** You can change your choice at any time under "Cookies and analytics" in **Account → Legal & Privacy**.
- **Your browser.** Most browsers let you block or delete cookies and site data. If you block or delete the strictly necessary items, you won't be able to sign in or the app won't work properly.
- **Strictly necessary items** can't be switched off in the app, because the app needs them to work.
- **Shared computers.** Drafts can stay in the browser after you sign out. On a shared computer, sign out and clear your browser data when you finish.

## 5. The chat widget on dealership websites

Dealerships can add the CognoSales chat widget to their own websites. It doesn't set cookies, but it stores the following in the visitor's browser:

| Name | What it does | Where | How long |
|---|---|---|---|
| cognosales_bot_session_v3 or cognosales_chat_session_v3 (localStorage) | Holds a random visitor ID and the current chat session | The dealership's website | Until the visitor clears their browser data; a new session starts after 30 minutes without activity |
| cognosales_bot_seen_v2 or cognosales_last_seen_v2 (localStorage) | Notes the last activity, to tell when to start a new session | The dealership's website | Until the visitor clears their browser data |
| cognosales_utms (localStorage) | Keeps the campaign tags (UTM tags) from the page the visitor arrived on, which are passed to the dealership's CRM if the visitor becomes a lead | The dealership's website | Until the visitor clears their browser data |
| cognosales_badge_seen_v2 and cognosales_bubblemsg_seen (localStorage) | Remember whether the chat badge or teaser message was shown | The dealership's website | Until the visitor clears their browser data |
| cognosales_bot_closed_v2 or cognosales_manual_closed_v2 (sessionStorage) | Remembers that the visitor closed the chat | The dealership's website | Until the tab is closed |
| cognosales_prechat_done_v2 (localStorage) and cognosales_lead_done (sessionStorage) | Remember whether the visitor already filled in the chat's pre-chat or contact form | Inside the chat window (app.cognosales.com) | The first until the visitor clears their browser data; the second until the tab is closed |

**The session the widget opens.** When a page with the widget loads, the widget opens a session with our servers, even if the visitor never opens the chat. The session records the random visitor ID, the pages visited, the vehicle being viewed, campaign tags, the browser's user agent and a one-way hash of the visitor's IP address. If the visitor chats, the conversation is saved too. We keep chat sessions and transcripts for 365 days, for the dealership.

**Videos.** If a dealership adds a YouTube video to its chat, the video loads from YouTube, which may set its own cookies.

**The dealership's responsibility.** The dealership decides to use the widget on its website and controls the information it collects. The dealership is responsible for telling its visitors about the widget, for example in its own privacy and cookie notices, and for getting any consent its province requires.

## 6. Changes

We will update this policy when the cookies and storage we use change, and show the date at the top. Before we add any new analytics or advertising tool, we will update this policy and ask for your consent where it is needed.

## 7. Contact

Questions about this policy: {{SUPPORT_EMAIL}}. You can also contact our Privacy Officer at {{PRIVACY_OFFICER_EMAIL}} or by mail at COGNOSALES CANADA INC., Attn: Privacy Officer, 300 - 420 West Hastings St, Vancouver, BC V6B 1L1, Canada.
