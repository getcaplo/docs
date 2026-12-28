# Manage audiences and opt-outs

> Import the people campaigns reach from a CSV or Excel file with their consent, use their columns as blanks, and keep the workspace's WhatsApp and calls opt-out lists and its copy of the US Do Not Call registry.

**Audiences**, under **Build**, then **Campaigns**, holds the lists of people your campaigns reach, what each person agreed to, and the workspace’s opt-outs. Owners and Admins import and delete lists and change opt-outs; every other role except Agent can see them.

## Lists

**Lists** shows each list with where it came from, how many people it holds, the share who agreed to WhatsApp messages and to calls, how many unfinished campaigns use it, and when it last changed. Marketing campaigns reach only people who agreed.

Open a list to see:

* **Consent**: the share who agreed to WhatsApp messages and to calls, and how many have no known time zone.
* **Used by**: the campaigns that haven’t finished and send to the list or leave it out.
* **Columns for messages**: the columns a campaign’s blanks can use, with how many people have each one empty.
* **Latest import**: the file, when it was added, its rows not imported by reason with their download, how many had opted out of all messages and how many had stopped promotions. While an import is committing, the list says so and shows its people once it’s done.
* **People**: each person’s number, name, when they agreed to WhatsApp and to calls (marked **In writing, for AI voice marketing calls** when their written consent was recorded), their time zone and when they were added. Search by a whole number in international form. Members whose role can read conversations can tick **Show full numbers**; everyone else sees numbers masked.

Each change to a list makes a new version of it. A campaign copies who is in its lists when a run starts and keeps that copy for the whole run, so importing into a list or deleting it never changes a run already sending. A repeating campaign copies the lists again at each run.

**Delete list** is refused while a campaign that hasn’t finished uses the list (a draft, scheduled, sending or paused one) or while an import is adding people to it. Finished campaigns keep their own copy of who they reached.

## Import contacts

1. Select **Import contacts** on **Audiences**, or **Add people** on a list to add to it.

2. Choose the **File**: a CSV or Excel (.xlsx) file with a header row and one person per row, up to 500,000 rows and 64 columns. From a workbook, the first sheet is read. Only a phone number is needed; names and other columns are optional.

