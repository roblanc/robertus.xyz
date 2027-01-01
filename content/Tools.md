---
published: true
website_url: https://robertus.xyz/Tools
---

In his book 100 Ways to Improve Your Writing, Gary Provost created this tour de force to demonstrate what happens when the writer experiments with sentences of different lengths.

This sentence has five words.

Here are five more words.

Five-word sentences are fine.

But several together become monotonous.

Listen to what is happening.

The writing is getting boring.

The sound of it drones.

It's like a stuck record.

The ear demands some variety.

Now listen.

I vary the sentence length, and I create music.

Music.

The writing sings.

It has a pleasant rhythm, a lilt, a harmony.

I use short sentences.

And I use sentences of medium length.

And sometimes, when I am certain the reader is rested, I will engage him with a sentence of considerable length, a sentence that burns with energy and builds with all the impetus of a crescendo, the roll of the drums, the crash of the cymbals - sounds that say listen to this, it is important.

## Writing Principles

- Begin sentences with subjects and verbs. Make meaning early. Place emphatic words in a sentence at the end.
- Build your work around a key question.
- The 2-3-1 tool of emphasis: the most emphatic words or images go at the end, the next most emphatic at the beginning, and the least emphative in the middle.
- The difference between a good adverb and a bad adverb? Compare "She smiled happily" and "She smiled sadly." "Sadly" is good because it changes the meaning.
- The power of the written word is to make you hear, to make you feel, to make you see.

## Paragraphing

The purpose of paragraphing is to give the reader a rest. Paragraphing is also a matter of the eye.

In the anti-math of writing, the number three is greater than four:
- Use one for power.
- Use two for comparison, contrast.
- Use three for completeness, wholeness, roundness.
- Use four or more to list, inventory, compile, and expand.

## Dialogue

Human speech, captured as dialogue on the page, attracts the eyes of the reader and, if done well, advances the story.

Elmore Leonard: "Leave out the part that readers tend to skip." But which part is that? "Thick paragraphs of prose you can see have too many words in them."

## The Famous Five Ws and H

Who becomes Character. What becomes Action. Where becomes Setting. When becomes Chronology. Why becomes Cause or Motive. How becomes Process.

## Resources

