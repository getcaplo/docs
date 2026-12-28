# Website widget settings

> Configure a website entry point's allowed origins, text and voice modes, call recording, human handoff, customer verification, visitor file uploads and analytics consent.

Entry point settings decide where the widget may run and how visitors talk to the agent. They are separate from the [widget design](/channels/website-widget/design/), which only controls appearance.

To open them, go to **Channels**, open the website channel and select **Configure & install**. Settings are on the **General** and **Conversation** tabs. Select **Save entry point** to apply your changes; **Discard** drops them. Saving keeps the same widget ID, so your embed code does not change.

You need the Owner, Admin or Builder role to change these settings.

## General

![The General tab of a website entry point, with Appearance, Settings and the live preview](/_astro/entry-general.Bk1L5BqX_1qyyMt.webp)

| Setting                             | What it does                                                                                                                                                                                                                           |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Entry point name**                | Shown in the console only.                                                                                                                                                                                                             |
| **Allowed website origin**          | The exact origins that may show the widget, up to 10. Use HTTPS, or HTTP on `localhost`, `127.0.0.1` or a `.localhost` host. Select **Add origin** for more. See [Allowed origins](/channels/website-widget/install/#allowed-origins). |
| **Enable this website entry point** | Turn off to stop the widget accepting new conversations without deleting the channel.                                                                                                                                                  |
| **Remove entry point**              | Deletes this website channel and its installation. The agent and the widget design are kept.                                                                                                                                           |

The **Appearance** card on the same tab is where you apply a published design version. Applying takes effect immediately and is not part of **Save entry point**.

## Text and voice

The widget supports text chat and, optionally, voice conversations in the browser.

Voice is off for a new website channel unless you selected **Allow voice conversations** when creating it. To turn it on later:

1. On the channel page, select **Edit channel**.

2. Select **Allow website voice**, then **Save changes**.

3. In the entry point’s **Conversation** tab, set **Conversation modes** to **Text + voice** and select **Save entry point**.

| Conversation mode | Visitors can                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Text only**     | Chat by text.                                                                                                       |
| **Text + voice**  | Chat by text and start a voice conversation from the widget. The browser asks for microphone access the first time. |

Turning **Allow website voice** off switches every website entry point of the channel back to text only.

### Voice engine and turn-taking

A website voice conversation uses the voice settings of the agent release the channel serves: call language, speech recognition model, voice, optional realtime model, and timing such as **Start replies early**. If the agent has no voice settings, Caplo uses its default English speech recognition and voice, and no setup is needed.

You change these on the agent, on its **Basics** step under **Advanced settings**, and they reach the website after you publish a release and update the channel. See [Voice and speech](/providers/voice-and-speech/).

### Record voice calls

With **Text + voice**, the **Conversation** tab also has **Voice recording and consent**. Tick **Ask callers for permission to record** to record the calls whose visitor agrees. The workspace must allow recording first, and your plan must include it. See [Record calls](/operate/call-recording/).

## Human handoff

On the **Conversation** tab, tick **Transfer to a human** to let the agent hand a visitor to your team, then choose the inbox under **Send conversations to**: the **Conversations inbox**, a [Caplo Desk](/channels/caplo-desk/) inbox or [your own Chatwoot](/channels/handoff-to-chatwoot/). Left off, the agent keeps every conversation. If the console says that the agent version does not allow handoffs, select **Allow transfers and publish**, then update the channel. See [Handoff and end actions](/agents/handoff-and-end-actions/).

When website voice is on, **Ring people on voice calls** lets the agent connect a visitor on a voice call to a person’s real phone. Choose the [people](/channels/phone/#people-to-call) and, under **Call from**, the phone line whose number rings them; that line’s carrier account or Caplo number is charged for the call. The person hears a briefing and presses 1, and the visitor keeps talking in the browser. If nobody answers and the entry point also has an inbox, the agent can continue the handoff in the chat. Visitors are anonymous, so one visitor can ring your team at most 3 times a day, and a website at most 30 times an hour.

## Conversation actions

**Conversation actions** lists the other actions this entry point allows, such as **End call** when website voice is on. An action is available only when the agent release also allows it.

## Customer verification

Customer verification lets visitors prove who they are, so the agent’s tools can act on their own account. You set up the verification methods themselves as connections under **Settings** then **Customer identity**: **Host sign-in** (your website’s backend signs a short assertion for a visitor it already knows), **Provider sign-in** (your OpenID Connect provider in a popup) or **Verification code** (a one-time code sent to the visitor’s email or phone on file). On the entry point you choose which of them this website offers.

| **Customer verification**                | Behavior                                                              |
| ---------------------------------------- | --------------------------------------------------------------------- |
| **Anonymous visitors only**              | No verification is offered.                                           |
| **Visitors may verify who they are**     | Visitors can chat anonymously and verify when they or a tool need it. |
| **Visitors must verify before chatting** | Visitors verify before the agent answers.                             |

When verification is allowed, select **Choose sign-in methods and consent for this channel** to set:

* **Sign-in methods**: up to 4 connections, in the order the widget offers them, each with an optional button label. Host sign-in (your own page passing a signed token) runs on its own when your page registers a token provider with the [JavaScript API](/channels/website-widget/javascript-api/#sign-visitors-in-from-your-page).
* **Consent mode**: **Ask for agreement before the first verification**, or **Show a notice after verification**. Host sign-in only runs automatically with the notice mode.
* **Consent version** and **Consent text**: the text visitors agree to, in English and any translations you add. Change the version whenever the text changes; visitors agree to a specific version.
* **Previous conversation**: **Never show earlier conversations**, or **Show the most recent one after verification**.

If the agent’s tools declare verified operations, **Verified tool operations** lets you raise the verification level an operation needs, require recent authentication, and send your API a customer context token. See [Customer-aware tools](/tools/customer-aware-tools/).

Note

Verification changes what tools can do for a visitor. Test a verified flow end to end on a test channel before you require it on your production website.

## Visitor files during handoff

While a person from your team handles the conversation, visitors can attach files for them. The agent never sees these files, and each file is checked for type and malware.

Select **Let visitors send files during a handoff**, then choose:

* **Accepted files**: **Images (JPEG, PNG, GIF, WebP)** and **PDF documents**. Both are selected by default.
* **Largest file**: 1 MB, 5 MB (the default) or 10 MB.

## Analytics consent

The widget can keep the page a visitor’s tab first landed on, and the site that referred it, in the visitor’s browser so [analytics](/operate/monitor-and-analytics/) can show where conversations began. The **Analytics consent** card on the **Install** tab decides whether it waits for your website to say the visitor agreed:

* **Wait for your website’s consent (recommended)**: the default for every website channel. Nothing is stored until your page calls `setConsent({ analytics: true })` or the script tag has `data-analytics-consent="granted"`.
* **Store unless your website denies consent**: stored from the first page unless your page signals a denial. To choose it, confirm that your site obtains visitors’ consent, or has another lawful basis, for this storage.

Select **Save analytics consent** to apply it; it takes effect on the next page load and is separate from **Save entry point**. Every change is recorded in the [audit log](/operate/audit-log/) with who made it and, for the second option, their confirmation. See [Analytics consent](/channels/website-widget/javascript-api/#analytics-consent) for the code your consent tool calls.

## Recognise returning visitors

**Recognise returning visitors**, a switch on the same card that applies at once, lets [analytics](/operate/monitor-and-analytics/#visitors) tell new visitors from returning ones. It is on for every website channel and still follows analytics consent: a visitor key is stored only for visitors who consented, and only when they start a conversation. Turning it off stops new keys from being stored and deletes stored ones on the visitor’s next page load; conversations already linked stay linked. The change is not recorded in the audit log. See [Returning visitors](/channels/website-widget/javascript-api/#returning-visitors).

## Related

* [Install the website widget](/channels/website-widget/install/)
* [JavaScript API](/channels/website-widget/javascript-api/)
* [Conversations and handoff](/concepts/conversations-and-handoff/)