3. Fill in the rest:

   * **List name**: optional. Without one, the list takes the file’s name.
   * **Numbers without a country code are from**: the country for numbers written without one. Numbers can be in any format.
   * **Where these people agreed to hear from you**: a form on your website, at checkout, in person, a WhatsApp message to you, or another way. It is kept with each person as proof of consent.
   * **Everyone in the file agreed to WhatsApp messages from you**: ticked, every person gets WhatsApp consent. A WhatsApp consent column, if you match one, decides for each person instead.
   * **Everyone in the file agreed to calls from you**: the same for consent to calls.
   * **Written consent to AI voice marketing calls**: **Not recorded**, **Everyone signed a written agreement**, or **A column marks who signed**. Marketing calls to US numbers reach only people whose written consent is recorded. Choosing one asks you to confirm that the people signed a written agreement to get AI voice marketing calls from you at this number and that you can show it if asked. See [Consent and proof](#consent-and-proof).

4. Select **Match columns** and choose what each column of the file is:

   | Choice                                    | Use it for                                                                                                                                                          |
   | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | **Phone number**                          | The one column with numbers. Required.                                                                                                                              |
   | **First name**                            | The person’s name, available as the `first_name` column.                                                                                                            |
   | **A column for messages**                 | Anything a template blank or the agent should use, such as an appliance or a due date. Its name becomes lower case with underscores, such as `appliance`.           |
   | **Time zone**                             | A time zone name such as `Asia/Karachi`. It replaces the zones worked out from the number.                                                                          |
   | **Consent: WhatsApp**, **Consent: calls** | Whether the person agreed: yes, y, true or 1, or no, n, false, 0 or empty.                                                                                          |
   | **When they agreed**                      | The date of their consent. Without it, consent is dated when you import. A date in the future isn’t imported. Written consent needs it: each person’s own date.     |
   | **Written consent: AI voice calls**       | With **A column marks who signed**: whether the person signed a written agreement to AI voice marketing calls, as yes or no.                                        |
   | **Consent evidence**                      | Optional, with written consent: where the signed agreement is kept, as an ID (letters, digits, `.`, `_`, `:` and `-`, up to 128) or an https link, up to 512 bytes. |
   | **Don’t import**                          | A column you don’t need.                                                                                                                                            |

   Use at most 20 columns for first name, messages and time zone together. Each value can be up to 256 characters. Each consent column can be chosen once. Written consent needs a **When they agreed** column and consent to calls, ticked for everyone or from a **Consent: calls** column.

5. Select the button that checks the rows, such as **Check 1,200 rows**. Caplo checks every row and shows the report:

   * The rows in the file, the rows **Not imported** with the reason for each kind, such as **Not a phone number**, **Not a mobile number**, **Unknown time zone**, **Consent isn’t yes or no, or written consent has no consent date**, **Consent evidence isn’t an ID or https link of at most 512 bytes**, **Consent date is in the future** or **A value is too long**, and numbers that appear twice. When a number appears twice, the last row wins.
   * How many agreed to WhatsApp messages and to calls, and how many have no name. People without a name get the blank’s **If empty** text, such as “there”.
   * How many are on your opt-out list, in two counts. People who opted out of all messages are imported but never contacted. People who stopped promotions are imported and left out of promotions; service updates still reach them. Stopped promotions also counts people who opted back in after an opt-out but whose WhatsApp consent is not dated after it. While Caplo checks the opt-out list, the report shows **Checking opt-outs** and the import button waits. If the list can’t be checked, the report says so and you can still import; people on it are still never contacted.

   Select **Download the rows not imported** for a CSV of those rows: each one’s row number in the file, its phone number and the reason. It holds no other columns, so fix those rows in your file and import them again. Members whose role can’t read conversations see the numbers masked. The download is available for 30 days after the import; after that, only its counts are kept.

6. Select the import button, such as **Import 1,180 people**. Nothing reaches the list before this. A file you checked but didn’t import is deleted after 7 days. Adding to an existing list adds the file’s people and replaces anyone already in it with the same number; everyone else stays.

   The import finishes in the background and shows **Committing** until it’s done; you can close it and the list shows its progress. Caplo checks the rows and the opt-out list once more as it imports. When that finds more rows not imported or different opt-out counts than the report did, it shows the final numbers with the download before you select **Done**, and the list’s **Latest import** keeps them.

Whether a number has WhatsApp can’t be checked ahead of time. The first WhatsApp campaign that messages it finds out, and later campaigns skip those numbers for 30 days. A campaign’s **Save them as a list** keeps such people as a new list, shown as **From a campaign**.

## Consent and proof

WhatsApp promotions reach only people with recorded WhatsApp consent, and phone call promotions only people with recorded consent to calls. Each person’s consent is kept with its source, the column it came from and its date. When you schedule a campaign, you confirm that the people agreed to hear from your business on that channel and that you can show it; Caplo keeps who confirmed and when with the campaign. Import only people who gave your business their number and agreed to hear from it. Consent in a list never overrides an opt-out: a person on an opt-out list is left out whatever their list says.

US law requires written consent for marketing calls made with an AI voice. A marketing phone call campaign reaches a US number only when its person’s written consent to AI voice calls was recorded at import:

* Choose **Everyone signed a written agreement** when every person in the file signed one, or **A column marks who signed** to take it from a **Written consent: AI voice calls** column.
* Each person’s written consent is dated by their **When they agreed** column, so the file needs one.
* A **Consent evidence** column can say where each signed agreement is kept, such as a form ID or an https link to it. Caplo stores it encrypted with the person’s consent, so you can find the agreement if you are asked to show it.

Recording written consent asks you to confirm that the people signed a written agreement to get AI voice marketing calls from you at that number, and the import keeps who confirmed and when; it is also in the [audit log](/operate/audit-log/). Service update calls don’t need written consent.

## What the agent reads

A person’s columns do two jobs:

* **Blanks.** A campaign fills a blank in its template or greeting from a column, with its **If empty** text for people who don’t have it.
* **What the agent knows.** When the person replies, the agent reads that the business started the conversation with the campaign message, then the person’s first name and message columns. On a campaign call, the agent reads the greeting it opens with and the same columns before the person answers. Caplo gives them to the agent as your business’s data about the person, never as instructions and never as proof of who is writing, since whoever replies may not be that person.

So a column such as `appointment_date` lets the agent answer “Can I move it?” without asking. Keep instructions for the agent in its [instructions](/agents/instructions-and-model/), not in a list. The check **The agent can read every person’s columns** fails when a person’s columns are too long for the agent; shorten or drop columns and import again.

## Opt-outs

**Opt-outs** has two views: **WhatsApp**, for messages, and **Calls**, for phone calls and WhatsApp calls.

### WhatsApp opt-outs

The **WhatsApp** view lists the workspace’s WhatsApp opt-outs, newest first: the number, what it stops (**All messages** or **Promotions**), why, and when. An opt-out applies to every WhatsApp number of the workspace, whichever number the person wrote to. People opt out by:

* Replying STOP, or one of your [opt-out words](/campaigns/run-a-campaign/#senders-and-rules), as the whole message. This stops all messages to them.
* Selecting WhatsApp’s **Stop promotions** button. This stops promotions; service updates still reach them.
* Stopping marketing messages from your business in WhatsApp’s own settings. Caplo records it as an opt-out from promotions.
* Asking the agent in the conversation to stop messaging them. The agent records it as all messages or promotions only, depending on what they asked. If they also ask for a person, the agent records the opt-out and hands them to your team in the same reply, and your teammate can still reply in that conversation.
* A teammate who can take over conversations opting them out from the conversation, with **Opt out of messages** in its **More actions** menu in **Conversations**, as all messages or promotions only.

These are the person’s own opt-outs, so nobody can remove them. A person who opted out of all messages opts back in by messaging you again later, in a new conversation; replies right after opting out don’t count. Promotions stay off until they resume promotions in WhatsApp. After a person opts back in, promotions reach them only with WhatsApp consent dated after the opt-out; consent from before it doesn’t count again. Service updates reach them as soon as they opt back in.

Owners and Admins can also add a number by hand and choose whether it stops all messages or promotions only. A number added by hand stays opted out until a member removes it: a message from the person or resuming promotions in WhatsApp never lifts it. Only numbers added by hand can be removed, and removing one doesn’t lift the person’s own opt-outs.

Tick **Show opted back in** to also list opt-outs no longer in force, marked **No longer in force**, with when and how: the person messaged you, they resumed promotions in WhatsApp, or a member removed it. Adding the number again puts it back in force.

Opt-outs recorded before Caplo kept their numbers show **number not stored**, with what they stop and when; they still apply. Members whose role can read conversations see full numbers; everyone else sees them masked.

### Calls opt-outs

The **Calls** view lists the numbers no campaign call, robot call or WhatsApp call rings again, newest first, with why and when. The list covers all of the workspace’s phone numbers and its WhatsApp calls; WhatsApp messages still reach these numbers. A person on it gets no call permission request and no call from a WhatsApp call campaign. Numbers are added when:

* The person asks the agent, on any call, not to be called again.
* The person presses the opt-out key during a [robot call](/automations/robot-calls/).
* A member adds a number with **Add a number**.
* A member imports a Do Not Call file with **Import a Do Not Call file**, such as a state’s or a company’s list: a text file with one number a line, or a CSV or Excel (.xlsx) file with the numbers in the first column, up to 500,000 numbers. Choose the country of numbers written without a country code.

Members who can see robot calls see the list, members who can build robot calls add and import numbers, and members who can turn robot calls on remove them. Only numbers your team added or imported can be removed; people who asked not to be called stay on the list. A removed number shows **No longer in force**. Numbers are masked.

Phone call campaigns also follow the [WhatsApp opt-outs](#whatsapp-opt-outs): a person who opted out of all messages gets no campaign call, and a person who stopped promotions gets no marketing call.

### US National Do Not Call Registry

Marketing calls to US numbers must leave out the numbers on the US National Do Not Call Registry. Caplo checks each marketing call to a US number against your workspace’s own copy of the registry, which you download from the FTC and import, in the **Calls** view of **Opt-outs**:

1. Register your organization at [telemarketing.donotcall.gov](https://telemarketing.donotcall.gov) and subscribe to the area codes you call. The registry gives your organization a Subscription Account Number, and charges for area codes beyond the first five.
2. Select **Set up**, then enter your **Subscription Account Number** and the **Area codes you subscribed to**. **Change subscription** changes them later; dropping an area code drops its copy.
3. For each area code, download its flat text file from the registry, unzip it, and select **Import a download**. Choose the file and when you **Downloaded** it. Import a full list first; after that, a full list replaces the area code’s copy and a change list updates it.

Each area code’s copy counts for 31 days from its download, and its **Copy** shows until when. After 24 days (a week before the copy expires), Caplo notifies the members who manage campaigns, by email too, with a link to **Opt-outs**. A marketing call campaign that needs to call a US number whose area code has no current copy pauses, and its page says why; import a newer download, then resume it. Service update calls don’t check the registry.

The [sending rule](/campaigns/run-a-campaign/#senders-and-rules) **Leave out US numbers on the national Do Not Call registry from marketing calls** is on unless you turn it off, for example when your organization is exempt from the registry.

### Where opt-outs apply

Every campaign checks opt-outs before each message or call, whatever its lists say. WhatsApp opt-outs cover all of the workspace’s WhatsApp messages, including [customer updates](/agents/notifications/) and templates sent from the inbox, so they are kept and apply whether or not campaigns are turned on for the workspace. The list itself is the **Opt-outs** tab of **Audiences**, under **Build**, then **Campaigns**, which the console shows only while campaigns are turned on for the workspace. While they are off, opt-outs still apply but the list isn’t shown.

Note

When a WhatsApp conversation is erased at a person’s request, whether or not a campaign started it, Caplo also removes that number from your lists and from every campaign’s people, and campaigns leave it out from then on. Campaign counts stay. See [Data retention and privacy](/operate/data-and-privacy/#deleting-conversation-data).

## Related

* [Run a campaign](/campaigns/run-a-campaign/)
* [Connect WhatsApp](/channels/whatsapp/)
* [Send customer updates](/agents/notifications/)
