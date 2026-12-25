# Conversations and handoff

> What a conversation is, how your team reads and takes over conversations in the console, and how an agent hands a customer to a person.

A **conversation** is one customer’s chat or call on a channel. It starts when the customer first writes or calls, keeps the agent release and channel settings it started with, and ends after the channel’s inactivity timeout. Test chats in the console and the CLI are private and do not appear among your channel conversations.

## The console inbox

**Conversations** lists calls and chats from every channel. You can filter by channel, status and date, or show only conversations that were **Handed to a person**. Opening one shows the transcript, the customer’s reply ratings if the agent collects them, and the tools behind each reply.

Who sees what depends on the [role](/concepts/workspaces-and-roles/):

* Owners, Admins, Builders, Supervisors, Auditors and Viewers can read conversations.
* Each conversation shows who it is with: the customer’s name, and their email address, phone number or Instagram handle when the channel has one. Everyone who can read conversations sees it.
* Tool activity behind a reply is visible to Supervisors, Admins and Owners.
* **Internal notes** are visible only to your team, never to the customer or the agent.

## Taking over

Owners, Admins and Supervisors can step into an open text conversation at any time. Select **Take over**: the agent stops replying, the customer is told “A member of our team has joined and will reply here.” (except on a channel whose **Who answers** is **Your team**, which sends no automatic messages), and you reply from the console. When you are done, select **Return to agent** and the agent answers the customer’s next message.

Taking over needs no setup. Voice calls cannot be taken over from the console.

## Handoff to a person

An agent can also decide to hand a conversation to your team, for example when the customer asks for a person or the request is outside what the agent should handle. This works only when the agent allows the **Transfer to a human** action and the channel chooses where handoffs go:

| Channel                                               | Destination                                                                                      | What happens                                                                                                                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Website widget, WhatsApp, Messenger, Instagram, email | The **Conversations** inbox, or a Chatwoot or Caplo Desk inbox connected under **Human handoff** | In Conversations, your team takes the conversation over. In Chatwoot or Caplo Desk, the conversation opens with a summary and messages are relayed both ways until your team finishes. |
| Telephone                                             | The [people](/channels/phone/#people-to-call) chosen on the channel                              | The agent picks the right person and Caplo rings their phone, either after a briefing (warm) or connecting at once (cold).                                                             |
| Website voice call                                    | The inbox above, or people chosen under **Ring people on voice calls**                           | The visitor is connected to the person’s phone, or the call ends and the conversation continues in the chat.                                                                           |
| WhatsApp call                                         | The inbox above                                                                                  | WhatsApp does not allow a call to be passed to a phone number, so your team replies in the chat.                                                                                       |

What the customer sees during a text handoff:

1. When the agent hands off: “I’ve asked a member of our team to join. They’ll reply here as soon as they can.”
2. If nobody accepts in time: “No one from our team is available right now, so I’ll keep helping here.” The agent carries on.
3. When your team finishes: “Our team has finished here. I’m back to help with anything else.”

In the console inbox, a handed-off conversation shows **External inbox** while the destination has it. Without a handoff destination, the agent cannot hand off on its own, but your team can still take over from the console.

## Channels your team answers

On a WhatsApp, Messenger, Instagram or email channel whose **Who answers** is **Your team**, the agent stays silent and Caplo sends the customer no automatic messages. Where the customer’s messages go depends on the channel’s handoff choice:

* **Conversations inbox**, or no handoff: they wait in Conversations until your team takes over and replies.
* **A Caplo Desk or Chatwoot inbox**: each new conversation goes to that inbox as soon as the customer writes, and your team answers there. It stays there while the conversation is open. After your team resolves it, the customer’s next message starts a new conversation in the inbox. If the inbox cannot take a conversation, it waits in Conversations and the console tells your team once.

## Related

* [Handoff and end actions](/agents/handoff-and-end-actions/): set up transfers and destinations.
* [Channels](/concepts/channels/)
* [Tools and actions](/concepts/tools-and-actions/): what happens when a write’s outcome needs a person to check.
