# Connect a Twilio number

> Connect your Twilio account, route a number to Caplo with an Elastic SIP trunk, set up transfers, test a call, and remove the number again.

Caplo answers calls to your Twilio numbers through Twilio Elastic SIP Trunking. Caplo creates the trunk and puts the number you choose on it when you select **Set up for me**, or you do it yourself in the Twilio console. Caplo never buys numbers. For how phone channels work as a whole, see [Phone calls](/channels/phone/).

## What you need

| Value                                  | Where to find it in Twilio                                                                            | What Caplo does with it                                                                                                                   |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Twilio Account SID**                 | The account dashboard. Starts with `AC`.                                                              | Selects the account or subaccount whose numbers you connect.                                                                              |
| **API Key SID** and **API Key Secret** | **API keys & tokens**. Create a key in the same account as the Account SID. The SID starts with `SK`. | Reads the account’s phone numbers, the trunks they are assigned to, and call records after calls end, and sets up the numbers you choose. |

The account must be in Twilio’s **US1** region and upgraded: Twilio offers Elastic SIP Trunking only after you upgrade a trial account. Buy the number in Twilio first, or use one you have there.

Use a Standard key. A Restricted key with read access to incoming phone numbers, calls and Elastic SIP trunks also works, but then you set each number up yourself. Caplo changes something in Twilio only when you select **Set up for me** or make a new termination password.

