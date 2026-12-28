# Workspace settings

> Rename a workspace and set its time zone, find its ID and login link, set agent publication requirements, pause or resume the workspace, export its data, and close it.

Workspace-wide settings live under **Settings**. Every member can read **General**; Owners and Admins change it. **Workspace controls** is for the Owner only. Your own passkeys and notifications are on [Your account and notifications](/admin/your-account/).

## General

**Settings** > **General** has three panels.

![Workspace details in Settings, General](/_astro/settings-general.BlLkjf05_VLahS.webp)

**Workspace details**

| Field                  | Notes                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Workspace name**     | Up to 80 characters. Shown in the workspace menu and in invitation emails.                                                                                                                                                                                                                                            |
| **Workspace timezone** | One of UTC, America/New_York, America/Los_Angeles, Europe/London, Europe/Berlin, Asia/Karachi or Asia/Singapore. **Overview**, **Analytics**, **Activity** and the [audit log](/operate/audit-log/) count days in this time zone. Times show in each member’s own time zone, and billing periods and budgets use UTC. |

Select **Save changes** to apply them.

**Agent publication requirements** is described next.

**Workspace information**

* **Workspace ID**: the identifier that `CAPLO_WORKSPACE`, API keys and the SCIM endpoint use. `caplo workspace get` shows it too.
* **Workspace login link**: `https://app.caplo.si/login?workspace=<WORKSPACE_ID>`. Share it with your team to open this workspace’s login page directly, with its [SSO](/admin/sso-and-scim/) options. **Open workspace login** opens it.

## Agent publication requirements

These rules decide what eval results mean when anyone publishes an agent in the workspace. Owners and Admins can change them, and so can an API key with `agents:publish`.

| Setting                                                                 | What it does                                                                                                       | Default |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------- |
| **Require passing evals**                                               | On: an agent publishes only when every eval passes. Off: results are shown but do not block publishing.            | On      |
| **Passing test conversations each sub-agent needs before fast routing** | From 1 to 10. Fast routing sends a customer straight to a sub-agent once this many of its test conversations pass. | 2       |

Select **Save changes** to apply them.

* They apply to every agent in the workspace. There are no per-agent overrides.
* Versions already published keep the requirements they were published under.
* Platform checks, such as no business action during evals, apply even when **Require passing evals** is off.

For how the gate works, see [Publication requirements](/agents/evals/#publication-requirements) and [Evaluations](/concepts/evaluations/).

Caution

With **Require passing evals** off, a version can reach customers without proof that it behaves. Prefer fixing or removing a failing case.

## Pause a workspace

**Settings** > **Workspace controls** (under **Advanced**) holds the emergency switch, on the **Emergency controls** panel. Only the Owner can see it.

1. Select **Pause member and API access**.
2. Confirm **Pause workspace**.

While the workspace is paused:

* Caplo refuses every member and API key: editing, publishing and deploying agents and tools, reading conversations, and the like. API keys stop authenticating, and invitations cannot be accepted.
* The console shows only a **Workspace paused** page for this workspace, to every member.
* Channels keep serving customers. Pausing the workspace does not stop conversations; to stop an agent answering, pause its channels. See [Pause a channel](/channels/#pause-a-channel).

To resume, the Owner opens the workspace in the console and selects **Resume workspace** on the **Workspace paused** page. Other members see there that they should ask the Owner. Everything that was refused works again; nothing is deleted while paused.

Pausing and resuming are recorded in the [audit log](/operate/audit-log/).

This is not the same as a pause for billing, which stops production conversations and leaves the console open. See [Paused workspaces](/billing/change-or-cancel/#paused-workspaces).

## Export a workspace’s data

The console has no button that exports a whole workspace. Email [Caplo support](/resources/support/) and ask for an export. Exports leave out credentials and other secret values.

You can download some data yourself: a conversation’s transcript with **Download transcript** in [Conversations](/operate/conversations-inbox/), usage and charges as CSV in [Activity](/usage/usage-and-statements/#export), and agents and tool packages with the [CLI](/cli/projects/).

## Close a workspace

Closing a workspace erases its data. Only the Owner can close it, from **Settings** > **Workspace controls**, panel **Close the workspace**.

Closing forfeits the balance

Whatever is left in the workspace’s balance is lost when you close it, funds you added included. Spend it first, or ask [support](/resources/support/) about a refund before you select **Close workspace**: unused funds can be refunded within 14 days of adding them. See [Add funds](/billing/balance-and-payments/#add-funds).

1. If the workspace is paused, resume it first. A paused workspace cannot be closed.
2. Select **Close workspace**.
3. Type the workspace’s name and confirm **Close workspace**.

The workspace stops at once: only the Owner can enter it, API keys stop working, no new conversations start, running ones end within 15 minutes, and billing stops. Seven days later Caplo disconnects its channels and erases everything the workspace holds: agents, conversations and recordings, knowledge bases, tools and their secrets, channels and connected accounts, campaigns and contact lists, members, API keys and identity settings, and its usage analytics. Billing accounts (without payment details), invoices, receipts and the audit log are kept, as the law requires.

Until erasure starts, the console shows the Owner a **Workspace closing** page with the date. Select **Cancel closure** there; the workspace becomes active again with nothing erased. Once erasure starts it cannot be undone.

A workspace that billing has paused for 60 days is erased the same way. See [Change or cancel your plan](/billing/change-or-cancel/).

With the CLI, an Owner runs `caplo workspace close` and `caplo workspace cancel-close`. See the [CLI reference](/reference/cli/workspace/).

## Related

* [Manage members and roles](/admin/members-and-roles/)
* [Your account and notifications](/admin/your-account/)
* [Data retention and privacy](/operate/data-and-privacy/)
* [Workspaces and roles](/concepts/workspaces-and-roles/)
