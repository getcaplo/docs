---
title: Build with the console assistant
description: Ask the console assistant to build and change agents, tools, knowledge and channels, and to answer questions about your conversations, usage and billing.
sidebar:
  order: 5
  label: Console assistant
---

The **Assistant** page, under **Home** in the console, is a chat that builds and runs your workspace for you. Describe what you want, such as "build a returns agent that looks up orders" or "why did conversations fail yesterday?", and it does the work with the same tools the console uses. It is in preview and appears when your workspace has the assistant feature.

## What it can do

- **Build**: create and change agents and their instructions, knowledge bases and files, tool packages (writing, building, testing and publishing them), evaluation suites, widget designs and channels, then publish releases.
- **Answer**: list what the workspace has, read conversations and what happened in each turn, count conversations, failures, handoffs and response times over a date range, and report charges, your balance and balance activity.
- **Explain**: it reads these docs before it builds something, so it follows the same steps they describe.

It acts as you, with your role. It cannot do anything you could not do in the console yourself.

## Approvals

The assistant changes drafts freely. Changes your customers would see, such as publishing a release, deploying it to a channel, creating or changing a live channel, pausing a channel or deleting something, wait for your approval. The chat shows what it wants to do; choose **Approve** or **Reject**. When you reject a change, the assistant does not try it another way; tell it what you want instead.

## Chats

- **Model and effort**: pick a model and how hard it thinks for each message. Your workspace's models settings decide which models are offered.
- **Stop, edit and regenerate**: stop a reply at any time and keep what it wrote so far, edit an earlier message to rerun from there, or regenerate a reply.
- **Context**: the meter beside the message box shows how full the chat is. Near the model's limit, the assistant summarizes the earlier messages, keeping the names and ids of what it changed, and carries on. Start a new chat for an unrelated task.
- **Dates**: each message carries your browser's time zone, so "yesterday" and "this week" mean your days.
- **History**: search, rename and archive chats from the list. Chats are yours; other members cannot see them.

## Memory

With memory on, the assistant can keep short notes about your preferences or your workspace across chats, such as which agent you usually work on. It never keeps secrets or customer data. Turn memory off, or remove a note, in the assistant's settings.

## Cost

The assistant's model use is charged at the provider's list price, like the AI your agents use. It appears as its own **Assistant** line on the **Charges** tab of **Usage**, and in **Balance activity** on **Plan & billing**. See [Usage and charges pages](/usage/usage-and-statements/).
