# Hand off to a person or end a call

> Allow an agent to transfer a conversation to a human or end a voice call, and see what happens when it does.

Conversation actions let an agent do more than reply: hand the conversation to a person, or end a voice call when the caller is done. An agent has only the actions you allow.

| Action   | YAML value | Console label           | What the agent can do                                                                                      |
| -------- | ---------- | ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| Transfer | `transfer` | **Transfer to a human** | Hand the conversation to a person through the channel’s handoff destination, with a one-line reason.       |
| End      | `end`      | **End call**            | End a voice call, with a goodbye, once the caller has nothing more they need. Applies to voice calls only. |

## Allow an action

An action needs permission in two places: on the agent, and on the channel entry point that serves it. The agent decides when to use an action; the channel decides whether it is available there and where a transfer goes.

1. **On the agent.** In the console, open the agent’s **Abilities** step and turn on the actions under **Conversation actions**, in the **Tools** card, then select **Save draft**. A new agent has **Transfer to a human** on. In an agent file, list them under `actions`:

   ```plaintext
   actions:
     - transfer
     - end
   ```

2. **Publish** a version with the action. Adding an action suggests a minor version, removing one a major version. See [Publish an agent](/agents/publishing/).

3. **On the channel.** What you choose depends on the kind of channel; see [Set up the channel](#set-up-the-channel). Channels that already exist must also be [updated to the new version](/agents/publishing/#deploy-a-release-to-channels).

### Set up the channel

| Channel                                                          | Where to set it                                                                   |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Website                                                          | Open the channel, select **Configure & install**, then the **Conversation** tab.  |
| WhatsApp, Messenger, Instagram, TikTok, Telegram, Outlook, Gmail | Open the channel, select **Configure** and go to the last step, **Conversation**. |
| Telephone                                                        | Open the channel and select **Configure** beside **Who answers calls**.           |

On a website, messaging or email channel, turn on **Transfer to a human** under **Human handoff** and choose the inbox under **Send conversations to**:

* **Conversations inbox**: your team takes the conversation over in the console. It needs no setup.
* An inbox in [Caplo Desk](/channels/caplo-desk/) or in [your own Chatwoot](/channels/handoff-to-chatwoot/). A workspace uses one or the other.

If **Transfer to a human** cannot be turned on, the text under it says why: the version the channel uses does not allow it, or your plan includes no [handoff destinations](/billing/plan-limits/). When it is the version, an Owner or Admin can select **Allow transfers and publish** right there: it turns the action on in the agent’s draft, opens publishing, and brings you back to update the channel.

With **Transfer to a human** off, the agent keeps every conversation. New messaging and email channels start with it on, sending to the Conversations inbox.

On a phone channel, choose the people the agent can pass callers to; see [Pass callers to a person](/channels/phone/#pass-callers-to-a-person). A website with voice can also ring people: turn on **Ring people on voice calls** on its **Conversation** tab. For lines and websites that already use the agent, you can choose the people on the agent’s **Abilities** step too, under **Transfer to a human**.

**End call** on a website with voice is under **Conversation actions** on the **Conversation** tab, once the version the channel uses allows it.

Tell the agent in its [instructions](/agents/instructions-and-model/) when to hand off, for example “Offer to connect the customer with a person when they ask for a refund over 100 euros, or when you cannot resolve the issue after two tries.” Without guidance, the model decides on its own.

## What happens on a transfer

When the agent transfers a chat, it stops replying and the conversation shows **Waiting for a person** until someone takes it. What follows depends on the inbox you chose:

* **Conversations inbox.** The conversation is under **Needs a person** in **Conversations**. An Owner, Admin or Supervisor selects **Accept handoff**, replies, and selects **Return to agent** when done.
* **Caplo Desk or Chatwoot.** Caplo opens a conversation in that inbox and relays messages both ways, so your team replies from there and the customer stays in the same chat.

On a phone call, the agent passes the caller to one of the [people you saved](/channels/phone/#people-to-call), such as your front desk or a doctor. It chooses by the name and the **Send callers here when** text you wrote, asks the caller when it is not clear, and never sees or says a phone number. If nobody can take the call, it can record that the caller wants a call back.

For the full flow, including ownership and what the visitor sees, see [Conversations and handoff](/concepts/conversations-and-handoff/).

## Test actions

Live tests, `caplo agent chat` and eval runs are private conversations that no channel serves, so they have no handoff destination. An agent that allows **Transfer to a human** never hands off there: when the customer asks for a person, it says that no one can take over the conversation and offers the other ways to reach your team that its instructions give. Use a test or an [eval case](/agents/evals/) to check that it says so without claiming to connect anyone.

To test the transfer itself, use a real channel:

1. Publish a version that allows **Transfer to a human**, and serve it on a channel with **Transfer to a human** on and an inbox under **Send conversations to**. A separate channel, such as a website entry point on a test page, keeps this away from customers.
2. Start a conversation on that channel as a customer would and ask for a person.
3. Check that the conversation appears under **Needs a person** in **Conversations**, or arrives in the Chatwoot or Caplo Desk inbox you chose.

For a phone channel, call the number and ask for one of the people on it; their phone should ring. To check a person’s number on its own, select **Test** beside them under **People to call** on the **Human handoff** page.

**End call** works in voice tests: select **Start voice** in [Try it](/agents/testing/), finish what you need and say goodbye.
