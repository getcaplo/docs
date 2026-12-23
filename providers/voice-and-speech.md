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

## Call languages

A call has one call language. Speech recognition listens for it, the voice speaks it, the agent replies in it and the fixed lines are spoken in it.

| Call language       | Code | Default speech recognition | Default voice                       |
| ------------------- | ---- | -------------------------- | ----------------------------------- |
| English             | `en` | Deepgram Nova-3            | Luna on Deepgram Aura-2             |
| Urdu + English      | `ur` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Arabic              | `ar` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Bengali             | `bn` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Chinese (Mandarin)  | `zh` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Danish              | `da` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Dutch               | `nl` | Deepgram Nova-3            | Beatrix on Deepgram Aura-2          |
| Finnish             | `fi` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| French              | `fr` | Deepgram Nova-3            | Agathe on Deepgram Aura-2           |
| German              | `de` | Deepgram Nova-3            | Elara on Deepgram Aura-2            |
| Hindi               | `hi` | Deepgram Nova-3            | Anjali on Deepgram Flux             |
| Indonesian          | `id` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Italian             | `it` | Deepgram Nova-3            | Melia on Deepgram Aura-2            |
| Japanese            | `ja` | Deepgram Nova-3            | Ayumi on Deepgram Flux              |
| Korean              | `ko` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Marathi             | `mr` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Norwegian Bokmål    | `no` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Polish              | `pl` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Portuguese (Brazil) | `pt` | Deepgram Nova-3            | Bianca on Deepgram Flux             |
| Russian             | `ru` | Deepgram Nova-3            | Natalia on Deepgram Flux            |
| Spanish             | `es` | Deepgram Nova-3            | Sirio on Deepgram Aura-2            |
| Turkish             | `tr` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Ukrainian           | `uk` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |
| Vietnamese          | `vi` | Deepgram Nova-3            | Sarah on ElevenLabs Eleven v4 Turbo |

Urdu + English and Hindi calls also take English: with Nova-3 on Caplo Managed, recognition follows callers who mix in English, and the agent answers in the call language or in English, matching the caller. On any other call language the agent stays in that language and tells a caller who asks for another one which language the call is in. This follows the agent’s reply language block; see [Policy and limits](/agents/policy-and-limits/).

## Speech models

Every model works on either key source unless the console marks it otherwise.

**Speech to text**

| Model                         | Call languages                                                                                         | Notes                                                                                                                                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deepgram Nova-3               | All                                                                                                    | The default for every call language.                                                                                                                                                                       |
| Deepgram Flux                 | English                                                                                                | Decides itself when the caller has finished speaking.                                                                                                                                                      |
| Deepgram Flux Multilingual    | English, Urdu + English, Dutch, French, German, Hindi, Italian, Japanese, Portuguese, Russian, Spanish | Decides itself when the caller has finished speaking. Urdu is heard as Hindi and written in Devanagari, so set **Transcript script** to Urdu.                                                              |
| Deepgram Nova-2               | English                                                                                                | Older generation. Also offered tuned for phone calls, meetings, finance, conversational AI, voicemail, video, medical, drive-thru, automotive and air traffic control.                                     |
| Deepgram Enhanced and Base    | English                                                                                                | Legacy models Deepgram keeps for existing deployments. They cost more than Nova-3. Enhanced comes in general, meeting, phone call and finance models; Base also in voicemail, conversational AI and video. |
| ElevenLabs Scribe v2 Realtime | All                                                                                                    |                                                                                                                                                                                                            |
| ElevenLabs Scribe v3 Live     | All                                                                                                    | Newer and more accurate than Scribe v2 Realtime.                                                                                                                                                           |

**Text to speech**

