# Channels

> Connect a website, phone number, messaging account or mailbox to a published agent release, then update or roll back the release it serves.

A channel is how customers reach an agent. Each channel has one entry point, such as a website widget or a phone number, and serves one published release of one agent. Publishing a new release does not change any channel: you choose when each channel moves to it. The console calls a release a **version**, as in **Agent version**.

New conversations use the release the channel serves when they start. Conversations already in progress keep the release they started with, so updating or rolling back a channel never changes an open conversation.

## Channel types

These are all the channels a customer can reach an agent on. Slack and Microsoft Teams are not available yet: the console lists them under **Coming soon** in **Channel accounts**, and they cannot be connected. There is no SMS channel.

| Type           | Console name                 | How customers reach the agent                                                                                            |
| -------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Website widget | **Live chat widget**         | A chat (and optional voice) widget on your website. See [Install the website widget](/channels/website-widget/install/). |
| WhatsApp       | **WhatsApp Business**        | Messages and [calls](/channels/whatsapp/#whatsapp-calls) to a connected WhatsApp Business number.                        |
| Messenger      | **Facebook Messenger**       | Messages to a connected Facebook Page.                                                                                   |
| Instagram      | **Instagram**                | Messages to a connected Instagram professional account.                                                                  |
| TikTok         | **TikTok**                   | Direct messages to a connected TikTok business account.                                                                  |
| Telegram       | **Telegram**                 | Private text messages to your business’s own bot, or in the private chats you share with Caplo.                          |
| Phone          | **Telephone**                | Inbound calls to a Caplo number you buy in the console, or a Twilio or Telnyx number you connect.                        |
| Email          | **Outlook email**, **Gmail** | Email sent to a connected Microsoft 365 or Google mailbox.                                                               |

For WhatsApp, Messenger, Instagram, TikTok, Telegram, email and phone numbers from your own carrier, you first connect the provider account in the console under **Channels** then **Channel accounts**. Caplo verifies the account before you can choose it in a channel. A Caplo number needs no connection: you buy it while creating the channel. Setup guides: [WhatsApp](/channels/whatsapp/), [Messenger and Instagram](/channels/messenger-and-instagram/), [TikTok](/channels/tiktok/), [Telegram](/channels/telegram/), [phone](/channels/phone/) and [email](/channels/email/).

Every channel can pass a customer to a person. Your team answers in the console’s [Conversations inbox](/operate/conversations-inbox/), in [Caplo Desk](/channels/caplo-desk/), an inbox Caplo hosts, or in [your own Chatwoot](/channels/handoff-to-chatwoot/). Phone channels pass callers to [people](/channels/phone/#people-to-call) on their own phones. Phone and website channels can also [record calls](/operate/call-recording/), with the caller’s permission.

## Before you start

* Publish at least one release of the agent. Only agents with a published release can be chosen for a channel. See [Publish an agent](/agents/publishing/).
* You need a workspace role that can configure channels: Owner, Admin or Builder. Other roles can view channels but not change them. See [Workspaces and roles](/concepts/workspaces-and-roles/).

## Create a channel

1. In the console, open **Channels** under **Deploy**.

2. Select **Create channel**, choose the channel type and select **Continue**.

3. Enter a **Channel name**, choose the **Agent** and the **Agent version** it should serve, then select **Set up connection**.

4. Complete the entry point details for the type. For a website widget, add the allowed website origins and a widget design. For a provider channel, choose the connected account and number, Page, profile or mailbox. For a Caplo number, choose or buy the number.

5. Choose what happens when a customer asks for a person: the inbox under **Human handoff**, or for a phone channel the people to call, which you add once the channel exists.

6. Select **Create channel**. For a website widget, the console opens the entry point editor, where you configure the conversation and copy the embed code. See [Install the website widget](/channels/website-widget/install/).

The channel page shows **What customers get**: the agent release, each entry point and its state, and **Launch checks**. Select **Review checks** to see which release, tool, knowledge or entry point settings still need attention.

## Deploy a new release

When the agent has a newer release than the one a channel serves, the channel shows **Update available**.

**Console**

1. Open the channel in **Channels**.

2. Under **Agent version**, select **Update to** followed by the newest release. The dialog shows the release you serve now, the release after the update and its release note.

3. Confirm the update. New conversations start on the new release.

To pick a specific release, or to point the channel at a different agent, select **Change version** (or **Edit channel**), choose the **Agent** and **Agent version**, then select **Save changes**.

**CLI**

List your channels and the release each one serves:

```plaintext
caplo channel list
caplo channel get "Website"
```

Point a channel at its agent’s newest release that is not revoked:

```plaintext
caplo channel deploy "Website"
```

Pick a release with `@` and a version or release number, or point the channel at another agent:

```plaintext
caplo channel deploy "Website" --agent "Shop Concierge@1.4.0"
```

When two channels share a name, name the channel as `kind/name` (for example `website/Website` or `whatsapp/Support`) or use its ID. `deploy` asks for confirmation; add `--yes` in scripts. See [`caplo channel deploy`](/reference/cli/channel/#caplo-channel-deploy).

## Roll back

**Console**

Open the channel, select **Change version**, choose the earlier **Agent version** and select **Save changes**. New conversations use that release from then on.

**CLI**

Point a channel back at the newest release of its agent that is older than the one it serves and not revoked:

```plaintext
caplo channel rollback "Website"
```

The release is served exactly as it was published. To move forward again, run `caplo channel deploy`. See [`caplo channel rollback`](/reference/cli/channel/#caplo-channel-rollback).

Note

A channel’s **Version history** lists every saved revision. Restoring a revision from there restores its connection settings only; the agent release stays as it is. Use **Change version** or `caplo channel rollback` to change the release.

## Pause a channel

Open the channel, then **More channel actions** (the button with three dots), and select **Pause channel**. The channel then stops answering customers:

* **Website:** open chats and voice calls end, and no new ones start.
* **Messaging and email:** nothing is answered, not even in conversations that are already open.
* **Phone:** new calls are disconnected. Calls in progress finish.

Select **Resume channel** in the same menu to start answering again.

Any channel can be deleted with **Delete channel** in the same menu. Its account or number is then free for another channel, and its conversations stay in **Conversations**. See also [Remove a Caplo number](/channels/phone/#remove-a-caplo-number).

## Related

* [Channels concept](/concepts/channels/)
* [Agents and releases](/concepts/agents-and-releases/)
* [`caplo channel` reference](/reference/cli/channel/)
