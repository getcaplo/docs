# Connect TikTok

> Connect a TikTok business account, serve an agent release on it, and understand TikTok's 48-hour reply window, its limit of 10 replies and what customers see.

A TikTok channel answers direct messages sent to one of your TikTok business accounts. You sign in with TikTok once under **Channel accounts**, then create a channel that serves a published agent release on that account.

Your agent answers people who write to you first. TikTok does not let a business start a conversation, so campaigns and notifications cannot be sent there.

## Before you start

* **The right kind of account**: TikTok allows this only for a Verified Business Account or an account with Advanced Access. TikTok decides which accounts have them.
* **The right country**: TikTok does not offer it to accounts registered in the European Economic Area, Switzerland or the United Kingdom, and not yet to accounts registered in the United States. Messages from customers in the EEA, Switzerland and the UK do not reach the agent either; answer those in the TikTok app.
* **TikTok switched on for your workspace**: the Caplo team turns it on. If you see no TikTok card under **Channel accounts**, write to <ask@caplo.si>.
* A workspace role that can manage integrations (Owner, Admin or Developer) to connect the account, and one that can configure channels (Owner, Admin or Builder) to create the channel.
* A published agent release. See [Publish an agent](/agents/publishing/).

## Connect the account

1. In the console, open **Channels** then **Channel accounts**.

2. On the **TikTok** card, select **Add account**.

3. Select **Continue with TikTok**. This tab goes to TikTok.

4. Sign in to the business account you want to connect, and approve every permission TikTok lists. Caplo needs all of them.

5. TikTok brings you back to Caplo, which checks that the account can use direct messages. The account then shows **Live** under **Connected accounts**, with its @username.

TikTok asks you to grant `message.list.read`, `message.list.send` and `message.list.manage`, which let Caplo read, answer and manage direct messages, and `user.account.type`, which shows whether the account may use them. Caplo refuses the connection when one is missing.

You can connect several TikTok accounts. Each one belongs to one Caplo workspace at a time.

## Create the channel

1. Open **Channels**, select **Create channel**, choose **TikTok** and select **Continue**.

2. Enter a **Channel name**, choose the **Agent** and its version, then select **Set up connection**.

3. Choose the **TikTok connection**, then the **TikTok account**. Only accounts that no other channel uses can be selected. Select **Continue**.

4. Choose **Who answers**: **AI agent** (the agent answers every customer) or **Your team** (the agent stays silent, and messages wait for your team).

5. Choose when a customer who comes back starts a new conversation, and where the agent hands a conversation to a person.

6. Select **Create channel**, then send a message to the account from another TikTok account to test it.

A channel keeps its TikTok account; create another channel for a different one. Update the release it serves as described in [Channels](/channels/#deploy-a-new-release). You can [pause or delete](/channels/#pause-a-channel) a TikTok channel; deleting it frees the account for another channel.

Customers on TikTok are not signed in, so tools that need a [verified customer](/tools/customer-aware-tools/) do not run there. A conversation lasts at most seven days.

## The 48-hour reply window

TikTok limits what a business may send, and Caplo follows its rules for the agent and for your team:

* Each customer message opens a new window of 48 hours, with up to 10 replies.
* Each image counts as one reply, and so does each part of a very long text. Replies your team writes in the TikTok app count too.
* A reply that does not fit in what is left is not sent at all, so a customer never gets half an answer.
* When the window closes or the 10 replies are used, wait for the customer to write again. Their next message opens a new window.

The conversation in Caplo shows your team how many messages they can still send and for how long.

## What is supported

|                   | TikTok                                                                                                                                                                                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Customer messages | Text and photos. The agent sees photos (JPEG, PNG, GIF or WebP up to 2 MB). A video, sticker or shared post reaches the agent as a short note of what it was. TikTok has no voice messages.                                                                            |
| Images in replies | JPEG or PNG up to 3 MB, each as a message of its own. TikTok delivers them only where it allows images for both your account and the customer; otherwise the conversation says the image was not sent.                                                                 |
| Long replies      | Split over 6,000 characters.                                                                                                                                                                                                                                           |
| Suggested replies | Up to three, as lines of text under the reply that the customer can type. See [Replies and feedback](/agents/replies-and-feedback/).                                                                                                                                   |
| Tool results      | Cards, choices and details as short numbered text, because TikTok has no buttons or cards. See [Present results](/tools/present-results/).                                                                                                                             |
| Confirmations     | Not available. An action that needs the customer’s confirmation does not run on TikTok. Let the agent hand over to your team, or point the customer to a channel with confirmations, such as your website or WhatsApp. See [Write tools](/tools/write-tools/).         |
| Ratings           | Not available.                                                                                                                                                                                                                                                         |
| Handoff           | To the **Conversations** inbox (the default), a [Caplo Desk](/channels/caplo-desk/) or [Chatwoot](/channels/handoff-to-chatwoot/) inbox, or nowhere, as chosen under **Send conversations to**. See [Conversations and handoff](/concepts/conversations-and-handoff/). |

Note

A reply your team sends from the TikTok app appears in **Conversations** as a staff message and pauses the agent in that conversation. The agent resumes after 30 minutes without another staff reply, or when your team returns the conversation to it in **Conversations**.

## Keep the connection working

TikTok asks a business to sign in again once a year. From 30 days before that date, the account under **Connected accounts** shows the date and a **Reconnect** button. Sign in to the same TikTok account.

**Check connection** asks TikTok at once whether the connection still works.

**Disconnect**, in the menu beside the account, stops new messages and replies for every channel that uses it and removes Caplo’s access at TikTok. Existing conversations are kept. To take a disconnected account off the list for good, delete its channels, then select **Delete account** in the same menu. Its conversations are kept. To delete them too, see [Delete TikTok data](https://caplo.si/data-deletion#tiktok).

## Troubleshooting

| Problem                                                                       | What to do                                                                                                                                           |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| There is no TikTok card                                                       | TikTok is not switched on for your workspace. Write to <ask@caplo.si>.                                                                               |
| “This TikTok account cannot use direct messages through Caplo.”               | The account needs Advanced Access or must be a Verified Business Account, and its country must be one TikTok offers this in.                         |
| “TikTok did not authorize the account.”                                       | A permission was not approved, or the sign-in was cancelled. Select **Continue with TikTok** again and approve everything it lists.                  |
| “This TikTok account is already connected to another Caplo workspace.”        | Disconnect it in the other workspace first.                                                                                                          |
| “You signed in to a different TikTok account than the one being reconnected.” | Sign in to the original account, or add the new one as a separate account.                                                                           |
| “The account connection was not completed.”                                   | TikTok came back in a new tab or window, so Caplo could not match it. Start again and stay in the same tab.                                          |
| The account shows **Sign in again**                                           | TikTok ended the access, or it was removed in the TikTok app. Select **Reconnect**.                                                                  |
| “The TikTok reply window is closed.”                                          | 48 hours have passed, or the 10 replies are used. Wait for the customer to write again.                                                              |
| “TikTok blocked this message under its direct message rules”                  | TikTok’s own limit was reached. You can reply after the customer’s next message.                                                                     |
| The agent does not answer                                                     | Check that the channel is not paused, **Who answers** is **AI agent**, and the customer wrote within the last 48 hours from a country TikTok allows. |

## Related

* [Channels](/channels/)
* [Connect Messenger and Instagram](/channels/messenger-and-instagram/)
* [Connect Telegram](/channels/telegram/)
* [Conversations inbox](/operate/conversations-inbox/)
