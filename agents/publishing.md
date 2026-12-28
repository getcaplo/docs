# Publish an agent

> Publish an agent's draft as an immutable release, choose the version, revoke releases, and deploy or roll back the release a channel serves.

Editing an agent changes only its draft. Customers talk to a **release**: an immutable snapshot of a draft that a channel serves. The console calls it a **version**; the CLI and the API call it a release. Publishing creates one; deploying points a channel at it. The two are separate steps, so you can publish, test what you published, and then deploy it. For the model behind this, see [Agents and releases](/concepts/agents-and-releases/).

Publishing needs an Owner or Admin, or an API key with the `agents:publish` and `agents:write` scopes (plus `tools:publish` and `tools:write` when a project has tool packages, and `channels:write` to deploy). See [CI/CD](/cli/ci-cd/).

## Publish a release

**Console**

1. Save your edits with **Save draft**, then open the agent’s **Publish** step. **Ready to publish?** checks the saved draft and lists what stops it, each with a button that takes you to the fix.
2. Select **Publish**. The dialog compares the draft with the latest version and shows each tool with the exact version and behavior it will pin.
3. Write a **Version note** that says what changed (required, up to 400 characters).
4. Check the **Version number**. Caplo suggests one from what changed; choose another if it does not fit. A first version is always v1.0.0, so the dialog does not ask.
5. Under **Saved test cases**, select **Run tests** and wait for the cases to pass. For an agent with fast routing, the **Fast routing** section lists what it still needs.
6. Select the button that names the version, such as **Publish v1.1.0**.

When **Publish** is unavailable, point at it to see why, for example that you have unsaved edits, that nothing changed since the latest version, or that YAML edits are not applied yet.

**CLI**

Publish one agent’s saved draft:

```plaintext
caplo agent push -f support.yaml
caplo agent publish "Support Desk"
```

Or publish a whole project, packages and agents together:

```plaintext
caplo publish --dry-run
caplo publish
```

Both pin tool versions, check readiness, run the eval cases, show what will change, and ask before publishing; `--yes` skips the question. `caplo publish` publishes tool packages first, then child agents, then their parents, and on a project’s first publish to a workspace it always needs `--yes`. A CLI release gets the note “Published with the caplo CLI”.

`caplo agent publish` needs the agent’s sub-agents to have releases already. `caplo publish` releases a project’s agents in the right order for you. See [The CLI workflow](/cli/workflow/).

The first release is `1.0.0`. The console lists an agent’s releases under **Published versions** on the **Publish** step, with the note, the date and the channels that use each one. **View** opens a version with its configuration, tools and sub-agents, and compares it with the draft. In the CLI, use `caplo agent release list "Support Desk"`; `caplo agent release get "Support Desk" 1.2.0` shows one release with its manifest and graph digests, tools, sub-agent releases and the eval gate it was published under. Add `--manifest` to print the exact manifest that channels run, or `-o json` for the whole release.

## Version numbers

Each release has a semantic version. The console and the CLI suggest the next one from what changed since the latest release:

| Size of the change | In the console’s **Version number** | Suggested when                                                                                                      |
| ------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Major              | works differently                   | The first release; any change to sub-agents; a changed provider or model; a removed tool, action or knowledge base. |
| Minor              | can do something new                | An added tool, action or knowledge base.                                                                            |
| Patch              | small fixes                         | Anything else, such as instructions, greeting, consistency, limits or web search.                                   |

Choose another in the publish dialog, or with `caplo agent publish "Support Desk" --bump minor`. The version is a label for people; channels and parents pin a release, not a version range.

## What a release pins

A release freezes everything the agent needs to behave the same way every time:

* The whole configuration: instructions, greeting, model and its settings, voice, actions, web search, routing, suggested replies and ratings.
* The limits and platform text, with each field you left out filled with the platform default of the day.
* Each tool package, connector and app at its latest published version, with each tool’s schema and read or write effect. See [Give an agent tools](/agents/tools/#how-releases-pin-tool-versions).
* Which knowledge bases the agent uses. Their names, descriptions and files are not pinned; see [Knowledge and agent releases](/agents/knowledge/#knowledge-and-agent-releases).
* Each sub-agent at an exact release. See [Release pinning](/agents/sub-agents-and-routing/#release-pinning).

A release does not pin eval cases. When only the cases change, `caplo publish` runs them against the released draft and keeps the release.

To pick up newer tool package versions without other changes, run `caplo agent publish` or `caplo publish`: they save a new draft revision and publish it. A new child release needs a draft change to publish.

## Deploy a release to channels

Publishing does not change what channels serve. Each channel keeps its release until you deploy another.

**Console**

On the agent’s **Publish** step, **Channels** lists each channel with the version it uses. A channel on an older version offers **Update to** the newer one: select it, then confirm on the channel’s page. **Change agent or version** opens the channel’s settings to pick any version. See [Channels](/channels/).

**CLI**

```plaintext
caplo channel deploy Website
caplo channel deploy whatsapp/Support --agent "Support Desk@1.2.0"
```

Without `--agent`, each channel moves to its agent’s newest release that is not revoked. `--agent` names the agent and, after `@`, a version or release number. A channel is named by ID, name, or `<kind>/<name>`. Every other channel setting stays as it is. The command asks first; `--yes` skips the question.

In a project, an [environment](/cli/environments/) can list `channels` that `caplo publish` deploys after it publishes.

A deploy affects new conversations only. Conversations already open keep the release they started with, so a customer never sees the agent change mid-conversation.

## Roll back

In the console, open the channel, select **Change version** and choose the earlier version.

With the CLI, return channels to the release before the one they serve:

```plaintext
caplo channel rollback Website
```

It points each channel at its agent’s newest release that is older than the current one and not revoked, served exactly as it was published. To move forward again, deploy or publish a newer release. Rolling back does not change the agent’s draft.

## Revoke a release

Revoking marks a release as unusable, for example one that gives wrong refund advice. You revoke with the CLI:

```plaintext
caplo agent release revoke "Support Desk" 1.2.0 --reason "wrong refund policy"
```

`--reason` is required, and the command asks first.

Revoking cannot be undone

Channels that serve a revoked release and parent agents that pin it can no longer run it. Deploy or roll back those channels, and publish those parents with another release, before you revoke. Links at `release: latest`, `caplo channel deploy` and `caplo channel rollback` skip revoked releases.

## See also

* [Write and run evals](/agents/evals/) for the publication gate.
* [CI/CD](/cli/ci-cd/) to publish from a pipeline.
