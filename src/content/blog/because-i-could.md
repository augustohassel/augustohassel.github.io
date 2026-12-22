---
title: "Because I Could. Or How I Ended Up Building a Development Platform Just to Write a Blog"
author: "Augusto Hassel"
date: 2026-12-22
featured: true
image: "/img/blog/porque-podia-cover.jpg"
description: "On overengineering, AI agents, and the danger of implementing an idea becoming cheaper than stopping to question it."
tags: ["Artificial Intelligence", "AI Agents", "Dev Containers", "Architecture", "Software Engineering"]
category: "Artificial Intelligence"
lang: "en"
translationKey: "porque-podia"
series: "Building an AI Toolkit"
seriesOrder: 4
syndicate: true
---

<p align="center" class="my-6">
  <img src="/img/blog/porque-podia-cover.jpg" alt="Editorial architectural illustration of a tiny blog page on the left wired into an elaborate isometric machine of stacked containers, gears, layered grids, and pipes that loops all the way back through a single simple glowing amber plug" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

A while back I wrote a post titled [Thinking Cannot Be Delegated](/en/blog/thinking-cannot-be-delegated/).

Well. Apparently, I needed to read it again.

I wanted to write a post for my blog. That meant spinning up an Astro project, and since I'm pretty picky about cluttering my machine with global dependencies, I wanted to avoid installing Node directly on Windows.

One thing led to another, and I ended up researching how to persist a GNOME keyring across reboots of a virtualized Linux distribution while designing a development-environment provisioning system.

All of that just to write a blog.

Why?

Because I could.

---

### The original problem (which was actually reasonable)

Let's start with the sane part: the initial need wasn't outrageous at all.

I wanted to work on this blog—built with Astro—using **Antigravity IDE** on Windows while sticking to a few basic hygiene rules: don't install Node, `npm`, or loose tooling directly on the host OS, keep each project's dependencies isolated to avoid version clashes, be able to rebuild an environment from scratch without pain, keep my AI agents integrated, and open each project with a single click and get straight to work.

In plain English: I wanted to upgrade Node in one project without wondering which other repository I had just broken along the way.

---

### The obvious attempt that hung forever

Naturally, before inventing anything clever, I tried the obvious tool for the job: **Dev Containers**.

