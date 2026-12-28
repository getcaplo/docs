# Add an agent to your website

> The short path from a published agent to a chat widget on your site.

Once an agent is published, three things put it on your website: a published widget design, a website channel that serves the agent’s version, and the channel’s embed code on your pages. This page is the short version; [Install the widget](/channels/website-widget/install/) covers every option.

![The Caplo website widget open on caplo.si, showing its welcome screen](/_astro/widget-caplo-si-welcome.BtUdm0fU_5VYxL.webp)

## Before you start

* A published agent. If you do not have one yet, follow [Build your first agent in the console](/get-started/quickstart-console/) or [Build your first agent with the CLI](/get-started/quickstart-cli/).
* The **Owner**, **Admin** or **Builder** role, which can configure channels and widgets.
* Your website’s origin: the scheme and host, without a path, such as `https://www.example.com`. For local development you can use `http://localhost:3000`.

## Steps

1. **Publish a widget design.** In the console, open **Widget designs** and select **Create widget design**. Name it, select **Create widget design**, and adjust colours, logo and welcome screen if you like. Select **Save draft**, then in **Publish and install** select **Publish changes** and **Publish version**. See [Design the widget](/channels/website-widget/design/).

2. **Create a website channel.** Open **Channels** and select **Create channel**. Choose **Live chat widget** and select **Continue**. Enter a **Channel name**, choose the **Agent** and the **Agent version** to serve, and select **Set up connection**.

3. **Allow your website.** Enter your site in **Allowed website origin**. To add another origin, such as a staging site, select **Add origin**. Choose the **Widget design** and select **Continue**. The widget refuses to load on any origin you have not listed.

4. **Choose where handoffs go.** To let the agent pass a conversation to your team, check **Transfer to a human** and choose the inbox under **Send conversations to**. You can leave it off and change it later. Select **Create channel**.

5. **Apply the design.** Caplo opens the new website entry point. On the **General** tab, under **Appearance**, choose the **Widget design** and its **Version**, then select **Apply version 1** and confirm. Applying takes effect right away.

6. **Copy the embed code.** On the **Install** tab, select **Copy embed code**. It looks like this:

   ```plaintext
   <script
     src="https://api.caplo.si/v1/messaging/widget/loader.js"
     data-widget-id="<WIDGET_ID>"
     async
   ></script>
   ```

   A design with the inline layout adds a `<div>` that marks where the chat appears; copy both parts.

7. **Add it to your site.** Paste the code into your site’s HTML just before `</body>`, on every page that should show the widget. In a site builder or CMS, use its custom code or footer script setting.

8. **Check it.** Load a page on an allowed origin. The launcher appears, and opening it shows the agent’s greeting.

Note

If your site sends a Content-Security-Policy header, the widget is blocked until you allow Caplo’s sources. The **Install** tab lists the exact additions under **Content Security Policy additions**. See [Install the widget](/channels/website-widget/install/).

## After you go live

* **New versions do not reach the website on their own.** When you publish the agent again, open the channel and select **Update to** the new version (or **Change version** to pick any version), or run `caplo channel deploy "<CHANNEL_NAME>"`. New conversations use the new version; conversations in progress keep the one they started with. See [Channels](/concepts/channels/).
* **The embed code stays the same** when you apply a new design version, unless you switch between the popup and inline layouts.
* **Conversations** appear in the console under **Conversations**, where your team can read them and take over. See [Conversations and handoff](/concepts/conversations-and-handoff/).

If something does not work, see [Troubleshoot the widget](/channels/website-widget/troubleshooting/).
