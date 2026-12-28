# Email channels

> Connect an Outlook or Gmail mailbox, answer the email customers send it with your team or an agent, and use the mailbox for customer updates.

An email channel answers the email customers send to one of your mailboxes. You connect a Microsoft 365 mailbox (Outlook) or a Google mailbox (Gmail) once under **Channel accounts**, then create a channel that serves a published agent release on it. Each email thread is one conversation in **Conversations**, and replies go out from the mailbox itself, in the same thread.

By default your team answers: emails wait in **Conversations** until someone takes over and replies, or go to the Caplo Desk or Chatwoot inbox you choose under **Human handoff**. Choose the AI agent when you want automated replies.

## Before you start

* **Email channels are enabled per workspace.** If **Outlook** or **Gmail** is missing under **Channels** then **Channel accounts**, or from **Create channel**, ask [Caplo support](/resources/support/) to enable it for your workspace.
* A Microsoft 365 or Google account that can sign in to the mailbox and grant Caplo access to read, change and send its mail.
* A workspace role that can manage integrations (Owner, Admin or Developer) to connect the mailbox, and one that can configure channels (Owner, Admin or Builder) to create the channel.
* A published agent release. See [Publish an agent](/agents/publishing/).
* A browser that allows popups from the console, because the sign-in opens in a popup.

## Connect a mailbox

1. In the console, open **Channels** then **Channel accounts**.

2. On the **Outlook** or **Gmail** card, select **Add account**.

3. For Outlook, select **Continue with Microsoft** on the setup row that appears. For Gmail, Google’s sign-in opens straight away.

4. Sign in to the mailbox and approve the access Caplo asks for. Caplo checks the mailbox’s mail permissions before it connects it.

The mailbox then shows **Live**. For Outlook, **Mailbox status** shows whether Caplo is receiving its mail. If the provider ends Caplo’s access, for example after a password change or when the access is removed in the account, the mailbox shows **Sign in again**; select **Reconnect** and sign in to the same account.

A connected mailbox can also send [customer updates](/agents/notifications/) with no further setup.

## Create the email channel

1. Open **Channels** under **Deploy**, select **Create channel** and choose **Outlook email** or **Gmail**.

2. Enter a **Channel name**, choose the **Agent** and **Agent version**, then select **Set up connection**.

3. Choose the mailbox under **Microsoft 365 mailbox** or **Gmail mailbox**. Only connected mailboxes that no other channel uses can be chosen. Select **Continue**.

4. Choose **Who answers**:

   * **Your team** (the default): the agent stays silent. Emails wait in **Conversations** for your team to take over and reply, or go to the inbox chosen under **Human handoff**.
   * **AI agent**: the agent answers every email. Your team can still take over any conversation.

5. Choose when a customer who comes back starts a new conversation under **Start a new conversation after**: from 1 hour to 7 days. The default is 1 day. Then select **Create channel**.

6. Send an email to the mailbox from another address to test it.

A channel keeps its mailbox. To use another mailbox, create another channel. To serve a newer release, update the channel as described in [Channels](/channels/#deploy-a-new-release). You can change **Who answers** at any time; switching to your team also stops the agent in open conversations. You can [pause or delete](/channels/#pause-a-channel) an email channel; deleting it frees the mailbox for another channel.

## How email conversations work

* **Threads.** Each email thread is one conversation. A reply keeps the original subject and stays in the customer’s thread. When a thread’s conversation has ended, a new email in it starts a new conversation.
* **No reply window.** Unlike WhatsApp, email has no 24-hour limit: the agent and your team can reply at any time.
* **Reply address.** Replies go to the sender, or to the email’s Reply-To address when it names one. An email with several Reply-To addresses, or one that is not valid, gets no reply.
* **Formatting.** The agent’s formatting becomes plain text, and links are written as the link text followed by the address.
* **Signature.** The mailbox’s signature is added once to every reply, from the agent or your team. Edit it with **Edit signature** on a [customer updates](/agents/notifications/#choose-where-email-comes-from) connector’s page.
* **Customers.** The sender’s address is shown to the agent, but it does not make the sender a verified customer. Tools that need a [verified customer](/tools/customer-aware-tools/) do not run on email.

## Human handoff

Under **Human handoff**, choose where the channel’s emails go when a person should answer: the **Conversations** inbox (the default), an inbox in [Caplo Desk](/channels/caplo-desk/) or [your own Chatwoot](/channels/handoff-to-chatwoot/), or nowhere. Tick **Transfer to a human** and pick the inbox under **Send conversations to**.

* When the agent [hands off](/agents/handoff-and-end-actions/), the conversation goes to that inbox.
* While **Who answers** is **Your team** and the channel uses a Caplo Desk or Chatwoot inbox, each new email conversation goes there as soon as it arrives. Your team’s replies there are sent from the mailbox as replies in the customer’s thread.
* With the Conversations inbox, your team replies from **Conversations**. See [Conversations inbox](/operate/conversations-inbox/).

A change applies to conversations that start afterwards.

## Disconnect a mailbox

Open **Channels**, then **Channel accounts**, then **Connected accounts**, and select **Disconnect** in the menu beside the mailbox. Caplo removes its saved access. For Outlook, also remove Caplo under your Microsoft account’s app permissions if you want the grant gone on Microsoft’s side.

To take a disconnected mailbox off the list for good, delete its channels, then select **Delete account** in the same menu. Its conversations are kept. You can connect the same mailbox again later.

## Related

* [Channels](/channels/)
* [Send customer updates](/agents/notifications/)
* [Hand off to a person or end a call](/agents/handoff-and-end-actions/)
* [Conversations inbox](/operate/conversations-inbox/)
