# Connect a Telnyx number

> Connect your Telnyx account, route a number to Caplo with an FQDN SIP connection, set up transfers, test a call, and remove the number again.

Caplo answers calls to your Telnyx numbers through a Telnyx FQDN SIP connection. Caplo creates the connection and moves the number you choose onto it when you select **Set up for me**, or you do it yourself in the Telnyx portal. Caplo never buys numbers, and changes nothing else in your account. For how phone channels work as a whole, see [Phone calls](/channels/phone/).

## What you need

| Value                 | Where to find it in Telnyx                                                 | What Caplo does with it                                                                    |
| --------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Telnyx API v2 key** | The portal’s account settings, under **API Keys**. Create a key for Caplo. | Reads the account’s phone numbers and SIP connections, and sets up the numbers you choose. |

Buy the number in Telnyx first, or use one you have there. A Telnyx trial account can only call, and be called by, its one verified number, so upgrade it before customers call.

Caplo changes something in Telnyx only when you select **Set up for me**. It stores the key encrypted and never shows it again. You also need a role that can manage integrations (Owner, Admin or Developer), and phone numbers enabled for your workspace. See [Before you start](/channels/phone/#before-you-start).

## Connect the account

1. In the console, open **Channels** then **Channel accounts**, then select **Add account** on the **Telnyx** card.

2. Enter an **Account name** and the **Telnyx API v2 key**, then select **Add account**. Caplo checks the key with Telnyx and lists the account’s voice numbers.

   To sign in at Telnyx instead of using a key, choose **Telnyx OAuth** as the connection method and select **Continue to Telnyx**. Telnyx asks you to let Caplo read and change your numbers and voice settings; Caplo needs both to set a number up.

3. **Connection details** opens with the account’s numbers. **Set it up yourself in Telnyx** shows what a connection of your own needs:

   | Field                         | Use                                                                                                                 |
   | ----------------------------- | ------------------------------------------------------------------------------------------------------------------- |
   | **SIP host**                  | The address Telnyx sends calls to.                                                                                  |
   | **Port and transport**        | The port and protocol for that address, for example TLS.                                                            |
   | **SIP URI**                   | The same address as a single SIP URI, for settings that ask for one.                                                |
   | **Username** and **Password** | To ring people from this number. Caplo created them for this Telnyx account. Select **Reveal** to see the password. |

Connecting changes nothing in Telnyx. Your numbers keep their current routing until you set them up.

## Let Caplo set the number up

Select **Set up for me** beside the number, in **Connection details** or while you create the phone channel. If the number is on another connection or application, Caplo names it and asks you before it moves the number. In your Telnyx account, Caplo then:

* creates an FQDN connection whose name starts with **Caplo**, with the address, number formats and credentials calls need
* creates an outbound voice profile whose name starts with **Caplo**, which allows the United States, Canada and the countries you have numbers in
* assigns the number to the connection

The next number you set up uses the same connection. If a step fails, select the button again: Caplo carries on where it stopped. To ring people in other countries, add them to that voice profile in Telnyx.

If the number shows **Ready to connect**, [set up a phone channel](/channels/phone/#set-up-a-phone-channel) for it.

## Set the number up yourself

1. In the Telnyx portal, open **Voice**, then **SIP Trunking**, and create a SIP connection of type **FQDN**. Add Caplo’s **SIP host** with the port shown in **Connection details**, and choose it for inbound calls. Copy the values rather than typing them.

2. On the **Inbound** settings, set the **Destination number format** and the **Origination number format** to **+E.164**. Telnyx starts with other formats, which leave out the plus or the country code, and then the agent does not see who is calling.

3. Also on **Inbound**, set the **SIP transport protocol** to the one shown in **Connection details**, such as TLS. Telnyx starts with UDP. **Encrypted media** can be SRTP or off.

4. Assign the phone number to this connection.

5. Back in Caplo, select **Refresh account and numbers** in **Connection details**. The number should now show **Ready to connect**.

6. Create a phone channel for the number. See [Set up a phone channel](/channels/phone/#set-up-a-phone-channel).

Saving the channel creates the number’s route in Caplo. It shows **Provisioning** and then **Ready** under **Number routes**.

Caution

Assigning a number to the connection replaces how Telnyx handled its calls before, such as a Call Control application. Numbers on a Call Control application or any connection type other than FQDN cannot be connected to Caplo until they move.

You can use one FQDN connection for every number you send to Caplo from the same Telnyx account. The username and password belong to the Telnyx account you connected in Caplo, not to a single number.

## Transfers

**Cold transfers** ask Telnyx to transfer the call (SIP REFER) to the person’s number or SIP address. Turn on **Confirm blind transfer** on the FQDN connection. Without it, Telnyx reports the transfer as done before the person answers, so a busy line ends the call and the agent cannot carry on.

**Warm transfers**, and lines where [your team answers first](/channels/phone/#choose-who-answers-first), make a new call from your Telnyx account to the person:

* Under **Outbound calls authentication**, choose credentials and enter the **Username** and **Password** from **Connection details**.
* On the **Outbound** settings, choose an outbound voice profile.
* In that profile, allow every country you want to ring. A new profile allows only the United States and Canada.

**Who answers calls** on the channel tells you when the profile or **Confirm blind transfer** is missing. It cannot see which countries the profile allows, so use **Test** under **People to call** to be sure a phone rings.

The transferred call is billed to your Telnyx account.

## Test a call

1. Check that the number shows **Ready** under **Number routes** in **Connection details**.
2. Call the number from a phone. You should hear the agent’s greeting.
3. Talk to the agent, try interrupting it, and hang up.
4. Open **Conversations** and find the call on the channel to read the transcript.

Number discovery does not prove that audio works both ways, so make a real call after every change to the connection.

## Keep the account current

Caplo checks a Telnyx account’s numbers and connections automatically about once an hour, and whenever you select **Refresh account and numbers**. After you change something in Telnyx, refresh to apply it straight away.

If Caplo cannot check the account for 24 hours, for example because the API key was deleted in Telnyx, its numbers stop taking calls until a check succeeds. Change the credentials to fix it.

To replace the API key, open the menu beside the account under **Connected accounts**, select **Change credentials** and enter the new values. The SIP username and password stay the same, so you do not need to change the connection in Telnyx.

## What not to change in Telnyx

While a number serves a phone channel, leave these as they are:

* The connection’s host, port and transport. Without them, calls never reach Caplo.
* The connection’s username and password.
* The two number formats, and the PCMU codec, on the connection.
* The number’s assignment to the connection, and the connection’s enabled state. A disabled connection stops calls.

If you change any of them, select **Refresh account and numbers** in Caplo and make a test call.

## Remove a number

1. In Caplo, open the number’s channel and select **Pause channel**. New calls are disconnected; calls in progress finish.
2. In Telnyx, assign the number to another connection or application.
3. In Caplo, select **Refresh account and numbers**, or wait for the next automatic check. The number shows **Needs setup** and its route **Disconnected**.

Phone channels cannot be deleted, and a number stays tied to the channel it was first connected to. To have another agent answer the number, change the channel’s agent instead.

To stop all numbers of a Telnyx account at once, open the menu beside the account under **Connected accounts** and select **Turn off**. Its numbers stop taking calls until you select **Turn on**.

## Troubleshooting

Blockers next to a number in **Connection details**:

| Message                                                                                  | Fix                                                                                                                       |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| The number is no longer available in this account.                                       | The number was released or moved. Check the account in Telnyx, then refresh.                                              |
| Enable this account connection.                                                          | The account is disabled in Caplo. Select **Enable**.                                                                      |
| Refresh the account and numbers.                                                         | Caplo could not check the account for more than 24 hours. Check its API key, then select **Refresh account and numbers**. |
| Not set up for Caplo yet                                                                 | Select **Set up for me**, or assign the number to an FQDN connection yourself.                                            |
| Enable the number’s SIP connection in Telnyx.                                            | The connection is disabled in Telnyx. Enable it, then refresh.                                                            |
| Assign the number to an FQDN SIP connection configured with the SIP connection settings. | The number is on another connection type or none. Assign it to the FQDN connection, then refresh.                         |

**No numbers that take calls found.** Buy a number in Telnyx, then refresh.

**Adding the account fails.** Check that the API key is active and belongs to the account.

**The call connects but there is no audio.** Check that the connection offers the PCMU (G.711 μ-law) codec.

**Calls are not answered.** Check the connection’s host, port and transport against **Connection details**, that the route is **Ready**, and that the channel is not paused. See [Troubleshooting](/channels/phone/#troubleshooting) for more.