| Model                               | Call languages                                                        | Voices                                                                                                                                                          | Notes                                                                                                                                                        |
| ----------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Deepgram Aura-2                     | English, Dutch, French, German, Italian, Japanese, Spanish            | 41 English, 9 Dutch, 2 French, 7 German, 9 Italian, 5 Japanese, 17 Spanish                                                                                      |                                                                                                                                                              |
| Deepgram Aura-1                     | English                                                               | 12                                                                                                                                                              | Older and cheaper than Aura-2. No speech settings.                                                                                                           |
| Deepgram Flux                       | All except Arabic                                                     | 36 English, 14 Hindi, 13 Dutch, 12 French, 13 German, 11 Italian, 4 Japanese, 18 Portuguese, 9 Russian, 19 Spanish; early access voices for the other languages | Speaks each reply as one continuous take. Early access voices read numbers, dates and abbreviations as written, so ask the agent to write them out in words. |
| ElevenLabs Eleven v4 Turbo          | All                                                                   | ElevenLabs voices                                                                                                                                               |                                                                                                                                                              |
| ElevenLabs Eleven v3 Conversational | All                                                                   | ElevenLabs voices                                                                                                                                               |                                                                                                                                                              |
| ElevenLabs Eleven v4 and Eleven v3  | All                                                                   | ElevenLabs voices                                                                                                                                               | The most expressive, but speech starts about 0.8 to 1.2 seconds after the reply, so calls feel slower.                                                       |
| ElevenLabs Flash v2.5               | All except Urdu + English, Bengali and Marathi                        | ElevenLabs voices                                                                                                                                               |                                                                                                                                                              |
| ElevenLabs Multilingual v2          | All except Urdu + English, Bengali, Marathi, Norwegian and Vietnamese | ElevenLabs voices                                                                                                                                               |                                                                                                                                                              |
| ElevenLabs Flash v2                 | English                                                               | ElevenLabs voices                                                                                                                                               |                                                                                                                                                              |

Realtime models are offered on English calls only.

Deepgram voices belong to one model: Aura-1 and Aura-2 both have a Luna, but they are different voices. ElevenLabs voices work with every ElevenLabs model, and with your own ElevenLabs key you can also choose your account’s voices.

## Where to choose them

Voice settings belong to the agent, so every channel serving a release uses the same ones. Open the agent’s configuration, then **Advanced settings**. Voice is split over four tabs: **Speech to text**, **Text to speech**, **Realtime model** and **Call behaviour**. There is no mode switch. Speech recognition always runs, the voice always speaks the greeting and fixed lines, and a realtime model is an optional add-on for replies.

**Call language** sits at the top of the three speech tabs and is shared by them. Search it by the language’s name or its code, such as `ja`. Changing it can replace speech models that do not support the new language; the console tells you when it does. It also clears **Transcript script** and your own fixed lines, which belong to the old language.

