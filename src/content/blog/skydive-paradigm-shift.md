---
title: "Skydive and a New Paradigm Shift: When AI Stops Reading Code and Takes Over the Desktop"
author: "Augusto Hassel"
date: 2026-12-20T20:00:00-03:00
featured: true
image: "/img/blog/skydive-cambio-de-paradigma-cover.jpg"
description: "First impressions trying Skydive on Windows, how my personal assistant (Karina) alerted me the moment it shipped, pairing it with Codex and Antigravity, and why I ended up upgrading from USD 20 to USD 100."
tags: ["Artificial Intelligence", "Skydive", "ChatGPT", "Productivity", "Dev Containers"]
category: "Artificial Intelligence"
lang: "en"
translationKey: "skydive-cambio-de-paradigma"
syndicate: true
---

<p align="center" class="my-6">
  <img src="/img/blog/skydive-cambio-de-paradigma-cover.jpg" alt="Editorial architectural illustration of a minimalist desktop workstation with layered blueprint windows controlled by a glowing amber voice sphere connected to an isolated Linux container" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

This post is a little different from the previous ones: rather than popping the hood on a specific architecture, I want to share a few things that have been catching my eye lately—and in particular, my first experience with **Skydive** in ChatGPT.

It genuinely feels like another paradigm shift—or at least one that completely shook up my daily workflow—and it's worth putting it into words before the industry buries it under next week's launch.

---

### First, Karina's heads-up

I found out almost by chance (I think on Instagram, from the official account) that OpenAI had launched **Skydive**—the ChatGPT mode that sees your screen in real time and controls your computer by voice or text—but that it was initially Mac-only (it launched on **December 14**).

Instead of obsessively refreshing news feeds, I asked **Karina**—my personal assistant, an OpenAI *dot*—to remember I cared about it and keep an eye on it. Literally four days later, on **December 18**, she pinged me herself: *"It just launched for Windows."*

And it's not the first time she's caught me off guard. Not long ago she hit me with one of those reminders that saves your whole week: *"World Championship registration opens in a month—check if you're signing up."* Not only did she remember, she had already pulled all the races I ran this year, checked my times to confirm I qualify, and even sketched out a travel plan knowing I want to head somewhere else afterward.

Seeing a personal assistant operate that proactively was already impressive. Having it actually reach into my desktop was the tipping point.

---

### The first thing that blows your mind: speed

As soon as I tried it on Windows, what struck me most was the **speed**. Talking to your computer knowing it sees absolutely everything on screen—*"open that window, make it bigger, click here, look this up, compare these two"*—has almost zero friction.

**Quick caveat:** since Plus gets it as a beta/promo with **one hour of weekly usage**, there's a catch: **it's not one hour of you speaking**. If you leave it running in silence with active listening on, the clock keeps ticking. You'll burn through it fast if you're not paying attention.

---

### The real trick: Skydive + coding agents

After a short while, I realized where it shines brightest isn't replacing the tools I already use, but **pairing it with ChatGPT, Codex, Antigravity, or whatever else is on your desk**.

Some tasks are just clunkier for a traditional coding agent: juggling multiple windows, bouncing between separate apps, configuring several *dev containers*, or spinning up Linux environments from scratch. Sure, a lot of that can be done from the terminal, yet it felt absurdly intuitive to **ask an AI for the steps and let Skydive execute them on my machine**.

That also opens a huge door I haven't even fully walked through yet: having Skydive solve something manually, **take notes on what it did**, and hand those notes to a coding AI to turn the whole thing into a proper automation.

---

### My pilot project: replicating *dev containers* outside VS Code

Coming from the VS Code world, I love *dev containers*. The problem is I haven't found the exact same experience in **Codex** (when using its standalone interface) or in **Antigravity**. Today I use Antigravity inside VS Code with its chat panel, but working inside a *dev container* means losing key capabilities—like browser access.

It was one of those projects I kept kicking down the road due to lack of time: the closest workaround was virtualizing an Ubuntu machine and installing everything inside.

So I laid it out for Skydive: *"We need to figure out a way to replicate a dev container."* Almost immediately it analyzed the problem and started generating the full configuration to virtualize the machine. Not just that—we got all the way to **a Windows shortcut** that spins up a container running Linux with Antigravity inside and opens the Windows UI already connected to that environment.

As a pilot, it was awesome. I've already handed the next phase off to **Codex** to design the strategy for rolling this out across all my personal repos (some live on Antigravity, others on Codex, while day-job work stays on GitHub Copilot).

---

### I caved: from USD 20 to USD 100

One hour a week runs out way too fast. So **I clearly caved**: I upgraded to **Pro**—which gives **5 hours a week**—jumping from USD 20 to USD 100 a month. I'll try it for at least a month and see how far it takes me.

The plan is to ride that momentum on my ongoing projects and, if time allows, dive into something that's been sitting high on my wishlist: **exploring how to reverse-engineer something like this and run it with local models**.

---

### A tough (and wildly fun) time

Truth is, it's a **ridiculously fun** moment to be in this industry. Something new ships constantly—across IDEs, OpenAI, and **Claude Code** dropping updates every day and a half—making it nearly impossible to keep up with everything.

It's a bit exhausting trying to track the pace, sure. But sitting down at the computer to see what you can build has never been more entertaining.
