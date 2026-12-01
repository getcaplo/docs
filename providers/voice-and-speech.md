# Voice and speech

> How agents hear and speak on voice calls, where to choose speech recognition, voices and realtime models, and what affects the cost of a call.

On a voice call, whether by phone or in the website widget, an agent needs to turn the caller’s speech into text and its own replies into speech. Caplo does this with speech providers and, optionally, a realtime voice model.

## How a voice reply is made

**Speech pipeline** (always used):

1. **Speech recognition** transcribes the caller.
2. The agent’s language model writes the reply, the same way it does in chat.
3. A **voice model** speaks the reply in the chosen voice.

**Realtime model** (optional): a realtime voice model writes and speaks each reply itself, so replies start sooner. Speech recognition still transcribes the caller, and the pipeline’s voice still speaks the greeting and the fixed lines such as the transfer and silence messages.

## Providers

![Speech providers on the Service providers page](/_astro/speech-providers.OARBIWDb_z8t8k.webp)

* Speech recognition and voice models come from **Deepgram** and **ElevenLabs**, set under **Speech providers**.
* Realtime models belong to a language model provider (OpenAI for OpenAI Realtime, Google for Gemini Live) and use its **Language models** key source.

Both are in the console under **Integrations** then **Service providers**. Speech providers are **Caplo Managed** by default, so voice works without your own keys. See [Models and providers](/providers/).

## Where to choose them

Voice settings belong to the agent, so every channel serving a release uses the same ones. Open the agent’s configuration, then **Advanced settings**. Voice is split over four tabs: **Speech to text**, **Text to speech**, **Realtime model** and **Call behaviour**. There is no mode switch. Speech recognition always runs, the voice always speaks the greeting and fixed lines, and a realtime model is an optional add-on for replies.

**Call language** sits at the top of the three speech tabs and is shared by them. Changing it can replace speech models that do not support the new language; the console tells you when it does.

