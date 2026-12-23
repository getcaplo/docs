# Build with an MCP client

> Connect Claude Code or another MCP client to Caplo, sign in as yourself, and build, test and publish agents from the client.

Caplo serves its building tools over the [Model Context Protocol](https://modelcontextprotocol.io) at `https://mcp.caplo.si/mcp`. An MCP client such as Claude Code can then create agents, write tool packages, chat with a draft, run evals, publish releases and deploy them to channels, acting as you in one workspace.

The client signs in as you and can do exactly what your [role](/concepts/workspaces-and-roles/) allows in the console, no more.

## Before you start

* A Caplo account and membership of the workspace you want to work in.
* The workspace’s ID: **Workspace ID** under **Settings** > **General** ([Workspace settings](/admin/workspace-settings/#general)), or `caplo workspace list` ([Choose a workspace](/cli/workspaces/)).
* An MCP client that speaks Streamable HTTP, signs in with OAuth (dynamic client registration and a browser sign-in) and can send a custom header. Claude Code does all three.

## Connect Claude Code

1. Add Caplo as an HTTP server, with your workspace ID in the `X-Caplo-Workspace-Id` header:

   ```plaintext
   claude mcp add --transport http caplo https://mcp.caplo.si/mcp \
     --header "X-Caplo-Workspace-Id: 3f1c2a9e-0000-4000-8000-000000000000"
   ```

2. Start Claude Code, run `/mcp`, choose **caplo** and **Authenticate**.

3. Your browser opens the Caplo sign-in. Sign in as you do in the console, then approve the client’s request to **Build and configure agents in your Caplo workspaces**.

4. Back in Claude Code, `/mcp` shows **caplo** as connected with its tools.

Ask for what you want in plain words, for example: “Create an agent that books appointments for a dental clinic, test it with three questions and publish it if the answers are right.”

One workspace per connection

A connection works in the workspace its header names. To work in another workspace, add a second server with its own name and that workspace’s ID, for example `caplo-staging`.

## What the tools cover

Tool names start with the area they belong to, such as `registry__create_agent`.

| Area           | What you can do                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `registry`     | Create agents and change their drafts (instructions, model, tools, knowledge, sub-agents, voice), check readiness, pin tool versions, list models and voices, publish, revoke, archive and delete.                                                                                                                                                                                                    |
| `tests`        | Chat privately with a draft or a release, answer its confirmations, read the conversation and close it. See [Test an agent](/agents/testing/).                                                                                                                                                                                                                                                        |
| `evals`        | Write eval cases and run them against a draft or release. See [Evals](/agents/evals/).                                                                                                                                                                                                                                                                                                                |
| `tools`        | Create tool packages, read and write their source, resolve dependencies, build, test and publish versions; add and publish remote MCP servers; create connectors from accounts you have connected; bind secrets by name.                                                                                                                                                                              |
| `knowledge`    | Create knowledge bases, add or replace text, Markdown and HTML files, publish them and search.                                                                                                                                                                                                                                                                                                        |
| `channels`     | Create and change website, messaging, phone and email channels from accounts you have connected, deploy releases, set handoff, pause and resume; create, publish and apply widget designs and get the website embed code.                                                                                                                                                                             |
| `integrations` | See connected channel accounts and connector accounts; set calendar working hours and booking rules; manage customer notification rules and email templates; write WhatsApp templates as drafts, submit them for Meta review and give a template made in WhatsApp Manager its use; read and change the calls list; and, in workspaces with robot calls, manage call automations and read their calls. |
| `campaigns`    | In workspaces with Campaigns: create lists and add people, review and commit imports, set sending rules, create campaigns, count their audience and estimate their cost, run the checks, schedule, start, pause, resume and stop them, and read their results, people and activity. Phone numbers are always masked.                                                                                  |
| `insights`     | Read conversations, their transcripts and what an agent did in one reply; conversation statistics and the Analytics page’s figures; usage and charges.                                                                                                                                                                                                                                                |
| `billing`      | Read your plan (including campaign calls at once), balance, holds, spend limits and balance activity, the plans on offer, model and speech prices, receipts, statements and invoices; read and set your US Do Not Call Registry subscription.                                                                                                                                                         |

Every tool tells the client whether it only reads, changes something, or is destructive or outward-facing (publishing, deleting, deploying, turning an automation on). Claude Code asks you before it runs a tool unless you allow it.

## What stays in the console

Some work needs you in the console:

* Signing in to providers: Meta, Outlook and Gmail mailboxes, calendars, Twilio and Telnyx, and OAuth for remote MCP servers.
* Secret values: tool secrets, provider keys and event source secrets are never shown to or set by the client. The client sees secret names and can bind them.
* Buying Caplo numbers, plans and billing, members, API keys, SSO and other workspace settings.
* Uploading files other than text: knowledge PDF and Word documents, widget images.
* Robot call event sources, test calls and the workspace’s call limits.
* Campaign files: importing contacts, importing Do Not Call files and downloading people or invalid rows as CSV. Full phone numbers, deleting a template Meta accepted, and buying extra campaign calls.

## Good to know

* **API keys do not work here.** The MCP endpoint accepts only your own sign-in. Use [API keys](/admin/api-keys/) with the `caplo` CLI for automation.
* **SSO workspaces.** If your workspace requires single sign-on, sign in through it; a password sign-in is refused there, as in the console.
* **Revisions.** Tools that change something take the revision you last read. If someone else changed it since, the tool refuses with the current revision, and the client reads again before retrying.
* **Removing access.** Run `claude mcp remove caplo` to stop using it. The client’s sign-in ends when your Caplo session does.
