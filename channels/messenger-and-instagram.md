# Connect Messenger and Instagram

> Connect a Facebook Page or an Instagram professional account through Meta, serve an agent release on it, and understand the messaging window and what customers see.

A Messenger channel answers messages sent to one of your Facebook Pages. An Instagram channel answers direct messages sent to one of your Instagram professional accounts. Both work the same way: you authorize the account with Meta once under **Channel accounts**, then create a channel that serves a published agent release on it.

## Before you start

* **Messenger**: a Facebook Page, and a Facebook account that can manage it.
* **Instagram**: an Instagram professional account (business or creator) linked to a Facebook Page, and a Facebook account that can manage that Page.
* A workspace role that can manage integrations (Owner, Admin or Developer) to connect the account, and one that can configure channels (Owner, Admin or Builder) to create the channel.
* A published agent release. See [Publish an agent](/agents/publishing/).
* A browser that allows popups from the console, because Meta’s authorization opens in a popup.

## Connect the account

1. In the console, open **Channels** then **Channel accounts**.

2. On the **Facebook Messenger** or **Instagram** card, select **Add account**. A setup row appears with the status **Waiting for sign-in**.

3. Select **Continue with Meta** and sign in with Facebook in the popup:

   * **Messenger**: grant access to the Page.
   * **Instagram**: choose the Facebook Page linked to your Instagram professional account.

   When Meta returns, the popup says “Authorization returned to your original Caplo window.” You can close it.

4. Back in the console, the row shows **Choose an account**. Pick the **Facebook Page** or **Instagram professional account** and select **Connect selected account**.

5. Caplo checks the access Meta granted, subscribes the Page to Caplo’s webhooks, and reads the subscription back to confirm it. The account then shows **Live**.

Meta asks you to grant these permissions. Caplo checks each of them and refuses the connection when one is missing:

| Channel   | Permissions                                                                                |
| --------- | ------------------------------------------------------------------------------------------ |
| Messenger | `pages_show_list`, `pages_manage_metadata`, `pages_messaging`                              |
| Instagram | `pages_show_list`, `pages_manage_metadata`, `instagram_basic`, `instagram_manage_messages` |

If the account list is empty (“No eligible accounts were granted”), select **Cancel setup**, start again, and select the Page or account in Meta’s popup.

A Page or Instagram account can be connected to one Caplo workspace at a time.

## Create the channel

1. Open **Channels** under **Deploy**, select **Create channel** and choose **Facebook Messenger** or **Instagram**.

2. Enter a **Channel name**, choose the **Agent** and **Agent version**, then select **Set up connection**.

3. Choose the connection, then the **Facebook Page** or **Instagram professional account**. Only verified accounts that no other channel uses can be selected. Select **Continue**.

4. Choose **Who answers**: **AI agent** (the agent answers every customer) or **Your team** (the agent stays silent, also in open conversations, and messages wait in **Conversations** for your team, or go to the Caplo Desk or Chatwoot inbox the channel hands off to).

5. Choose when a customer who comes back starts a new conversation under **Start a new conversation after**: from 1 hour to 7 days. The default is 1 day.

6. Select **Create channel**, then send a message to the Page or account from another Facebook or Instagram account to test it.

