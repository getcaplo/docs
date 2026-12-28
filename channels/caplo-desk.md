# Answer customers in Caplo Desk

> Turn on Caplo Desk, the inbox Caplo hosts for your team, create its inboxes, send handed-off conversations to it from your channels, give members a seat, and turn it off.

Caplo Desk is an inbox that Caplo hosts for your team. Conversations your agents hand to a person open there, your team answers, and the customer gets the reply on the channel they wrote on. There is nothing to install or connect, and members open it from the console.

You don’t need it to answer customers. The console’s own [Conversations inbox](/operate/conversations-inbox/) is always on. Choose Caplo Desk when people who only answer customers should have a place of their own, without seeing the rest of the console.

| Where your team answers                | Who can use it                                                  | Setup                                                                  |
| -------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **Conversations inbox** in the console | Owners, Admins and Supervisors                                  | None                                                                   |
| **Caplo Desk**                         | Owners, Admins, Supervisors and Agents, one [seat](#seats) each | Turn it on and create an inbox                                         |
| **Your own Chatwoot**                  | The people in your Chatwoot                                     | Connect it; see [Hand off to Chatwoot](/channels/handoff-to-chatwoot/) |

A workspace uses either Caplo Desk or its own Chatwoot, never both at once. Each channel chooses between that and the Conversations inbox.

## Before you start

* **A plan with Caplo Desk seats and handoff destinations.** See [Compare plans](/billing/#compare-plans).
* **Caplo Desk for your workspace.** If **Human handoff** shows no **Caplo Desk** row, ask [Caplo support](/resources/support/) to enable it.
* **A role that manages integrations**: Owner, Admin or Developer.
* **None of your own Chatwoot inboxes in use.** [Retire](#retire-an-inbox) them first.

## Turn it on

1. In the console, open **Human handoff** under **Deploy**.

2. On the **Caplo Desk** row, select **Turn on**. It shows “Setting up” for about a minute, then **Live**. Select **Refresh** if it does not change.

3. Under **Create the first inbox**, enter an **Inbox name**, such as “Team inbox”. Your website channels that hand off to the Conversations inbox are ticked; untick any that should stay there.

4. Select **Create inbox**.

The inbox is ready at once. Caplo sets up everything inside it and adds every member who can answer handoffs.

To add another inbox later, for example one for sales, select **Add inbox** on the same page, enter a **Destination name**, keep **Destination type** set to **Caplo Desk**, tick the **Website channels that hand off here**, and select **Add inbox**. Each inbox counts as one of your plan’s handoff destinations.

## Send a channel’s conversations to it

Every website, WhatsApp, Messenger, Instagram, TikTok, Telegram and email channel chooses its own inbox. Phone channels don’t use inboxes; they pass callers to [people](/channels/phone/#people-to-call).

1. Open the channel in **Channels** and go to its **Human handoff** settings. For a website, select **Configure & install** and the **Conversation** tab. For the others, select **Configure**, then **Continue** to the **Conversation** step.

2. Tick **Transfer to a human**.

   If the channel says “This agent version does not allow handoffs”, select **Allow transfers and publish**. It turns the action on in the agent’s draft and opens publishing, then brings you back to update the channel. Only Owners and Admins, who can publish, see the button. See [Hand off to a person or end a call](/agents/handoff-and-end-actions/).

3. Under **Send conversations to**, choose the Caplo Desk inbox. To make a new one here, select **Create Caplo Desk inbox**.

4. Save.

A changed inbox applies to conversations that start after you save. Conversations already open keep the inbox they started with.

A conversation goes to Caplo Desk when the agent hands it over. On a channel whose **Who answers** is **Your team**, every new conversation goes there as soon as the customer writes.

## Answer in Caplo Desk

Select **Open Caplo Desk** on **Human handoff** or in **Conversations**. It opens in a new tab and logs you in; there is no other password.

* A conversation arrives with a summary of what was said so far. Reply there, and the customer gets it on the channel they wrote on.
* When you are finished, resolve the conversation. The agent then answers the customer again, unless **Who answers** on the channel is **Your team**.
* The reply windows of WhatsApp, Messenger, Instagram, Telegram and TikTok apply here as everywhere else.

In the console, the same conversation shows **External inbox** in [Conversations](/operate/conversations-inbox/). An Owner, Admin or Supervisor can still [take it over there](/operate/conversations-inbox/#take-over-from-caplo-desk-or-chatwoot), which closes the copy in Caplo Desk.

## Seats

Everyone whose role answers handoffs takes one seat: Owners, Admins, Supervisors and Agents. The **Caplo Desk** row on **Human handoff** shows how many seats are in use. How many your plan includes is in [Compare plans](/billing/#compare-plans).

When no seat is left, the next member can’t open Caplo Desk until one is free. To free a seat, [change a member’s role](/admin/members-and-roles/#change-a-members-role) to one that does not answer handoffs, such as Viewer, or remove the member. Or [change the plan](/billing/change-or-cancel/).

To invite someone who only answers customers, give them the [Agent](/admin/members-and-roles/#invite-people-who-only-answer-customers) role.

## Retire an inbox

On **Human handoff**, open **More actions** beside the inbox and select **Retire**. If channels still hand off to it, choose where they go under **Move them to**, then select **Move channels and retire**.

A retired inbox takes no new handoffs and no longer counts toward your plan. Conversations already in it continue there. It cannot be edited or brought back.

## Turn it off

Turning it off deletes its conversations

Turning off Caplo Desk deletes its inbox account and the conversations in it.

1. Retire each of its inboxes.
2. On the **Caplo Desk** row, open **More actions** and select **Turn off**.
3. Confirm **Turn off Caplo Desk**.

## Troubleshooting

| Message                                                                       | What to do                                                                           |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| “Caplo Desk is still being set up for this workspace. Try again in a minute.” | Wait, then open it again.                                                            |
| “Your Caplo Desk seat is being set up. Try again in a few seconds.”           | Your seat is new. Open it again shortly.                                             |
| “Your workspace’s plan has no Caplo Desk seat left.”                          | Ask an Owner or Admin to free a [seat](#seats) or change the plan.                   |
| “Retire your own Chatwoot destinations before adding Caplo Desk ones.”        | A workspace cannot use both. [Retire](#retire-an-inbox) your Chatwoot inboxes first. |
| **Turn off** is not available                                                 | Its inboxes are still in use. Retire them first.                                     |

## Related

* [Hand off to a person or end a call](/agents/handoff-and-end-actions/)
* [Conversations and handoff](/concepts/conversations-and-handoff/)
* [Work in the Conversations inbox](/operate/conversations-inbox/)
* [Hand off to Chatwoot](/channels/handoff-to-chatwoot/)
