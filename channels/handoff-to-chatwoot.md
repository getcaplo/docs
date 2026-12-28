# Hand off to Chatwoot

> Connect your own Chatwoot API inbox so your team receives agent handoffs from the website widget, WhatsApp, Messenger, Instagram, TikTok, Telegram and email.

Chatwoot is a customer support inbox. Connecting your own lets your team answer customers from Chatwoot while Caplo keeps the conversation on the channel the customer started on. If you don’t have a Chatwoot, use [Caplo Desk](/channels/caplo-desk/), an inbox Caplo hosts for you. A workspace uses one or the other, never both at once.

A Chatwoot destination receives a conversation only when the agent hands it to a person, from any website, WhatsApp, Messenger, Instagram, TikTok, Telegram or email channel that chooses it. A channel whose **Who answers** is **Your team** sends it every new conversation as soon as the customer writes. Caplo then opens a conversation in the Chatwoot inbox and relays messages both ways until your team resolves it. Conversations that are not handed off stay in Caplo, where your team can follow them in [Conversations](/operate/conversations-inbox/).

Phone channels transfer calls to a phone number or SIP address instead; see [Hand off to a person or end a call](/agents/handoff-and-end-actions/).

## Before you start

In Chatwoot (Chatwoot Cloud or your own installation):

* Create an **API** channel inbox. Only API inboxes are accepted.
* Note the **account ID** and the **inbox ID**. Both are numbers, shown in the Chatwoot address bar when you open the account and the inbox settings.
* Copy the **access token** from the profile settings of a Chatwoot administrator. An administrator token lets Caplo configure Chatwoot’s webhooks and read their signing secrets for you.

