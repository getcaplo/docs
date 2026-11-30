# Send notifications

> Let an agent send customers a confirmation or receipt by email and WhatsApp, set up the sending domain and number, write the notifications, and follow each delivery.

A notification is a message an agent sends a customer after the conversation has settled something: a booking confirmation, a payment receipt, an order summary. The agent fills in the details, the customer confirms the recipient and the details, and Caplo delivers it by email, WhatsApp or both in the background, so the conversation never waits for it.

You set notifications up on a **Notifications** connector:

1. An email sender on your own domain, a WhatsApp number, or both.
2. The notifications agents may send, each with its fields and one message that Caplo turns into an email and a WhatsApp template.
3. The connector on an agent, which gives it one tool, `send_notification`.

Managing connectors and email domains needs the Owner, Admin or Developer role. SMS is coming later.

## Set up email

Email comes from an address on a domain you own, so customers see your name and replies reach you.

1. Open **Integrations**, then **Email domains**, and select **Add domain**. Enter the part after @ in the address customers will see, such as `example.com`. A domain can belong to one workspace only.
2. Add each record from the **DNS records** table at your DNS provider, exactly as shown. The required records are three signing keys (DKIM, `CNAME`), and an `MX` and an SPF `TXT` record on the `mail.` subdomain for bounce handling. The DMARC record is recommended.
3. Wait for the domain to show **Verified**. Caplo checks every few minutes, and **Check now** checks at once. DNS changes can take up to 72 hours to appear; you can leave the page meanwhile.
4. Under **Senders on this domain**, set the **From name** (your business name), the **From address** and, optionally, **Replies go to**. Customers who reply to an email reach that inbox, not the agent; without it, replies go to the From address. An optional **Signature** closes every email from the sender, such as your team name, address and phone; it is plain text, and https links in it become clickable.

