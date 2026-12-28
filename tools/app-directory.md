# Connect an app from the directory

> Connect Stripe, HubSpot, Cal.com, Notion, Google Maps and other apps to your workspace, choose which of their tools agents may use, and add them to an agent.

The app directory lists apps your business may already use. Connect one, choose what agents may do with it, and add it to an agent. You write no code. Each app’s own company runs the connection, and Caplo calls it with the sign-in or key you give.

To connect an app you need the **Owner**, **Admin** or **Developer** role in the workspace, and an account with the app that is allowed to connect others to it. An Owner, Admin or **Builder** then adds the connected app to an agent, and an Owner or Admin publishes the agent.

## Apps in the directory

| App                   | Category              | What agents can do with it                                                                      | What you sign in with                                                                                         |
| --------------------- | --------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Stripe**            | Payments              | Create payment links and invoices, look up payments and issue refunds                           | Your Stripe account. Stripe ends each sign-in after 14 days, so [sign in again](#keep-an-app-connected) then. |
| **PayPal**            | Payments              | Create invoices, look up orders and check payments                                              | Your PayPal account.                                                                                          |
| **HubSpot**           | Customers and support | Find and update contacts, companies and deals                                                   | [Your own HubSpot app](#hubspot-and-asana).                                                                   |
| **Intercom**          | Customers and support | Search conversations and look up contacts                                                       | Your Intercom account, after [Intercom approves Caplo](#intercom).                                            |
| **Cal.com**           | Bookings              | Check availability and book, move or cancel bookings                                            | Your Cal.com account.                                                                                         |
| **ClinixAI**          | Bookings              | Find a hospital’s doctors and free times, and prepare bookings for its staff to approve         | A hospital administrator’s or doctor’s account. See [ClinixAI](#clinixai).                                    |
| **Caplo Restaurants** | Bookings              | Answer questions about the menu and opening hours, book tables and take orders at your branches | The restaurant owner’s account. See [Caplo Restaurants](#caplo-restaurants).                                  |
| **Wix**               | Stores and websites   | Manage your Wix site and business                                                               | Your Wix account.                                                                                             |
| **Sellonika**         | Stores and websites   | Look up orders, products and customers, and update orders                                       | Your Sellonika account. See [Sellonika](#sellonika).                                                          |
| **Airtable**          | Data and documents    | Read and update records in your bases                                                           | Your Airtable account.                                                                                        |
| **Notion**            | Data and documents    | Search, read and edit pages and databases                                                       | Your Notion account.                                                                                          |
| **Google Maps**       | Places                | Find places, routes and the weather                                                             | [A Google Maps API key](#google-maps).                                                                        |
| **Klaviyo**           | Marketing             | Look up profiles and lists, and check campaign results                                          | A Klaviyo account with the Owner, Admin or Manager role.                                                      |
| **monday.com**        | Team work             | Create items and update boards                                                                  | Your monday.com account, once [an admin approves Caplo](#mondaycom-and-atlassian).                            |
| **Atlassian**         | Team work             | Create Jira issues and search Confluence pages                                                  | Your Atlassian account, once [an admin allows Caplo](#mondaycom-and-atlassian).                               |
| **Asana**             | Team work             | Create tasks and check how projects are going                                                   | [Your own Asana app](#hubspot-and-asana).                                                                     |
| **Zapier**            | Automation            | Run actions in thousands of apps through your Zapier account                                    | Your Zapier account.                                                                                          |

Shopify and WooCommerce are not in the directory yet. For them, and for any other app you do not see, use one of the [other ways to connect](#connect-an-app-that-is-not-listed).

Calendars have their own connectors: see [Connect a calendar](/agents/tools/#connect-a-calendar) for Google Calendar, Outlook Calendar and Calendly.

## Connect an app

1. **Open the directory.** Under **Build**, open **Connectors & tools**, then **Connectors**, and select the **App directory** tab. Find the app with **Search apps** or **Category**.

2. **Start the connection.** Select **Connect** on the app. Caplo checks the app’s server first and saves nothing yet.

3. **Fill in the connection.** Read the note at the top: it names anything the app needs before you can sign in. Paste what it asks for, such as an API key; for most apps there is nothing to fill in. You can change the **Display name**, which your team sees, and the **Name**, which cannot change later. Then select the button that names the app, such as **Connect Stripe**.

4. **Sign in.** The app’s own page opens. Sign in there and allow Caplo. You come back to Caplo with **Review tools** open. An app that takes a key, such as Google Maps, has no sign-in page: select **Review tools** instead.

5. **Choose what agents may do.** Enable each tool agents may use. Check its **Effect**, **Read only** or **Changes data**. For a tool that changes data, keep **Confirmation** on **Customer confirms** unless it is safe to run without asking.

6. **Publish the tools.** Select the publish button, which says how many tools it publishes, such as **Publish 4 tools**.

Nothing reaches an agent until you add it to one.

One sign-in serves the whole workspace

Every agent that uses the app acts with the account you signed in with, whoever is writing to the agent. A tool that lists all orders, contacts or payments can show them to anyone who asks. For an agent that talks to customers, enable only tools that are safe for any customer to use.

## Add it to an agent

1. Open the agent and select the **Abilities** step.

2. Under **Connectors**, select **Add** and choose the app. If the app has several branches, choose [which ones this agent is for](/agents/tools/#choose-which-branches-an-agent-serves).

3. Turn off the tools this agent does not need. An agent can use at most 32 tools in all.

4. Select **Save draft**, [try the agent](/agents/testing/), then [publish it](/agents/publishing/) and update its channels to the new version.

## Link straight to an app

A link opens the console with one app ready to connect. Add the app’s ID after `app=`:

```plaintext
https://app.caplo.si/connectors?app=stripe
```

If the workspace already has the app, the link opens that connection. Someone who has no account yet can sign up first, and the app opens afterwards.

The IDs are `stripe`, `paypal`, `hubspot`, `intercom`, `cal-com`, `clinixai`, `caplo-restaurants`, `wix`, `sellonika`, `airtable`, `notion`, `google-maps`, `klaviyo`, `monday`, `atlassian`, `asana` and `zapier`.

## What some apps need first

The form in Caplo shows a **Redirect URI**, the address the app sends you back to after you sign in. Several apps ask for it.

### HubSpot and Asana

HubSpot and Asana need an app of your own, whose client ID and secret you paste in Caplo.

* **HubSpot:** go to **Development**, then **MCP Connectors**, and create an MCP connector with Caplo’s redirect URI as its **Redirect URL**. See [HubSpot’s guide](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/create-a-custom-mcp-connector).
* **Asana:** in Asana’s developer console, create an app of the type **MCP app**, add Caplo’s redirect URI, and choose your workspace under **Manage distribution**. See [Asana’s guide](https://developers.asana.com/docs/integrating-with-asanas-mcp-server).

### Intercom

Intercom accepts a sign-in only from a redirect URI it has approved. Ask Intercom’s support to allow Caplo’s redirect URI for your workspace before you connect.

The directory’s connection is for Intercom workspaces hosted in the US. For one hosted in Europe, add `https://mcp.eu.intercom.com/mcp` as a [custom connection](/tools/remote-mcp/).

### monday.com and Atlassian

* **monday.com:** an account admin must approve Caplo, on the sign-in screen or later under **Administration**, **Connectors**, **Dynamic Connectors**.
* **Atlassian:** an organization admin first adds the domain of Caplo’s redirect URI to the domains of the Atlassian MCP server in Atlassian Administration.

### Google Maps

In Google Cloud, turn on billing and the Maps Experience agent tools API for the key’s project. If the key has API restrictions, allow that API on it. Google checks the key only when a tool runs, so a wrong key is not reported when you save. [Test the agent](/agents/testing/) with a question about a place.

### Sellonika

Your store needs Sellonika’s Growth plan or above. When you sign in, choose the store and what Caplo may do in it.

For an agent that talks to your customers, enable `orders.check_for_customer`, which tells people only about their own order. Tools such as `orders.list` show every order.

### ClinixAI

A hospital administrator signs in and chooses what Caplo may do. A doctor can connect too, for their own times and visits, and for bookings at a clinic they own. Every change an agent prepares waits until the clinic’s staff approve it in ClinixAI. ClinixAI ends each sign-in after 30 days; [sign in again](#keep-an-app-connected) then.

### Caplo Restaurants

The restaurant’s owner signs in, chooses the restaurant and keeps **All branches**. One connection then serves every branch: you choose the branch for each agent when you add the app to it. Another restaurant needs a connection of its own.

## Keep an app connected

A connected app shows **Manage** in the directory, and is listed under **Your connectors** with its status and the agents that use it. Open it to see its tools, check it with **Check now**, or change it.

| The app shows                                | What to do                                                                                                                             |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Needs action**, sign in again              | The sign-in has ended. Select **Sign in**.                                                                                             |
| **Needs action**, the server refused the key | Select **Replace key** and paste a new one.                                                                                            |
| **Needs action**, tools not published        | Select **Review tools**, enable the ones agents may use, and publish them.                                                             |
| **Needs action**, review changed tools       | The app changed a tool agents use. Select **Review tools**, check it and publish again. Agents cannot use the changed tool until then. |

See [Statuses](/tools/remote-mcp/#statuses) for the others. While a sign-in has ended, agents cannot use the app’s tools.

To connect a second account of the same app, open the connection, open its menu and select the option for another account, such as **Connect another Stripe account**. **Remove**, in the same menu, deletes the saved sign-in and takes the app’s tools away from every agent that uses them.

## Connect an app that is not listed

* **The app has an MCP server.** Many vendors run one; look for “MCP” in their documentation. Select **Add connector**, then **Custom connection (MCP)**, or **Add server** at the bottom of the directory. See [Connect a remote MCP server](/tools/remote-mcp/).
* **Zapier can reach it.** Connect Zapier from the directory and use the app through your Zapier account.
* **The app has an API.** A developer can wrap it as a tool package. See [Build your first tool](/tools/first-tool/).

## Related

* [Give an agent tools](/agents/tools/)
* [Connect a remote MCP server](/tools/remote-mcp/)
* [Send customer updates](/agents/notifications/)
* [Workspaces and roles](/concepts/workspaces-and-roles/)
