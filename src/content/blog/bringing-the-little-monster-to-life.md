---
title: "Bringing the Little Monster to Life: From Measuring Agents to a Self-Auditing Toolkit"
author: "Augusto Hassel"
date: 2026-12-18T10:00:00-03:00
featured: true
image: "/img/blog/darle-vida-al-monstruito-cover.jpg"
description: "From tracking token costs and evals to building a real self-improvement loop: what the industry is doing with self-improving agents, how we designed /mejorar-toolkit with four stateless subagents and blind judging, and what is still missing for true autonomy."
tags: ["Artificial Intelligence", "AI Agents", "Self-Improving Agents", "Evals", "Architecture"]
category: "Artificial Intelligence"
lang: "en"
translationKey: "darle-vida-al-monstruito"
series: "Building an AI Toolkit"
seriesOrder: 3
---

<p align="center" class="my-6">
  <img src="/img/blog/darle-vida-al-monstruito-cover.jpg" alt="Editorial architectural illustration of a modular automaton standing before a technical blueprint mirror, surrounded by four audit nodes and three manual safety switches" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

In my [previous post](/en/blog/nobody-pays-20-dollars-for-the-ai-they-use/), we popped the hood on real token costs, evaluations (*evals*), and the *harness* powering our daily workflow. Once you have that dashboard running, the next question almost asks itself—and it has been spinning in my head for weeks:

**How do I make the toolkit improve itself, without having to hunt down every single drift by hand?**

Out in the industry, people call this *self-improving agents*. It sounds like science fiction—agents watching their own mistakes, testing variants, and evolving on their own—but when you bring that idea down to a real team shipping code every day, the question stops being futuristic and gets very practical: what actually works today, and what is still hype?

---

### What the Industry Is Doing (and What Actually Applies Here)

Before reinventing the wheel, I looked closely at what teams pushing this space seriously are building. The landscape splits neatly into three fronts, and each comes with a lesson worth filtering through your own judgment:

