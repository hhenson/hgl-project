---
name: measure-build-or-test
description: Use before you change anything for speed or size - a recipe, a build or test step, a slot or memory figure, a cache, a test split - and when a design must choose between two mechanisms by cost. Gives how to measure before and after, what to record, and which changes are refused without figures.
---

# Measure a build or a test, then decide

Owner repository: hgl-project (it holds for every project). Readers: author, reviewer, designer, operator,
controller.

The owner's rule: decisions that rest on a cost are made by measurement and written down with the reason
and with what would overturn them, so that a later worker can change them when the figures change.
Do not ask the owner to choose between mechanisms by taste.

## 1. Say what you measure

1. The question in one line: "does X make the Linux gate of project P shorter?"
2. The one figure that decides, and its unit: wall time of the whole gate, of one step, peak memory,
   time from Ready to landed. Throughput is latency: the aim is less waiting and shorter builds and
   tests, never a higher limit.
3. What would make you say no, before you look: "no gain over the spread of the runs", "any step slower".

## 2. Find where the time goes first

- The fleet's own figures: `hgl-ai build speed [UNIT] --repo REPO --platform PLATFORM --limit N` prints
  count, p50, p90 and the longest for passed builds; `hgl-ai build resources [HOST]` prints slots, slots in
  use, waiting builds, load and the memory pool; `hgl-ai build status ID` prints each step's outcome.
- Before you change a limit, measure the queue in front of each part: which one waits? A wait for memory
  is often bookkeeping, not real shortage.
- A slow test run: split the time into build, start and test before you touch the tests.

## 3. Measure before

1. Same host, same commit of main, the unchanged command. Note the load of the host; a quiet host if you
   can get one, and say so if you could not.
2. Every run inside a memory limit and a time limit, with its files on a fast work disk. Never on the
   system disk. Never without a limit.
3. Several runs (three is the floor proposed here). Record each, then the middle one and the spread.
4. Cold and warm are two different figures. Say which you took, and clear or keep the cache the same way
   for "before" and "after".
5. Unit tests run on virtual time. A test that waits for real time is not sped up; it is moved to the
   integration tier.

## 4. Change one thing, measure after

1. One change at a time. Two changes at once give one figure and no reason.
2. The same runs as in section 3, on the same host.
3. **A recipe or builder change shows its gate wall time before and after on Linux and on a Mac** before
   it lands. This was once skipped: a job limit that made a build fit its memory figure doubled the gate.
4. Refuse a change that adds gate time to satisfy a memory figure. Raise the figure, or size the jobs
   from the memory that is really free.
5. The steps of a build just start, and the operating system shares the processors. Do not add scheduling
   of your own. Only memory holds a step back.
6. A gain smaller than the spread is no gain. Say so and stop.

## 5. Record

Where: in the pull request, and for a design choice in the design's decision record (its README or its
decision register), next to the choice.

```
Choice:      what was chosen, in one line
Why:         the reason, in one line
Figures:     before / after, runs, middle and spread, host kind (not its name), load, cold or warm
Command:     the exact command, so that anyone can run it again
Overturned by: what figure, on what machine or version, would change the choice
```

A figure that tunes something (a limit, a wait, a size, a share) is a setting with a default that can be
changed on the running service. It is never a constant in code. Name the setting in the record.

## 6. Limits

- A slot, memory or worker figure above its landed default needs the owner's yes.
- Never suggest raising a limit as the fix for slowness.
- No build or test on the system disk, and none without a memory and a time limit.
- No exact pins of system packages to make a figure repeatable: record the versions that were resolved.

## Kept true by

Keeper: architect. `hgl-ai checks skills` (proposed) checks the commands named here. A measured figure
that this page quotes is not kept here: it lives in the record of the decision it belongs to.
