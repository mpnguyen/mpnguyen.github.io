---
title: A desk pet that tells me which Claude Code session needs me
description: pi-buddy turns a 3.5" Raspberry Pi screen into a status board for my Claude Code sessions. I vibe coded all of it; here is the idea, the features and the tricky part.
date: 2026-11-30
tags: [vibe-coding, claude-code, raspberry-pi, side-project]
---

I usually have a few Claude Code sessions open at once. They all stop at some point. Some stop
because they're done, others because they want permission to run `npm install`. From the editor I
can't tell which one is waiting, so I end up clicking through terminal tabs to check.

So I made **pi-buddy**: a small screen next to my keyboard that shows every session, sorted by how
badly it needs me. A pixel-art pet named Pip lives on top of it, mostly so I enjoy looking at it.

I didn't write the code. Claude Code did. My part was the idea, the spec, deciding what's in and
what's out, and using it every day until the rough edges showed. This post is about what it does
and why, so you can vibe your own version.

![pi-buddy home screen: Pip says "2 sessions cooking", with two working sessions and one idle](../../assets/blog/pi-buddy/home.png)

## The idea in one picture

```
Claude Code ──hook──▶ small client ──HTTP (LAN)──▶ server on the Pi ──▶ screen
 (my laptop)          async, never blocks                (Raspberry Pi 4, 480×320)
```

Claude Code can run a command on lifecycle events (hooks): a session starts, a prompt is sent, a
tool is about to run, a permission dialog appears, Claude stops. A tiny client on my laptop turns
each event into a short message and sends it to the Pi. The Pi tracks every session and draws
the screen.

## What it does

- **A status board, not a dashboard.** Each session is *working*, *needs approval*, *your turn*
  (Claude finished and waits for me) or *idle*. The most urgent one is always at the top.
- **Alerts clear themselves.** I never touch the Pi. When I approve something on the laptop, the
  screen notices.
- **Private by default.** Only the event type, project folder name, tool name and a file name or
  program name (`npm`, not the whole command) leave the laptop. No prompts, no code, no full paths.
- **Never slows Claude down.** The hooks run in the background, print nothing and never fail.
  Some hooks add their output to Claude's context, so silence is the only safe output.
- **A pet that reacts to real work.** Prompts feed Pip, long breaks make it sad, finished tasks
  make it celebrate. It sleeps at night (and, if I want, on weekends) unless I'm actually coding.
- **Talks in English or Vietnamese,** with lines that rotate so it doesn't say the same thing all
  day.

These rules went into a written spec before any code. That made the biggest difference: the agent
builds what the spec says, so the spec is where the product really gets designed.

## The tricky part: alerts that clear themselves

Showing an alert is easy. Claude Code fires a hook right before the permission dialog appears,
and the session turns red:

![Two sessions need approval: api-server wants Bash, infra wants WebFetch](../../assets/blog/pi-buddy/approval_many.png)

Clearing it is the hard part. Claude Code has **no hook for "the user answered the dialog"**. I
had the agent check this against the hooks docs before building anything, and that's how it is.
The closest signal is the event that fires when the approved tool *finishes*.

That works, with a few catches:

**Several tools at once.** Claude can run tools in parallel. If one call waits for approval while
another call in the same session finishes, a naive "a tool finished, clear the alert" hides the
alert while the dialog is still open. So each alert is tied to its own tool call by a short
fingerprint, and only that call can clear it.

**Answers change the call.** This one only showed up in real use. The fingerprints worked until I
answered a question Claude asked me, and the alert stayed up. Answering adds my reply to the tool's input, so the "after" no longer
matched the "before". You can also edit a command before approving it. The quick fix, "any tool
finishing clears the alert", would bring the parallel bug back. So the rule became: if a finished
call doesn't match, but it's the same tool as a waiting alert, clear the oldest alert for that tool.

**Denied, or interrupted.** A denied call never finishes, and pressing Esc doesn't always fire the
"Claude stopped" hook. So an alert also clears on my next prompt, and a session that stays
"working" with no news for 10 minutes falls back to idle.

**The one I live with.** An approved `npm install` that runs for two minutes keeps its alert up
for two minutes, because the only signal comes at the end. There's no fix without a new hook, so
the alert shows how long it has been waiting, and a stale one is easy to spot.

What I learned from this bug: when something breaks, I describe what I saw and ask the agent for
the cause before the fix. Once you understand the cause, a fix that only hides the symptom is easy
to spot.

## The pet, kept simple on purpose

The first spec had XP, levels and evolution stages. I cut all of it. Progression needs a steady
stream of new art and balancing to stay fun, and I look at this screen while working, not playing.
Pip has one stat (energy) and eight moods: sleeping, alert, eating, celebrating, working, sad,
happy and content. Spamming prompts doesn't help, because quick repeats count for less.

Approval alerts always wake Pip up, even at night. If a dialog is open, I'm clearly at the
computer.

## Keeping a Pi cool when it never turns off

The Pi stays on all day in a small case with the screen attached, so heat is a real concern. No
code can fix a case with no airflow, but pi-buddy shouldn't add to the problem:

- It checks the CPU temperature every 20 minutes. Heat builds slowly, so there's no need to poll.
- At 70 °C it drops to one frame per second and stops idle animations.
- At 78 °C Pip takes a nap and says why. Approval alerts still show.
- There's a small gap between the "enter" and "leave" temperatures, so it doesn't flicker on and
  off around a threshold.

![Pip napping at 79 °C while the sessions still show](../../assets/blog/pi-buddy/hot.png)

## Vibe your own

You don't need my code. The idea fits any small screen: an old phone, a Kindle, an ESP32 with a
tiny display. Swap Pip for a plant, a fish tank or a face. The parts that matter are the same:

- Write the rules down first: which states a session can be in, what clears an alert, what is
  never sent.
- Have the agent check what the hooks really send before building on top of them.
- Ask for a way to preview every screen state without a real session. It makes reviewing the
  agent's work quick.
- Cut features freely. The agent will build anything you ask for, so you're the only one who can
  say no.
