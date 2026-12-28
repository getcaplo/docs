# Build with the console assistant

> Ask the assistant in the console to build, test and change your workspace, choose its model and thinking effort, approve the changes customers would see, and know what it costs.

The assistant is a chat in the console that builds for you. Open **Assistant**, describe what you want, and it creates agents, writes tool packages, adds knowledge, runs tests and evals, and sets up channels in the workspace you have open.

It acts as you, with exactly what your [role](/concepts/workspaces-and-roles/) allows. It uses the same tools as an [MCP client](/get-started/mcp-clients/), and it reads these docs to follow the right steps for each task.

## What it can do

Ask in plain words, for example: “Create an agent that answers questions about our return policy, add this policy text as its knowledge, test it with three questions and show me the answers.”

* **Agents:** create agents and change their drafts, chat with a draft, write and run evals, publish releases.
* **Tools:** create tool packages, write their source, build, test and publish them; add remote MCP servers and connectors from accounts you connected. You connect apps from the [app directory](/tools/app-directory/) yourself, since you sign in to them.
* **Knowledge:** create knowledge bases and add text, Markdown and HTML files, including pages it reads from the web.
* **Web:** search the web and read web pages and PDFs, to answer questions outside Caplo or to work from a website.
* **Channels:** create and change channels from accounts you connected, deploy releases and publish widget designs.
* **Insights:** count conversations, failures, handoffs and response times over a date range; read the Analytics page’s figures, such as reply latency, tokens, tool and model steps, errors, calls and busy hours; report usage and what the workspace was charged, by agent, channel, model or day; and read conversations and what an agent did in a reply, to find out why it answered as it did.
* **Campaigns:** in workspaces with Campaigns, build lists, write campaign templates, set sending rules, count a campaign’s audience and estimate its cost, check it, schedule or start it after you confirm consent, pause, resume or stop it, and report its results.
* **Billing:** read your plan, balance, holds, spend limits and balance activity, the plans on offer and model and speech prices, and your receipts, statements and invoices.

The same work as for MCP clients [stays in the console](/get-started/mcp-clients/#what-stays-in-the-console): signing in to providers, secret values, changing plans and payments, members and other workspace settings, and uploading files other than text.

While it works you see each step and its result. **Stop** ends the reply, also while it waits for your answer, and keeps what it wrote so far; changes it already made stay. You can edit an earlier message and send it again, which replaces everything after it, or regenerate the latest reply. Editing your first message also renames the chat, unless you renamed it yourself.

Each message carries your browser’s time zone, so “yesterday” or “this week” means your days.

## Answer its questions

When the assistant needs details only you know, such as which shop your orders come from, it shows a form and waits. Fill it in and select **Send answers**, or select **Skip** to go on without it. Fields you can leave empty say **optional**.

## See what it made

What the assistant makes shows as a card in the chat, with a link to its page:

* a chat design as your visitors will see it
* a robot call step by step: what starts it, what people hear and what each key does
* a WhatsApp template as the message people get
* a private test chat with your agent, and how your agent’s tests went

**Details** on a card shows exactly what the assistant sent and what came back.

When an answer uses the web, the pages it came from are listed under it.

## Come back to a chat

Every chat has its own address. To keep or send it, open the menu beside the chat’s name in the list and select **Copy link**. Only you can open your chats, so a link you send to a colleague does not show them the chat.

## Build a knowledge base from a website

Give the assistant a website instead of uploading documents, for example: “Create a knowledge base from acme.example: the pages about shipping, returns and warranties.”

It searches the site, reads its pages, and adds each page to the knowledge base as its own text file, starting with the page’s title and address. It tells you which pages it added and which it could not read. New files stay unpublished until you approve publishing them, so check them on the knowledge base’s page first.

The assistant reads only pages you name and pages it finds through search or links on pages it read. It copies the pages once: when the website changes, ask it to read the pages again and update the files.

## Choose a model and thinking effort

Select the model’s name in the message box to open **Chat settings**:

* **Model** lists the Claude models your workspace can use. You can change it at any point in a chat.
* **Thinking effort** lists what the chosen model offers, from **Thinking off** or **Low** up to **Max**. More effort helps with harder tasks but takes longer and costs more, since thinking is charged as model output. When the assistant thinks, its reply starts with a collapsed **Thought** you can open.

Each reply shows the model and effort it used. When you switch to a model that doesn’t offer the effort you chose, the assistant uses that model’s default.

Note

The thinking effort applies to the assistant only. Your own agents’ models are set in each agent; see [Models and providers](/providers/).

## Approve changes customers would see

The assistant changes drafts without asking: agent drafts, tool package source and eval cases. Before anything that customers would see or that can’t be undone, such as publishing, deploying a release, changing a live channel, publishing knowledge or deleting, it stops with **Approval needed**. The card shows the tool and its arguments.

* **Approve** runs the change and the assistant continues.
* **Reject** tells the assistant not to make it. It continues without the change and doesn’t try it another way; tell it what you want instead.

The assistant is paused until you decide.

## Your chats are private

* Only you can see your chats. Other members of the workspace, Owners included, can’t open them.
* Chats stay until you delete them. Archive a chat to move it out of the list, or delete one or all of them. Deleting a chat doesn’t undo the changes the assistant made.
* Search finds chats by title.
* Signing out of the console stops a reply that is running.
* If you leave the workspace, you lose access to your chats at once. Your chats, memories and settings in that workspace are deleted after 30 days.

## Memory

With **Remember things across chats** on in **Assistant settings**, the gear at the top of the page, the assistant saves short notes about how you work, such as naming conventions or the channels you use, and uses them in new chats. Only you can see them.

In the settings you can edit or delete a note, or delete them all. Turning memory off keeps your notes but stops using them until you turn it back on.

## What it costs

Building in the console is free, but the assistant’s model use is charged, from the first reply:

* **Caplo’s key:** when Anthropic is set to **Caplo’s key**, the assistant’s model use is charged at Anthropic’s list price, with no markup, to your balance. Web searches are charged at Anthropic’s list price per search; pages it reads are charged as model input. It shows as **Assistant** on the **Charges** tab of [Activity](/usage/usage-and-statements/#charges-tab), apart from your agents’ charges.
* **Your key:** when Anthropic runs on [your own key](/providers/bring-your-own-key/), the assistant’s calls run on your Anthropic account. Anthropic bills you, and Caplo charges nothing for them. Web search and web fetch must be turned on for your Anthropic organization in the Anthropic Console, or the assistant’s replies fail.

A higher thinking effort and long chats with many steps cost more per reply. Model use counts towards your [spend budgets](/usage/spend-budgets/). While the workspace is on a billing hold, such as a used-up balance or a paused plan, the assistant doesn’t reply.

## Good to know

* **Who can use it:** any member of a workspace that has the assistant. If the page says the assistant is not available, contact Caplo to turn it on.
* **One reply at a time** in a chat. You can have up to 2 replies running at once across your chats, and a workspace up to 5.
* **Long tasks:** a reply runs for up to 10 minutes. Ask the assistant to continue if it stops before it is done.
* **Long chats:** the **Context used** meter in **Chat settings** shows how much of the model’s context the chat uses. Near the limit, the assistant summarizes the earlier messages, keeping the names and ids of what it changed and found, and carries on. Start a new chat for an unrelated task.
* **Commands:** type `/` in the message box to list them. `/compact` summarizes the chat now and carries on from the summary. `/clear` starts the context again: the assistant forgets the chat so far, and the messages stay on screen above a divider. Both are also in **Chat settings**, as **Compact now** and **Clear context**, and neither runs while a reply is in progress.
