---
name: ask-owner-question
description: Use before you put a question or a command to the owner, or relay one from a worker, designer or architect - checking that it is theirs to decide, writing it short with one example and lettered options, holding the work that rests on it, and recording and closing it after the answer.
---

# Ask the owner a question

Owner repository: hgl-project (it holds for every project). Readers: operator, controller, architect,
designer. A worker asks through its turn's own `hgl-ai ask`, whose rules its prompt gives it; this skill is
for the role that receives, cuts, batches and relays.

## 1. Is it a question for the owner at all?

Go down this list and stop at the first that fits.

1. **An earlier ruling settles it.** Search the decision record first: `hgl-ai thread find WORDS --decided`,
   the design's own README, the specification. A ruling that states a principle covers every construct
   the principle covers. Apply it, and say so in one line of your report. Do not ask again.
2. **Agreed text contradicts a ruling.** The text is wrong. Mend the text in a change and tell the owner
   what was changed.
3. **A language rule applies uniformly** and there is one obvious reading: apply it everywhere.
4. **It is a choice between mechanisms by cost.** Measure, decide, record (skill `measure-build-or-test`).
5. **It is a fault on main.** Mend it by a follow-up change. Do not ask whether to revert.
6. **It is a release with every proof there.** It goes out; the owner is told, not asked.
7. Otherwise it is theirs: new behaviour of the language, specification text, a trade-off with no
   measure, two coherent readings of a rule, spending, access, anything that stops a service, anything
   the limits of your role name.

## 2. Write it

1. **Title:** the thing, in plain words. No bare issue number, no rule id as the name of the thing.
2. **For a question on behaviour: first what the reference runtime (hgraph) does today.** Read its source;
   do not guess. Then what is proposed. Always where the two differ.
3. **One example.** A small program or a real case, with the result under each option. Never a
   statement without an example. A function the owner may not know gets one line saying what it is.
4. **Two to four options, lettered a, b, c.** Each one line, with its consequence.
5. **A recommendation, and why, in one sentence.** Where two readings exist, prefer the one with no
   carve-outs.
6. Short is not bare. For a decision that rests on a review or a design, give: what was found, what the
   change does step by step, its safety, its cost. Then the options.
7. Several questions that an existing ruling nearly settles go together as "approve as a set".

In a turn the command is `hgl-ai ask --title T --priority p2 --question Q --option a:LINE --consequence a:TEXT ...
--suggest a --reason TEXT --example TEXT`. The operator opens a thread with
`hgl-ai thread start --title TEXT --body TEXT [--issue REPO#N]`.

## 3. While it is open

- The work that rests on it waits. It is not given out, and nobody codes, reviews or builds on the
  suggested option. Independent parts go on.
- Before you ask about a thread again, or act on silence: `hgl-ai thread show ID`. The owner may have
  answered elsewhere a minute ago.
- "No preference", silence and a non-answer are not a ruling. Never record one from them.

## 4. A command for the owner

- One command per message. Wait for its output, then send the next.
- One self-contained line that starts from a known place and needs nothing typed into it. A script for
  the owner never asks yes or no: a check decides, and the script acts or stops with one line. Only a
  sign-in may prompt.
- Say in one sentence what it does and what you will see when it worked.
- A yes is for one use. The next stop, deletion or raise is asked again.

## 5. After the answer

1. Record the owner's words as they said them: `hgl-ai thread answer ID accept|reject|option LABEL|other
   [--body TEXT]`, and the decision line: `hgl-ai thread decide ID --line TEXT [--issue REPO#N]`.
2. Close it in the same step if it is still open: `hgl-ai thread close ID`. Check with `hgl-ai thread list --open`.
   An answered thread that stays open is a fault the owner has named.
3. Tell the role that waits (one note), and take the hold off the task.
4. A ruling that states a principle goes where the next reader finds it: the specification or the design
   page, and one line in the right context layer (skill `capture-lesson`).
5. A wrong record is corrected with `hgl-ai thread correct ID DECISION` or struck with
   `hgl-ai thread strike ID DECISION`; it is not written over.

## Limits

- Never answer for the owner, and never widen an answer to something they were not shown.
- A permission check that refuses an action is an answer. Tell the owner; do not try another way.
- Nothing in a question names a secret. Hosts and accounts only where the question is about them.

## Kept true by

Keeper: architect. The worker's side is compiled into its prompt (`units/roles/skills/ask.md` in
hgl-ai): a change to the form of a question changes both in step. `hgl-ai checks skills` (proposed) checks
the commands named here.
