---
published: true
website_url: https://robertus.xyz/setup
title: Setup
---

This document outlines the hardware, software, and workflows I use daily.

## Devices

**Main Machine: Mac Mini (2020)**
- Processor: Apple M1
- Memory: 16 GB RAM
- Storage: 512 GB SSD

**Laptop: MacBook Air (2015)**
- Processor: 1.6GHz Intel Core i5
- Memory: 8 GB RAM
- Storage: 128 GB SSD

**Old Windows PC**
- OS: Windows 10 Pro (10.0.19045)
- System: Gigabyte Technology Co., Ltd.
- Processor: Intel64 Family 6 Model 94 Stepping 3 (~2.8 GHz)
- Graphics: NVIDIA GeForce GTX 950
- Memory: 4 GB RAM
- Storage: 250 GB Samsung SSD 860 EVO + 500 GB WDC HDD

**Phone:** iPhone 13 Mini

## Peripherals

- Mouse: Razer DeathAdder Essential

## Software

### Core Tools

- **Browser:** Brave Browser (main), Safari (secondary), Dia (tertiary, with cool LLM integration and memory features)
- **IDE:** Zed (main), Visual Studio Code (secondary)
- **Org Mode in Zed:** I use the Org extension for Zed to manage my notes and tasks in Org Mode.
- **Terminal:** Hyper (main, with hyper-rename-tab plugin), iTerm2 with Zsh (secondary), Warp (tertiary), Ghostty (quaternary)
- **Font:** I use Nerd Fonts to get glyphs and icons in my terminal. Preferred: JetBrains Mono, Google Sans Code
- **Launcher:** Cling (main) — An instant fuzzy-search finder and launcher for macOS. Raycast (secondary). My AI shortcut is always remapped to Cmd+E.
- **Window Manager:** AeroSpace for tiling window management.

### Note-taking & Writing

- **Primary:** Obsidian and Craft for structured notes and writing.
- **Secondary:** Bear, Notion, and Drafts for quick capture and ideation.

### AI & Productivity

