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
