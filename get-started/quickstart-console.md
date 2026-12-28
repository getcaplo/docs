# Build your first agent in the console

> Create an agent in the Caplo console, test it, publish it, and put it on your website.

This walkthrough takes you from a new account to an agent answering on your website. It takes about 15 minutes and needs no code beyond pasting one snippet into your site.

## Before you start

* You need a role that can build agents (**Owner**, **Admin** or **Builder**). Publishing needs **Owner** or **Admin**. See [Workspaces and roles](/concepts/workspaces-and-roles/).
* To install the widget, you need to be able to edit your website’s HTML, and to know its origin, for example `https://www.example.com`.

## Create the agent

The agent editor has four steps: **Basics**, **Abilities**, **Test** and **Publish**.

1. **Log in.** Go to [app.caplo.si](https://app.caplo.si), enter your **Work email** and select **Continue**. If you have no account yet, select **Create account** first. The first time you log in, Caplo creates a workspace for you and makes you its Owner. If a colleague invited you, open the invitation link instead and you join their workspace. If the console asks you to **Choose how to start**, select **Start free trial**; see [Plans](/billing/).

2. **Create an agent.** In the sidebar, open **Agents** (under **Build**) and select **Create agent**.

   * Enter an **Agent name**, such as `Customer support`.
   * Under **Start from**, choose **Customer support**, **Front desk** or **Sales** to begin with ready-made instructions and a greeting, or **Blank** to write your own.
   * With a template, enter your **Business name** so the agent uses it.
   * Change the **Description** if you like, then select **Create agent**.

   The agent opens on **Basics**.

3. **Write the instructions and greeting.** Under **Instructions**:

   * In **Agent instructions**, describe who the agent is, what it helps with, its tone, and what it must not do. For example: “You are the support assistant for Example Outfitters. Answer questions about our products, shipping and returns. Keep answers short. If you do not know something, say so and offer to connect the customer with our team.”
   * In **Greeting message**, write the first message customers see, such as “Hi, I’m the Example Outfitters assistant. How can I help?” A greeting is required before you can test or publish.

   If the text still contains `[Business name]`, enter your **Business name** at the top of the page and select **Fill in**.

   Open **Advanced settings**, then **Model**, to check the model. A new agent starts with a model your workspace can use; see [Instructions and model](/agents/instructions-and-model/) to change it.

   ![The Instructions section of an agent, with the agent instructions and greeting message](/_astro/agent-instructions.CASLaqy5_2blT4u.webp)

4. **Save the draft.** Select **Save draft** at the top of the page. You can test edits you have not saved, but only the saved draft can be published.

5. **Try it.** Select **Try it** at the top of the page. A chat with the agent opens beside the editor. Read the notice and select **Turn on live test**, then ask a few questions a customer would ask and check the answers. After you change the agent, select **Turn on live test** again, then **Apply changes** to start a new chat with your edits.

   Note

   Live tests run the agent for real. Once the agent has tools, they call your real systems. See [Test an agent](/agents/testing/).

The second step, **Abilities**, is where you give the agent tools, connectors, knowledge, web search and sub-agents. You can leave it empty for a first version.

## Save test cases

By default a workspace requires every agent to pass its saved test cases before it can publish, so an agent without any cannot publish. A test case is a customer message plus the outcome you expect; Caplo runs it against the draft and a grader model checks the result.

1. Open the **Test** step and select **Create test case**.

2. Fill in **Case name**, **Customer message** (for example, “Do you ship to Canada?”) and **Desired customer outcome** (for example, “Says whether we ship to Canada without inventing prices or delivery times”). Then set at least one check, such as **Answer must contain** under **Response checks**.

3. Select **Create test case**. Add two or three cases that cover the questions you care about most.

If an Owner or Admin has turned off **Require passing evals** in **Settings** > **General** > **Agent publication requirements**, the results do not block publishing and you can skip this section. See [Evaluations](/concepts/evaluations/) and [Write evals](/agents/evals/).

## Publish the agent

1. Open the **Publish** step. **Ready to publish?** lists anything that is still missing, with a button that takes you to it.

2. Select **Publish**. The dialog **Publish v1.0.0** opens and checks the saved draft. It fills in “First version” as the **Version note**; change it if you like.

3. Under **Saved test cases**, select **Run tests** and wait for the cases to finish. If a case fails, open it to see why, close the dialog, change the instructions or the case, save, and try again.

4. When every case passes, select **Publish v1.0.0**.

The published version never changes. Editing the agent changes only its draft until you publish again. See [Agents and releases](/concepts/agents-and-releases/).

## Put the agent on your website

A website channel needs a published widget design, a channel that serves your agent’s version, and the embed code on your site.

1. **Create a widget design.** Open **Widget designs** (under **Channels**) and select **Create widget design**. Enter a **Design name**, select **Create widget design**, change the look if you like, then select **Save draft**. In the **Publish and install** section, select **Publish changes**, then **Publish version**. Only published versions can be applied to a website.

2. **Create the channel.** Open **Channels** (under **Deploy**) and select **Create channel**. Choose **Live chat widget** and select **Continue**. Enter a **Channel name**, choose your **Agent** and its **Agent version**, then select **Set up connection**.

3. **Allow your website.** In **Allowed website origin**, enter your site’s origin without a path, such as `https://www.example.com`. The widget only loads on the origins you list. Choose your **Widget design** and select **Continue**.

4. **Choose where handoffs go.** To let the agent pass a conversation to your team, check **Transfer to a human** and choose the inbox under **Send conversations to**. You can leave it off and change it later; if it cannot be turned on, the text under it says why. Select **Create channel**.

5. **Apply the design.** Caplo opens the channel’s website entry point. (To come back to it later, open the channel and select **Configure & install**.) On the **General** tab, under **Appearance**, choose the **Widget design** and its **Version**, then select **Apply version 1** and confirm.

6. **Copy the embed code.** On the **Install** tab, select **Copy embed code**. If the button is unavailable, the tab tells you what to do first, such as applying a design or saving your edits with **Save entry point**. Paste the code into your site’s HTML, just before the closing `</body>` tag, on every page where the widget should appear.

   ![The Install tab of a website entry point, with the embed code and Copy embed code](/_astro/entry-embed.Dt2VK7nq_NALOk.webp)

7. **Check it.** Open your site. The chat launcher appears; open it and the agent greets you.

If the widget does not appear, see [Troubleshoot the widget](/channels/website-widget/troubleshooting/). For layouts, Content Security Policy and single-page apps, see [Install the widget](/channels/website-widget/install/).

## Next steps

* Give the agent documents to answer from: [Knowledge](/agents/knowledge/).
* Let it look things up and take actions: [Tools](/agents/tools/).
* Watch conversations and take over when needed: [Conversations and handoff](/concepts/conversations-and-handoff/).
* Let it answer from your calendar, shop or CRM: [Connect an app from the directory](/tools/app-directory/).
* Publish a new version and move the channel to it: [Publish an agent](/agents/publishing/).