A domain shows **Not verified** when Caplo has not found every required record after 72 hours. Fix the records, then select **Check now** to try for another 72 hours. A verified domain is checked again every day. If a required record disappears, the domain shows **Records missing** and stops sending until you put the record back and select **Check now**. Emails waiting on a domain that is not verified are retried like any other send that did not happen (see [Deliveries and retries](#deliveries-and-retries)).

A domain or sender cannot be removed while a notifications connector sends from it. Removing a domain removes its senders.

## Set up WhatsApp

WhatsApp notifications are sent from a number you connected under **Integrations**. See [Connect WhatsApp](/channels/whatsapp/).

* Outside a conversation, WhatsApp only delivers approved templates. Caplo creates a Utility template from each notification’s message when you save it and submits it to Meta. Until Meta approves it, the notification cannot go by WhatsApp; if it also has email, it goes by email only.
* When you change an approved message, Caplo submits a new template. WhatsApp keeps sending the approved wording until Meta approves the new one, while email changes at once. If Meta rejects a message, change it and save it to submit it again.
* A customer who replies to a WhatsApp notification continues the conversation with the agent of the WhatsApp channel on that number.
* A customer who sends STOP, UNSUBSCRIBE or the same in Urdu or Arabic is opted out and is never sent WhatsApp notifications, even if someone confirms one in a chat. They opt back in by messaging your number.
* A number gets at most five WhatsApp notifications a day.

## Create a notifications connector

1. Open **Connectors** and select **Add notifications** on the **Notifications** card.
2. Give the connector a name your team sees, then choose the **Email sender**, the **WhatsApp number**, or both. A sender on a domain that is not verified yet can be chosen; email starts once the domain is verified.
3. Choose the **Time zone** that dates and times in its notifications are written in, then select **Create connector**.
4. Select **New notification** and fill in the editor, described below, then **Save notification**.
5. Switch on **Included** for each notification agents may send. Including the first one adds the connector to the list agents can use.

Change the senders and time zone later with **Change senders** on the connector’s page.

## Write a notification

**When to send.** Give the notification a **Name** and a **Type key**, the name agents use for it, such as `booking_confirmation` (2 to 48 lowercase letters, digits and underscores, starting with a letter). **When to send** tells agents when to choose it, in up to 500 characters, for example “After an appointment is booked and the customer asks for a confirmation.”

**Fields.** Fields are the facts the agent fills in for each send, such as the customer’s name or the appointment time. Every field is required and the customer sees each one before confirming. A field has a key, a label of up to 60 characters, a type and an example. The example must be valid for its type; the preview and the WhatsApp template submitted to Meta use it.

| Type          | The agent gives                                                          | It reads in the message as                                    |
| ------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------- |
| Text          | Any text                                                                 | The text as given                                             |
| Date and time | A date and time with its UTC offset, such as `2026-12-02T16:00:00+05:00` | `Wed 2 Dec 2026, 4:00 pm (PKT)`, in the connector’s time zone |
| Date          | A date, such as `2026-12-02`                                             | `Wed 2 Dec 2026`                                              |
| Number        | A number, such as `4500`                                                 | The number as given                                           |
| Link (https)  | An `https://` link                                                       | The link                                                      |

Each value is at most 300 characters, on one line.

Once an agent may use a notification, its type key and fields are locked: a published agent depends on them. Select **Duplicate to change fields** to make a copy with new ones. The name, when to send, channels and message can still change.

**Message.** Write one message for every channel, with an **Email subject** of up to 200 characters that only email uses. Put a field in the subject or message as `{{field_key}}`: type `{{` to pick one of the notification’s fields, or select it under **Insert a field**. The message is at most 1,024 characters. Email puts it in a plain layout with your From name and the sender’s signature.

When WhatsApp is on, Meta’s template rules also apply, and the checks under the message show which pass:

* Some text before the first field and after the last one.
* Text between any two fields.
* At least 10 characters of fixed text for each field.
* No other braces.

You can add the message in more languages with **Add language**. Notifications are sent in the notification’s default language.

**Channels.** Turn on **Email**, **WhatsApp** or both; a channel needs a sender on the connector. Each send goes on the channels the notification has and the customer gave an address for. When it has both and the customer gave both an email address and a phone number, choose:

* **Send on every channel**: email and WhatsApp.
* **WhatsApp first, email if WhatsApp can’t deliver**: email goes only if WhatsApp fails, for example when the number is not on WhatsApp or opted out.

### Limits

| Limit                                                        | Value |
| ------------------------------------------------------------ | ----- |
| Fields per notification                                      | 12    |
| Included notifications per connector                         | 20    |
| Different fields across a connector’s included notifications | 9     |

The customer reviews every field before confirming, so a connector’s included notifications can use at most 9 different field keys between them. Notifications that share a key must give it the same label and type. For more, use another notifications connector.

A notification can be deleted only after it is no longer included. Sends already made keep their delivery records.

## Add it to an agent

Open the agent, go to the **Abilities** step, select **Add** under **Connectors**, choose the notifications connector, then publish the agent. In an agent file, name the tool `<connector>/send_notification`; `caplo connector list` shows connector names.

The agent gets one tool, `send_notification`, and picks the notification from those the connector includes using their **When to send**. It gives the customer’s email address, phone number in international format (such as `+923001234567`), or both, and the field values. On WhatsApp and phone conversations it already has the customer’s number and uses it unless the customer gives another. The customer then sees the notification, the recipient and every field, and confirms before anything is sent. The agent tells the customer the notification is on its way; it never says it was delivered.

What reaches agents when:

* Wording changes apply to the next send.
* Including or removing a notification, or changing its fields or **When to send**, reaches an agent the next time it is published. **Agents using this** on the connector’s page lists the agents to publish again.
* **Remove** on the connector’s page stops agents sending its notifications. Deliveries already queued still go out.

## Deliveries and retries

The connector’s page shows the last 24 hours of sends. **Delivery log** lists every send, one row per channel, filtered by notification, channel and status. Addresses are partly hidden; open the conversation to see who asked for it. Select a row to see its timeline.

| Status                            | Meaning                                                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Queued** or **Retrying**        | Not sent yet. A send that certainly did not happen is retried with growing waits for up to 24 hours.               |
| **Waiting**                       | The email of a “WhatsApp first” notification, sent only if WhatsApp fails.                                         |
| **Sending**                       | Handed to the provider.                                                                                            |
| **Sent**, **Delivered**, **Read** | Accepted, delivered to the inbox server or phone, and read (WhatsApp).                                             |
| **Not needed**                    | The email of a “WhatsApp first” notification that WhatsApp delivered.                                              |
| **Not sent**                      | Refused, with the reason: for example opted out, no approved WhatsApp template, or an address that bounced before. |
| **Bounced**                       | The email address does not exist.                                                                                  |
| **Stopped after retries**         | Still not sent after 24 hours.                                                                                     |
| **Outcome unknown**               | The provider took the send but never confirmed it, so it may have arrived.                                         |

**Send again** queues a delivery once more, with another 24 hours of retries. It is safe on **Stopped after retries**. On **Outcome unknown**, Caplo never sends again by itself, so the customer never gets two copies; **Send again** asks you to confirm because the customer may already have it.

An email address that bounces permanently or marks a notification as spam is suppressed for the workspace and is not emailed again.

Erasing a conversation removes the recipients and values of its notifications and stops its deliveries that have not been sent. See [Data and privacy](/operate/data-and-privacy/).

## Billing

Each notification email is billed per message at Caplo’s list rate. WhatsApp notifications are Utility templates that Meta bills to your WhatsApp Business account. See [How billing works](/billing/how-billing-works/).

## Related

* [Give an agent tools](/agents/tools/)
* [Connect WhatsApp](/channels/whatsapp/)
* [Publish an agent](/agents/publishing/)