| Tab                | Setting                                        | What it does                                                                                                                                                                                                                                                                                                                                                              |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Speech to text** | **Speech recognition**                         | The model that transcribes callers. Models are grouped by provider, and each shows the key source its calls use.                                                                                                                                                                                                                                                          |
|                    | **Key terms**                                  | Up to 50 brand, product and place names callers may say, so recognition writes them correctly. Type a term and press Enter, or paste a list. See [Key terms and pronunciations](#key-terms-and-pronunciations).                                                                                                                                                           |
|                    | **Speech settings**                            | Options the chosen model offers. See [Speech settings](#speech-settings).                                                                                                                                                                                                                                                                                                 |
|                    | **Transcript script**                          | Urdu + English calls only. Rewrites the caller’s transcript into Urdu script before the agent reads it, for recognition that writes Urdu in Devanagari, such as Flux Multilingual or Nova-3 on Caplo Managed.                                                                                                                                                             |
|                    | **Start replies early**                        | Starts the reply while the caller may still be finishing, to answer sooner.                                                                                                                                                                                                                                                                                               |
| **Text to speech** | **Voice model** and **Voice**                  | The model and voice that speak the greeting, fixed lines and, without a realtime model, replies. Play a preview of a voice, optionally with your own **Preview sentence**, before you choose. The preview uses the current speech settings and plays only when you select it.                                                                                             |
|                    | **Speech settings**                            | Options the chosen model offers, such as speed. See [Speech settings](#speech-settings).                                                                                                                                                                                                                                                                                  |
|                    | **Pronunciations**                             | How the voice says words it gets wrong: a word, and how to say it written the way it sounds. Play a row to hear it in the chosen voice.                                                                                                                                                                                                                                   |
| **Realtime model** | **Realtime model** and **Realtime voice**      | Optional, off by default. A realtime model and one of its provider’s voices.                                                                                                                                                                                                                                                                                              |
|                    | **Speech settings**                            | Options the chosen realtime model offers. See [Speech settings](#speech-settings).                                                                                                                                                                                                                                                                                        |
| **Call behaviour** | Fixed lines                                    | What the agent says when it cannot take the call, a turn fails, the call is transferred, the caller is silent or the time limit is near. Every call language has its own platform lines, including the transfer briefing your team hears on a warm transfer; an empty line shows the platform’s as its placeholder and uses it. Your own line holds up to 300 characters. |
|                    | **Silence check after** and **End call after** | Seconds of caller silence before the silence check line, and before the call ends. 5 to 300 seconds each; the platform defaults are 15 and 10.                                                                                                                                                                                                                            |
|                    | **Typing sound while working**                 | Plays a soft typing sound while the agent looks something up.                                                                                                                                                                                                                                                                                                             |

Changes apply to new calls after you publish a release and update the channel to it. If you leave voice unset, the agent uses Caplo’s default English speech recognition and voice.

Channels decide whether voice is offered:

* A phone channel is always voice.
* A website channel offers voice only when the channel allows website voice and the entry point’s mode is **Text + voice**. See [Website widget settings](/channels/website-widget/settings/#text-and-voice).

## Speech settings

Each model lists only the settings it supports. Number settings have a slider and a box with a **Reset** button; the default shows beside them. A setting left at its default is not stored, so the agent keeps following the platform’s default for it. Settings that do not apply to the call language are hidden. If you switch to another model, settings it also offers keep their values and the rest are dropped, and the console tells you.

**Speech to text**

| Model                                               | Setting                      | Range, default      | What it does                                                                                          |
| --------------------------------------------------- | ---------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------- |
| Deepgram Nova-3, Nova-2 and the tuned Nova-2 models | **Profanity filter**         | On or off, off      | Masks profanity in transcripts.                                                                       |
|                                                     | **Filler words**             | On or off, off      | Keeps filler words such as uh and um.                                                                 |
| Deepgram Enhanced and Base                          | **Profanity filter**         | On or off, off      | Masks profanity in transcripts.                                                                       |
| Deepgram Flux and Flux Multilingual                 | **End-of-turn confidence**   | 0.5 to 0.9, 0.7     | How sure the model must be that the caller has finished before it ends the turn. Higher waits longer. |
|                                                     | **End-of-turn timeout (ms)** | 1000 to 10000, 5000 | How long after the caller stops the model ends the turn even when unsure.                             |
|                                                     | **Numerals**                 | On or off, off      | Writes spoken numbers as digits.                                                                      |
|                                                     | **Profanity filter**         | On or off, off      | Masks profanity in transcripts.                                                                       |
| ElevenLabs Scribe v2 Realtime and Scribe v3 Live    | **Remove filler words**      | On or off, off      | Removes filler words and false starts.                                                                |

**Text to speech**

| Model                                                                         | Setting                | Range, default        | What it does                                                                                              |
| ----------------------------------------------------------------------------- | ---------------------- | --------------------- | --------------------------------------------------------------------------------------------------------- |
| Deepgram Aura-2                                                               | **Speed**              | 0.7 to 1.5, 1         | How fast the voice speaks.                                                                                |
| Deepgram Flux                                                                 | **Speed**              | 0.5 to 1.5, 1         | How fast the voice speaks.                                                                                |
|                                                                               | **Expressivity**       | -2 to 2, 0            | How much emotion and variation the voice adds, from flat to lively. English only; Deepgram marks it beta. |
| ElevenLabs Flash v2.5, Flash v2 and Multilingual v2                           | **Speed**              | 0.7 to 1.2, 1         | How fast the voice speaks.                                                                                |
|                                                                               | **Stability**          | 0 to 1, 0.5           | Higher is steadier and more consistent; lower is more expressive.                                         |
|                                                                               | **Similarity**         | 0 to 1, 0.75          | How closely the voice keeps to the original speaker.                                                      |
|                                                                               | **Style exaggeration** | 0 to 1, 0             | Amplifies the speaker’s style. Adds latency.                                                              |
|                                                                               | **Speaker boost**      | On or off, on         | Boosts similarity to the original speaker. Adds slight latency.                                           |
|                                                                               | **Text normalization** | Auto, on or off; auto | Whether numbers, dates and abbreviations are spelled out before they are spoken.                          |
| ElevenLabs Eleven v4 Turbo, Eleven v4, Eleven v3 and Eleven v3 Conversational | **Stability**          | 0 to 1, 0.5           | Higher is steadier and more consistent; lower is more expressive.                                         |
|                                                                               | **Text normalization** | Auto, on or off; auto | As above.                                                                                                 |

The Eleven v4 and v3 models have no speed control: they ignore it, so the console does not offer it and delivery follows **Stability**. Deepgram Aura-1 has no speech settings. Use a Deepgram Aura-2 or Flux voice, or an ElevenLabs Flash or Multilingual voice, if you need to change speed.

**Realtime model**

| Model                            | Setting   | Range, default | What it does                 |
| -------------------------------- | --------- | -------------- | ---------------------------- |
| OpenAI GPT Realtime 2.1 and mini | **Speed** | 0.5 to 1.5, 1  | How fast replies are spoken. |

Realtime speed applies to the realtime model’s replies only. The greeting and fixed lines are spoken by the Text to speech voice and follow its settings. Gemini Live has no speech settings.

## Key terms and pronunciations

**Key terms** help speech recognition hear names it does not know. Not every model takes them:

| Speech recognition                                          | Key terms                                                                     |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Deepgram Nova-3                                             | English and Urdu + English on either key source; Hindi on Caplo Managed only. |
| Deepgram Flux                                               | English, up to 50 terms.                                                      |
| Deepgram Flux Multilingual                                  | English and Urdu + English, up to 50 terms.                                   |
| ElevenLabs Scribe v2 Realtime and Scribe v3 Live            | English and Urdu + English, up to 50 terms of 20 characters each.             |
| Deepgram Nova-2, the tuned Nova-2 models, Enhanced and Base | None.                                                                         |

Other call languages take no key terms.

Deepgram limits how long the terms are in total, so the console shows how much room they use. If the model, language or key source changes to one that cannot take your terms, the console warns you and publishing is blocked until you choose another model or remove them.

**Pronunciations** match a word whole and in any case, the longest first where words overlap, and apply to every reply, the greeting and the fixed lines. Replies, captions and transcripts keep the written word. A realtime model speaks its replies itself, so with one set, pronunciations apply to the greeting and fixed lines only.

## What affects cost

A voice conversation can add these charges. See [How your bill works](/billing/how-billing-works/) for how each is billed.

| What                             | Measured in                                                               | Billed by                                                                                                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The conversation                 | One voice conversation per call, and one more for each further 20 replies | Caplo platform fee, whatever keys you use.                                                                                                                                           |
| Phone minutes                    | Started minutes of a call on a Caplo number                               | Caplo, at the carrier’s cost. See [Phone minutes](/billing/how-billing-works/#phone-minutes). Your own Twilio or Telnyx number and WhatsApp calls are billed by the carrier or Meta. |
| Speech recognition               | Audio minutes                                                             | Caplo on **Caplo Managed**; your provider on **Your key**.                                                                                                                           |
| Key terms                        | Audio minutes while terms are set                                         | Included in Caplo Managed Deepgram. Caplo on Caplo Managed ElevenLabs; your provider on **Your key**.                                                                                |
| Speaking replies                 | Characters spoken                                                         | Caplo on **Caplo Managed**; your provider on **Your key**.                                                                                                                           |
| Language model or realtime model | Text and audio tokens                                                     | Caplo on **Caplo Managed**; your provider on **Your key**.                                                                                                                           |
| Phone carrier                    | Call time on your own Twilio or Telnyx account                            | Your carrier.                                                                                                                                                                        |

What makes a call cost more:

* **Longer calls**: speech recognition runs for every connected minute, including silence before the call ends, and a call with more than 20 replies counts another voice conversation. Shorter silence timings end abandoned calls sooner.
* **Longer replies**: more characters to speak and more output tokens. Ask for short spoken replies in the agent’s instructions.
* **Realtime models**: they bill audio tokens for what they hear and say, on top of the pipeline’s speech recognition.
* **Key terms**: Deepgram on your own key and ElevenLabs add a small charge per audio minute while terms are set. Pronunciations are counted as the characters actually spoken.

The **Usage** page shows speech to text minutes, text to speech characters and voice minutes by provider, agent or channel. See [Usage and charges pages](/usage/usage-and-statements/).