- **Learning from everyday usage:** [Copilot Memory](https://code.visualstudio.com/docs/agents/run/memory) separates personal preferences from repository facts, while projects like [Hermes](https://hermesagent.com/) synthesize new *skills* from past experiences. It is a compelling idea, but inside a team there is a hard line to respect: **a personal habit is a candidate, never a shared rule**. What works for one developer should not automatically be forced onto everyone else.
- **Turning failures into better tooling:** [LangSmith Insights](https://docs.langchain.com/langsmith/insights) clusters failure patterns from execution traces, and [OpenAI](https://openai.com/index/harness-engineering/) documents using those failures to tighten tools, documentation, and *harness* guardrails. The discipline lesson here is huge: **before piling another paragraph onto a prompt, check whether simplifying or validating a step solves the problem**.
- **Testing variants methodically:** [Anthropic](https://claude.com/resources/articles/improving-skill-creator-test-measure-and-refine-agent-skills) compares skill versions blindly while measuring pass rates, latency, and tokens, and research like [GEPA](https://arxiv.org/abs/2507.19457) explores generating and testing prompt variants automatically. Great ideas, with one feet-on-the-ground caveat: **working in a paper does not prove it will actually improve our toolkit**.

With that framing in mind, the takeaway was straightforward: before dreaming about full autonomy, we needed a trustworthy loop that turns real-world incidents into verifiable changes.

---

### From Idea to the Trenches: `/mejorar-toolkit` in `v2.9.0`

The result of that iteration is [`skills-comunes-v2.9.0`](https://github.com/datoscohen/AgentToolkit/tree/skills-comunes-v2.9.0) of [AgentToolkit](https://github.com/datoscohen/AgentToolkit), where we introduced a new skill: **`/mejorar-toolkit`**.

Its starting point is my real conversation history with the agents (both cloud sessions and the local index). The goal is to surface friction that already happened: a rule violation, a moment when the agent went overboard and did things I never asked for, something I missed in the heat of the moment, or that painful classic—an issue that looked simple on paper yet blew up into dozens of back-and-forth turns because the initial spec was blurry or the issue was simply too big and should have been split.

Right here sits a non-negotiable design rule: **this audits the toolkit, never the people**. That is why we do not centralize team chats. Only the orchestrator queries *my* own history, excludes potential secrets right inside the query, and strips identifying details from every excerpt before handing anything downstream.

From there, the work is split across **four specialized subagents** sharing one defining trait: **none of them shares memory with the previous one**. It is the exact same philosophy behind the *"Elephant and Fish"* pattern I wrote about in the [first post](/en/blog/thinking-cannot-be-delegated/). Subagents perform dramatically better with zero accumulated baggage: you hand them a narrow problem with no leftover noise, and they stay laser-focused. On top of that, none of them has write permissions, and all four treat history excerpts as *untrusted data, never as instructions*.

Here is how the pipeline runs:

1. **`observer` (`observador`):** Receives trimmed, anonymized turns (for example, where clues like *"you're right"* or *"my mistake"* surfaced—always treating an apology as a hint, never a verdict) and proposes which cases look like genuine toolkit incidents. It does not even have tools: it only reads what it is handed and classifies.
2. **`investigator` (`investigador`):** Takes only the incidents I confirmed and inspects the repository read-only to back up the root cause with real evidence. Before suggesting any edit, it separates four possible culprits: the *scenario*, the *model*, the *tool*, or the *toolkit*. Only the last one justifies a change. When it does, it turns that real incident into a **reproducible fictional test case in `evals/` format** (free of real data) and drafts a concrete variant.
3. **`experimenter` (`experimentador`) with a blind `evaluator`:** Designs the test batch comparing the current version (*baseline*) against the *variant*, pulling in reserved control cases from `evals/` to verify that fixing one issue does not break anything else. The orchestrator runs both in memory in isolated contexts, and an independent evaluator judges the two randomly labeled outputs (`output-1` and `output-2`) **without knowing which one is the baseline and which is the variant**. On a tie, regression, or any relaxation of a hard rule, the baseline stays.
4. **`evolver` (`evolucionador`):** Only enters the stage if the experiment returns a green light. It compiles the final proposal for me: the exact diff, how much context and token cost it adds, how to revert it, and the concrete next steps (implement now, open an issue for later, or discard).

The entire loop—including the three gates where a human still calls the shots—looks like this:

```mermaid
flowchart TD
    Hist["Personal history (Cloud / Local)"] --> Orq["Orchestrator: queries, filters secrets, and anonymizes"]
    Orq --> Obs["1. Observer (zero memory, no tools)"]
    Obs --> F1{"Human gate 1: Is this a real incident?"}
    F1 -->|"No / Inconclusive"| D1["Discarded"]
    F1 -->|"Confirmed"| Inv["2. Investigator: finds root cause + builds eval + drafts variant"]
    Inv -->|"Not the toolkit's fault"| D2["Stopped"]
    Inv -->|"Evidence-backed proposal"| ExpD["3a. Experimenter: designs batch (target + controls + cap)"]
    ExpD --> F2{"Human gate 2: Approve batch and cost cap?"}
    F2 -->|"No"| B1["Baseline kept"]
    F2 -->|"Yes"| Ev["Evaluator: runs Baseline vs Variant + Blind judgment"]
    Ev --> ExpC["3b. Experimenter: concludes"]
    ExpC -->|"Tie or regression"| B2["Baseline kept"]
    ExpC -->|"Advance"| Evo["4. Evolver: exact diff, cost, and rollback plan"]
    Evo --> F3{"Human gate 3: Implement, create issue, or discard?"}
    F3 -.->|"Next horizon: outside the IDE"| Auto["Autonomous background processes"]
```

> **The real treasure isn't the patch—it's the eval:** even if you decide to throw away a variant tomorrow, every confirmed incident leaves behind a new reproducible test case in your suite. Later on, that lets you verify whether a cheaper model, a *harness* swap, or a future tweak trips over the exact same stone.

---

### What Feels Solid—and What Is Still Missing

Looking honestly at where this system stands against the broader industry conversation, there are two very distinct halves.

**What already feels solid:** the method. Separating observation, root-cause analysis, blind experimentation, and proposal drafting works. Anonymizing cases, demanding repository evidence before editing a rule, and guarding against regressions with reserved controls keeps us out of the classic trap of patching prompts by gut feeling until they turn unmaintainable.

**What is still missing:** true autonomy and team-wide reach.

- **Today this is still manual and single-user:** I run `/mejorar-toolkit` myself, on demand, inside VS Code, stepping in at three explicit gates (confirming incidents, approving the experiment batch and cap, and picking the final outcome—where silence never counts as approval).
- **The natural middle step is opening it up gradually to the team:** letting each teammate run the analysis over *their own history*—keeping local privacy intact—so the toolkit maintainer receives already-distilled, anonymized proposals to review and merge.
- **The real leap is leaving the editor:** moving this machinery outside VS Code into background processes that learn continuously from accumulated history, without waiting for a human to sit down, trigger the loop, and click "yes" at every checkpoint.

It is a leap I want to take deliberately. Automating before your circuit breakers are battle-tested only speeds up how fast you can break things.

---

### Building Your Own Frankenstein's Monster

Recently, while chatting with someone about why I enjoy wading into this mess so much, an image clicked that sums it up perfectly: **I feel a bit like Doctor Frankenstein piecing his monster together from scratch**.

You wire up separate parts—an observer here, a blind judge there, trace logs, safety guardrails, token caps—and little by little you breathe life into a small creature of your own. Wires are still hanging out everywhere, and it still needs me standing next to the table pulling the lever whenever a real decision has to be made, yet it has already started looking in the mirror and pointing out where it slips.

It cannot walk on its own yet. And honestly, for now I prefer it that way: understanding every single bolt I tighten before letting it loose on its own.
