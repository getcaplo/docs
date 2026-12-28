# Work in the Conversations inbox

> Find and read customer conversations, listen to recorded calls, take over and reply as your team, end conversations, close spam, leave internal notes, and send WhatsApp templates from the console.

**Conversations** in the console lists the calls and messages your customers have on every channel. Test chats from the agent builder and the CLI never appear here. For what a conversation is and how handoff works, see [Conversations and handoff](/concepts/conversations-and-handoff/).

Owners, Admins, Builders, Supervisors, Auditors and Viewers can read conversations. Only Owners, Admins and Supervisors can take over, reply, end conversations and add notes. Members with the Agent role answer in [Caplo Desk](/channels/caplo-desk/) instead. See [Workspaces and roles](/concepts/workspaces-and-roles/).

## Find a conversation

Three views at the top each show how many conversations they hold:

| View               | What it lists                                                                      |
| ------------------ | ---------------------------------------------------------------------------------- |
| **All**            | Every conversation in the date range.                                              |
| **Open**           | Conversations still in progress.                                                   |
| **Needs a person** | Conversations handed to a person that nobody has taken yet, and those that failed. |

**Search** by the customer’s name, number or address, or by the agent. Type at least 2 characters. The search covers every conversation that matches the view, date range and filters, not only the page you see. To open one conversation, paste its full conversation ID and press Enter.

**Filters** narrows the list. The filters that are on show above the list; select one to remove it, or **Clear filters**.

