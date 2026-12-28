# Connect WhatsApp

> Connect a WhatsApp Business number through Meta, serve an agent release on it, and make and send approved templates for when the 24-hour customer service window has closed.

A WhatsApp channel answers messages sent to one of your WhatsApp Business numbers. Caplo uses Meta’s WhatsApp Cloud API: you connect your WhatsApp Business account once under **Channel accounts**, then create a channel that serves a published agent release on one of its numbers.

## Before you start

* A Meta business portfolio and a WhatsApp Business account, or permission to create them during setup. You sign in to Meta with a Facebook account that can manage them.
* A phone number for WhatsApp. It is either already on the WhatsApp Cloud API, or a new number that can receive a verification code by SMS or call.
* A workspace role that can manage integrations (Owner, Admin or Developer) to connect the account, and one that can configure channels (Owner, Admin or Builder) to create the channel.
* A published agent release. See [Publish an agent](/agents/publishing/).
* A browser that allows popups from the console, because Meta’s signup opens in a popup.

Caution

Numbers used in the WhatsApp Business app on a phone cannot be connected. Caplo does not support Business App coexistence. To use such a number, first move it off the app by following Meta’s instructions, then connect it as a new number.

## Connect your WhatsApp Business account

1. In the console, open **Channels** then **Channel accounts**.

2. On the **WhatsApp Business** card, select **Add account**.

3. Enter an **Account name**, for example “Customer service account”.

4. Under **How is this number set up?**, choose:

   * **Already on the WhatsApp Cloud API** for a number that already sends messages through the Cloud API.
   * **A new number for WhatsApp** for a number you are adding to WhatsApp now.

5. Select **Add account**. A setup row appears with the status **Waiting for sign-in**.

6. Select **Continue with Meta**. In Meta’s popup, sign in, choose or create the business portfolio and WhatsApp Business account, choose or add the phone number, and grant access. For a new number, Meta sends the verification code and asks for a display name.

7. When the popup closes, the row shows **Saving the sign-in**, then **Checking the account**. Caplo verifies the access Meta granted, the account and the number, and subscribes your account to Caplo’s webhooks. When it finishes, the console shows “Your WhatsApp account is connected.”

Meta must grant Caplo the `whatsapp_business_management` and `whatsapp_business_messaging` permissions. If you clear either one in the popup, setup ends with “Meta did not grant access to this WhatsApp account.”

For a new number, Caplo registers the number for messaging after setup. If the number already has a two-step verification PIN, registration waits for it: select **Check connection**, open **Numbers**, enter the six-digit PIN under **Two-step PIN** and select **Register number**. Caplo never guesses a PIN. A number shows **Ready for messages** once Meta has activated it.

## Create the WhatsApp channel

1. Open **Channels** under **Deploy**, select **Create channel** and choose **WhatsApp Business**.

2. Enter a **Channel name**, choose the **Agent** and **Agent version**, then select **Set up connection**.

3. Choose the **WhatsApp Business account** you connected and a **Phone number**. Only numbers that are ready and not used by another channel can be selected; others show **unavailable**. Select **Continue**.

4. Choose **Who answers**:

   * **AI agent**: the agent answers every customer. Your team can still take over any conversation.
   * **Your team**: the agent stays silent, also in open conversations. Messages wait in **Conversations** for your team to take over and reply, or go to the Caplo Desk or Chatwoot inbox the channel hands off to.

