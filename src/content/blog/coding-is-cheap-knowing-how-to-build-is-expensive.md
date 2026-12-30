---
title: "Coding Got Cheap; Knowing How to Build Got Expensive"
author: "Augusto Hassel"
date: 2026-12-30
featured: true
image: "/img/blog/desarrollar-es-barato-cover.jpg"
description: "A year-end reflection on AI's leap: individual velocity vs. team bottlenecks, the trap of immediate utility, the hidden security bill, and why we aren't at the corporate toolkit that replaces engineering judgment yet."
tags: ["Artificial Intelligence", "Software Engineering", "Security", "Architecture", "Engineering Culture"]
category: "Artificial Intelligence"
lang: "en"
translationKey: "desarrollar-es-barato-saber-desarrollar-es-caro"
series: "Building an AI Toolkit"
seriesOrder: 5
syndicate: true
---

<p align="center" class="my-6">
  <img src="/img/blog/desarrollar-es-barato-cover.jpg" alt="Isometric architectural editorial illustration of a glowing amber geometric cube resting on a split platform: fractured pillars, loose wires, and an open gate on the left versus reinforced trusses, steady conduits, and a locked security gate on the right" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

I hesitated quite a bit before writing this post instead of leaving it buried in private notes. The earlier entries in this series had a clearer technical anchor: architecture, costs, *evals*, containers. What I want to put into words today is different. It comes less from certainty and more from a nagging discomfort that has been following me into the end of the year.

Looking back, 2026 has been wild. At the start of the year we weren't even close—not by a mile—to where we are today in how we use AI to code and work.

A few months ago, when I started assembling my *Frankenstein's monster* in parallel—one toolkit for day-to-day work and my [personal AgentToolkit](https://github.com/augustohassel/AgentToolkit) for side projects—the goal was straightforward: rethink workflows and mental models to simplify how we build software. Along the way, without looking for them, I ran headfirst into much more uncomfortable questions about where our industry is headed.

---

### What speeds up an individual often stalls the team

There is an asymmetry I already touched on in [Nobody Pays $20 for the AI They Use](/en/blog/nobody-pays-20-dollars-for-the-ai-they-use/), and it only gets sharper as the months go by: **for an individual developer, AI boosts output dramatically; at the team level, the math doesn't scale the same way**.

Sure, every person produces a lot more. Yet that raw velocity usually just shoves the bottleneck downstream, creating a massive logjam at pull requests. Once generating a thousand lines of code takes minutes, the real constraint is no longer who writes it—it's who understands, reviews, integrates, and takes ownership of what lands in the repository.

That gap—between how fast we produce and how much we can actually absorb and verify—is where the cracks start showing.

---

### "AI amplifies intelligence and disguises stupidity"

There is a line that has been rattling around in my head for a while. It's harsh, I know, and it's hard to say out loud without sounding arrogant, yet it captures the current moment uncomfortably well:

> **AI amplifies intelligence and disguises stupidity.**

Before anyone takes offense, it's worth clarifying what I mean—because this isn't about smart people versus dumb people, it's about **judgment versus speed without fundamentals**. And every single one of us falls into that second bucket sooner or later.

In my [previous post](/en/blog/because-i-could/), I openly admitted how I ended up designing an entire virtualized environment platform just to publish a blog post. Every individual step was technically sound, every script passed its checks, and AI happily matched my pace. The mistake wasn't syntax; it was judgment. The tooling made an unnecessary detour look like serious engineering.

When you bring judgment to the table, AI multiplies you: it clears away friction, lets you test a hypothesis in an afternoon, and frees you to think a level higher. When judgment is missing—or when you stop pausing to use it—AI won't tap you on the shoulder to warn you: **it hands you something neat, convincing, and working that hides the void underneath**.

---

### The trap of immediate utility

You see it everywhere now—it has already become meme material—how people without a technical background or with very little experience are suddenly building technical solutions with AI.

And there is something worth admitting without sugarcoating it, otherwise the analysis rings hollow: **for those of us who come from traditional software engineering, watching that happen can feel overwhelming**.

It's happening across the entire industry. There are internal requests, automations, or small tools that engineering teams never get around to prioritizing because of limited time or headcount. Then someone opens an AI chat, builds a working version in a couple of hours, and hands it to the user. **It works for the person using it, full stop.**

Standing in front of that immediate utility to say *"Hold on, this has no tests, doesn't follow best practices, and nobody audited how it stores data"* usually falls completely flat. It sounds like red tape, resistance to change, or turf protection.

