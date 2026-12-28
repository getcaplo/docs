# Connect Telegram

> Let your agent answer private messages on Telegram, through a bot of your own or in the chats you share with Caplo, and understand the 24-hour reply window and what customers see.

A Telegram channel answers private text messages. There are two ways to receive them, and you can use both:

|                     | How customers reach you                                                                                                             | Good for                                                                                   |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Your own bot**    | They open your bot, such as `t.me/YourShopBot`, and write to it.                                                                    | Most businesses. It needs only a Telegram account.                                         |
| **Chat Automation** | They write to your own Telegram account, as they do today. Caplo’s bot, @Caplo_bot, answers in the private chats you share with it. | A business that already talks to customers from its own account and has Telegram Business. |

## Before you start

* The Telegram account your business uses. The bot belongs to this account.
* A workspace role that can manage integrations (Owner, Admin or Developer) to connect the account, and one that can configure channels (Owner, Admin or Builder) to create the channel.
* A published agent release. See [Publish an agent](/agents/publishing/).

## Link your Telegram account

1. In the console, open **Channels** then **Channel accounts**.

2. On the **Telegram** card, select **Add account**. This tab goes to Telegram.

3. Sign in with the Telegram account your business uses. Telegram brings you back to Caplo.

The account appears under **Connected accounts** with **Finish setup**, until you create a bot or turn on Chat Automation. An account can be linked to one Caplo workspace at a time.

## Create your own bot

1. Beside the account, select **Create a bot**.

2. Enter the **Bot name** customers will see, usually your business name, and select **Continue**.

3. Select **Open Telegram**. Telegram suggests a name and a username. Change either if you like, then create the bot. Use the same Telegram account you linked: a bot made by another account does not join your workspace.

4. Come back to Caplo. The bot shows **Connecting** and then **Live**. If it does not change, select **Refresh status**.

There is no token to copy. Share the bot’s link, shown beside it, on your website and in your other profiles.

## Or answer in your own chats

1. In Telegram, open **Settings**, then **Chat Automation**.

2. Connect **@Caplo_bot**, choose the private chats to share, and allow it to reply.

3. In Caplo, select **Refresh status**. The account shows **Reply access granted**.

If your Telegram app does not show **Chat Automation**, create your own bot instead.

## Create the channel

1. Open **Channels**, select **Create channel**, choose **Telegram** and select **Continue**.

2. Enter a **Channel name**, choose the **Agent** and its version, then select **Set up connection**.

3. Under **Telegram account or bot**, choose the bot, or the account that uses Chat Automation. Only those that no other channel uses can be selected. Select **Continue**.

4. Choose **Who answers**: **AI agent** (the agent answers every customer) or **Your team** (the agent stays silent, and messages wait for your team).

5. Choose when a customer who comes back starts a new conversation, and where the agent hands a conversation to a person.

6. Select **Create channel**, then send a message from another Telegram account to test it.

A channel keeps its bot or account; create another channel for a different one. Update the release it serves as described in [Channels](/channels/#deploy-a-new-release). You can [pause or delete](/channels/#pause-a-channel) a Telegram channel; deleting it frees the bot or account for another channel.

Customers on Telegram are not signed in, so tools that need a [verified customer](/tools/customer-aware-tools/) do not run there. A conversation lasts at most seven days.

## The 24-hour reply window

The agent and your team can reply for 24 hours after the customer’s last message. Then wait for the customer to write again. Their next message opens a new window.

## What is supported

|                   | Telegram                                                                                                                                                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Customer messages | Text in private chats. Photos, voice notes, files and messages in groups are not read, and the agent does not answer them.                                                                                                                                             |
| Long messages     | A customer message over 4,000 characters reaches the agent shortened and marked “\[message shortened]”. Replies over 4,096 characters are split.                                                                                                                       |
| Suggested replies | Up to three, as lines of text under the reply that the customer can type. See [Replies and feedback](/agents/replies-and-feedback/).                                                                                                                                   |
| Tool results      | Cards, choices and details as short numbered text. Files are not sent. See [Present results](/tools/present-results/).                                                                                                                                                 |
| Confirmations     | Not available. An action that needs the customer’s confirmation does not run on Telegram. Let the agent hand over to your team, or point the customer to a channel with confirmations, such as your website or WhatsApp. See [Write tools](/tools/write-tools/).       |
| Ratings           | Not available.                                                                                                                                                                                                                                                         |
| Handoff           | To the **Conversations** inbox (the default), a [Caplo Desk](/channels/caplo-desk/) or [Chatwoot](/channels/handoff-to-chatwoot/) inbox, or nowhere, as chosen under **Send conversations to**. See [Conversations and handoff](/concepts/conversations-and-handoff/). |

Caution

With Chat Automation, a reply you type in Telegram yourself does not appear in Caplo and does not pause the agent. To answer a customer yourself, use **Take over** in **Conversations**.

## Disconnect

In the menu beside the account, select **Disconnect**. This stops messages through the account and through every bot it created. To start again, link the account again; for Chat Automation, also connect @Caplo_bot again in Telegram.

## Troubleshooting

| Problem                                                            | What to do                                                                                                                                                                        |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| “This Telegram account is already connected to another workspace.” | Disconnect it in the other workspace first.                                                                                                                                       |
| “This connection expired. Start again from Caplo.”                 | The sign-in took too long. Select **Add account** again.                                                                                                                          |
| The account shows **Sign in again**                                | Select **Reconnect** and sign in with the same Telegram account.                                                                                                                  |
| The account shows **Reply access is off**                          | In Telegram, open **Settings** then **Chat Automation**, allow @Caplo_bot to reply, then select **Refresh status**.                                                               |
| The bot shows **Bot unavailable**                                  | Telegram no longer lets Caplo use it, for example because it was deleted. Create another bot and a channel for it.                                                                |
| The agent does not answer                                          | Check that the channel is not paused, **Who answers** is **AI agent**, the message is text in a private chat, and, with Chat Automation, that the chat is shared with @Caplo_bot. |

## Related

* [Channels](/channels/)
* [Connect Messenger and Instagram](/channels/messenger-and-instagram/)
* [Conversations inbox](/operate/conversations-inbox/)
