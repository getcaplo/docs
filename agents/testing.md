# Test an agent

> Chat with a draft or a published version with Try it in the console or with caplo agent chat, decide tool writes, and manage your test sessions.

Test an agent by talking to it before customers do. A test runs in a private conversation that no channel serves, against either the current draft or a published release. Tests are for exploring; [eval cases](/agents/evals/) are the repeatable checks that gate publishing.

Tests use real tools

A test is not a sandbox. The agent’s tools call their real connections, can read your systems and can change business data. Tools set to run without confirmation act on their own. Use test accounts and test data in the systems your tools reach.

## Test in the console

Select **Try it** at the top of the agent editor to open a chat beside your settings, or open the **Test** step, where the same chat is part of the page.

1. Once the agent is published, choose what to test in the list above the chat: **Test your edits** (your edits, saved or not) or a published version, such as **Test published v1.2.0**.
2. Read the notice and select **Turn on live test**. This confirms that tools run for real.
3. Type a message, or select **Start voice** to talk to the agent with your microphone. **End call** stops a voice test.
4. When the agent proposes a write, such as creating a return, the chat shows the request with its details. Confirm or cancel it there, as a customer would.
5. After you change the draft, select **Turn on live test** again, then **Apply changes** to start a new chat with your edits. **Start new chat** starts over at any time.

**Expand** opens a larger view with the chat and **Monitor** side by side. **Monitor** shows the steps of each turn as the agent works, with filters for **Agent**, **Step** and **Errors only**. **Agent progress and diagnostics** lists the sub-agents and tools the chat used, with statuses and error codes only. You need a role that can edit the agent (Owner, Admin or Builder) to test it.

A live test follows the confirmation rules of the agent’s tools, and the agent may treat a plain “yes” typed in the chat as confirmation of a write it asked about. Use the buttons when you want an explicit decision.

### See a reply on every channel

**Reply on every channel**, below the chat, shows how one of the chat’s agent replies looks on each channel, rendered by the same code that delivers replies. Nothing is sent or stored.

1. Chat with the agent until it gives the reply you want to check.
2. Open **Reply on every channel**. If the chat has several replies, choose one, then select **Show on every channel**.
3. Switch between the **Website**, **WhatsApp**, **Messenger**, **Instagram** and **Email** tabs. After the agent answers again, choose the new reply and select **Show on every channel** again.

Each tab shows the reply’s text with its suggested replies and tool results as that channel shows them: the website as the widget draws it, the messaging channels as the messages the customer receives, and email as its HTML and plain text. A message the provider would refuse is marked **Refused by the provider; delivery would block this message**. An email too long for the providers to accept shows a notice that it could not be queued. A preview never makes a voice note: WhatsApp shows the parts a reply goes as without one, and email shows the reply without the sender’s signature.

## Test with the CLI

`caplo agent chat` starts a private test conversation with the agent’s saved draft and reads one message per line:

```plaintext
caplo agent push -f support.yaml
caplo agent chat "Support Desk"
```

It tests the draft as last saved, so push or save your edits first. To test a release instead:

```plaintext
caplo agent chat "Support Desk" --release 2.1.0
```

`--release` takes a version or a release number. Each reply is printed after one line per sub-agent call (its mode and status) and per tool call (its effect and status) that the turn made, so you can see how the agent reached its answer.

### Confirm or cancel writes

When the agent proposes a write, the chat prints the request for review. Answer it with a command on its own line:

| Input                          | Effect                                                              |
| ------------------------------ | ------------------------------------------------------------------- |
| `/confirm`                     | Approves the write shown last, as the widget’s confirm button does. |
| `/cancel`                      | Declines it.                                                        |
| `/exit` or `/quit` (or Ctrl-D) | Ends the chat and closes the test session.                          |

Some writes can only be declined here: one that has no review in the CLI, or one waiting for the customer to sign in. If the write changes before you answer, the current one is shown and you answer again.

You can script a test by piping input:

```plaintext
printf 'Return the boots from order 1042\n/confirm\n' | caplo agent chat "Support Desk"
```

The command exits with status 1 if a message or decision could not be sent, and, when it is not run in a terminal, with status 3 if a turn failed. See [Exit codes](/reference/cli/#exit-codes).

## Test sessions

Each test chat holds a test session, and a workspace has limited test capacity. A chat closes its session when it ends. If a chat stops abruptly or capacity runs out, `caplo agent chat` reports that no test session is free. List and close your open sessions:

```plaintext
caplo agent sessions list
caplo agent sessions close 4d2f8b1e-6c3a-4f7e-9d05-1a2b3c4d5e6f
```

`caplo agent sessions list` shows each of your open sessions across agents with its agent, last activity and how long it may keep running. You can list and close only your own sessions.

## What to test

* The greeting and a few typical questions.
* A question the agent should not answer, and one it cannot answer, to check it says so.
* Each tool: a lookup that succeeds, one that finds nothing, and a write you confirm and one you cancel.
* Each sub-agent, with a message that should route to it and one that should not.
* A request for a person, if the agent can [hand off](/agents/handoff-and-end-actions/). A test has no handoff destination, so the agent should say that no one can take over here; test the transfer itself on a channel, as in [Test actions](/agents/handoff-and-end-actions/#test-actions).

Turn what you learn into [eval cases](/agents/evals/), then [publish](/agents/publishing/).