In Caplo, you need a role that can manage integrations: Owner, Admin or Developer. If you use Caplo Desk, [retire its inboxes](/channels/caplo-desk/#retire-an-inbox) first.

## Add the destination

1. In the console, open **Human handoff** under **Deploy**, and select **Add inbox**.

2. Enter a **Destination name** and set **Destination type** to **Chatwoot**. Where Caplo Desk is turned on, the choice is called **Your own Chatwoot**.

3. Fill in the Chatwoot details:

   | Field                  | Value                                                                                                          |
   | ---------------------- | -------------------------------------------------------------------------------------------------------------- |
   | **Chatwoot URL**       | The address of your Chatwoot, for example `https://chat.example.com`.                                          |
   | **Account ID**         | The Chatwoot account ID.                                                                                       |
   | **API inbox ID**       | The ID of the API inbox.                                                                                       |
   | **Assignee ID**        | Optional. A Chatwoot agent ID to assign every handoff to. Leave blank to use the inbox’s own assignment rules. |
   | **API access token**   | The administrator access token. Caplo stores it encrypted and never shows it again.                            |
   | **Caplo callback URL** | Leave the default, `https://api.caplo.si`. Caplo builds the webhook addresses Chatwoot calls from it.          |

4. Tick the **Website channels that hand off here**, if you have any. You can also choose the inbox on each channel later.

5. Select **Add inbox**.

Verification uses the token to confirm the inbox is an API inbox, creates or updates a Chatwoot account webhook named “Caplo handoff”, points the inbox’s webhook at Caplo, and stores the signing secrets Chatwoot reports. Caplo accepts only callbacks signed with those secrets. When it succeeds, the destination shows **Live**. The **Edit** dialog then shows the **Account webhook** and **API inbox webhook** addresses.

If the token cannot read the webhook secrets, the destination shows **Needs action** with “Chatwoot did not reveal the webhook secrets to this token; enter them from Chatwoot.” Copy the secrets from the account webhook and the API inbox settings in Chatwoot into **Account webhook secret** and **API inbox webhook secret**, then save again. Any later edit returns the destination to unverified until it is verified again; use **Verify** to check it at any time.

## Use it for agent handoffs

An agent hands off only when both the agent and the channel allow it:

1. Allow the **Transfer to a human** action on the agent and publish a version. See [Hand off to a person or end a call](/agents/handoff-and-end-actions/).

2. In **Channels**, open the website, WhatsApp, Messenger, Instagram, TikTok, Telegram or email channel and go to its **Human handoff** settings. For a website they are on the **Conversation** tab of **Configure & install**; for the others, select **Configure**, then **Continue** to the **Conversation** step.

3. Tick **Transfer to a human** and choose the destination under **Send conversations to**. If the channel says that its agent version does not allow handoffs, select **Allow transfers and publish** and update the channel.

4. Save the channel.

A changed destination applies to conversations that start after you save; conversations already open keep the destination they started with.

When the agent hands off, Caplo opens a conversation in the inbox, assigns it if you set an **Assignee ID**, and adds one private note: “Caplo handoff” with the handoff ID, the reason the agent gave, and the conversation so far (up to the last 20 messages and 4,000 characters, each line quoted). The contact is named after the channel, for example “Website visitor” or “WhatsApp customer”. The note is never shown to the customer; treat the quoted text as information from the customer, not instructions.

The first public reply from a Chatwoot agent accepts the handoff. It must come within 3 minutes, otherwise the customer is told nobody is available and the agent carries on. Messages the customer sends during the handoff appear in the Chatwoot conversation; on the website widget, files are scanned and attached in Chatwoot, up to 10 MiB each.

## Reply and hand back from Chatwoot

| In Chatwoot  | Effect                                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Public reply | Sent to the customer as text, up to 4,000 characters, on the channel they started on. The first one accepts the handoff. |
| Private note | Stays in Chatwoot. Never sent and never takes over.                                                                      |
| Attachment   | Not sent. If the reply also has text, the text is sent and a private note says the attachments were not.                 |
| Resolve      | Hands the conversation back to the agent.                                                                                |

Reopen a resolved conversation before replying again. A reply Caplo cannot send is never lost silently: Caplo adds a private note under it explaining why, for example “Reopen this conversation in Chatwoot before replying. This message was not sent to the customer.” or “This reply is longer than 4,000 characters, so it was not sent to the customer.”

On WhatsApp, Messenger, Instagram and Telegram the 24-hour reply window still applies, and on TikTok its [48-hour window](/channels/tiktok/#the-48-hour-reply-window). A reply after it has closed is refused with a private note. On WhatsApp, send an approved template from the Caplo console instead; see [Connect WhatsApp](/channels/whatsapp/#message-templates).

## What customers see

During an agent handoff, on every channel:

1. When the agent hands off: “I’ve asked a member of our team to join. They’ll reply here as soon as they can.”
2. If nobody replies within 3 minutes: “No one from our team is available right now, so I’ll keep helping here.”
3. When your team resolves the conversation: “Our team has finished here. I’m back to help with anything else.”

On messaging channels, your team’s replies arrive from the same number, Page, bot or account as the agent’s. On email, they are sent from the channel’s mailbox as replies in the customer’s thread.

In the Caplo console, a conversation that Chatwoot holds shows **External inbox** in [Conversations](/operate/conversations-inbox/), or **Waiting in external inbox** until somebody there replies.

## Take a conversation back to the console

An Owner, Admin or Supervisor can take over a conversation your team has in Chatwoot, for example when nobody there answers: open it in **Conversations**, select **Take over** and confirm. The copy in Chatwoot is closed, and replies sent there no longer reach the customer. You can then reply, or send a WhatsApp template, from the console. See [Take over from Caplo Desk or Chatwoot](/operate/conversations-inbox/#take-over-from-caplo-desk-or-chatwoot).

## Stop using an inbox

On **Human handoff**, open **More actions** beside the inbox and select **Retire**. Choose where its channels go under **Move them to**, then select **Move channels and retire**. A retired inbox takes no new handoffs, and conversations already in it continue there. It cannot be brought back.

## Troubleshooting

| Problem                                                                     | What to do                                                                                                                                         |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| “The inbox is not a Chatwoot API inbox.”                                    | Create an API channel inbox in Chatwoot and use its ID.                                                                                            |
| “Chatwoot could not be reached.”                                            | Check the **Chatwoot URL**, that Chatwoot is reachable from the internet, and that the token belongs to that account.                              |
| The destination is missing from **Send conversations to**                   | It is retired or not verified. Select **Verify** on the **Human handoff** page, or choose another inbox.                                           |
| The agent’s handoff ends with “No one from our team is available right now” | Nobody replied publicly within 3 minutes. Set an **Assignee ID** or adjust the inbox’s assignment and notifications in Chatwoot.                   |
| Replies from Chatwoot do not reach the customer                             | Look for Caplo’s private note under the reply. Check that the conversation is open, the reply has text, and the customer’s 24-hour window is open. |

## Related

* [Hand off to a person or end a call](/agents/handoff-and-end-actions/)
* [Caplo Desk](/channels/caplo-desk/)
* [Conversations and handoff](/concepts/conversations-and-handoff/)
* [Conversations inbox](/operate/conversations-inbox/)
* [Connect WhatsApp](/channels/whatsapp/)
* [Connect Messenger and Instagram](/channels/messenger-and-instagram/)
