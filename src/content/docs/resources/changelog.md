---
title: Changelog
description: Notable changes to Caplo that affect how you build agents, tools and widgets, and to the caplo CLI.
sidebar:
  order: 1
---

Release notes for the CLI, with downloads and checksums, are on [GitHub](https://github.com/getcaplo/homebrew-tap/releases). Update with `brew upgrade getcaplo/tap/caplo` or rerun the [installer](/cli/install/).

## December 2026

- **App directory.** Connect Stripe, HubSpot, Cal.com, Notion, Google Maps and other apps from the console, and choose what agents may do with them. An agent can be kept to some branches of a business. See [Connect an app from the directory](/tools/app-directory/).
- **Web search.** Agents on Claude models can search the web, limited to the websites you choose. See [Search the web](/agents/tools/#search-the-web).
- **TikTok.** Your agent answers the direct messages and photos customers send to your TikTok business account, and your team can take over. See [Connect TikTok](/channels/tiktok/).
- **Telegram.** Your agent answers private messages on Telegram, through a bot of your own or in the chats you share with Caplo. See [Connect Telegram](/channels/telegram/).
- **Campaigns.** Send an approved WhatsApp template to the people in your lists, once, at a set time or on repeat, inside the hours you allow in each person's time zone; your agent answers every reply. Message templates moved to **Campaigns** > **Templates**, and reaching someone new is now a campaign. See [Run a campaign](/campaigns/run-a-campaign/) and [Audiences and opt-outs](/campaigns/audiences-and-opt-outs/).
- **MCP.** Claude, ChatGPT, Gemini, Claude Code and other MCP clients can build, test and publish agents, tools, knowledge and channels as you. Microsoft 365 Copilot can read your agents. See [Connect an AI assistant with MCP](/get-started/mcp-clients/).

## November 2026

- **Documentation.** docs.caplo.si launched, with guides for agents, tools, the website widget, provider keys, usage and the CLI. The [CLI reference](/reference/cli/) and the [agent](/reference/agent-yaml/), [caplo.yaml](/reference/caplo-yaml/) and [fixture](/reference/fixtures/) schemas are generated from each CLI release. Every page has a Markdown version and AI prompts for common tasks.
- **CLI 0.4.0.** Every command's help now explains its behavior and shows examples; the same text is the [CLI reference](/reference/cli/).
