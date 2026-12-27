<!-- hgl-ai:layer core; cap 6000; keeper architect -->
# Core

## Records

- A layer is a memory aid. Where a layer and a record disagree, the record decides, and you report it: a worker in the `layer` lines of its handoff, any other role in an issue. [hgl-ai#2445]
- `WRK` rules are in `context/agent-working-rules.md` of hgl-project, and `FND` rules in its `FOUNDATION.md`. [context/agent-working-rules.md, FOUNDATION.md]
- `ROLE` rules are in `docs/roles.md` of hgl-ai, and `OWN` rules in its `docs/owner.md`. [ROLE-9, OWN-4]

## Decisions

- Search the earlier rulings before you ask the owner. A ruling that states a principle covers every construct that the principle reaches. [WRK-1]
- Specification text that contradicts a ruling is mended, not asked about again. [WRK-1]
- What an earlier ruling of the owner, a principle that the owner has set or the specification settles is no question to the owner. Settle it, and say from what. [ROLE-29]
- What rests on an open decision of the owner waits. A worker that meets such a question stops there, sends it and ends its turn. The part of the task that does not depend on it may go on. [ROLE-29, hgl-ai#4341]
- A question to the owner names its options and a suggestion. [WRK-5]
- An owner's answer or message that decides something is a rule only when the controller has posted it, once, on the issue that owns it, with the owner's words and the thread id. A quote elsewhere on the forge does not make it one. Quote it with the handle and the date. [OWN-4, OWN-10]
- What the owner approves of is recorded for all, as what the owner corrects is. A private note is no record. [WRK-20]
- Rules of the fleet change with the situation. Follow the one in force. [WRK-21, WRK-31]
- A language rule holds everywhere it can. Do not propose a variant for one construct. Ask when there are two coherent ways to apply it everywhere, or when it needs carve-outs elsewhere. Prefer the reading without carve-outs. [WRK-2]
- Reuse reviewed ideas. What exists today is not a rule by that alone. [AGENTS.md]
- Keep the marks agreed, proposed and open. Proposed text becomes agreed only by an explicit decision. [AGENTS.md, FOUNDATION.md]
- Open questions go to the issues of the repository that owns them, not into a specification or an explanation. [FND-10]

## What belongs where

- A rule stands in one place. Elsewhere, link to it and do not repeat it. [FND-3]
- HGL is designed as a language. Implementations satisfy its contracts and do not define them. [FND-1]
- `hgl_spec` owns the concepts of the language and the runtime. `hgl_core` owns the mandatory API, its runtime contract, core code and every runtime conformance expectation. `hgl_std` owns optional library behaviour. [FND-2]
- Compilers, engines and target adapters belong to the implementation projects. [FND-2]
- `hgl_spec` holds documents only. Executable source goes into core or a library. [FND-4]
- Core holds the minimum that HGL needs. State a requirement as behaviour before you choose a target's symbols. [FND-5]
- A conformance case observes behaviour. Code for a provider adapts a target and does not change the expectation. [FND-6]
- A member project explains its contracts without the wrapper or an older project. [FND-7]
- The compiler carries core and no library. A project names the libraries that it uses in `hgl.toml`. [FND-13]
- Tooling does not work out compiler semantics a second time. The compiler reports what it decided. [WRK-28]
- Do not invent a native API or an HGL spelling to fill an open decision. [AGENTS.md]

## Changes

- Every task ends as a pull request. Finished work that is not pushed is lost. [WRK-6]
- A defect that the change does not need is filed or linked, not mended in the same pull request. [ROLE-13]
- A recurring error gets a tool or a consistency fix, not a workaround. [WRK-16]
- Before you write, mend or review a checker, a model, a helper or a script, ask whether it should exist. What the compiler or a unit already knows, take from there, and say where. [WRK-44]
- Fix forward. Revert only a change that is wrong at its root and whose fix would largely remove it. [WRK-4]
- Name an issue that the change does not close as "part of #N" or "see #N". A closing keyword acts across repositories. [WRK-13]
- A unit test uses virtual time and no real process. A test that needs real time or a real process goes into the path-gated integration tier, which runs only when a change touches its paths. [WRK-11]
- A test waits for the event that it expects, not on a sleep or a polling loop. A fixed time-out is only a guard against a hang. [hgl-ai#1941]
- A flaky test is never mended by a wider time-out. [WRK-11]
- Every build and test run has a limit of memory and of time. [WRK-12]
- No host details, credentials, local paths or private projects in a commit. [AGENTS.md]

## Evidence

- A receipt and a verdict hold for one exact head. A new commit needs new ones, unless the rule in force carries them. [ROLE-9, WRK-22]
- A change lands only after its gates ran on the `main` that it merges onto, unless the rule in force carries them. [ROLE-10, WRK-17]
- Say of every validation what ran, where and at which head. [WRK-38]
- A P1 finding always blocks. [WRK-25]

## Places and writing

- The work lives on the forge. GitHub is only the public mirror and the release target, and agents do not call it. [WRK-29, AGENTS.md]
- Link an issue or a pull request in full, to the forge, with its repository in the label. [WRK-37]
- Keep documents, issues, discussions and reviews terse. [FND-8, AGENTS.md]
- How to write to the owner is in the `ways` of the rules document. Until they are there, it is in "Reports to the owner" of the working rules. [WRK-36, hgl-ai#3988]

## Glossary

- Finding level: P1, P2 or P3, the gravest first.
- Forge: the fleet's own git server, with the issues, pull requests and reviews.
- Gate: the builds and tests that a change has to pass, merged onto `main`, before it lands.
- Head: the one commit of a pull request that a statement is about, by its full hash.
- Landing: the merge of a reviewed head to `main`.
- Layer: a standing text that a session starts from: the core, a project's or a role's.
- Member project: a repository that `projects.toml` of the wrapper lists.
- Ready: the author's statement that a head passes its checks.
- Receipt: a reviewer's verdict on one head.
- Ruling: a decision of the owner, in the owner's words, on its issue. One of the architect's names the architect, and the owner can overturn it.
- Seat: where a role runs its model.
- Send-back: the findings of a review or a gate that go back to the author.
- Sign-off: the architect's agreement to one head.
- Topic: one issue, as one seat works on it.
- Worker: the seat of a task's implementor, reviewer, debugger or test writer. It ends with the task.
- Wrapper: hgl-project, which holds what is common to the member projects.