| Tab                | Setting                                        | What it does                                                                                                                                                                                                                                                                                                                   |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Speech to text** | **Speech recognition**                         | The model that transcribes callers. Models are grouped by provider, and each shows the key source its calls use.                                                                                                                                                                                                               |
|                    | **Key terms**                                  | Up to 50 brand, product and place names callers may say, so recognition writes them correctly. Type a term and press Enter, or paste a list. See [Key terms and pronunciations](#key-terms-and-pronunciations).                                                                                                                |
|                    | **Speech settings**                            | Options the chosen model offers. See [Speech settings](#speech-settings).                                                                                                                                                                                                                                                      |
|                    | **Transcript script**                          | Rewrites the caller’s transcript into another script, such as Urdu script, before the agent reads it.                                                                                                                                                                                                                          |
|                    | **Start replies early**                        | Starts the reply while the caller may still be finishing, to answer sooner.                                                                                                                                                                                                                                                    |
| **Text to speech** | **Voice model** and **Voice**                  | The model and voice that speak the greeting, fixed lines and, without a realtime model, replies. Play a preview of a voice, optionally with your own **Preview sentence**, before you choose. The preview uses the current speech settings and plays only when you select it.                                                  |
|                    | **Speech settings**                            | Options the chosen model offers, such as speed. See [Speech settings](#speech-settings).                                                                                                                                                                                                                                       |
|                    | **Pronunciations**                             | How the voice says words it gets wrong: a word, and how to say it written the way it sounds. Play a row to hear it in the chosen voice.                                                                                                                                                                                        |
| **Realtime model** | **Realtime model** and **Realtime voice**      | Optional, off by default. A realtime model and one of its provider’s voices.                                                                                                                                                                                                                                                   |
|                    | **Speech settings**                            | Options the chosen realtime model offers. See [Speech settings](#speech-settings).                                                                                                                                                                                                                                             |
| **Call behaviour** | Fixed lines                                    | What the agent says when it cannot take the call, a turn fails, the call is transferred, the caller is silent or the time limit is near. Leave a line empty to use the platform’s, which Caplo speaks in the call language: English, or Urdu on Urdu + English calls (the transfer briefing your team hears stays in English). |
|                    | **Silence check after** and **End call after** | Seconds of caller silence before the silence check line, and before the call ends. 5 to 300 seconds each; the platform defaults are 15 and 10.                                                                                                                                                                                 |
|                    | **Typing sound while working**                 | Plays a soft typing sound while the agent looks something up.                                                                                                                                                                                                                                                                  |

Changes apply to new calls after you publish a release and update the channel to it. If you leave voice unset, the agent uses Caplo’s default English speech recognition and voice.

Channels decide whether voice is offered:

* A phone channel is always voice.
* A website channel offers voice only when the channel allows website voice and the entry point’s mode is **Text + voice**. See [Website widget settings](/channels/website-widget/settings/#text-and-voice).

## Speech settings

Each model lists only the settings it supports. Number settings have a slider and a box with a **Reset** button; the default shows beside them. A setting left at its default is not stored, so the agent keeps following the platform’s default for it. Settings that do not apply to the call language are hidden. If you switch to another model, settings it also offers keep their values and the rest are dropped, and the console tells you.

**Speech to text**

| Model                         | Setting                      | Range, default      | What it does                                                                                          |
| ----------------------------- | ---------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------- |
| Deepgram Nova-3 and Nova-2    | **Profanity filter**         | On or off, off      | Masks profanity in transcripts.                                                                       |
|                               | **Filler words**             | On or off, off      | Keeps filler words such as uh and um.                                                                 |
| Deepgram Flux                 | **End-of-turn confidence**   | 0.5 to 0.9, 0.7     | How sure the model must be that the caller has finished before it ends the turn. Higher waits longer. |
|                               | **End-of-turn timeout (ms)** | 1000 to 10000, 5000 | How long after the caller stops the model ends the turn even when unsure.                             |
|                               | **Numerals**                 | On or off, off      | Writes spoken numbers as digits.                                                                      |
|                               | **Profanity filter**         | On or off, off      | Masks profanity in transcripts.                                                                       |
| ElevenLabs Scribe v2 Realtime | **Remove filler words**      | On or off, off      | Removes filler words and false starts.                                                                |

**Text to speech**

| Model                                     | Setting                | Range, default        | What it does                                                                     |
| ----------------------------------------- | ---------------------- | --------------------- | -------------------------------------------------------------------------------- |
| Deepgram Aura-2                           | **Speed**              | 0.7 to 1.5, 1         | How fast the voice speaks.                                                       |
| ElevenLabs Flash v2.5 and Multilingual v2 | **Speed**              | 0.7 to 1.2, 1         | How fast the voice speaks.                                                       |
|                                           | **Stability**          | 0 to 1, 0.5           | Higher is steadier and more consistent; lower is more expressive.                |
|                                           | **Similarity**         | 0 to 1, 0.75          | How closely the voice keeps to the original speaker.                             |
|                                           | **Style exaggeration** | 0 to 1, 0             | Amplifies the speaker’s style. Adds latency.                                     |
|                                           | **Speaker boost**      | On or off, on         | Boosts similarity to the original speaker. Adds slight latency.                  |
|                                           | **Text normalization** | Auto, on or off; auto | Whether numbers, dates and abbreviations are spelled out before they are spoken. |
| ElevenLabs Eleven v4 Turbo                | **Stability**          | 0 to 1, 0.5           | Higher is steadier and more consistent; lower is more expressive.                |
|                                           | **Text normalization** | Auto, on or off; auto | As above.                                                                        |

Eleven v4 Turbo has no speed control: the model ignores it, so the console does not offer it and delivery follows **Stability**. Use a Deepgram Aura-2 or an ElevenLabs Flash or Multilingual voice if you need to change speed.

**Realtime model**

| Model                            | Setting   | Range, default | What it does                 |
| -------------------------------- | --------- | -------------- | ---------------------------- |
| OpenAI GPT Realtime 2.1 and mini | **Speed** | 0.5 to 1.5, 1  | How fast replies are spoken. |

Realtime speed applies to the realtime model’s replies only. The greeting and fixed lines are spoken by the Text to speech voice and follow its settings. Gemini Live has no speech settings.

## Key terms and pronunciations

**Key terms** help speech recognition hear names it does not know. Not every model takes them:

| Speech recognition            | Key terms                                                                   |
| ----------------------------- | --------------------------------------------------------------------------- |
| Deepgram Nova-3               | English on either key source; Urdu + English on your own Deepgram key only. |
| Deepgram Flux                 | English, up to 50 terms.                                                    |
| ElevenLabs Scribe v2 Realtime | Both languages, up to 50 terms of 20 characters each.                       |
| Deepgram Nova-2               | None.                                                                       |

Deepgram limits how long the terms are in total, so the console shows how much room they use. If the model, language or key source changes to one that cannot take your terms, the console warns you and publishing is blocked until you choose another model or remove them.

**Pronunciations** match a word whole and in any case, the longest first where words overlap, and apply to every reply, the greeting and the fixed lines. Replies, captions and transcripts keep the written word. A realtime model speaks its replies itself, so with one set, pronunciations apply to the greeting and fixed lines only.

## What affects cost

A voice conversation can add these charges. See [How your bill works](/billing/how-billing-works/) for how each is billed.

| What                             | Measured in                                    | Billed by                                                                                             |
| -------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Connected call time              | Voice minutes, by the second                   | Caplo platform fee, whatever keys you use.                                                            |
| Speech recognition               | Audio minutes                                  | Caplo on **Caplo Managed**; your provider on **Your key**.                                            |
| Key terms                        | Audio minutes while terms are set              | Included in Caplo Managed Deepgram. Caplo on Caplo Managed ElevenLabs; your provider on **Your key**. |
| Speaking replies                 | Characters spoken                              | Caplo on **Caplo Managed**; your provider on **Your key**.                                            |
| Language model or realtime model | Text and audio tokens                          | Caplo on **Caplo Managed**; your provider on **Your key**.                                            |
| Phone carrier                    | Call time on your own Twilio or Telnyx account | Your carrier.                                                                                         |

What makes a call cost more:

* **Longer calls**: every connected minute counts, including silence before the call ends. Shorter silence timings end abandoned calls sooner.
* **Longer replies**: more characters to speak and more output tokens. Ask for short spoken replies in the agent’s instructions.
* **Realtime models**: they bill audio tokens for what they hear and say, on top of the pipeline’s speech recognition.
* **Key terms**: Deepgram on your own key and ElevenLabs add a small charge per audio minute while terms are set. Pronunciations are counted as the characters actually spoken.

The **Usage** page shows speech to text minutes, text to speech characters and voice minutes by provider, agent or channel. See [Usage and charges pages](/usage/usage-and-statements/).
