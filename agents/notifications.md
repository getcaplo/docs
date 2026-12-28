# Send customer updates

> Let an agent send customers a confirmation or receipt by email and WhatsApp, choose the sending address and number, write the messages, set the rules, and follow each delivery.

A customer update is a message an agent sends a customer after the conversation has settled something: a booking confirmation, a payment receipt, an order summary. Caplo delivers it by email, WhatsApp or both in the background, so the conversation never waits for it.

You set customer updates up in four parts:

1. Where email comes from (a connected Gmail or Outlook mailbox, or an address on your own domain) and which WhatsApp number sends.
2. A **Customer updates** connector that sends from them.
3. The connector’s **templates** and **rules**. A template is an email or WhatsApp message with blanks for each customer’s details. A rule says when the agent sends an update, which templates it uses, who gets it and where each detail comes from.
4. The rule on an agent. Each rule is one tool, `notify_<rule key>`.

Managing connectors, templates and email domains needs the Owner, Admin or Developer role. SMS is coming later.

## Choose where email comes from

A connector sends email from one address:

* **A connected mailbox.** Any Gmail or Outlook mailbox connected under **Channels**, then **Channel accounts**, can send customer updates with no further setup. The email goes out from the mailbox itself, so it appears in its sent mail. See [Email channels](/channels/email/#connect-a-mailbox).
* **A domain address.** An address on a domain you own, which Caplo sends for you. Set it up as below.

To add a domain address:

1. Open **Channels**, then **Email domains**, and select **Add email domain**. In **Domain**, enter the part after @ in the address customers will see, such as `example.com`. A domain can belong to one workspace only.
2. Add each record from the **DNS records** table at your DNS provider, exactly as shown. The required records are three signing keys (DKIM, `CNAME`), and an `MX` and an SPF `TXT` record on the `mail.` subdomain for bounce handling. The DMARC record is recommended.
3. Wait for the domain to show **Live**. Until then it shows **Draft** and **Waiting for records**. Caplo checks every few minutes, and **Check now** checks at once. DNS changes can take up to 72 hours to appear; you can leave the page meanwhile.
4. Under **Senders on this domain**, select **Add sender** and set the **From name** (your business name), the **From address** and, optionally, **Replies go to**. Customers who reply to an email reach that inbox, not the agent; without it, replies go to the From address.

A domain shows **Needs action** and **Records not found** when Caplo has not found every required record after 72 hours. Fix the records, then select **Check now** to try for another 72 hours. A verified domain is checked again every day. If a required record disappears, the domain shows **Needs action** and **Records missing**, and stops sending until you put the record back and select **Check now**. Until a domain is verified, and while its records are missing, its senders cannot send: rules that use them show **Needs action**, agents cannot send them, and updates already queued from them are **Not sent** (see [Deliveries and retries](#deliveries-and-retries)).

A domain or sender cannot be removed while a customer updates connector sends from it. Removing a domain removes its senders.

Every address has one **signature** that closes its customer updates; for a mailbox it also closes the replies sent from that mailbox. Edit it with **Edit signature** on the connector’s page, under **Send email from**: paragraphs of text with links, and an optional image.

## Set up WhatsApp

WhatsApp updates are sent from a number you connected under **Channel accounts**. See [Connect WhatsApp](/channels/whatsapp/).

* Outside a conversation, WhatsApp only delivers templates Meta has approved. Customer updates use the number’s approved **Utility** templates made for customer updates (see [WhatsApp templates](#whatsapp-templates)), with at most nine blanks. A template can have a text or media header and link, copy-code, phone or quick-reply buttons; see [Header and button values](/channels/whatsapp/#header-and-button-values).
* A customer who replies to a WhatsApp update continues the conversation with the agent of the WhatsApp channel on that number.
* A customer who sends STOP, UNSUBSCRIBE or the same in Urdu or Arabic is opted out and is never sent WhatsApp updates, even if someone confirms one in a chat. They opt back in by messaging you again later, in a new conversation; replies right after opting out don’t count.
* A customer’s number gets at most five WhatsApp updates a day.

## Create a customer updates connector

1. Under **Build**, open **Connectors & tools**, then **Connectors**. Select **Add connector**, then **Customer updates**.
2. Give the connector a **Name** your team sees, then choose the **Email sender**, the **WhatsApp number**, or both.
3. Choose the **Time zone** that dates and times in its messages are written in, then select **Add customer updates**.
4. On the connector’s page, create the first rule: start from **Booking confirmation**, **Booking changed** or **Booking cancelled**, or from **Blank**.

Change the senders and time zone later with **Change senders** in the menu on the connector’s page. **Rename** and **Remove** are in the same menu.

## Write the messages

The **Templates** card on the connector’s page lists the email templates and the customer update WhatsApp templates of the connector’s number, with their status and which rules use each. Select **Create template** and choose **Email** or **WhatsApp**; with only one kind of sender, the editor for it opens at once. You can also create one from a rule with **Create template** beside its template list, and come back to the rule afterwards.

Customer update templates are made and edited only here. The console’s **Templates** page holds the WhatsApp templates [campaigns](/campaigns/run-a-campaign/) and the inbox send. It is under **Campaigns**, or directly under **Build** when your workspace has no campaigns. A WhatsApp template is used either there or for customer updates, never both.

### Email templates

An email template has a **Template name**, a **Subject** (up to 200 characters), an optional **Inbox preview text**, and the **Message**, built from blocks: text with formatting and links, a button that opens a web address, an image (PNG or JPEG up to 1 MB, with alternative text) and a divider.

**Personalized details** are the blanks a send fills in. Insert one in the message with **Insert**, then **Personalized detail**, or in the subject with **Personalize subject**. Each detail has a name (up to 60 characters), a type and a sample value that previews use:

| Type          | The agent gives                                                          | It reads in the message as                                    |
| ------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------- |
| Text          | Any text                                                                 | The text as given                                             |
| Date and time | A date and time with its UTC offset, such as `2026-12-02T16:00:00+05:00` | `Wed 2 Dec 2026, 4:00 pm (PKT)`, in the connector’s time zone |
| Date          | A date, such as `2026-12-02`                                             | `Wed 2 Dec 2026`                                              |
| Number        | A number, such as `4500`                                                 | The number as given                                           |
| Link          | An `https://` link                                                       | The link; a button can open it                                |

A template has at most nine details, and each value is at most 300 characters. While rules use a template, its details cannot be removed or change type; **Duplicate** it to make a version with other details.

Add the message in more languages with **Add language**. An update is sent in the conversation’s language when the template has it, otherwise in the template’s **Default language**.

**Email design** on the **Templates** card sets the business name, brand colour, logo, business address and up to three footer links for every email template. The preview shows the email as customers get it, and **Send test email** sends it from one of your addresses.

### WhatsApp templates

Write a WhatsApp template in the same place and submit it to Meta for review. Customer update templates are **Utility** templates. A template appears in rules once Meta approves it. Editing an approved template sends it to Meta for review again.

Templates made directly in Meta’s WhatsApp Manager reach Caplo unassigned. They are listed under **Unassigned** on the connector’s **Templates** card; select **Use for customer updates** to use one. A template’s use never changes, so one used for campaigns cannot send customer updates. [Call permission templates](/channels/whatsapp/#call-permission-templates) are never offered here; only campaigns use them.

A template’s blanks include its header and buttons as well as its body: first the header’s (its text variable, or the link of an image, video or document), then the body’s, then one for each link button ending in a variable and each copy-code button. Caplo names them **Header**, **Header image link** (**Header video link**, **Header document link**), **Link ending** and **Offer code** until you rename them, and they count toward the nine. A media header’s blank must be a **Link**. Quick replies, phone buttons and fixed links are sent as approved, and a customer’s tap on a quick reply reaches the agent of the WhatsApp channel on that number as their reply.

A template whose row says **Needs action** cannot be sent, and the row says why, for example a category other than Utility, a carousel, location header or Flow, more than nine blanks, a language Meta rejected, or a number that is no longer connected.

## Write a rule

**When to send.** Choose the **Event** and give the rule a **Rule name** (up to 80 characters). The rule’s key, which names its tool `notify_<key>`, is made from the name: 2 to 32 lowercase letters, digits and underscores, starting with a letter.

* For **Booking confirmed**, **Booking changed** and **Booking cancelled**, choose the **Calendar tool** that makes the booking. Caplo checks that tool’s result before sending, so the update goes only after the booking really happened.
* For **Custom**, write **When should the agent send this?** in up to 500 characters, for example “After an order is placed, send the customer the order number and total.”

**Send.** Choose the **Email template**, the **WhatsApp template**, or both with **Add another channel**. With both, choose the **Send order**, **Email first** or **WhatsApp first**: Caplo starts both sends in that order, and arrival times may vary.

**Who gets it?**

| The rule sends     | Who gets it                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Email              | The customer gives their email address and confirms it before anything is sent.                                                             |
| Email and WhatsApp | The customer gives an email address, a WhatsApp number or both, and confirms where to send. If they confirm one, only that channel is used. |
| WhatsApp only      | Either **Customer’s confirmed WhatsApp number**, which the customer gives and confirms, or **Current WhatsApp chat**.                       |

**Current WhatsApp chat** sends the update into the WhatsApp conversation the customer is in, without asking them to confirm. It reaches only customers who agreed to WhatsApp updates from your number, at most once a day for each rule, and every detail must come from a tool result.

**Details in the message.** For each detail the templates need, including a WhatsApp template’s header link, link ending and code, choose **Where it comes from**:

* **The agent asks the customer**: the agent fills it in from the conversation, and the customer sees it before confirming.
* **From a tool result, such as a booking**: choose the **Tool** and the **Detail** of its result. The value is taken from what the tool returned in the conversation, so the agent cannot change it. The agent must also have that tool.

**Send only when.** For a **Custom** event, you can add a condition on a tool result, for example only when a booking’s status is `confirmed`.

Select **Create rule**, or **Save rule** for one you changed. A rule that cannot send shows **Needs action** and says what is missing, such as a template Meta has not approved or a mailbox that needs reconnecting. A rule that can send shows **Draft** until a published agent has it, then **Live**. A rule reaches agents only while it can send.

### Limits

| Limit                                     | Value          |
| ----------------------------------------- | -------------- |
| Rules per connector                       | 20             |
| Details per rule                          | 9              |
| Value of a detail                         | 300 characters |
| WhatsApp updates to one customer’s number | 5 a day        |

## Add it to an agent

On the connector’s page, select **Give to an agent** on a rule and choose the agents. This adds the rule to each agent’s draft; test it, then publish the agent and update its channels to the new release. You can also open the agent, go to the **Abilities** step, select **Add** under **Connectors** and turn on the rule’s tool. In an agent file, name it `<connector>/notify_<rule key>`; `caplo connector list` shows connector names.

The agent gets one tool per rule and chooses it by its **When to send**. For a rule that goes to an address the customer gives, it collects the address (a phone number in international format, such as `+923001234567`) and the details it asks for; the customer then sees the update, the recipient and every detail, and confirms before anything is sent. The agent tells the customer the update is on its way; it never says it was delivered.

What reaches agents when:

* Template wording, the email design and signatures apply to the next send.
* A change to who gets it, when to send, the send order, the channels, where details come from or the condition reaches an agent the next time it is published. Until then, it cannot send that rule. The rule editor names the agents to publish again before you save.
* **Delete rule** or **Remove** on the connector stops agents sending its updates. Deliveries already queued still go out.

## Deliveries and retries

The connector’s page shows the last 24 hours of sends. **Delivery log** lists every send, one row per channel, filtered by rule, channel and status. Addresses are partly hidden; open the conversation to see who asked for it. Select a row to see its timeline.

| Status                            | Meaning                                                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Queued** or **Retrying**        | Not sent yet. A send that certainly did not happen is retried with growing waits for up to 24 hours.               |
| **Waiting**                       | An email that goes only if WhatsApp cannot deliver the update.                                                     |
| **Sending**                       | Handed to the provider.                                                                                            |
| **Sent**, **Delivered**, **Read** | Accepted, delivered to the inbox server or phone, and read (WhatsApp).                                             |
| **Not needed**                    | A waiting email whose update WhatsApp delivered.                                                                   |
| **Not sent**                      | Refused, with the reason: for example opted out, no approved WhatsApp template, or an address that bounced before. |
| **Bounced**                       | The email address does not exist.                                                                                  |
| **Stopped after retries**         | Still not sent after 24 hours.                                                                                     |
| **Outcome unknown**               | The provider took the send but never confirmed it, so it may have arrived.                                         |

Select a delivery to act on it:

* **Send again** queues it once more, with another 24 hours of retries. It is safe on **Stopped after retries**. On **Outcome unknown**, Caplo never sends again by itself, so the customer never gets two copies. For an email you can still select **Send again**, then **Send again anyway**, knowing that the customer may get it twice.
* **Send by email instead** appears on a delivery that can still go by email, and queues that email.

An email address that bounces permanently or marks an update as spam is suppressed for the workspace and is not emailed again.

Erasing a conversation removes the recipients and values of its updates and stops its deliveries that have not been sent. See [Data and privacy](/operate/data-and-privacy/).

## Billing

Each email update is billed per message at Caplo’s list rate, from a mailbox or a domain address. WhatsApp updates are Utility templates that Meta bills to your WhatsApp Business account. See [How billing works](/billing/how-billing-works/).

## Related

* [Give an agent tools](/agents/tools/)
* [Connect WhatsApp](/channels/whatsapp/)
* [Email channels](/channels/email/)
* [Publish an agent](/agents/publishing/)
