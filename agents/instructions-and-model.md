# Set instructions and model

> Name an agent, write its instructions and greeting, and choose the model, consistency and longest reply it runs with.

Every agent starts with the same core: a name, instructions that define its behavior, a greeting, and the language model it runs on. These settings live in the agent’s draft. Nothing you change here reaches customers until you [publish the agent](/agents/publishing/) and point a channel at the new version.

## Create an agent and set its basics

**Console**

1. Open **Agents** under **Build** and select **Create agent**.
2. Enter an **Agent name**. Under **Start from**, choose a template (**Customer support**, **Front desk** or **Sales**) or **Blank**.
3. With a template, enter your **Business name**. The template fills in the description, instructions and greeting, and you can change all of it.
4. Select **Create agent**. The agent opens on **Basics**, the first of its four steps.
5. Under **Instructions**, write the **Agent instructions** and the **Greeting message**.
6. To change the model, open **Advanced settings**, then **Model**, and choose a **Model**. Adjust **Consistency** and **Longest reply** if you need to.
7. Select **Save draft**.

To start from an agent you already have, open its menu on the **Agents** page and select **Duplicate**. It copies the saved draft and its sub-agent links, not its versions, channels or test history.

You need a role that can build agents (Owner, Admin or Builder) to edit a draft. Only Owners and Admins can publish it.

**CLI**

Write a starter agent file, edit it, then save it as the agent’s draft:

```plaintext
caplo agent init -f support.yaml --name "Support Desk"
caplo agent validate -f support.yaml
caplo agent push -f support.yaml
```

`caplo agent push` creates the agent when the workspace has no agent with that name, and otherwise replaces its draft. The basics look like this in the file:

```plaintext
name: Support Desk
description: Answers order and returns questions.
instructions: |-
  You are the Northwind support agent.
  Answer questions about orders, delivery and returns.
  If you do not know something, say so instead of guessing.
greeting: Hi, how can I help with your order today?
model:
  provider: Anthropic
  name: claude-haiku-4-5-20251001
  temperature: 0.4
  responseLimit: 800
```

See [Agent YAML](/agents/agent-yaml/) for the whole file.

## Fields

| Console label          | YAML field                     | Required | Limits and default                                              |
| ---------------------- | ------------------------------ | -------- | --------------------------------------------------------------- |
| **Agent name**         | `name`                         | Yes      | Up to 80 characters. Unique in the workspace, ignoring case.    |
| **Description**        | `description`                  | No       | Up to 240 characters. What the agent helps with, for your team. |
| **Agent instructions** | `instructions`                 | Yes      | Plain text.                                                     |
| **Greeting message**   | `greeting`                     | Yes      | The first message of every new conversation on a channel.       |
| **Model**              | `model.provider`, `model.name` | Yes      | A provider and model from the workspace’s model list.           |
| **Consistency**        | `model.temperature`            | No       | A temperature from 0 to 1. Default 0.4.                         |
| **Longest reply**      | `model.responseLimit`          | No       | 64 to 128,000 tokens. Default 1,024.                            |

### Instructions

The instructions are the agent’s standing brief: its purpose, tone, what it may and may not do, and when to use its tools, knowledge and sub-agents. Keep them about behavior. Channel and voice settings belong to the channel, not here, so the same agent can serve several channels.

Caplo adds a short block of platform guidance and a reply style after your instructions on every turn, for example asking the agent to answer only from its instructions, the conversation and its tool results. You can replace or turn off those blocks in the agent’s [policy](/agents/policy-and-limits/). Caplo’s [platform rules](/agents/policy-and-limits/#platform-rules) follow them and are always on.

Practical tips:

* Name the tools and sub-agents the agent should use, and when. The model sees their descriptions, but a sentence in the instructions makes the choice reliable.
* Say what to do when the agent cannot answer: ask a question, say it does not know, or offer a person.
* Put facts that change often in a [knowledge base](/agents/knowledge/) or a [tool](/agents/tools/), not in the instructions, so you can update them without editing the agent.

### Greeting

The greeting opens every new conversation when the agent serves a channel and starts every test chat. A draft without one cannot be tested or published.

A template writes `[Business name]` where your own name goes. If it is still in the text, **Basics** asks for your **Business name**: enter it and select **Fill in**. The agent cannot be published until it is gone.

## Choose a model

The **Model** list, under **Advanced settings** on **Basics**, shows the models Caplo can run for this workspace, grouped by provider (Anthropic and OpenAI). Each model shows which key its calls use:

* **Caplo’s key**: Caplo’s provider account, charged to your workspace.
* **Your key**: your own provider key, set in **Settings** > **Model & voice keys**. See [Bring your own key](/providers/bring-your-own-key/).

A model whose provider is off shows **Turn on in Model & voice keys** and cannot be chosen. If the draft names a model the workspace is not offered, it shows **Not offered for this workspace yet**, and you must pick another model before you can test or publish.

In an agent file, `model.provider` is the provider’s display name (`Anthropic` or `OpenAI`) and `model.name` is the model’s ID, such as `claude-haiku-4-5-20251001`. The CLI does not list models. To find an ID, choose the model in the console and open **More actions** > **View as YAML**; the ID is `name` under `model`.

Changing the provider or model of a published agent suggests a major version when you publish, because answers can change in kind.

### Consistency and longest reply

**Consistency** is the model’s temperature: how varied replies are. Lower values give more consistent answers, which suits support and transactional agents; the default 0.4 is a good start.

**Longest reply** is the most tokens one reply may use. Each model also has a tested maximum output, and Caplo checks the limit against it when you test or publish, so a value above the model’s maximum is refused at that point rather than when you save.

## Thinking

Caplo runs every model with extended thinking turned off, so replies start sooner and cost less. A model that cannot turn thinking off, such as Claude Opus 5.5, runs at its lowest thinking setting, and so do OpenAI realtime voices. There is nothing to set.

Note

Voice settings (the language and voice an agent speaks with on calls) are set in the console, on **Basics** under **Advanced settings**, in **Speech to text**, **Text to speech**, **Realtime model** and **Call behaviour**. They are not part of the agent file. See [Voice and speech](/providers/voice-and-speech/).

## Next steps

* [Add knowledge](/agents/knowledge/) and [tools](/agents/tools/) to the agent.
* [Change the agent’s limits](/agents/policy-and-limits/) if the defaults do not fit.
* [Test the agent](/agents/testing/) before you publish it.
