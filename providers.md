# Models and providers

> Choose which language model and speech providers your agents can use, and whether each one runs on Caplo's account or your own key.

Agents call two kinds of providers: language model providers, which write replies and decide which tools to call, and speech providers, which turn caller audio into text and replies into speech. For each provider your workspace chooses whether it is on, and if so, whose account pays for its calls.

## Providers

| Kind            | Provider   | Used for                                                                                             |
| --------------- | ---------- | ---------------------------------------------------------------------------------------------------- |
| Language models | Anthropic  | Agent replies and tool use.                                                                          |
| Language models | OpenAI     | Agent replies and tool use, realtime voice models, and [Fast decisions](/providers/fast-decisions/). |
| Speech          | Deepgram   | Speech recognition on voice calls.                                                                   |
| Speech          | ElevenLabs | Voices that speak the agent’s replies.                                                               |

The **Language models** list also shows Google, labelled **Realtime voice (Gemini Live) only**. Caplo does not route agent chat to Google models, so turn Google on only if an agent uses Gemini Live for realtime voice. See [Voice and speech](/providers/voice-and-speech/).

The models you can pick for an agent depend on which providers are on. See [Instructions and model](/agents/instructions-and-model/) and [Voice and speech](/providers/voice-and-speech/).

## Key source

Each provider has one of three settings, called its key source:

| Key source      | What happens                                                     | Who bills the provider usage |
| --------------- | ---------------------------------------------------------------- | ---------------------------- |
| **Off**         | Agents can’t use this provider’s models.                         | Nobody.                      |
| **Caplo’s key** | Calls run on Caplo’s provider account. You need no key.          | Caplo, on your Caplo bill.   |
| **Your key**    | Calls run on your own provider account, with an API key you add. | The provider, directly.      |

**Caplo’s key** is offered only for providers Caplo runs an account for. When it is not, the list shows **Caplo’s key (not offered yet)** and you cannot choose it. When your plan does not include your own keys, the list shows **Your key (not in your plan)**.

### Defaults

A new workspace starts with:

* **Anthropic**: **Caplo’s key**.
* **OpenAI** and **Google**: **Off**.
* **Deepgram** and **ElevenLabs**: **Caplo’s key**.

So agents on Anthropic models and voice calls with the default speech settings work without any keys. To use OpenAI models, turn OpenAI on with either key source.

## Change a provider’s key source

1. In the console, open **Settings** > **Model & voice keys**. The page has two cards: **Language models** and **Speech providers**.
2. In the list on the provider’s row, choose **Off**, **Caplo’s key** or **Your key**.
3. Select **Apply**, which appears once you change the choice. If you chose **Your key** and no key is saved yet, the button reads **Add key** and asks for the key first. See [Bring your own key](/providers/bring-your-own-key/).

The change applies to new calls straight away; you do not need to publish the agent again. When a provider is **Off**, calls to it are refused, so move agents that use its models to another provider first.

## Who can change providers

Owners, Admins and Developers can change key sources and manage keys. Other roles that can see integrations (for example Builders and Viewers) see the settings read-only.

## Billing effect

* Usage on **Caplo’s key** appears on your Caplo bill at the provider’s list price, with no markup on a plan.
* Usage on **Your key** is billed to you by the provider and adds no AI usage charge from Caplo. Caplo’s platform fees still apply. Your own keys need the Standard plan or higher.

See [How your bill works](/billing/how-billing-works/).

## Related

* [Bring your own key](/providers/bring-your-own-key/)
* [Fast decisions](/providers/fast-decisions/)
* [Voice and speech](/providers/voice-and-speech/)
