---
title: "Nobody Pays $20 for the AI They Use: Tokens, Evals, and the Return of Engineering"
author: "Augusto Hassel"
date: 2026-12-07T10:00:00-03:00
featured: true
image: "/img/blog/nadie-paga-20-usd-cover.jpg"
description: "Behind $20 monthly subscriptions, the real cost of coding with AI agents is a different story. Hard-earned lessons on token economics, the productivity paradox, why prompt evals are just integration tests, and preparing for harness migrations."
tags: ["Artificial Intelligence", "AI Agents", "Architecture", "Evals", "Software Engineering"]
category: "Artificial Intelligence"
lang: "en"
translationKey: "nadie-paga-20-usd-por-la-ia"
series: "Building an AI Toolkit"
seriesOrder: 2
---

<p align="center" class="my-6">
  <img src="/img/blog/nadie-paga-20-usd-cover.jpg" alt="Editorial illustration of an architectural iceberg: a small geometric block above the waterline and a complex technical blueprint beneath it" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

In my [previous post](/en/blog/thinking-cannot-be-delegated/), I promised to pop the hood on how we designed our agentic workflow and how we started measuring what it actually costs.

One honest disclaimer up front: **I am no AI infrastructure specialist**. I have been learning the hard way, testing things in production, and fixing mistakes as they happen. I am fortunate to work in a place that gives me the freedom to experiment for real—and that forced me to collide early with realities that rarely show up in glossy social media demos.

---

### The $20 Illusion

If you use Claude Code, Codex, Cursor, or GitHub Copilot on a $10 or $20 monthly plan, there is an uncomfortable truth behind the curtain: **you are not paying the real cost of the tokens you consume**.

Those entry tiers run on massive subsidies—or light users subsidizing heavy ones—held together by rolling rate limits, weekly caps, or silent model downgrades. Reality hits the day you start doing *"serious engineering"* with agentic loops (reading repositories, running test suites, iterating on diffs) and either pay raw API token rates or measure usage with telemetry: a developer running agents intensively easily burns **$100 to $250+ per month** at list prices.

That immediately teaches you two things at once: **left unchecked, it is genuinely expensive**—because in long conversations every turn resends the entire history and costs grow quadratically—and yet **it is still far cheaper than a senior engineer**. The problem is not the sticker price; the problem is flying blind.

---

### The Other Cost: Faster Alone, Slower as a Team?

Once you start measuring seriously, you realize the token bill is not the only hidden cost. Several recent industry studies point to what is now called the *AI productivity paradox*:

- [METR's randomized controlled trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) found that experienced developers working on mature repositories actually took **19% longer** with AI tools, even though they remained convinced they were 20% faster.
- [Faros AI's research summary](https://www.faros.ai/blog/ai-software-engineering) showed that while individual output surges (+98% more pull requests), PR review times balloon by **91%** and actual team-level delivery speed stays virtually flat.
- And the [2025 DORA Report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) puts it bluntly: AI does not fix broken processes—**it is an amplifier**.

Layered on top is a deeply human trap: when building becomes so fast, **we suddenly start building things we never would have touched before**. The temptation to open new fronts or over-engineer skyrockets, and concrete deliveries end up delayed.

Both runaway token bills and team-level drag stem from the same root and call for the same remedy: **architecture**.

---

### Controlling Cost Is an Architecture Problem

When we added local telemetry (OpenTelemetry inside the devcontainer) to track the exact cost of each issue in [AgentToolkit](https://github.com/datoscohen/AgentToolkit), it became obvious that optimization is not about "writing shorter prompts"—it is about systems design:

- **Isolate context:** Heavy reads (database schemas, logs, `git diff`) run inside specialized subagents with their own context windows, returning only a compact verdict to the main chat.
- **Set explicit guardrails:** Hard tool-call caps per subagent, clean session handoffs (*Session Handoff*) before histories bloat, and Git-based shortcuts (*Fast-Path*) to skip re-analyzing unchanged files.
- **Separate thinking from typing:** Paying for a frontier reasoning model to edit two lines of an already-approved plan makes no sense—just as using a cheap fast model to audit architecture is asking for trouble.

Here is how an issue flows end to end with that separation of responsibilities and context budgets:

```mermaid
sequenceDiagram
    autonumber
    actor P as Person
    participant O as Orchestrator<br/>(chat model)
    participant AN as analyst
    participant RF as fresh-reviewer
    participant DV as developer
    participant ED as data-explorer
    participant QA as qa-verifier
    participant SU as supervisor
    participant GI as issue-manager
    participant GH as GitHub

    P->>O: /work-issue and issue number
    O->>O: Startup line: skill, tier, and model
    O->>GH: Reads issue and board (read-only)
    alt Standard or Deep
        O->>AN: Request and issue context
        AN-->>O: Report: scope, data, assumptions
        O->>RF: Only the scope and plan text
        RF-->>O: Blind spots and contradictions
    end
    O->>GI: prepare: resolve board IDs
    GI-->>O: Dry-run tables
    O->>P: Scope, questions, and dry-run
    P->>O: Confirms
    O->>GI: apply: In Progress, Sprint, and plan
    GI->>GH: Writes and re-reads
    alt Light
        O->>DV: Scoped files and agreed change
        DV-->>O: Touched files (unvalidated)
        O->>O: Verifies scope, validates, checks criteria
    else Standard or Deep
        O->>O: Edits and validates
        O->>QA: Acceptance criteria
        QA-->>O: PASS / GAP / FAIL matrix
        O->>SU: git diff, plan, and decisions
        SU-->>O: Findings and simplifications
    end
    opt Data inspection needed
        O->>ED: Scoped query
        ED-->>O: Summary, no raw tables
    end
    O->>O: Commit
    O->>P: Dry-run for push and PR
    P->>O: Confirms
    O->>GH: git push (terminal)
    O->>GI: apply: PR and AI consumption
    GI->>GH: Opens PR and re-reads
```

Now, once you split the system into moving parts and start swapping in cheaper models or refining skills, you hit software engineering's oldest question: **how do you know a change didn't break what already worked?**

---

### Evals: Integration Tests by Another Name (and TDD's Revenge)

Today, **anyone using AI to build tools is a developer in the making**. The danger is that without old-school engineering habits and architectural thinking, it is remarkably easy to drop the fundamentals.

Evaluating prompts, skills, and model assignments per subagent is not a mystical new craft: **it is integration and regression testing**. Whenever you tweak an instruction or switch to a cheaper model, you need backward compatibility—proof that the agent still respects hard rules (asking confirmation before writing, actually reading the issue before approving, never skipping local validation).

Building our own test suite (*evals*) quickly cut through public benchmark hype: we saw popular models rubber-stamp changes with generic remarks without reading the issue, others hit MCP tool limits, and far cheaper models pass the exact same cases on tightly scoped tasks.

> **The unexpected comeback of TDD:** For decades, software theory told us to write tests *before* writing code—and let's be honest, very few of us actually did; we wrote them afterward. AI flips that script completely. Today it feels far more natural to tell an agent, *"The system must satisfy A, B, and C; write the tests first, then build the implementation."* The exact same principle applies to agents and their evals.

---

### When the *Harness* Shifts Underneath You — and What Comes Next

Those evaluations don't just protect you from your own edits; they are your safety net when platforms shift the ground beneath your feet.

Lately, everyone is talking about model ***harnesses***. Put simply, the *harness* is not the language model you pick in the dropdown—it is **the runtime orchestrating it**: managing context, invoking tools, enforcing permissions, and loading your skills. Those of us using GitHub Copilot experienced this firsthand migrating from the local editor harness to the new *Copilot harness*, reworking auth, MCP servers, and telemetry along the way.

What's striking is that, functionally, every AI platform is **converging** on the same building blocks. The real differences come down to frontier reasoning models, personal taste in how each model communicates, and above all **cost-to-quality measured on your own workflow**. We depend heavily on these platforms while needing to stay as independent as possible from any single one.

That push for optimization and portability defines my next open fronts—and topics for upcoming posts:

- **Cheaper local models:** I haven't taken that leap yet, and it sits on my personal backlog for tightly scoped, low-cost tasks.
- **Moving beyond the IDE:** Today our agents live inside VS Code with GitHub Copilot, but the big long-term goal is bringing them onto dedicated, shared infrastructure powered by **Google's ADK (Agent Development Kit) on Gemini Enterprise**, operating well beyond any individual developer's editor.

---

### We Never Stopped Programming

Even if we are no longer typing every single line by hand, **we never stopped programming**.

Measuring costs, isolating context, writing tests before code, enforcing backward compatibility across harness migrations, and designing for portability across runtimes are pure software engineering problems. We simply moved up one level of abstraction. And at this altitude, returning to the fundamentals isn't nostalgia—it is the only thing separating a system that scales from an expensive noise factory.
