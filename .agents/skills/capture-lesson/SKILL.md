---
name: capture-lesson
description: Use the same day something was learned the hard way - the owner corrected a way of working, a mistake came twice, a stall had no recorded way out, a trap cost a build - and at the end of a task. Decides whether the lesson becomes code, a rule or check, a skill, one line, or nothing, and gets it into the right repository.
---

# Capture a lesson where the next reader finds it

Owner repository: hgl-project (it holds for every project). Readers: every role.

The owner's rule: what we know about how to do the work lives in the projects, as code, as rules, as
skills or as lines of context. A private note, a chat or a scratch folder is not a place: the next
operator, controller or worker cannot see it.

## 1. Which form? Stop at the first that fits

| If | It becomes | Where |
| --- | --- | --- |
| No judgement is needed: the same steps every time, a check a program can make, a wait, a retry | **Code** in the tooling. File an issue that names the unit. Look first whether one exists | The tooling's repository |
| It is a figure, or who may do what, or which proof a step needs | **A rule as data** (a setting with a default) | The rules data |
| It is "this must exist / must not appear / must stay under N" | **A check** in the gate | The checks of that repository |
| It takes several steps and judgement, it comes again, and someone who was not there must do it | **A skill** | See section 2 |
| It is one fact or one rule | **One line** in a context layer, `AGENTS.md` or a unit's README, with its record | See section 2 |
| It is history, a one-off, or how something used to be | **Nothing.** The issue or the decision record keeps it | |

Do not write a skill for what a program should do, nor for one fact. A recurring error gets a fix in
the tooling, not a way round it.

## 2. Which repository?

- How the fleet is run (operator, controller, landing, rolling, releases): the fleet tooling's repository.
- What an author or reviewer of one project needs: that project. A member project must be usable alone,
  so its skills name nothing that only another repository has.
- What holds for every project (asking the owner, measuring, this page): the wrapper project, beside the
  core layer.

A skill is one folder: `.agents/skills/<name>/SKILL.md`, with a `name` equal to the folder's and a
`description` that says when to use it. Scripts it needs go in that folder's `scripts/`. One source: link
to a README or a rule, never copy it.

## 3. Write it

- Plain short English. "The owner", "they". No host names, addresses, local paths, account names,
  personal data or secrets; `host-1` if you need a host.
- Name only commands you saw in the code or its help. Mark what you did not run.
- Steps in the order they are done. Then the limits: what needs the owner's yes, what is never done.
- **Never loosen a limit while you rewrite it.** A limit changes only by the owner's word, with its
  record. Where a limit is unclear, write the stricter reading and mark it UNCLEAR.
- A skill stays under 120 lines. If it grows, part of it wants to be code.
- A line in a context layer is one `- ` item on one line of at most 400 characters that ends with its
  record in brackets: a rule id, `REPO#N`, or a path that exists in the repository. Nothing else is in
  such a file but headings. A narrower layer adds to a wider one and never contradicts it.

## 4. Get it in the same day

1. **A worker** has no forge. It writes `layer` lines in the handoff of its turn. They reach the architect
   as one note a day, and at most one change per layer follows.
2. **The architect** turns such lines into a task: `hgl-ai issue new --layer core|project:REPO|role:ROLE`.
3. **Any other role** opens the issue, or the pull request, itself. The operator opens it the same day:
   a note of their own is not enough.
4. Check before Ready: `hgl-ai checks layers FILE...` for a layer; `hgl-ai checks skills` (proposed) for a
   skill; until it exists, read the skill once as a stranger and try each named command with `--help`.
5. The change is reviewed and landed like any other. Nothing is appended by a tool.

## 5. Keep it true

- The change that renames a command, moves a file or replaces a step by code mends the skill in the
  same pull request. A reviewer asks for it.
- When code takes over a step, delete the step here. Do not keep "the old way" as history.
- A skill and the record disagree: the record (the issue, the ruling, the specification) decides, and
  the skill is mended.
- Each skill names its keeper. Anyone may propose a change; the keeper signs it off.

## Limits

- Decisions stay in issues and rulings. A skill or a layer is a memory aid, not the record.
- UNCLEAR, ask the owner first: any sentence that tells a role it may go on without a check it cannot
  run itself. Such a sentence was once refused as weakening oversight.
- No private project, host or person is named in a public repository.

## Kept true by

Keeper: architect. `hgl-ai checks layers` holds the form of a layer today. `hgl-ai checks skills`
(proposed, issue text in the plan) will hold the form of a skill: front matter, name, length, that linked
files and named commands exist.