- [REA for SEO by Treg](https://treg.to/rea-seo): Give an AI agent a domain to research its search traffic over time, backlinks, and mentions in AI answers. Useful for figuring out which pages and topics are driving a competitor’s visibility.
- [REA: Reverse Engineer Anything](https://github.com/morluto/rea): An open-source toolkit for studying how software behaves, from applications to compiled binaries. Useful for authorized software research and compatibility work.
- [REA Video](https://github.com/JuneYaooo/rea-video): Break down a reference video shot by shot and export an editable VIDEO.md plan covering cuts, captions, and motion.
- [Brainmaxxing](https://github.com/poteto/brainmaxxing): An MIT-licensed persistent memory toolkit for Claude Code. Uses a Markdown vault that you can browse in Obsidian, with skills for reflection, planning and review and hooks that keep the memory index up to date.
- [Free Social API by Monid](https://freeapi.so/): Search public posts and videos on Reddit, TikTok, and YouTube from one API. Useful for finding common questions, comparing content hooks, and collecting examples for AI research. The free tier has hourly and daily limits.

### OpenAEO by Jam

[OpenAEO](https://github.com/wespreadjam/openaeo) is a free, MIT-licensed toolkit for answer engine optimization (AEO). It helps you see where AI assistants mention, cite, or recommend your product, and which sources show up when they recommend a competitor instead.

**Quick start**

1. Read the [official setup instructions](https://github.com/wespreadjam/openaeo#install-claude-code). In Claude Code, add the `wespreadjam/openaeo` marketplace and install the `openaeo@jam` plugin. If you use another coding agent, the repo also documents a setup using `skills/openaeo/SKILL.md`.
2. Ask it to audit your domain. Start with questions a buyer would ask without already knowing your product. For example: “What’s a good browser-based tool for making device mockups?”
3. Open `aeo/report.md` for the prioritized fixes. Check the sources behind important findings, then rerun the same questions after making changes to see what moved.

You can also use the [playbooks](https://github.com/wespreadjam/openaeo/tree/main/knowledge/playbooks) without installing anything. Treat the results as a snapshot, not a promise of a #1 ranking. [Original post by Jam](https://x.com/spreadjam/status/2133683661899960731).

### /doctor prompt-audit for Claude Code

`/doctor prompt-audit` is a built-in Claude Code command that checks your instruction files for rules that no longer help. It flags instructions written for older models, references to files or commands that no longer exist, and files that contradict each other. It covers `CLAUDE.md`, `CLAUDE.local.md` and `AGENTS.md`, plus the rules, skills, commands, subagents and output styles in `.claude/` and `~/.claude/`.

**Quick start**

1. Check your version with `claude --version`. You need v2.1.283 or later; run `claude update` if you are older.
2. In a session, run `/doctor prompt-audit`. To check one file or folder, pass its path, for example `/doctor prompt-audit ~/.claude`.
3. Read the report. Nothing in your files changes until you ask Claude to apply the proposed edits.

Run it after every model upgrade. Lines like ALL CAPS emphasis, "keep going, don't be lazy" or a description of your folder layout were workarounds for older models and now mostly add noise. To test a rule, remove it, rerun a few tasks that failed before it existed, and delete it if nothing breaks. Rules that must never bend belong in hooks or permission settings, not in a text file. [Official docs](https://code.claude.com/docs/en/memory#audit-your-instruction-files).

### Animation, motion design & video production

A toolkit of public GitHub projects for taking an idea from storyboard to finished motion graphics, character animation, and video. Start with the tools that fit the job; check each project's license, hardware requirements, and any model or service costs before using it commercially.

**Storyboarding and visual design**

- [Excalidraw](https://github.com/excalidraw/excalidraw): A virtual whiteboard for sketching storyboards, diagrams, and shot sequences.
- [OpenToonz](https://github.com/opentoonz/opentoonz): Full-featured 2D animation software for drawing, inking, compositing, and traditional animation workflows.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill): Coding-agent skills for art direction, design references, typography, and browser-based design checks.
- [Impeccable](https://github.com/pbakaus/impeccable): Design guidance for coding agents, including visual critique, audit, and polish.

**3D scenes and web animation**

- [Blender](https://github.com/blender/blender): Official source mirror of the 3D creation suite for modeling, rigging, animation, lighting, and rendering.
- [Blender MCP](https://github.com/ahujasid/mcp-for-blender): Community integration that connects a compatible AI agent to Blender; not an official Blender Foundation project.
- [TRELLIS.2](https://github.com/microsoft/TRELLIS.2): Microsoft's research implementation for generating structured 3D assets from images.
- [Three.js](https://github.com/mrdoob/three.js): JavaScript library for interactive 3D scenes and animation in the browser.
- [GSAP](https://github.com/greensock/GSAP): JavaScript animation platform for timelines, transforms, and motion graphics; review its license terms.
- [Anime.js](https://github.com/juliangarnier/anime): JavaScript animation engine for interface elements, SVGs, and other visual properties.
- [Motion](https://github.com/motiondivision/motion): Animation library for React and JavaScript, useful for interactive UI and transitions.
- [Manim (3Blue1Brown)](https://github.com/3b1b/manim): Animation engine for explanatory mathematics and visual storytelling.

**Characters, portraits and local AI workflows**

- [Animated Drawings](https://github.com/facebookresearch/AnimatedDrawings): Meta research code for animating drawn human figures; the repository is archived.
- [LivePortrait](https://github.com/KlingAIResearch/LivePortrait): Portrait animation research and code for controlling facial motion; use images you have permission to animate.
- [ComfyUI](https://github.com/Comfy-Org/ComfyUI): Node-based interface for assembling image and video generation workflows around compatible models.
- [Wet Pixels](https://github.com/DeadInternetStudios/wet-pixels): An MIT-licensed pixel-art toolkit and AI-agent skill for creating and editing sprites, animation cycles, and sprite sheets. Its experimental Godot integration adds real-time lighting and weather.

**Video assembly, rendering and voice**

- [OpenMontage](https://github.com/OpenMontageInc/OpenMontage): An agent-oriented video production system spanning scripting, animation, editing, voiceovers, and rendering.
- [HyperFrames](https://github.com/heygen-com/hyperframes): HTML-based motion design and video editing tools that render compositions to MP4.
- [Remotion](https://github.com/remotion-dev/remotion): Programmatic video creation with React; check the licensing terms for your organization and use case.
- [raea (Render Anything Engine)](https://github.com/shinyobjectz/raea): Local GPU rendering engine for creating video, motion graphics, 3D scenes, and games with React and TypeScript. Source-available under FSL-1.1-ALv2; competing products are restricted until each version converts to Apache-2.0 after two years.
- [Voicebox](https://github.com/jamiepine/voicebox): AI voice studio for speech generation and voice cloning; clone only voices you have explicit permission to use.
- [FFmpeg](https://github.com/FFmpeg/FFmpeg): Source mirror of the audio/video toolkit for encoding, editing, converting, and assembling frames into video.

Source: [Kanesy's animation-toolkit roundup](https://x.com/kanesy0x/status/2136553805449662796).