| Filter                | Options                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| **Channel**           | One or more channel types, such as WhatsApp or the website.                                              |
| **Channel name**      | One of your channels.                                                                                    |
| **Date range**        | **Last 24 hours**, **Last 7 days** (the default), **Last 30 days** or **All retained**.                  |
| **Sort**              | **Recent activity** or **Newest first**.                                                                 |
| **Conversation type** | **Calls** or **Messages**.                                                                               |
| **Status**            | **Open**, **Completed**, **Handed to a person** or **Failed**. Only in the **All** view.                 |
| **Rows per page**     | 25, 50 or 100.                                                                                           |
| **Needs a call back** | Callers who asked your team to call them. See [Call back requests](/channels/phone/#call-back-requests). |
| **Advanced filters**  | **Agent** and its **Version**, **Has errors**, and **Handed to a person at any time**.                   |

The counts refresh every minute. When new conversations arrive, a bar such as “3 new conversations · Show” appears above the list instead of moving the rows under you.

Each row shows the customer, the last message, the status, the channel and the agent. It also says who has the conversation when that is not the agent: **Your team**, **Waiting for a person**, or **External inbox** when it is in Caplo Desk or Chatwoot.

## Read a conversation

Select a row to open it beside the list. The top shows who the conversation is with, their contact details when the channel gives them, the status, the channel, the agent and its version, and when it started. A phone or WhatsApp conversation shows the customer’s number with a button that copies it. All times are in your own time zone.

* **Transcript** shows the messages from the customer, the agent and your team. A call shows its transcript, which updates while the call is in progress, and why each call ended, such as **Caller hung up** or **Time limit reached**.
* A call that was recorded shows a **Call recording** player. See [Record calls](/operate/call-recording/).
* On messaging channels, your team’s and the agent’s messages show their delivery state, such as **Sent**, **Delivered**, **Read** or **Delivery failed**.
* Files a customer sends appear in the transcript as an image or a download.
* If the agent collects ratings, a rated reply shows **Rated helpful by the visitor** or **Rated not helpful by the visitor**, with the visitor’s reason. See [Replies and feedback](/agents/replies-and-feedback/#where-operators-see-ratings).
* **Show tool calls**, under an agent reply, lists each tool and sub-agent call behind it: its outcome, why it failed or was refused, its arguments and the result the model read.
* **Visitor** shows what Caplo recorded when the conversation started: a website visitor’s location, network and device, whether they are a known bot, the page the chat started on, the page they landed on, the referring site and campaign, or a phone number’s country. See [Visitor details](/operate/data-and-privacy/#visitor-details).
* For a recognised website visitor, **Visits** says **New visitor**, or **Returning visitor** with the number of their earlier conversations. It does not link to them. See [Visitors](/operate/monitor-and-analytics/#visitors).
* **Activity** shows the first response time, model calls, tool calls and tokens of the conversation, then each turn with its status, time taken and the tools it called with their status and error.

Tool details are visible to Owners, Admins and Supervisors; other roles see **Detail restricted**. To work through a wrong answer step by step, see [Monitor and analytics](/operate/monitor-and-analytics/#investigate-a-bad-answer).

**More actions** offers **Download transcript** (a text file), **Copy link** and **Copy conversation ID**. On a WhatsApp conversation, Owners, Admins and Supervisors also see **Opt out of messages**, which records that the person asked you to stop, for all messages or promotions only; see [Opt-outs](/campaigns/audiences-and-opt-outs/#opt-outs). What a conversation cost is in [Activity](/usage/usage-and-statements/#charges-tab), not here.

## Take over and reply

You can take over an open text conversation from the agent, or from your team in Caplo Desk or Chatwoot. Voice calls cannot be taken over.

1. Open the conversation and select **Take over**. When the agent has handed it over and it is waiting for your team, the button is **Accept handoff**. The customer sees that a member of your team has joined.
2. Type your reply under **Reply via** with the channel’s name, and select **Send**. Replies are up to 4,000 characters.
3. When you are done, select **Return to agent**. On a channel whose **Who answers** is **Your team**, the button is **End takeover**.

While your team has the conversation:

* The agent does not reply. Customer messages are recorded in the transcript and start no agent turn.
* Any Owner, Admin or Supervisor can reply or return it, not only the person who took over. If someone else changed the conversation in the meantime, the console refuses the command and reloads it; check the transcript and try again.
* On WhatsApp, Messenger, Instagram and Telegram, replies are queued and delivered in order. These channels allow replies only within 24 hours of the customer’s last message, and on WhatsApp Meta charges replies beyond its monthly free allowance for each number; the conversation says how long the reply window stays open.
* On TikTok, you can send up to 10 messages within 48 hours of the customer’s last message; the panel shows how many are left. See [The 48-hour reply window](/channels/tiktok/#the-48-hour-reply-window).

After **Return to agent**, the agent answers the customer’s next message.

A conversation accepts new messages only while it is open. Once it ends or reaches the channel’s inactivity timeout, **Take over** and the reply box disappear.

### Take over from Caplo Desk or Chatwoot

A conversation your team has in [Caplo Desk](/channels/caplo-desk/) or [Chatwoot](/channels/handoff-to-chatwoot/) can be taken over too, for example when nobody there answers. Select **Take over** and confirm. You then reply from the console, the copy in Caplo Desk or Chatwoot is closed, and replies sent there no longer reach the customer. Check first that nobody there is already answering.

A conversation your team answers in Meta Business Suite or the Instagram app cannot be taken over here. It shows **Agent paused**. Caplo releases it after 30 minutes without another staff reply, or when you select **Return to agent**.

### Channels your team answers

On a WhatsApp, Messenger, Instagram, TikTok, Telegram or email channel whose **Who answers** setting is **Your team**, the agent stays silent. Customer messages wait here for your team to take over, unless the channel hands off to a Caplo Desk or Chatwoot inbox, where they go instead. See [Conversations and handoff](/concepts/conversations-and-handoff/#channels-your-team-answers).

## End a conversation

End a conversation that is finished, so that it leaves your team’s inbox and the agent stops answering it. Owners, Admins and Supervisors can do this on WhatsApp, Messenger, Instagram, TikTok, Telegram and email. A website chat stays open for its visitor, and a call ends on the phone, so neither can be ended here.

1. Open the conversation, then **More actions**, and select **End conversation**.
2. Confirm **End conversation**.

The customer is not told. A new message from them starts another conversation.

## Close spam and other messages that are not from customers

Newsletters, spam and similar messages can be closed several at a time, on the same channels.

1. Choose the view **Open** or **Needs a person**. The **All** view has no checkboxes.
2. Tick the conversations, or **Select all** for those on the page.
3. Select **Not a customer**, then confirm **Close conversations**.

They leave your team’s inbox and the agent stops answering them. The senders are not told, and a new message from one of them starts another conversation: this does not block anyone.

## Internal notes

The **Notes** tab holds notes for your team, up to 4,000 characters each. The customer and the agent never see them. Notes show their author and time, and adding one is recorded in the [audit log](/operate/audit-log/).

## Send a WhatsApp template

Outside the 24-hour window, WhatsApp only delivers templates that Meta has approved. You can send one from the inbox to a conversation you have taken over:

1. Select **Take over**, then **More actions** and **Send approved template**. When the reply window has already closed, the buttons are **Take over to send a template** and then **Send approved template**.
2. Choose an **Approved template** and fill in each **Body parameter**. The dialog shows a **Message preview**.
3. Choose a recorded **Customer opt-in** for the template’s category. If there is none, pick the **Customer message with explicit opt-in**, check that it really grants permission, and select **Record customer opt-in**.
4. Select **Queue template**. Its delivery state appears in the transcript.

The dialog offers the number’s approved templates, those for campaigns and those for customer updates alike. **Revoke selected opt-in** withdraws a recorded opt-in. If the dialog says a previous send has an unconfirmed outcome, select **Check pending command** before you send again, so the customer does not get the template twice. For connecting WhatsApp and managing templates, see [WhatsApp](/channels/whatsapp/).

The inbox does not start new conversations. To message someone who has no open conversation with you, even one person, use a [campaign](/campaigns/run-a-campaign/).

Caution

A booking request or an ordinary reply is not opt-in. Record opt-in only from a message in which the customer explicitly agrees to receive that category of message.

## Related

* [Monitor and analytics](/operate/monitor-and-analytics/)
* [Record calls](/operate/call-recording/)
* [Caplo Desk](/channels/caplo-desk/)
* [Handoff and end actions](/agents/handoff-and-end-actions/)
* [Data and privacy](/operate/data-and-privacy/): how long transcripts are kept.