5. With **AI agent**, choose how the agent replies in **Reply as**:

   * **Text replies** (the default).
   * **Voice notes always**: every reply goes as a voice note.
   * **Voice notes when the customer sends one**: a reply to a customer’s voice note goes as a voice note.

   With voice notes, select **Also send the text** to send the reply as text after its voice note too; WhatsApp shows a transcript only as the customer’s own setting allows. See [Voice note replies](#voice-note-replies).

6. Choose when a customer who comes back starts a new conversation under **Start a new conversation after**: from 1 hour to 7 days. The default is 1 day.

7. Select **Create channel**, then send a message to the number from your own WhatsApp to test it.

A channel keeps its number. To use another number, create another channel. To serve a newer release, update the channel as described in [Channels](/channels/#deploy-a-new-release). You can [pause or delete](/channels/#pause-a-channel) a WhatsApp channel; deleting it frees the number for another channel.

Customers on WhatsApp are not signed in, so tools that need a [verified customer](/tools/customer-aware-tools/) do not run there, and customer memory is off. A WhatsApp conversation lasts at most seven days, whatever you choose there.

## The 24-hour customer service window

WhatsApp lets a business reply freely for 24 hours after the customer’s last message. Outside that window, only approved message templates can be sent.

* The agent replies only inside the window. A message that reaches Caplo after its own window has passed, for example after a Meta outage, is recorded in the transcript without a reply.
* Your team’s replies from the console are also bound to the window. After it closes, the console refuses a typed reply and asks you to send an approved template.
* An open conversation in **Conversations** says how long the WhatsApp reply window stays open, or that it is closed and only approved templates can be sent.

The agent sends templates only as [customer updates](/agents/notifications/). A person on your team can send one in a conversation they have taken over. To message someone who has no open conversation with you, even one person, use a [campaign](/campaigns/run-a-campaign/).

## Message templates

### Create or sync templates

Templates you create in Meta’s WhatsApp Manager are synced to Caplo automatically every few minutes. To sync now, select **Sync from Meta** on the **Templates** page. **Templates**, under **Build**, then **Campaigns** (directly under **Build** when campaigns are not turned on for your workspace), lists the account’s campaign templates with their status, and the connector’s **Templates** card lists its customer update templates. Caplo can send a template when it is approved, its category is utility or marketing, and it has one text body. It may also have:

* A header: fixed text, text with one variable, or an image, video or document.
* A fixed footer.
* Buttons within Meta’s limits: quick replies, up to two link buttons (fixed, or ending in a variable), one phone number and one copy-code button.

Templates with a carousel, a location header, a Flow, or one-time password or WhatsApp call buttons are listed but cannot be sent.

Create a template in Caplo where it is used, and submit it to Meta for review there. Each template has one use:

* **Customer updates**: Utility templates, made and edited on the customer updates connector’s page. See [Write the messages](/agents/notifications/#write-the-messages).

* **Campaigns**: made and edited in **Campaigns** > **Templates**. Choose the **Kind**:

  * **Marketing**: offers, news and anything else promotional. People can stop promotions from WhatsApp itself; Caplo honours it.
  * **Utility**: updates about something the person already has with you, such as an order, booking or account. WhatsApp moves it to Marketing if it promotes.
  * **Call permission**: asks the person to allow WhatsApp calls from your business. See [Call permission templates](#call-permission-templates).

  Meta doesn’t allow changing the category of an approved template, and only a new template can be made a call permission template.

Select **Create template**, then give the template a name and language and write its message, up to 1024 characters. Add a personalized detail for each value filled in when sending, with a sample value for Meta’s review. A marketing template must tell people how to opt out, for example “Reply STOP to opt out”. Meta usually decides within minutes to a day; the template becomes sendable once it shows as approved.

### Call permission templates

A call permission template asks the person to allow WhatsApp calls from your business. WhatsApp adds its **Allow calls** and **Not now** buttons to it. Meta’s rules for it:

* A message body is required, with personalized details if you need them.
* A header and a footer are optional. Both are fixed text.
* It has no buttons of your own.
* It is sent with values for its body only.

Call permission templates are for WhatsApp call campaigns. A message campaign can’t use one, and customer updates never offer one. Before a number can send one, it must be able to call people; see [Calls to customers](#calls-to-customers).

A template made in WhatsApp Manager reaches Caplo under **Unassigned**. Select **Use for customer updates** on the connector’s **Templates** card, or **Use for campaigns** in **Campaigns** > **Templates**. A template’s use never changes. The inbox can send any approved template, whatever its use.

Every workspace with WhatsApp has the **Templates** page. Where campaigns are not turned on, there is no **Campaigns** in the sidebar: open **Templates** under **Build** instead of **Campaigns** > **Templates**. Under each template’s name, **Used by** names the campaigns that haven’t finished and send it. A template can’t be deleted while one of them uses it: wait until the campaign finishes, stop it, or delete the draft. See [Run a campaign](/campaigns/run-a-campaign/).

Authentication templates cannot be created or sent from Caplo.

### Send a template from the inbox

1. In **Conversations**, open the customer’s WhatsApp conversation and select **Take over**.

2. Open **More actions** and select **Send approved template**.

3. Choose the **Approved template** and fill in each **Body parameter**, and the header and button values the template needs (see [Header and button values](#header-and-button-values)). The **Message preview** shows exactly what the customer will receive.

4. Record the customer’s opt-in for the template’s category: under **Customer message with explicit opt-in**, pick the customer’s message that gives permission, confirm the check box, and select **Record customer opt-in**. A booking request or an ordinary reply is not an opt-in.

5. Choose the recorded opt-in under **Customer opt-in** and select **Queue template**. Follow its delivery in the transcript.

A template can be sent while the conversation is still open, inside or outside the window. Each body parameter is sent as one line of at most 512 characters: line breaks and repeated spaces are collapsed. An opt-in lasts until the conversation ends, and you can revoke it with **Revoke selected opt-in**. Meta charges your WhatsApp Business account for template messages under its own pricing; see [WhatsApp charges](/billing/how-billing-works/#whatsapp-charges).

### Header and button values

A template with a media header, a header variable, a link button ending in a variable or a copy-code button needs a value for each when it is sent. The send dialogs in **Conversations** show a field for each, and a [customer update](/agents/notifications/) rule maps each to a detail.

| Part                             | Value you give                                                                                                                                                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Image, video or document header  | **Header image link**, **Header video link** or **Header document link**: an HTTPS link WhatsApp downloads the file from. A document can also have a **Document file name**, the name the customer sees.                                                                 |
| Text header with a variable      | **Header text**, which fills `{{1}}`. The whole header must stay within 60 characters.                                                                                                                                                                                   |
| Link button ending in a variable | **Link ending**, added to the approved link. It can add to the approved path but cannot leave it: `.` and `..` parts are refused, and every character other than letters, digits, `-._~` and `/` is percent-encoded, so it cannot add a query, fragment or another site. |
| Copy-code button                 | **Code to copy**: up to 20 printable characters without spaces.                                                                                                                                                                                                          |

Quick replies, phone buttons and fixed links are sent as approved. Caplo gives each quick reply its own payload, so a tap reaches the conversation as the customer sending the button’s text. The tap goes to the customer’s current conversation on that number, which may be a later one than the conversation the template was sent in.

A send that lacks a value the template needs is refused with `template_components_missing` before anything reaches Meta. A value that does not fit its part, such as a header over 60 characters, a link ending with a space or a code over 20 characters, is refused with `template_parameters_invalid`.

## What customers see

* **Replies** arrive as text from your business number, or as voice notes when the channel is set to them.
* **Suggested replies** appear as up to three reply buttons of up to 20 characters, when the reply is short enough to carry buttons. Otherwise the reply is sent as text alone. See [Replies and feedback](/agents/replies-and-feedback/).
* **Ratings**: with reply ratings on, a customer rates a reply by reacting to it with 👍 or 👎. See [Reactions](/agents/replies-and-feedback/#reactions-on-whatsapp-messenger-and-instagram).
* **Tool results**: cards with a reply action become a WhatsApp list; choices become reply buttons when three or fewer fit, otherwise a list; a detail with reply actions becomes reply buttons. Other results are sent as short numbered text. See [Present results](/tools/present-results/).
* **Confirmations**: before a write tool runs, the customer gets a message with the details and “Confirm to approve these details, or Cancel.”, with **Confirm** and **Cancel** buttons. Only a tap on that message’s **Confirm** approves the request, and the buttons expire after 10 minutes or when the window closes. Fields cannot be edited on WhatsApp. A confirmation WhatsApp cannot show, such as one that needs editing or a stronger sign-in, is not sent; the customer is told the request has not been confirmed and to use your website or contact your team. See [Write tools](/tools/write-tools/).
* **Handoff**: the channel chooses where the agent hands a conversation to a person: the **Conversations** inbox (the default for a new channel), a Chatwoot or Caplo Desk inbox, or nowhere. See [Hand off to Chatwoot](/channels/handoff-to-chatwoot/). Your team can also take over any conversation from **Conversations**. Your team’s replies arrive from the same number.

## Voice note replies

A voice note speaks the agent’s reply in the customer’s language, with the agent’s voice when it is set for that language, otherwise Caplo’s voice for the language. Only the reply text is spoken: buttons, lists, cards and forms are sent as they are, after it. Your team still reads the reply as text in **Conversations**.

A reply goes as text instead when it is longer than 1,000 characters, contains a link, code or a table, hands the conversation to your team, is written in another script than the customer’s language, or is in a language without a voice, and when a voice note cannot be made or WhatsApp refuses it. Voice notes add speech usage, charged per character like the speech of a call; on [your own key](/providers/bring-your-own-key/) your provider bills it instead. The conversation is still billed as a text conversation.

The setting applies to new conversations. A conversation already open keeps the setting it started with.

## WhatsApp calls

A WhatsApp channel’s number can take WhatsApp calls, and its agent can call customers. Calls are off until you turn them on: on the channel’s **WhatsApp calls** row, select **Turn on calls**, or **Configure** once they are on. Workspace Owners, Admins and Builders can change them. If the channel has no **WhatsApp calls** row, or the row shows **Not available**, calls are not turned on for your workspace; ask [Caplo support](/resources/support/).

| Setting                                     | What it does                                                                                                                                                                                                 |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Answer WhatsApp calls**                   | Customers can tap the call button in your WhatsApp chat, and the agent answers.                                                                                                                              |
| **Let the agent call customers back**       | When a customer asks for a call in the chat, the agent calls them on WhatsApp, after WhatsApp asks their permission if they haven’t given it. Meta bills these calls by the minute to your WhatsApp account. |
| **Call hours**                              | Customers can call only during these hours. Without them, they can call at any time.                                                                                                                         |
| **Ask callers to allow a call back**        | After a connected or missed call, WhatsApp can ask whether you may call the customer back.                                                                                                                   |
| **Limit the call button to some countries** | Customers elsewhere don’t see the call button and can still message you.                                                                                                                                     |

The last three are buttons that add a block to the settings; they need **Answer WhatsApp calls** on.

Before it can take calls, a number usually needs a messaging limit of 2,000 customers a day. Meta raises the limit after business verification and steady, good-quality messaging. When WhatsApp doesn’t turn calls on, the row shows **Not turned on** with the reason, for example that another app already answers calls for the number.

WhatsApp does not allow a call to be passed to a phone line, so a caller who asks for a person goes to the channel’s **Human handoff** inbox and your team replies in the chat. WhatsApp calls cannot be [recorded](/operate/call-recording/). To pause the call button, pause the channel; to stop calls, select **Turn off calls**.

### Calls to customers

A number can ask people for call permission and call them only when all of these hold:

* Calling is on for the number, with **Let the agent call customers back** on.
* Your business portfolio’s messaging limit is 2,000 or more, or unlimited. Meta raises the limit after business verification and steady, good-quality messaging.
* The number is not from the US, Canada, Egypt, Vietnam or Nigeria. Meta doesn’t allow business-initiated calls from those numbers. The people you call can be anywhere.
* Meta has not paused the number’s calling.

Meta can pause a number’s business-initiated calling for up to 7 days after negative feedback from the people it called. Caplo shows the pause and when it ends. Until then, the number sends no call permission requests and places no calls.

### Call permission

Caplo calls a person only after they allow it.

* A person’s permission lasts 7 days, unless they make it permanent. They can change it at any time in WhatsApp.
* Meta allows at most 1 permission request a day and 2 a week to a person from one number. A connected call between them resets this.
* After unanswered or declined calls, WhatsApp may ask the person whether to keep allowing calls. After 4, it withdraws the permission.

A call permission request is a template message. Meta charges it by its category, and it counts toward the number’s messaging limit. The console makes Call permission templates in the **Utility** category. Meta allows Marketing or Utility for them, and Caplo uses Utility.

### Caplo’s own call rules

Caplo adds stricter rules to Meta’s:

* After 2 unanswered calls in a row to a person, Caplo stops campaign and automation WhatsApp calls to that person. A call back the person asked for is still placed.
* A request a person declined is never asked again.
* Each person is asked at most once per campaign. A repeating campaign asks once per run.
* A WhatsApp call campaign calls a person at most 2 times, at least 4 hours apart, inside the campaign’s hours and within the 7 days of the permission.
* A person has 7 days to answer the request.

## Media and message limits

* Caplo reads text messages, taps on its own buttons and lists, and files. A photo, sticker, voice note, audio, video or document up to 10 MB is checked for type and malware and kept with the conversation for your team. The agent sees photos (JPEG, PNG, GIF or WebP up to 2 MB) and a note of every other file, such as “\[Document attached]”, with any caption. A location or contact reaches the agent as a note only; a location shared while a tool [asks for one](/tools/present-results/#ask-for-a-location) answers that request.
* Files a tool returns go with the reply: JPEG, PNG and static WebP up to 5 MB as images (other images as documents), MP4 as video, MP3, M4A and Ogg Opus as audio without a caption, and PDF, Word, Excel, CSV and text files as documents with their file name. See [Return files](/tools/present-results/#return-files).
* A customer message longer than 4,000 characters reaches the agent cut to its first 3,980 characters, followed by “\[message shortened]”.

## Check the connection

Select **Check connection** on the account under **Channel accounts** to open its status:

| Tab            | What it shows                                                                                                                                                                                                                                                                    |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Deliveries** | Each outgoing message with its status (queued, sent, delivered, read, failed or unknown) and Meta’s reason for a failure. **Check delivery evidence** looks for Meta’s receipt. **Retry delivery** is offered only when the earlier attempt is proven not to have been accepted. |
| **Numbers**    | Each number, its registration state, and Meta’s account health: whether Meta allows the account to send, limits it, or blocks it.                                                                                                                                                |

**Message templates** opens the account’s templates, with their status and why one cannot be sent.

Caplo never resends a message whose outcome is unknown, because the customer may already have it. Until its outcome is known, later replies to that customer wait. Use **Check delivery evidence** to settle it.

## Troubleshooting

| Problem                                                                             | What to do                                                                                                                                                                             |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| “WhatsApp signup isn’t available for this workspace yet.”                           | Embedded Signup is not enabled for your workspace. Contact [support](/resources/support/).                                                                                             |
| “The Meta popup was blocked.” or “Meta could not load.”                             | Allow popups for `app.caplo.si`, turn off blockers for `facebook.com`, then select **Continue with Meta** again.                                                                       |
| “This WhatsApp account needs the Caplo app subscription before it can connect.”     | Meta refused Caplo’s webhook subscription for the account. Check in Meta Business Settings that the account is shared with the Caplo app, then select **Reconnect**.                   |
| “Meta did not return a Cloud API number for this account.”                          | You chose **Already on the WhatsApp Cloud API** but the number is not on it. Start again and choose **A new number for WhatsApp**, or pick another number.                             |
| A number shows **Needs the number’s two-step PIN**                                  | Enter the PIN on the **Numbers** tab and select **Register number**. If you do not know it, reset it in WhatsApp Manager first.                                                        |
| A number is **unavailable** when creating a channel                                 | It is not registered yet, it is already used by another channel, it is on the WhatsApp Business app, or the account needs to be reconnected. Check **Numbers** and the account status. |
| Account shows **Sign in again**                                                     | Meta access was revoked or expired. Select **Reconnect** and finish the Meta popup.                                                                                                    |
| “Add a payment method in Meta Business Settings to continue.”                       | Meta blocks the account until it has a payment method. Add one in Meta Business Settings, then select **Check connection**.                                                            |
| `template_components_missing` or “This template needs its header or button values.” | The template has a media or text header with a variable, a link button ending in a variable or a copy-code button. Fill in every field shown for it.                                   |
| `template_parameters_invalid` or “Check the template values”                        | A value does not fit the approved template. Check the limits in [Header and button values](#header-and-button-values).                                                                 |
| Delivery failed with `provider rejected 131047`                                     | The customer service window had closed. Send an approved template instead.                                                                                                             |
| Delivery failed with `provider rejected 131026`                                     | Meta could not deliver to that number, for example because it is not on WhatsApp.                                                                                                      |
| Delivery failed with `provider rejected 131049`                                     | Meta chose not to deliver a marketing message to keep engagement healthy. Try later or rely on a customer-initiated conversation.                                                      |
| The agent does not answer                                                           | Check that the channel is not paused, **Who answers** is **AI agent**, and the customer’s message is text sent within the last 24 hours.                                               |

**Disconnect** on the account stops new messages and replies for every channel that uses it; existing conversations are kept. Select **Reconnect** to use it again. To take a disconnected account off the list for good, delete its channels, then select **Delete account** in the menu beside it. Its conversations are kept. You can add the same WhatsApp account again later.

## Related

* [Channels](/channels/)
* [Messenger and Instagram](/channels/messenger-and-instagram/)
* [Telegram](/channels/telegram/)
* [Hand off to Chatwoot](/channels/handoff-to-chatwoot/)
* [Conversations inbox](/operate/conversations-inbox/)
