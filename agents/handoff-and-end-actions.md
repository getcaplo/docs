# Hand off to a person or end a call

> Allow an agent to transfer a conversation to a human or end a voice call, and see what happens when it does.

Conversation actions let an agent do more than reply: hand the conversation to a person, or end a voice call when the caller is done. An agent has no actions unless you allow them.

| Action   | YAML value | Console label           | What the agent can do                                                                                      |
| -------- | ---------- | ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| Transfer | `transfer` | **Transfer to a human** | Hand the conversation to a person through the channel’s handoff destination, with a one-line reason.       |
| End      | `end`      | **End call**            | End a voice call, with a goodbye, once the caller has nothing more they need. Applies to voice calls only. |

## Allow an action

An action needs permission in two places: on the agent, and on the channel entry point that serves it. The agent decides when to use an action; the channel decides whether it is available there and where a transfer goes.

1. **On the agent.** In the console, open the agent’s **Tools & actions** tab and check the actions under **Conversation actions**, then select **Save draft**. In an agent file, list them under `actions`:

   ```plaintext
   actions:
     - transfer
     - end
   ```

2. **Publish** a release with the action. Adding an action suggests a minor version bump, removing one a major bump. See [Publish an agent](/agents/publishing/).

   ![Conversation actions on the agent Tools & actions tab, with Transfer to a human checked](/_astro/agent-actions.DlhXtSFD_ZN3HOs.webp)

3. **On the channel.** For a website widget, open the entry point’s **Conversation** tab and allow the action under **Conversation actions**; for a transfer, choose a Chatwoot handoff destination as the **Transfer destination**. An action the published agent does not allow shows **Unavailable: enable this action in the agent and publish a version.** For a phone channel, choose the people under **Who can this line pass callers to?** in the channel’s **Human handoff** step; see [Phone](/channels/phone/#pass-callers-to-a-person). A website with voice can also ring people, under **Ring people on voice calls**. For WhatsApp, Messenger and Instagram, choose the inbox under **Human handoff** in the channel’s settings, as for a website: the **Conversations** inbox, a Chatwoot or Caplo Desk inbox, or nowhere; see [Hand off to Chatwoot](/channels/handoff-to-chatwoot/). Email channels always hand off to the **Conversations** inbox.

   ![Conversation actions on a website entry point, with a Chatwoot transfer destination](/_astro/entry-actions.CgwxwGl-_Z1O5FDX.webp)

Tell the agent in its [instructions](/agents/instructions-and-model/) when to hand off, for example “Offer to connect the customer with a person when they ask for a refund over 100 euros, or when you cannot resolve the issue after two tries.” Without guidance, the model decides on its own.

## What happens on a transfer

When the agent transfers a chat, the conversation is marked **Handed to a person** and the agent stops replying. What follows depends on the destination:

* **Chatwoot destination.** Caplo opens a conversation in your Chatwoot inbox and relays messages both ways, so your team replies from Chatwoot and the visitor stays in the same chat.
* **Caplo console.** Operators with inbox access see the conversation in **Conversations**, where they can **Take over** and reply, and **Return to agent** when they are done.

On a phone call, the agent passes the caller to one of the [people you saved](/channels/phone/#people-to-call), such as your front desk or a doctor. It chooses by the name and the **Send callers here when** text you wrote, asks the caller when it is not clear, and never sees or says a phone number. If nobody can take the call, it can record that the caller wants a call back.

For the full flow, including ownership and what the visitor sees, see [Conversations and handoff](/concepts/conversations-and-handoff/).

## Test actions

Live tests, `caplo agent chat` and eval runs are private conversations that no channel serves, so they have no handoff destination. An agent that allows **Transfer to a human** never hands off there: when the customer asks for a person, it says that no one can take over the conversation and offers the other ways to reach your team that its instructions give. Use a test or an [eval case](/agents/evals/) to check that it says so without claiming to connect anyone.

To test the transfer itself, use a real channel:

1. Publish a release that allows **Transfer to a human**, and serve it on a channel with a handoff destination, such as a website entry point whose **Transfer destination** is set, or a WhatsApp channel whose **Human handoff** inbox is chosen. A separate channel, such as a website entry point on a test page, keeps this away from customers.
2. Start a conversation on that channel as a customer would and ask for a person.
3. Check that the conversation shows **Handed to a person** in **Conversations**, or arrives in the Chatwoot or Caplo Desk inbox you chose.

For a phone channel, call the number and ask for one of the people on it; their phone should ring. To check a person’s number on its own, select **Test** beside them under **Human handoff**.

**End call** works in voice tests: select **Start voice** in the [live test](/agents/testing/), finish what you need and say goodbye.
