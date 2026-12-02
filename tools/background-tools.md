# Run slow tools in the background

> Mark a slow read tool async so the agent answers at once, the customer keeps chatting, and the result arrives as a message when it is ready.

Some lookups take longer than a customer should wait for a reply: an insurance eligibility check, a warranty decision from a manufacturer, a report built on request. Mark such a read tool `async` and give it up to 120 seconds:

```plaintext
tools:
  - name: check_warranty_claim
    effect: read
    timeoutSeconds: 90
    async: true
```

For a function package, put `async: true` beside `effect` and `timeoutSeconds`.

## What the customer sees

1. The customer asks something the tool answers. The agent calls it, and Caplo starts the tool and tells the agent it is running.
2. The agent replies at once, for example that it is checking with the manufacturer and will reply in the chat. The customer can keep writing, and the agent answers as usual. In the website widget, the reply carries a small card with the tool’s progress label and a running timer, which turns to done, failed or timed out when the call ends.
3. When the tool finishes, the agent gets its result and tells the customer in a new message. If the customer writes before then, the agent gets the result with that message instead.

If the tool fails or runs out of time, the agent is told so and can offer to try again. Write your agent’s instructions so it says it is checking and does not guess the result.

## Where it runs in the background

Calls run in the background in production conversations on the website widget, WhatsApp, Messenger and Instagram. Everywhere else the same tool runs while the agent waits, within that turn’s time: phone and voice calls, email, agent tests in the console and evaluations. Keep the tool useful within a chat turn too, or let it fail quickly there.

## Rules

* Only read tools can be async. A tool that acts for a verified customer (`subject`), asks the customer for input (`elicitation`) or returns files cannot be async.
* `timeoutSeconds` may be up to 120 for an async tool; other tools stay at 30.
* A conversation runs up to three background calls at once; a workspace runs up to four at a time on each tool host.
* The result is not shown as a card; the agent tells the customer in its own words.
* A result is dropped when a person takes over the conversation, or when a different customer signs in.