In fact, the blog already had a working Dev Container setup since [issue #2](https://github.com/augustohassel/augustohassel.github.io/commit/6a74dead9f6d9f6d74952d1e3906941b16460163). All I had to do was open the folder, hit *Reopen in Container* in Antigravity, and start writing.

Except it didn't start.

Docker created the container without a hitch, yet the editor sat forever on *Starting Dev Container...* and never finished attaching.

Only much later—after I had already taken a monumental detour—did I actually stop and dig into what was breaking. And that brought the first reality check: **the fix to my original problem was already published on GitHub**.

On November 11, 2025, another developer had reported the exact same symptom in [Dev Containers CLI issue #1102](https://github.com/devcontainers/cli/issues/1102), alongside a [Docker/Moby report (#51524)](https://github.com/moby/moby/issues/51524) later closed as a duplicate. Docker 29 had dropped deprecated fields from its event stream, while older versions of the CLI were still waiting for those fields to detect that the container had started. My own local tests reproduced the exact same mechanism in Antigravity: Docker Engine `29.10.1` emitted the `Action` field, while the `0.72.0` CLI bundled inside Antigravity IDE `2.10.0` was still listening for `status` or `Status`.

The community had already confirmed the fix on November 14, 2025, in CLI version `0.80.2`. In other words, the solution existed before I built most of the alternative infrastructure you're about to read about.

---

### When a sensible alternative gets out of hand

Rewind to the moment *Reopen in Container* kept hanging and I hadn't looked at Docker's event payloads yet.

Instead of popping the hood on that specific error, a technically tempting alternative showed up: **what if I use WSL and spin up an independent Linux distribution for every project?**

On paper, it sounded clean. Full Linux environments, isolated dependencies, separate configurations, even independent editor installations. And here enters the ingredient that changed the equation: **with AI agents at hand, building that whole architecture looked completely feasible**.

So I got started. And the minute you solve step one of an oversized architecture, every solution hands you a brand-new problem that—inside the universe you just invented—feels completely reasonable to solve:

| New need | Solution built or researched |
| :--- | :--- |
| Isolate projects | Individual WSL distributions |
| Avoid repetitive setups | Reusable base images |
| Share base configurations | `Dev-Base` and `Antigravity-Base` images |
| Rebuild environments | Distribution export and import workflows |
| Automate provisioning | PowerShell and Bash scripts |
| Validate configurations | Profiles and JSON schemas |
| Guarantee integrity | Manifests and hash verification |
| Prevent concurrent builds | Locking and concurrency handling |
| Recover interrupted installs | Partial-state preservation |
| Keep AI tooling up to date | Distribution and updates for `AgentToolkit` |
| Persist authentication | D-Bus, `libsecret`, and GNOME Keyring |
| Control agent permissions | Linux isolation experiments |
| Simplify access | Custom Windows launchers |

I ended up creating a separate infrastructure repository with its own issues, automated tests, documentation, experiments, and a strategy to manage seven projects. I built and restored base images, wrestled with credential persistence across reboots, and studied what an agent's effective permissions actually looked like inside Linux.

I had a compatibility bug between two tools, and I ended up designing an operating-system provisioning platform.

**Every decision made sense on its own. The problem only showed up when I stepped back and looked at all of them together.**

In hindsight, the full journey reads a little too much like a comedy of errors:

```mermaid
flowchart TD
    A["I want to write on my blog"] --> B["I want to isolate its dependencies"]
    B --> C["Dev Containers hangs in Antigravity"]
    C --> D["One WSL distro per project"]
    D --> E["Automate distro creation"]
    E --> F["Build reusable base images"]
    F --> G["Validate installs and handle failures"]
    G --> H["Solve authentication and security"]
    H --> I["Manage multiple environments"]
    I --> J["Stop and re-examine the original problem"]
    J --> K["Investigate the actual incompatibility"]
    K --> L["Use an updated CLI"]
    L --> M["Attach Antigravity to the container"]
    M --> N["Back to the blog"]
```

---

### The turning point: mistaking architecture for a requirement

At some point it clicked that I was way too deep in the weeds and needed to hit pause.

There's an almost funny piece of documentary evidence showing exactly where the trap was, written by my own hand in the infrastructure repo's `README`. Originally, the goal read:

> *"We want a single click on Start → Antigravity → Open Blog to open the right clone in Antigravity. Each project will have its own Linux distribution and its own dependencies."*

When I reread it with a clear head and rewrote it, it became:

> *"Use Antigravity IDE with each project's tools and dependencies installed inside its own environment."*

It looks like a two-line diff, yet it changed everything. **I had turned an architectural decision into a requirement.**

Having one Linux distribution per project had never been essential. What was essential was keeping dependencies isolated. The second I took that self-imposed constraint off the table, much simpler options came right back into view.

---

### The twist that actually mattered

Looking at the real problem with fresh eyes, the clue was far simpler than I'd assumed: Antigravity choked when *preparing* the container with its outdated CLI, but it could attach just fine to a container that was already running.

That completely reframed the question: **what if decoupling environment preparation from opening the editor is all it takes?**

The answer was to run an updated version of the official Dev Containers CLI (`0.92.0`) using the *runtime* already bundled with Antigravity. With that trick, I didn't even need Node, `npm`, or VS Code installed on Windows to run the workflow.

I wrote a [PowerShell launcher](https://github.com/augustohassel/augustohassel.github.io/blob/72814c78272482ccd018fc15070a671e186c957e/scripts/windows/Open-DevContainer.ps1) that invokes that updated CLI to create, start, or reuse the project container, grabs its container ID, attaches Antigravity directly to it, installs the required extensions, and applies the editor settings. I even kept the original wish of opening the blog with a single click.

The whole thing landed right inside the [blog repository](https://github.com/augustohassel/augustohassel.github.io) through [issue #43](https://github.com/augustohassel/augustohassel.github.io/issues/43) and [PR #46](https://github.com/augustohassel/augustohassel.github.io/pull/46): a [Dev Containers setup](https://github.com/augustohassel/augustohassel.github.io/tree/72814c78272482ccd018fc15070a671e186c957e/.devcontainer) with a Node 22 / Debian Bookworm `Dockerfile`, `devcontainer.json`, `setup.sh`, extensions for Astro, Tailwind CSS, and Prettier, a Docker volume to persist `AgentToolkit`, GitHub CLI with optional credentials, local preview on port `4321`, and rebuild options with or without cache.

The entire environment recipe now lives versioned alongside the project code. And it has one extra quality I value far more today than I did a month ago: **if Antigravity eventually ships an updated CLI and fixes its native integration, most of this launcher can simply be deleted**. Learning to design solutions we can stop needing is a skill in itself.

---

### What was still worth learning in the trenches

It would be unfair—and a bit dishonest—to throw the entire detour in the trash as wasted time. Several things that came out of those experiments were genuinely useful:

- **Dependency isolation is not security isolation:** during my WSL tests, an Antigravity agent running in automatic mode was able to read and write outside the project directory. Keeping Node packages apart is one problem; containing what an agent can touch is a separate problem that demands its own verification.
- **Linux credentials have their own physics:** persisting authentication across reboots inside virtualized Linux environments carries real complexity you shouldn't underestimate.
- **A tiny version mismatch can break a whole integration:** the gap between `Action` and `status` cost weeks of detours.
- **A versioned recipe pays off fast:** once Dev Containers was up and running, local checks built all **27 pages** of the blog, validated **1,058 links and assets**, served the dev preview to Windows, installed the remote extensions, and got Antigravity recognizing Astro files properly.

The technical learning was real. I just didn't need a whole platform to get there.

---

### When execution gets cheaper than stopping

This is where the story stops being an anecdote about Docker and WSL and hits the real point.

Historically, implementation cost acted as a built-in handbrake. If an idea was going to take a full week of coding, research, scripting, documentation, and testing, that friction alone forced you to pause for five minutes and ask: *do I actually need to build all of this?*

AI agents pushed that friction down close to zero.

Today you can ask an agent to research an alternative, lay out an architecture, write PowerShell and Bash scripts, define JSON schemas, add tests, document decisions, and squash every bug that pops up along the way. **Every step is technically sound. Every issue delivers a concrete improvement. Every test turns green.** And yet the entire project can be racing at full speed in an unnecessarily complex direction.

> **AI also lets us be wrong much faster.** Just because something is technically interesting—or ridiculously easy to build—doesn't mean it's necessary.

Once execution stops being the bottleneck, the judgment to decide *what* to execute becomes even more valuable. Generating code may be getting close to free, but maintaining it, understanding it six months from now, updating it, and owning its consequences still costs just as much as it always did.

Looking back at the previous posts in this series, the irony hits right between the eyes:

- In [Thinking Cannot Be Delegated](/en/blog/thinking-cannot-be-delegated/), I argued that intellectual ownership stays human.
- In [Nobody Pays $20 for the AI They Use](/en/blog/nobody-pays-20-dollars-for-the-ai-they-use/), I wrote about the real cost of automating intellectual work—and even mentioned in passing how tempting it becomes to overdesign just because building is fast now.
- In [Bringing the Little Monster to Life](/en/blog/bringing-the-little-monster-to-life/), I showed how we built agents capable of operating with growing autonomy.

I had been building tools to automate mechanical work and free up headspace for bigger problems. And that exact execution leverage is what let me dig so deep into an alternative architecture before stopping to question whether I needed it.

**The little monster worked. I was the one who needed to hit the brakes.**

How often do we mistake solving problems for making progress toward our actual goal?

---

Maybe one of the most important skills we'll have to build as software engineers in this new phase is learning how to interrupt an agent that is doing technically excellent work.

Especially when it's doing the exact thing we asked for.

Because it's still on us to ask whether asking for it made sense in the first place.

Anyway.

Now that I finally have my blog's development environment up and running, I can go write the post I actually wanted to write.

Though I ended up writing this one first.