- **AI Assistants:** I frequently use GPT-4, Gemini 1.5, and Claude 3 for various tasks.
- **WisprFlow:** [wisprflow.ai](https://wisprflow.ai/) — An AI-powered voice dictation platform designed to convert speech into text across various applications, enabling users to write, edit, and control documents significantly faster than traditional typing.
- **AI Search:** Perplexity AI for research.

### AI Enhancements

Tools that sit on top of AI workflows and make them meaningfully better.

#### [caveman](https://github.com/JuliusBrussee/caveman)

> why use many token when few token do trick

A Claude Code skill that cuts ~65–75% of output tokens by making the agent respond like a caveman — no filler, no hedging, just the answer. Technical accuracy stays intact.

```bash
claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman
```

Activate with `/caveman`. Three intensity levels: lite, full, ultra.

#### [NadirClaw](https://github.com/NadirRouter/NadirClaw)

> routes simple prompts to cheap models, complex ones to premium — automatically

Open-source LLM router and AI cost optimizer. Drop-in OpenAI-compatible proxy that works with Claude Code, Codex, Cursor, and OpenClaw. Self-hosted, no middleman. Saves 40–70% on AI API costs.

```bash
# self-hosted, OpenAI-compatible proxy
# configure your Claude Code / Cursor to point to localhost
```

#### [autoskills](https://github.com/midudev/autoskills)

> one command. your entire AI skill stack. installed.

Scans your project, detects your tech stack, and installs the best matching AI agent skills automatically. If Claude Code is targeted, generates a `CLAUDE.md` summary from the installed skills.

```bash
npx autoskills
```

### Find Knowledge

*Where to find human knowledge — and keep it when the lights go out.*

**Offline-first:**

- **[Project NOMAD](https://www.projectnomad.us)** — free, open-source offline knowledge server: Wikipedia, offline maps, and Khan Academy installed on a machine you already own, plus optional AI that runs entirely on your hardware (Ollama, no cloud). Two-command install, serves the whole network, keeps working without internet. A candidate for the old Windows PC — community builds run on exactly that kind of repurposed hardware.
- **[Kiwix](https://www.kiwix.org/)** — the engine inside NOMAD, standalone. All of Wikipedia on a laptop or phone, readable with zero connectivity.
- **[Internet-in-a-Box](https://internet-in-a-box.org/)** — the Raspberry Pi version, for when NOMAD is more machine than you need.

**The grid-down kit:**

*What to load onto your drives while the internet still exists.*

- **[Medical Wikipedia](https://library.kiwix.org/#lang=eng) (Kiwix ZIM)** — all of medicine in one file. Pair with *[Where There Is No Doctor](https://hesperian.org/)*, the free village-medicine classic that assumes the hospital is gone.
- **[iFixit](https://www.ifixit.com/)** — repair guides for nearly everything; Kiwix carries it as an offline ZIM. Fix it yourself when nobody is coming to fix it for you.
- **[US Army survival manuals](https://armypubs.army.mil/)** — FM 3-05.70 and friends, public domain, admirably matter-of-fact about eating things you'd rather not.
- **[Organic Maps](https://organicmaps.app/)** / **[OsmAnd](https://osmand.net/)** — offline OpenStreetMap apps for the phone. Grab your region's tiles now; GPS keeps working long after the internet doesn't.
- **[Meshtastic](https://meshtastic.org/)** — LoRa mesh radios (~$30) that send texts across kilometers with no cell towers, no internet, no subscription. The network you build yourself.
- **[Ollama](https://ollama.com/)** — local LLMs on your own hardware. A search engine that doesn't know the internet is gone.
- **[Calibre](https://calibre-ebook.com/)** — manage the ebook hoard, converted to open formats that outlive any single company.
- **[KeePassXC](https://keepassxc.org/)** — offline password vault. You'll still need your passwords; you just won't need the cloud.
- **M-Disc / archival media** — ordinary SSDs and HDDs quietly rot; M-Disc is rated for centuries. Keep a 3-2-1 backup, with one copy on a drive that never touches the network. Full English Wikipedia is ~100 GB with images, ~10 GB text-only — smaller than a Steam library.
- ***The Knowledge: How to Rebuild Our World from Scratch*** — Lewis Dartnell's book on rebooting civilization. Buy it on paper; it works after the EMP.
- **A hand-crank or solar radio, and a solar charger** — the original offline devices. The sun is the most reliable utility.

**Free books & archives:**

- **[Project Gutenberg](https://www.gutenberg.org/)** — 75,000+ public-domain ebooks. The library that can't be shut down.
- **[Standard Ebooks](https://standardebooks.org/)** — Gutenberg, but lovingly proofread, typeset, and given proper covers.
- **[Libby](https://libbyapp.com/)** — every ebook and audiobook your local library owns, free with a library card.
- **[Internet Archive](https://archive.org/) / [Wayback Machine](https://web.archive.org/)** — the internet's memory. When a page dies, it usually lives here.

**Research & papers:**

- **[Semantic Scholar](https://www.semanticscholar.org/)** — free, AI-powered search over 200M+ scientific papers, from the Allen Institute for AI.
- **[Connected Papers](https://www.connectedpapers.com/)** — visual graphs of similar academic papers. The best way to wander into a new field.
- **[arXiv](https://arxiv.org/)** — physics, math, and CS preprints. Where research lands before the journals get it.
- **[Zotero](https://zotero.org/)** — free, open-source research organizer. Collect, tag, and cite without handing your data to Elsevier.

### Content Creation

- **Video Editing:** Adobe Premiere Pro, Descript, OBS Studio
- **Design:** Penpot, Framer

### Accessibility & Voice Control

- **VoiceCPM** — Local voice cloner. Runs entirely on-device (M4). Clone a voice from a short audio sample and synthesize speech in that voice without sending data to any cloud service.

- **Talon Voice:** [talonvoice.com](https://talonvoice.com/) — A voice-based accessibility software that allows users to control their computer using their voice, eye tracking, or other noises. Highly customizable through Python scripts, runs locally, supports multiple platforms.

### Development & Automation

- **Containerization:** Docker
- **Automation:** n8n for workflow automation.
- **Scripting:** A personal collection of shell and Python scripts to automate repetitive tasks.
- **Hosting:** Netlify and Vercel for deploying web projects.
- **AI Development:** Dria for knowledge-centric AI.

### Utilities

- **Firewall:** LuLu for monitoring network connections.
- **File Transfer:** Folx for managing downloads.
- **Torrents:** Flux for torrent management.
- **Music Decoy:** Plays fake music when your boss is nearby.
- **MagicQuit:** Automatically closes applications when you haven't used them for a specified period. Helps keep macOS desktop cleaner, frees up memory, and enhances battery life.

## Workflow & Philosophy

### Cross-Device Sync

To maintain a consistent environment across my Macs, I use symbolic links. Key configuration files are stored in iCloud Drive and linked from their expected local directories on each machine.

### Personal Operating System

My productivity system is built on plain text markdown files managed in iCloud Drive:

- A long-term file for yearly goals and todos.
- A daily journal for capturing tasks, logs, and ideas.
- A comprehensive, categorized list of all the software and tools I use or find interesting.

## Obsidian Plugins

- **Natural Language Dates:** Easy date insertion. Date Format: `dddd, MMMM D, YYYY`
- **Theme:** Azure

## Kitty Terminal

### Theme

Based on the "Borland" theme:

```
background            #0000a3
foreground            #ffff4d
cursor                #ffa460
selection_background  #a3a3a3
color0                #4e4e4e
color8                #7c7c7c
color1                #ff6b60
color9                #ffb6b0
color2                #a7ff60
color10               #ceffab
color3                #ffffb6
color11               #ffffcb
color4                #96cafd
color12               #b5dcfe
color5                #ff73fd
color13               #ff9cfe
color6                #c6c4fd
color14               #dfdffe
color7                #eeeeee
color15               #ffffff
selection_foreground #0000a3
tab_bar_edge top
```

### Configuration

```
hide_window_decorations titlebar-only
```

## CLI Tools

- **[Zoxide](https://github.com/ajeetdsouza/zoxide)** — Smarter `cd` with fuzzy matching.
- **[rg (Ripgrep)](https://github.com/BurntSushi/ripgrep)** — Fast `grep` replacement.
- **[fd](https://github.com/sharkdp/fd)** — User-friendly `find` replacement.
- **[tmux](https://github.com/tmux/tmux)** — Terminal multiplexer with session persistence.
- **[gh](https://cli.github.com/)** — GitHub CLI for repos, issues, PRs from the terminal.
- **[doppler](https://www.doppler.com/)** — Secrets management, injects env vars per environment.
- **[pass](https://www.passwordstore.org/)** — Unix password manager using GPG and Git.
- **[jq](https://jqlang.github.io/jq/)** — Parse, filter, and transform JSON in the terminal.
- **[stow](https://www.gnu.org/software/stow/)** — Manages dotfiles via symlinks.
- **[fzf](https://github.com/junegunn/fzf)** — Fuzzy finder for interactive terminal search.
- **[suckless tools](https://suckless.org/)** — Minimalist, high-quality software.
- **[whatscli](https://github.com/normen/whatscli)** — CLI for WhatsApp.
- **[Mole](https://github.com/tw93/Mole)** — macOS cleanup and disk analyzer.
- **[dooit](https://dooit-org.github.io/dooit/)** — Interactive terminal-based todo manager.

## Nice to Have

- Mini PC Geekom MiniAir 11 cu procesor Intel Celeron N5095 pana la 2.9 GHz, 256GB SSD, 8GB RAM, Intel UHD Graphics, Dual WiFi, BT, HDMI, Windows 11
- Old Compaqnx9420 laptop with Debian 11 installed