The real issue isn't who wrote the code or whether the tool is useful today. The issue is **failing to scope the whole problem**: assuming software engineering ends the moment a button does what you asked.

```mermaid
flowchart TD
    P["Specific business need"] --> G["Fast AI generation"]
    G --> D1["Day 1 — What everyone sees"]

    subgraph Visible ["Immediate utility"]
        D1 --> U["It works and solves today's problem"]
    end

    U -.-> D2["Day 2 onward — What goes unmeasured"]

    subgraph Invisible ["The real cost of owning software"]
        D2 --> M["Maintaining old code and dependencies"]
        D2 --> T["Testing changes without breaking existing behavior"]
        D2 --> PL["Planning and managing evolution"]
        D2 --> S["Controlling access, secrets, and security"]
        D2 --> R["Responding when production breaks"]
    end
```

Developing software was never just about building new things. It is about **maintaining old things**, planning what happens when a business rule shifts, managing integrations, testing that a fix doesn't break the other side of the system, and owning it six months later when nobody remembers how the rushed version worked.

When creation costs almost nothing while maintenance keeps costing the same—or more, because nobody actually read what was generated—Day 1 utility can turn into a brutal bill.

---

### When the invisible bill comes due in production

Failing to scope the full lifecycle has an even sharper edge right now: **AI didn't just make building without a safety net cheaper; it made attacking cheaper, too**.

You don't have to speculate in the abstract. Just looking at what 2026 left behind—including headlines from the last couple of weeks—shows where that bill lands:

- **Code that "worked" with the front door wide open:** early in the year, **Moltbook**—a social network for AI agents built entirely through *vibe coding*—became the textbook cautionary tale. Researchers at [Wiz](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys) found its Supabase production database wide open to the public internet: the public key sat in client-side code with no *Row Level Security* policies enabled, exposing roughly 1.5 million API tokens, emails, and private messages. The app did what it was supposed to do; what was missing was everything the user never sees.
- **The dev workflow itself as an attack vector:** in December, [AIR Security](https://www.air.security/blog-posts/ai-hulud) documented the **AI-Hulud** campaign, which used stolen GitHub tokens to inject malicious configuration files and *hooks* targeting Claude Code, Cursor, Gemini CLI, and VS Code across nearly 400 repositories. Simply opening an infected repo triggered credential theft. Blind trust in agentic tooling is already an attack surface.
- **Security is hard even at the highest tier:** in this very last week of the year, [Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) confirmed an intrusion into a standalone cloud testing environment over Christmas via a compromised employee credential, resulting in the exfiltration of code from versions of Gemini 4 Hydrogen and Carbon. Obviously that isn't *vibe coding*—it's a sophisticated attack against a company with world-class security teams. And that is precisely the point: **if even the giants have to fight for every boundary around credentials and isolated environments, pushing blindly generated code into production without basic guardrails isn't agility; it's just waiting your turn**.

---

### The toolkit that doesn't exist yet (but probably will)

All of that said, I don't think the answer is digging into a trench and insisting that non-technical people will never build serious software.

Quite the opposite: my gut tells me that **eventually we will reach a point where every company runs its own internal toolkit**—a platform with built-in rules, validations, sandboxes, and automated checks—capable of guiding a non-technical person step by step so that whatever they build complies with security, governance, and engineering standards by design. In a way, what I've been experimenting with in [Bringing the Little Monster to Life](/en/blog/bringing-the-little-monster-to-life/) points in that direction, even if on a much smaller scale.

Still, what hands-on experience in the trenches tells me is simple: **we aren't there yet**.

Until that floor truly exists—and likely even after it does—technical profiles remain, in quotation marks, necessary. I put "necessary" in quotes on purpose: not because anyone is irreplaceable at typing syntax, but because **someone will always need to hold the abstract thinking above the system**, draw the boundaries, design those safety nets, and own the consequences when pieces collide.

---

Someone once told me something that hits a lot harder today than when I first heard it: **building software was going to get very cheap, while knowing how to build software was going to get very expensive**.

They were right.

Today, building something simple is dirt cheap and almost anyone can do it. Knowing how to build—knowing everything you have to account for so it survives, scales, and doesn't blow up in your face—is still expensive.

The question I'm closing the year with isn't technical. It's whether companies are willing to pay for that judgment before the inevitable happens.