A channel keeps its Page or account; create another channel for a different one. Update the release it serves as described in [Channels](/channels/#deploy-a-new-release). You can [pause or delete](/channels/#pause-a-channel) these channels; deleting one frees its Page or account for another channel.

Customers on Messenger and Instagram are not signed in, so tools that need a [verified customer](/tools/customer-aware-tools/) do not run there, and customer memory is off. A conversation lasts at most seven days, whatever you choose there.

## The 24-hour messaging window

Meta allows a business to reply for 24 hours after the customer’s last message. Caplo follows that rule for the agent and for your team:

* The agent replies only within 24 hours of the customer’s message. A message that reaches Caplo late, for example after a Meta outage, is recorded without a reply.
* Your team’s replies from the console or from Chatwoot are refused once the window has closed. The customer must write again to reopen it.
* Confirmation buttons work only while the window is open.

Caplo does not send message tags or other messages outside the window on Messenger or Instagram. If you need to reach a customer later, ask them to write to you.

## What is supported

|                            | Messenger and Instagram                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Customer messages          | Text, taps on Caplo’s buttons and carousels, and your Page’s Get Started button, persistent menu, ice breakers and quick replies (the agent receives their visible text).                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Attachments from customers | A photo, sticker, voice note, audio, video or document up to 10 MB is checked for type and malware and kept with the conversation for your team. The agent sees photos (JPEG, PNG, GIF or WebP up to 2 MB) and a note of every other file, such as “\[Document attached]”, with any text sent with it.                                                                                                                                                                                                                                                                                       |
| Files in replies           | Files a tool returns go with the reply: every type on Messenger, as a native image, video, audio or file attachment; on Instagram JPEG and PNG images up to 8 MB, MP4 video, M4A audio and PDF files only. See [Return files](/tools/present-results/#return-files).                                                                                                                                                                                                                                                                                                                         |
| Long messages              | A customer message over 4,000 characters reaches the agent shortened and marked “\[message shortened]”. Long agent replies are split into several messages: over 2,000 characters on Messenger and 1,000 bytes on Instagram.                                                                                                                                                                                                                                                                                                                                                                 |
| Suggested replies          | Up to three reply buttons of up to 20 characters, when the reply is 640 characters or shorter. See [Replies and feedback](/agents/replies-and-feedback/).                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Ratings                    | With reply ratings on, a customer rates a reply by reacting to it with 👍 or 👎. See [Reactions](/agents/replies-and-feedback/#reactions-on-whatsapp-messenger-and-instagram).                                                                                                                                                                                                                                                                                                                                                                                                               |
| Tool results               | Cards become a carousel. Choices become reply buttons under the message. Those disappear once another message arrives, so choices followed by another question become buttons on their message when three or fewer fit, otherwise a carousel with a **Choose** button on each. A detail with reply actions, and a page, become a one-card carousel. On Messenger a contact with a phone number comes with a button that calls it; Instagram has no call button and shows the contact as text. Other results are sent as short numbered text. See [Present results](/tools/present-results/). |
| Confirmations              | A message with the details, “Confirm to approve these details, or Cancel.”, and **Confirm** and **Cancel** buttons. A confirmation that does not fit in 640 characters, or that needs editing, is not offered; the customer is told it cannot be confirmed here. See [Write tools](/tools/write-tools/).                                                                                                                                                                                                                                                                                     |
| Handoff                    | The channel chooses where the agent hands a conversation to a person: the **Conversations** inbox (the default for a new channel), a [Caplo Desk](/channels/caplo-desk/) or [Chatwoot](/channels/handoff-to-chatwoot/) inbox, or nowhere.                                                                                                                                                                                                                                                                                                                                                    |
| Sending rate               | One message a second per Page or account. Replies queue behind each other in order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

Note

A reply your team sends from Meta Business Suite or the Instagram app appears in **Conversations** as a staff message and pauses the agent in that conversation. The agent resumes after 30 minutes without another staff reply, or when your team releases the conversation in **Conversations**.

## Check the connection

Select **Check connection** on the account under **Channel accounts**. The **Deliveries** tab lists outgoing messages with their status and Meta’s reason for a failure. **Check delivery evidence** looks for Meta’s receipt; **Retry delivery** is offered only when the earlier attempt is proven not to have been accepted. Caplo never resends a message whose outcome is unknown.

**Disconnect** stops new messages and replies for every channel that uses the account and releases the Page or account, so it can be connected again later or to another workspace. Existing conversations are kept. **Reconnect** restores it. To take a disconnected account off the list for good, delete its channels, then select **Delete account** in the menu beside it. Its conversations are kept.

## Troubleshooting

| Problem                                                                   | What to do                                                                                                                                                 |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| “Allow popups for this console, then continue with Meta again.”           | Allow popups for `app.caplo.si`, then select **Continue with Meta**.                                                                                       |
| “This authorization window is no longer connected to Caplo.”              | The console tab that started setup was closed or reloaded. Close the popup and select **Continue with Meta** in the original tab.                          |
| “Meta did not grant the account access required for messaging.”           | A permission in the table above was not granted. Start again and accept all requested permissions.                                                         |
| The account shows **Sign in again**                                       | Meta access was revoked or expired, or a permission was removed. Select **Reconnect**.                                                                     |
| The account shows **Check the connection**                                | Caplo could not complete a check, often because Meta was briefly unavailable. It keeps sending and checks again. If it stays, select **Check connection**. |
| Instagram messages never arrive                                           | In the Instagram app, allow connected tools to access messages (in the account’s message settings), and check that the account is a professional account.  |
| Delivery failed with a reason ending in `2018278`, `2018065` or `2534022` | The 24-hour window had closed. Wait for the customer to write again.                                                                                       |
| Delivery failed with a reason ending in `2018108` or `1545041`            | The person no longer receives messages from the Page or is unavailable.                                                                                    |
| The agent does not answer                                                 | Check that the channel is not paused, **Who answers** is **AI agent**, and the customer wrote within the last 24 hours.                                    |

## Related

* [Channels](/channels/)
* [Connect WhatsApp](/channels/whatsapp/)
* [Hand off to Chatwoot](/channels/handoff-to-chatwoot/)
* [Conversations inbox](/operate/conversations-inbox/)