Caplo stores the secrets encrypted and never shows them again. You also need a role that can manage integrations (Owner, Admin or Developer), and phone numbers enabled for your workspace. See [Before you start](/channels/phone/#before-you-start).

## Connect the account

1. In the console, open **Channels** then **Channel accounts**, then select **Add account** on the **Twilio** card.

2. Enter an **Account name**, the **Twilio Account SID**, **API Key SID** and **API Key Secret**, then select **Add account**. Caplo checks the credentials with Twilio and lists the account’s voice numbers.

3. **Connection details** opens with the account’s numbers. **Set it up yourself in Twilio** shows the values a trunk of your own needs:

   | Field                                                 | Use                                                                     |
   | ----------------------------------------------------- | ----------------------------------------------------------------------- |
   | **Origination URI**                                   | Where the trunk sends calls. Always copy it from here.                  |
   | **Termination username** and **Termination password** | To ring people from this number. Select **Reveal** to see the password. |

Connecting changes nothing in Twilio. Your numbers keep their current routing until you set them up.

## Let Caplo set the number up

Select **Set up for me** beside the number, in **Connection details** or while you create the phone channel. If an app answers the number now, Caplo asks you before it moves the number. In your Twilio account, Caplo then:

* creates an Elastic SIP trunk named **Caplo** with Secure Trunking, Caplo’s origination URI, a termination URI, and Call Transfer turned on
* creates a credential list for the calls Caplo places from the number
* adds the number to the trunk

The next number you set up uses the same trunk. If a step fails, select the button again: Caplo carries on where it stopped. To ring people, also allow their countries in Twilio’s voice geographic permissions; only you can change those.

If the number shows **Ready to connect**, [set up a phone channel](/channels/phone/#set-up-a-phone-channel) for it. A number that is already on a trunk of yours stays there: point that trunk at Caplo yourself.

## Set the number up yourself

1. In the Twilio console, go to **Elastic SIP Trunking** and create a trunk. Use one trunk for all the numbers you send to Caplo.

2. On the trunk’s **Origination** settings, add the **Origination URI** from Caplo’s **Connection details**. No credential list is needed for origination.

3. On the trunk’s **Numbers** settings, add the phone number.

   Caution

   Assigning a number to a trunk replaces how Twilio handled its calls before, such as a webhook URL or TwiML app. Calls to that number reach Caplo only from then on.

4. Back in Caplo, select **Refresh account and numbers** in **Connection details**. The number should now show **Ready to connect**.

5. Create a phone channel for the number. See [Set up a phone channel](/channels/phone/#set-up-a-phone-channel).

Saving the channel creates the number’s route in Caplo. It shows **Provisioning** and then **Ready** under **Number routes**.

Secure Trunking (encrypted calls) can be on or off. Caplo accepts calls either way.

## Transfers

If the channel passes callers to your team, the trunk must allow it. Change these on the trunk in Twilio, then select **Refresh account and numbers** in Caplo, so that Caplo reads the new settings straight away.

**Cold transfers** use SIP REFER:

* In the trunk’s general settings, turn on **Call Transfer (SIP REFER)**.
* To transfer to a phone number, also allow transfers to the PSTN. With SIP-only transfers, save the person with a `sip:` address.

**Warm transfers**, and lines where [your team answers first](/channels/phone/#choose-who-answers-first), make a new call from your Twilio account to the person:

* Set a **Termination SIP URI** on the trunk.
* Create a credential list with the **Termination username** and **Termination password** from Caplo’s **Connection details**, and add it to the trunk’s termination authentication.
* In Twilio’s **Voice geographic permissions**, allow every country you want to ring. Twilio refuses calls to the others.

If you change Secure Trunking later, refresh the account so warm transfers use the matching encryption.

When the trunk blocks a transfer, **Who answers calls** on the channel says what to change, such as setting a termination SIP URI. For a cold transfer, the person sees the caller’s number or your Twilio number depending on the trunk’s **Transfer Caller ID** setting; for a warm transfer they see your Twilio number. The transferred call is billed to your Twilio account.

## Make a new termination password

Make a new password when somebody who should not have the old one may have seen it, or when a person who knew it leaves your team.

1. In **Connection details**, open **Set it up yourself in Twilio** and select **Make a new password** below the termination password.

2. Confirm. Caplo changes the password in Twilio and on its own side, which can take up to a minute.

The old password stops working at once. Calls in progress carry on, and new calls out may fail for up to a minute. If you use the password anywhere else, enter the new one there. If it fails, you can safely select it again.

## Limit calls out

Twilio has no daily limit on what calls out cost. Keep the countries under Twilio’s **Voice geographic permissions** to the ones you ring, so that nobody can run up a bill with calls to others. For Telnyx accounts, Caplo offers a [daily calling limit](/usage/spend-budgets/#limit-what-calls-out-cost-at-telnyx).

## Test a call

1. Check that the number shows **Ready** under **Number routes** in **Connection details**.
2. Call the number from a phone. You should hear the agent’s greeting.
3. Talk to the agent, try interrupting it, and hang up.
4. Open **Conversations** and find the call on the channel to read the transcript.

Number discovery does not prove that audio works both ways, so make a real call after every change to the trunk.

## Keep the account current

Caplo checks a Twilio account’s numbers and trunks automatically about once an hour, and whenever you select **Refresh account and numbers**. After you change something in Twilio, such as trunk settings or the numbers on a trunk, refresh to apply it straight away.

If Twilio no longer lets Caplo in, because the API key was deleted there, the account shows **Needs action** and your team gets a notification. Its numbers keep taking calls for up to 24 hours after the last check; **Connection details** shows until when. Select **Reconnect** beside the account before then. The channels on it carry on as they were.

If Caplo cannot check the account for 24 hours for another reason, such as an outage at Twilio, its numbers stop taking calls until a check succeeds.

To replace the API key, open the menu beside the account under **Connected accounts**, select **Change credentials** and enter the new values. The name and Account SID stay the same. Adding an account that is already connected renews it too, instead of adding it twice. **Rename** in the same menu gives the account another name.

## What not to change in Twilio

While a number serves a phone channel, leave these as they are:

* The Origination URI on the trunk. Without it, calls never reach Caplo.
* The number’s assignment to the trunk. Moving it off the trunk stops its calls reaching Caplo.
* The termination SIP URI and credential list, if you use warm transfers. To change the password, [make a new one in Caplo](#make-a-new-termination-password).
* **Call Transfer (SIP REFER)** and PSTN transfer settings, if you use cold transfers.

If you change any of them, select **Refresh account and numbers** in Caplo and make a test call.

## Remove a number

1. In Caplo, open the number’s channel, select **More channel actions** (the button with three dots), then **Delete channel**, and confirm. New calls are disconnected; calls in progress finish. The channel’s conversations stay in **Conversations**.
2. In Twilio, remove the number from the Elastic SIP trunk and set up its voice handling as you want it.
3. In Caplo, select **Refresh account and numbers**, or wait for the next automatic check. The number shows **Needs setup** and its route **Disconnected**.

To move the number to another channel, delete its channel and create the new one: only step 1 is needed. To have another agent answer it, change the channel’s agent instead.

## Disconnect or delete the account

Open the menu beside the account under **Connected accounts**:

* **Turn off** stops all its numbers until you select **Turn on**. Caplo keeps the API key.
* **Disconnect** stops all its numbers and deletes the API key from Caplo. Your numbers and channels are kept. Select **Reconnect**, or add the same account again, to use them again. The API key itself stays valid until you delete it in the Twilio console.
* **Delete account** takes a disconnected account off the list for good. Delete the channels that use it first. Past calls and costs stay, and you can add the same Twilio account again later.

## Troubleshooting

Blockers next to a number in **Connection details**:

| Message                                                                        | Fix                                                                               |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| The number is no longer available in this account.                             | The number was released or moved. Check the account in Twilio, then refresh.      |
| This account is turned off.                                                    | Select **Turn on** in the menu beside the account.                                |
| Takes no calls, because Caplo could not check this account for a day.          | Select **Reconnect** if the account shows it, or **Refresh account and numbers**. |
| Not set up for Caplo yet                                                       | Select **Set up for me**, or add the number to a trunk yourself.                  |
| Assign the number to an Elastic SIP trunk configured with the origination URI. | Add the number to the trunk, then refresh.                                        |

**No numbers that take calls found.** Buy a voice number in Twilio, then refresh.

**This Twilio API key may not change the account.** Create a Standard API key in Twilio, then select **Change credentials** in the menu beside the account and enter it.

**Adding the account fails.** Check that the API key belongs to the account in **Twilio Account SID**, that the key is active, and that the account is in the US1 region. An account that another Caplo workspace has must be deleted there first.

**Calls are not answered.** Check the Origination URI matches **Connection details** exactly, the route is **Ready**, and the channel is not paused. See [Troubleshooting](/channels/phone/#troubleshooting) for more.
