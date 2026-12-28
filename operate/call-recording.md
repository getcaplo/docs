# Record calls

> Turn on call recording for the workspace and for each phone or website channel, ask callers for permission, and listen to recordings in Conversations.

Caplo can record the voice calls your agents take on phone channels and in the website widget. Recording is off until you turn it on in two places: once for the workspace, then on each channel that needs it. Every caller is asked first, and a call is recorded only when they agree.

## Before you start

* **Your plan must include call recording.** Without it, **Allow voice recording** cannot be turned on and says which plans include it. The table below shows them too.
* **Roles.** Owners and Admins allow recording for the workspace. Owners, Admins and Builders turn it on for a channel.
* **WhatsApp calls cannot be recorded.** A WhatsApp channel has no recording setting.

| Feature                                   | Free trial | Standard | Pro | Business | Enterprise |
| ----------------------------------------- | ---------- | -------- | --- | -------- | ---------- |
| Caplo phone numbers                       |            | Yes      | Yes | Yes      | Yes        |
| Your own model and speech keys            |            | Yes      | Yes | Yes      | Yes        |
| Call recording                            |            |          | Yes | Yes      | Yes        |
| Customer memory                           |            |          | Yes | Yes      | Yes        |
| Remove "Powered by Caplo" from the widget |            |          | Yes | Yes      | Yes        |
| Single sign-on and SCIM                   |            |          |     |          | Yes        |
| Your choice of retention                  |            |          |     |          | Yes        |
| Dedicated tool runner                     |            |          |     |          | Yes        |

## Allow recording in the workspace

1. Open **Settings** > **Data & privacy**.
2. Under **Retention & content**, turn on **Allow voice recording**.
3. Write the **Recording notice**, from 16 to 512 characters. It is what callers are asked, for example “May we record this call to improve our service?”
4. Select **Save changes**.

This allows recording but records nothing yet. Turning it off later stops recording on every channel for calls that start afterwards.

## Turn it on for a phone channel

1. Open **Channels** and select the phone channel.
2. On its phone entry point, select **Configure**, then **Continue** to the **Conversation** step.
3. Tick **Ask callers for permission to record**.
4. To ask in other words on this line, fill in **Recording notice override**, also from 16 to 512 characters. Leave it blank to use the workspace’s notice.
5. Select **Save entry point**.

You can also tick it while you create the channel, on the same **Conversation** step.

## Turn it on for a website

Only a website that offers voice can record.

1. Open **Channels**, select the website channel, then **Configure & install**.
2. On the **Conversation** tab, check that **Conversation modes** is **Text + voice**. See [Text and voice](/channels/website-widget/settings/#text-and-voice).
3. Under **Voice recording and consent**, tick **Ask callers for permission to record**, and fill in **Recording notice override** if this website needs its own words.
4. Select **Save entry point**.

## What callers are asked

* **On the phone**, the caller hears the notice and answers on the keypad.
* **On a website**, the visitor sees the notice in the widget and chooses there.

Recording starts only after they agree. If they refuse, the call goes on with the agent as usual, without a recording. A change to any of these settings applies to calls that start after it.

Caution

The rules for recording calls differ by country and state. Check what yours require, and write the notice so that callers know who records them and why.

## Listen to a recording

1. Open **Conversations** and select the call. The filter **Conversation type** > **Calls** lists only calls.
2. Under the line that says how the call ended, press play on **Call recording**. You can change the playback speed.

Everyone who can read conversations can listen: Owners, Admins, Builders, Supervisors, Auditors and Viewers. Each time someone plays a recording, the [audit log](/operate/audit-log/) records **Call recording accessed**. A conversation with several calls has one recording for each call that was recorded.

Instead of the player you may see:

| Message                                          | Meaning                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------ |
| “The recording of this call is being processed.” | The call ended a short while ago. Look again later.                |
| “The recording of this call is not available.”   | The recording failed.                                              |
| “This recording can no longer be played.”        | It is past the time recordings are kept.                           |
| No recording at all                              | Recording was off, the caller refused, or the channel is WhatsApp. |

## How long recordings are kept

Recordings can be played for 30 days after the call. **Recording retention** in **Settings** > **Data & privacy** shows the period; you cannot change it. A recording ends sooner when its conversation is erased, so a **Transcript retention** shorter than that also shortens how long you can listen. See [Retention](/operate/data-and-privacy/#retention).

## Related

* [Data retention and privacy](/operate/data-and-privacy/)
* [Work in the Conversations inbox](/operate/conversations-inbox/)
* [Phone calls](/channels/phone/)
* [Website widget settings](/channels/website-widget/settings/)
