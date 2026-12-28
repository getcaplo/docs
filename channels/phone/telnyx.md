# Connect a Telnyx number

> Connect your Telnyx account, route a number to Caplo with an FQDN SIP connection, set up transfers, test a call, and remove the number again.

Caplo answers calls to your Telnyx numbers through a Telnyx FQDN SIP connection. Caplo creates the connection and moves the number you choose onto it when you select **Set up for me**, or you do it yourself in the Telnyx portal. Caplo never buys numbers. For how phone channels work as a whole, see [Phone calls](/channels/phone/).

## What you need

| Value                 | Where to find it in Telnyx                                                 | What Caplo does with it                                                                    |
| --------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Telnyx API v2 key** | The portal’s account settings, under **API Keys**. Create a key for Caplo. | Reads the account’s phone numbers and SIP connections, and sets up the numbers you choose. |

Buy the number in Telnyx first, or use one you have there. A Telnyx trial account can only call, and be called by, its one verified number, so upgrade it before customers call.

Caplo changes something in Telnyx only when you select **Set up for me**, make a new SIP password or change the [daily calling limit](#daily-calling-limit). It stores the key encrypted and never shows it again. You also need a role that can manage integrations (Owner, Admin or Developer), and phone numbers enabled for your workspace. See [Before you start](/channels/phone/#before-you-start).

## Connect the account

1. In the console, open **Channels** then **Channel accounts**, then select **Add account** on the **Telnyx** card.

2. Enter an **Account name** and the **Telnyx API v2 key**, then select **Add account**. Caplo checks the key with Telnyx and lists the account’s voice numbers.

   To sign in at Telnyx instead of using a key, choose **Sign in to Telnyx** under **How to connect** and select **Continue to Telnyx**. Telnyx asks you to let Caplo read and change your numbers and voice settings; Caplo needs both to set a number up. Check that Telnyx sends you back to the address of your Caplo console, then select **Allow**.

3. **Connection details** opens with the account’s numbers. **Set it up yourself in Telnyx** shows what a connection of your own needs:

   | Field                         | Use                                                                                                                                                         |
   | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | **SIP host**                  | The address Telnyx sends calls to.                                                                                                                          |
   | **Port and transport**        | The port and protocol for that address, for example TLS.                                                                                                    |
   | **SIP URI**                   | The same address as a single SIP URI, for settings that ask for one.                                                                                        |
   | **Username** and **Password** | The connection’s credentials. Caplo created them for this Telnyx account, and finds your connection by the username. Select **Reveal** to see the password. |

Connecting changes nothing in Telnyx. Your numbers keep their current routing until you set them up.

## Let Caplo set the number up

Select **Set up for me** beside the number, in **Connection details** or while you create the phone channel. If the number is on another connection or application, Caplo names it and asks you before it moves the number. In your Telnyx account, Caplo then:

* creates an FQDN connection whose name starts with **Caplo**, with the address, number formats and credentials calls need
* creates an outbound voice profile whose name starts with **Caplo**, which allows the United States, Canada and the countries you have numbers in, and starts with a [daily calling limit](#daily-calling-limit) of $20.00
* assigns the number to the connection
* gives the number a secret code, which Telnyx sends with each call in place of the number

The secret code keeps strangers out: without it, somebody else at Telnyx could send calls straight to your agent. Telnyx shows it as the number’s translated number. Leave it there, because calls without it are refused.

The next number you set up uses the same connection. If a step fails, select the button again: Caplo carries on where it stopped. To ring people in other countries, add them to that voice profile in Telnyx.

If the number shows **Ready to connect**, [set up a phone channel](/channels/phone/#set-up-a-phone-channel) for it.

## Set the number up yourself

1. In the Telnyx portal, open **Voice**, then **SIP Trunking**, and create a SIP connection of type **FQDN**. Add Caplo’s **SIP host** with the port shown in **Connection details**, and choose it for inbound calls. Copy the values rather than typing them.

2. Under **Outbound calls authentication**, choose credentials and enter the **Username** and **Password** from **Connection details**. Caplo finds your connection by this username, so it is needed even if the number only takes calls.

3. On the **Inbound** settings, set the **Destination number format** and the **Origination number format** to **+E.164**. Telnyx starts with other formats, which leave out the plus or the country code, and then the agent does not see who is calling.

4. Also on **Inbound**, set the **SIP transport protocol** to the one shown in **Connection details**, such as TLS. Telnyx starts with UDP. **Encrypted media** can be SRTP or off.

5. Assign the phone number to this connection.

6. Back in Caplo, select **Refresh account and numbers** in **Connection details**, then **Set up for me** beside the number. Caplo completes what your connection still lacks and adds the [secret code](#let-caplo-set-the-number-up) that keeps strangers out; only Caplo can add it. The number should now show **Ready to connect**.

7. Create a phone channel for the number. See [Set up a phone channel](/channels/phone/#set-up-a-phone-channel).

Saving the channel creates the number’s route in Caplo. It shows **Provisioning** and then **Ready** under **Number routes**.

Caution

Assigning a number to the connection replaces how Telnyx handled its calls before, such as a Call Control application. Numbers on a Call Control application or any connection type other than FQDN cannot be connected to Caplo until they move.

You can use one FQDN connection for every number you send to Caplo from the same Telnyx account. The username and password belong to the Telnyx account you connected in Caplo, not to a single number.

## Transfers

**Cold transfers** ask Telnyx to transfer the call (SIP REFER) to the person’s number or SIP address. Turn on **Confirm blind transfer** on the FQDN connection. Without it, Telnyx reports the transfer as done before the person answers, so a busy line ends the call and the agent cannot carry on.

**Warm transfers**, and lines where [your team answers first](/channels/phone/#choose-who-answers-first), make a new call from your Telnyx account to the person:

* On the **Outbound** settings, choose an outbound voice profile.
* In that profile, allow every country you want to ring. A new profile allows only the United States and Canada.

**Who answers calls** on the channel tells you when the profile or **Confirm blind transfer** is missing. It cannot see which countries the profile allows, so use **Test** under **People to call** to be sure a phone rings.

The transferred call is billed to your Telnyx account.

## Daily calling limit

Telnyx can stop calls going out once they cost a set amount in a day. A connection Caplo creates starts with $20.00 a day, and refuses numbers that cost more than $0.50 a minute.

To change either amount, open **Usage & billing**, then **Spend controls**, and select **Edit** beside the account under **Daily calling limit**. You need a role that can manage integrations. See [Limit what calls out cost at Telnyx](/usage/spend-budgets/#limit-what-calls-out-cost-at-telnyx).

When the limit is reached, Telnyx refuses new calls out, such as warm transfers, robot calls and campaign calls, until the next day. Calls coming in are not limited.

## Make a new SIP password

Make a new password when somebody who should not have the old one may have seen it, or when a person who knew it leaves your team.

1. In **Connection details**, open **Set it up yourself in Telnyx** and select **Make a new password** below the password.

2. Confirm. Caplo changes the password in Telnyx and on its own side, which can take up to a minute.

The old password stops working at once. Calls in progress carry on, and new calls out may fail for up to a minute. If you use the password anywhere else, enter the new one there. If it fails, you can safely select it again.

## Test a call

1. Check that the number shows **Ready** under **Number routes** in **Connection details**.
2. Call the number from a phone. You should hear the agent’s greeting.
3. Talk to the agent, try interrupting it, and hang up.
4. Open **Conversations** and find the call on the channel to read the transcript.

Number discovery does not prove that audio works both ways, so make a real call after every change to the connection.

## Keep the account current

Caplo checks a Telnyx account’s numbers and connections automatically about once an hour, and whenever you select **Refresh account and numbers**. After you change something in Telnyx, refresh to apply it straight away.

If Telnyx no longer lets Caplo in, because the API key was deleted or somebody ended the sign-in there, the account shows **Needs action** and your team gets a notification. Its numbers keep taking calls for up to 24 hours after the last check; **Connection details** shows until when. Select **Reconnect** beside the account before then. The channels on it carry on as they were.

If Caplo cannot check the account for 24 hours for another reason, such as an outage at Telnyx, its numbers stop taking calls until a check succeeds.

To replace the API key, open the menu beside the account under **Connected accounts**, select **Change credentials** and enter the new values. An account you signed in to shows **Reconnect** there instead; sign in to the same Telnyx account again. Adding an account that is already connected renews it too, instead of adding it twice. The SIP username and password stay the same, so you do not need to change the connection in Telnyx. To replace that password, see [Make a new SIP password](#make-a-new-sip-password). **Rename** in the same menu gives the account another name.

## What not to change in Telnyx

While a number serves a phone channel, leave these as they are:

* The connection’s host, port and transport. Without them, calls never reach Caplo.
* The connection’s username and password. To change the password, [make a new one in Caplo](#make-a-new-sip-password).
* The number’s translated number, which holds its secret code. If it is removed, select **Set up for me** beside the number to put it back.
* The two number formats, and the PCMU codec, on the connection.
* The number’s assignment to the connection, and the connection’s enabled state. A disabled connection stops calls.

If you change any of them, select **Refresh account and numbers** in Caplo and make a test call.

## Remove a number

1. In Caplo, open the number’s channel, select **More channel actions** (the button with three dots), then **Delete channel**, and confirm. New calls are disconnected; calls in progress finish. The channel’s conversations stay in **Conversations**.
2. In Telnyx, clear the number’s translated number, which holds Caplo’s secret code, and assign the number to another connection or application.
3. In Caplo, select **Refresh account and numbers**, or wait for the next automatic check. The number shows **Needs setup** and its route **Disconnected**.

To move the number to another channel, delete its channel and create the new one: only step 1 is needed. To have another agent answer it, change the channel’s agent instead.

## Disconnect or delete the account

Open the menu beside the account under **Connected accounts**:

* **Turn off** stops all its numbers until you select **Turn on**. Caplo keeps the sign-in or API key.
* **Disconnect** stops all its numbers and deletes the sign-in or API key from Caplo. Your numbers and channels are kept. Select **Reconnect**, or add the same account again, to use them again. To end Caplo’s access at Telnyx too, delete Caplo’s grant under **OAuth Grants**, or the API key under **API Keys**, in your Telnyx account settings.
* **Delete account** takes a disconnected account off the list for good. Delete the channels that use it first. Past calls and costs stay, and you can add the same Telnyx account again later.

## Troubleshooting

Blockers next to a number in **Connection details**:

| Message                                                                                 | Fix                                                                                      |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| The number is no longer available in this account.                                      | The number was released or moved. Check the account in Telnyx, then refresh.             |
| This account is turned off.                                                             | Select **Turn on** in the menu beside the account.                                       |
| Takes no calls, because Caplo could not check this account for a day.                   | Select **Reconnect** if the account shows it, or **Refresh account and numbers**.        |
| Not set up for Caplo yet                                                                | Select **Set up for me**.                                                                |
| Its calls do not reach Caplo.                                                           | Something changed in Telnyx. Select **Set up for me** beside the number.                 |
| The number has no secret code, which keeps strangers out.                               | Select **Set up for me** beside the number.                                              |
| Enable the number’s SIP connection in Telnyx.                                           | The connection is disabled in Telnyx. Enable it, then refresh.                           |
| Assign the number to an FQDN SIP connection with the username and settings Caplo shows. | The number is on another connection or none. Select **Set up for me** beside the number. |

**No numbers that take calls found.** Buy a number in Telnyx, then refresh.

**Adding the account fails.** Check that the API key is active and belongs to the account. A sign-in that you cancelled or that took too long connects nothing; select **Try again**.

**Calls out stop working during the day.** The account may have reached its [daily calling limit](#daily-calling-limit). Raise it, or wait for the next day.

**The call connects but there is no audio.** Check that the connection offers the PCMU (G.711 μ-law) codec.

**Calls are not answered.** Check the connection’s host, port and transport against **Connection details**, that the route is **Ready**, and that the channel is not paused. See [Troubleshooting](/channels/phone/#troubleshooting) for more.
