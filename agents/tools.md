# Give an agent tools

> Give an agent tools from tool packages, calendars, apps and remote MCP servers, let it search the web, name tools in agent YAML, and understand how releases pin tool versions.

Tools let an agent look things up and act in your systems: find an order, check stock, book an appointment. An agent can use these kinds of tools:

* **Tool package tools**: code you write and publish in the workspace with the Caplo tool SDK. See [Build tools](/tools/).
* **Calendar tools**: check and book on a calendar you connect. See [Connect a calendar](#connect-a-calendar).
* **Customer updates**: send customers a confirmation or receipt. See [Send customer updates](/agents/notifications/).
* **App tools**: the tools of an app such as Stripe, HubSpot or Notion. See [Connect an app from the directory](/tools/app-directory/).
* **Remote MCP server tools**: the tools of any other MCP server, after you review them. See [Connect a remote MCP server](/tools/remote-mcp/).
* **Web search**: the agent looks things up on the web. See [Search the web](#search-the-web).

You choose all of them on the agent’s **Abilities** step. Tool packages are under **Tools**. Calendars, customer updates, apps and MCP servers are under **Connectors**. A tool must be published before a published agent can use it.

## Connect a calendar

Agents can check availability, offer open times, and book, move and cancel appointments on Google Calendar, Outlook Calendar and Calendly. Each connected account is its own connector, so you can connect several accounts of the same service, for example one calendar per location or per person.

1. Under **Build**, open **Connectors & tools**, then **Connectors**. Select **Add connector**, then the calendar service.
2. Give the connector a name, such as **Front desk** or **Dr. Ahmed**, and continue to the service’s sign-in. Caplo uses the account’s main calendar.
3. On the connector’s page, set **Working hours** (days, hours and time zone). Agents only offer times inside them, and changes apply straight away.
4. For Google and Outlook, set **Booking settings**: the appointment name and length, where it happens (online with a Google Meet or Microsoft Teams link, in person at an address, or not set), the minimum notice, how far ahead customers can book, and the gap kept between appointments. For Calendly, choose the **Appointment type**; Calendly’s own settings for it decide length, location, notice and gaps.
5. Under **What agents can do**, turn each ability on or off: **Check availability**, **Suggest open times**, **Book appointments**, **Look up appointments**, **Look up appointment details**, **Move appointments** and **Cancel appointments**. The customer confirms every booking, move and cancellation before it is made, and gets a calendar invitation or Calendly confirmation by email.
6. Open the agent, go to the **Abilities** step, select **Add** under **Connectors**, choose the connector, then save and publish the agent. See [Attach tools](#attach-tools).

Agents only look up, move or cancel appointments they booked, and only for the customer who booked them: in the same conversation, or later from the same WhatsApp number, Messenger or Instagram account, email address, phone number or signed-in website account. A website visitor who isn’t signed in can change a booking only in the conversation where they made it, or with the links in their confirmation email. Agents never see or change other events on the calendar.

A published agent keeps the abilities it was published with. When you turn one on or off, **Agents using this** on the connector’s page lists the agents to publish again. Booking settings and working hours apply straight away, without publishing. **Disconnect**, in the page’s menu, removes the connector’s tools from every agent and disconnects the account from Caplo.

## Attach tools

**Console**

1. Open the agent and select the **Abilities** step.
2. For your own tool packages, select **Add** under **Tools**. Check single tools, or check **All tools in** the package to include tools added to it later. Select **Done**.
3. For a calendar, customer updates, an app or an MCP server, select **Add** under **Connectors** and choose it. If it serves several branches, say [which ones this agent is for](#choose-which-branches-an-agent-serves). Its tools appear with a switch each: turn off the ones the agent does not need.
4. Select **Details** on a tool to see what it does, whether it can change data and whether the customer confirms first. **Technical details** holds its name and schemas.
5. Select **Save draft**.

A tool that has no usable published version yet cannot be added, and the list says why, for example that its build has not finished.

**Connectors** shows how many tools the agent uses, such as “Uses 12 of 32 tools”. A connector that offers more tools than the agent has room for is added with all of them off, so you turn on the ones it needs.

**CLI**

List the tools under `tools` in the agent file, then push it:

```plaintext
tools:
  - order-desk/lookup_order
  - order-desk/track_shipment
  - helpdesk/create_ticket
```

Then run `caplo push` in a project, or `caplo agent push -f <file>` for a single agent file.

## Tool names in agent YAML

| Form                                    | Meaning                                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------------------------ |
| `<package>/<tool>`                      | One tool of a tool package in your project (`tools/<package>/caplo.yaml`).                 |
| `<package>`                             | Every tool of that project package, including tools added in later versions.               |
| `<server>/<tool>`                       | One published tool of a workspace remote MCP server or connector, by its name.             |
| `<package ID>/<tool>` or `<package ID>` | A workspace tool package by its ID. This is the form the console’s **Export YAML** writes. |

Inside a project, a name that is not a project package is looked up as a remote MCP server or connector when you run `caplo diff`, `caplo push` or `caplo publish`. Outside a project, names refer to remote MCP servers and connectors, and packages are named by ID. Tool names are lowercase letters, digits and underscores, starting with a letter. An agent can use at most 32 tools in all; a whole package counts as every tool in it.

## Choose which branches an agent serves

One connection can serve a business with several branches. When a connected app offers a choice such as a branch, adding it to an agent asks “Which branch is this agent for?”, in that app’s own word:

* **Every branch**: the agent asks which one the customer means.
* **Only the ones I choose**: check one or more. With one branch, the agent never asks. An agent can be kept to at most 50.

So one agent can serve all your branches, or each branch can have an agent and a phone number of its own, on the same connection. To change the choice later, select **Change** beside it under **Connectors** on the **Abilities** step, then save and publish the agent.

A connector whose app offers only one branch does not ask. If the app later stops offering a branch you chose, the agent cannot help there, and you must change the choice before you can publish a new version.

## Search the web

An agent on a Claude model can search the web when a question needs current or outside information. It is off until you turn it on.

**Console**

1. Open the agent, select the **Abilities** step and turn on **Search the web** under **Web search**.
2. Set **Most searches per reply**, from 1 to 10. The default is 3.
3. Under **Websites**, choose **Any website**, **Only these websites** or **Any website except these**. For the last two, enter one domain per line, such as `example.com` or `docs.example.com/help`, up to 20.
4. Select **Save draft**, then publish the agent.

**CLI**

Add `webSearch` to the agent file. Use `allowedDomains` or `blockedDomains`, not both:

```plaintext
webSearch:
  maxUses: 3
  allowedDomains:
    - example.com
```

In text replies, the agent lists the pages it used. Each search is charged. Searches run at the model provider, so a tool package’s list of allowed hosts does not apply to them; use **Websites** to limit where the agent looks.

Prices, policies and other facts about your own business belong in a [knowledge base](/agents/knowledge/), where you control what the agent reads.

## How releases pin tool versions

The draft names packages and tools; it does not name versions. When you publish the agent, Caplo resolves each package to its latest published version and freezes that version into the release, together with each tool’s schema and its read or write effect. A release keeps running the tool versions it was published with, even after the package publishes again. If a pinned tool version is revoked, the release can no longer run it; publish a new release that pins a usable version.

To move an agent to newer tool versions, publish a new release:

* `caplo agent publish <agent>` publishes again when the agent’s packages have newer versions, even if the draft has not changed.
* `caplo publish` in a project publishes changed packages first, then republishes every agent that uses them.
* In the console, **Publish** needs a saved change to the draft. The publish dialog lists each tool with the exact version and behavior the new version will pin.

Selecting a whole package picks up tools the package adds in later versions at your next publish. Selecting single tools keeps the agent to exactly those tools.

Note

Tools that write (create an order, cancel a booking) ask the customer to confirm before they run, unless the tool is set to run without confirmation. Testing an agent in the console or with `caplo agent chat` runs tools against their real connections. See [Test an agent](/agents/testing/).

## Conversation actions

**Tools** on the **Abilities** step also holds the agent’s conversation actions, **Transfer to a human** and **End call**. See [Handoff and end actions](/agents/handoff-and-end-actions/).

## Next steps

* [Connect an app from the directory](/tools/app-directory/).
* [Write a tool package](/tools/first-tool/).
* [Add eval cases](/agents/evals/) that check the agent calls the right tool (`tool` in a case).
