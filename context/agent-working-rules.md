# Agent working rules

Lessons from running the HGL agent fleet, 2026-11-23 to 2026-12-20. Each rule
was set or confirmed by the owner. Member repositories keep their own rules;
these apply to work across them.

An id stays with its rule. A new rule takes the next free number, wherever it
stands, and the number of a rule that goes is not used again. [core.md](core.md)
is the short index that each agent is to start from. A change here is followed
by a change to the lines there that name the rule.

## Decisions

- **WRK-1.** Search earlier rulings before asking the owner. A ruling that states a
  principle covers every construct the principle reaches. Spec text that
  contradicts a ruling is fixed, not re-asked.
- **WRK-2.** A language rule holds everywhere it can. Do not propose a construct-scoped
  variant. If "apply uniformly" has two coherent readings, or needs carve-outs
  elsewhere, ask; prefer the reading with none.
- **WRK-3.** A design that the owner commissioned, that passed the reviews the rule in
  force requires,
  and that has no open owner question goes straight to implementation.
- **WRK-4.** Fix forward. Revert only when a change is fundamentally wrong and its fix
  would largely remove it.
- **WRK-5.** Each owner question names its options and a suggestion. Once answered,
  record the answer where the work lives and close the question.

## Changes

- **WRK-6.** Every task ends as a pull request; unpushed finished work is lost work.
- **WRK-7.** Keep work per repository capped. A feature holds its work slot from assignment
  until landing, including review-clean and build, gate or landing waits. The
  controller balances new implementation against actual landings and downstream
  capacity. Only recorded fixes for a current general landing fault or a
  current blocker to landing a specific in-flight item may exceed caps
  (owner 2026-12-15, hgl-ai#2268). This supersedes the historical rule
  freeing slots at a clean review.
  The policy proposed in hgl-ai#2270 landed in hgl-ai#2301 and hgl-ai#2328.
  Live accounting and enforcement remain tracked in hgl-ai#2268.
- **WRK-8.** On Ready, add each PR to its repository's linear delivery stack and resolve
  conflicts promptly with its author. Refresh affected successors when predecessors
  change or land; each element retains its slot. Preserve exact-head review and
  exact-tree gates (owner reaffirmed 2026-12-15; hgl-ai#2268).
- **WRK-9.** If integration reveals a fundamental issue requiring rework, remove the item
  from the landing stack and return it for correction. It keeps its work slot.
  Record the withdrawal, reason, exact head and dependent successors so the
  old Ready cannot be reused. Withdraw affected landing requests and restack
  independent successors. Keep dependents blocked. Re-enter on Ready at the
  corrected head with the required reviews and gates, refreshing affected stack
  evidence (owner 2026-12-15; hgl-ai#2268).
- **WRK-10.** Before Ready, implement in separate areas or stack a pull request on its
  predecessor's exact head. Every PR enters the delivery stack on Ready. Each landing, a single pull request or a batch, is tested on the
  `main` it lands on.
- **WRK-11.** Unit tests use virtual time and no real processes. Real-time and
  real-process tests live in a path-gated integration tier. Fix a flaky test
  by moving it, never by widening its timeout.
- **WRK-42.** Fleet tooling is Rust unless there is a good reason; Python prototypes
  (2026-12-08). Python that needs tests to be trusted is a code smell: if it
  cannot be validated at once, it is probably too large (2026-12-27).
- **WRK-43.** Test code more complicated than what it tests is probably an issue
  (2026-12-27).
- **WRK-44.** Before writing, mending or reviewing a checker, model, helper or script, ask
  whether it should exist. When the compiler or a unit already knows the
  answer, take it from there and say where.
- **WRK-12.** Bound every build and test run in memory and time.
- **WRK-13.** Reference an issue a change does not close as "part of #N" or "see #N".
  Closing keywords act across repositories on merge.
- **WRK-14.** Release versions are `YEAR.MONTH.COUNT` (`2026.12.1`), with no prefix.
  The tag, the package version and the Homebrew version are one string.
  macOS targets are arm64 only.
- **WRK-15.** Remove a change's worktrees, builds and caches once it lands.
- **WRK-16.** A recurring error gets a tooling or consistency fix, not a workaround.
- **WRK-17.** A passing gate carries across `main` changes that touch nothing the pull
  request builds or checks against. In hgl-ai, v3 units and the kit build in
  their own workspaces: a unit's gate carries across `crates/` source edits
  and across landings of other units. A unit needs a fresh gate when the kit
  or contracts change ahead of it, and a kit change needs one when a unit
  that uses the kit lands ahead of it. A `crates/` gate carries across
  changes only under `units/` or `kit/`. A shared input that a check reads,
  such as the root `Cargo.lock` or `recipes/`, counts as a change to that
  check (owner, 2026-12-20).
- **WRK-18.** Land reviewed pull requests together: merge those ready in one repository
  into one batch at their reviewed heads, gate the batch once on the exact
  merge tree, and land it as one (owner 2026-12-11: "This was something I had
  been asking for"). A reviewer the review rule in force allows reviews the batch itself:
  how its members interact, and every hand resolution. A member's own review
  carries only when `main`'s changes since its review touch none of its files
  and no global path.
- **WRK-45.** Release builds follow the train: one train per project, whole gate, and
  the next starts only after the current one has landed. A test build checks
  one change against a named list of tests. It never counts for a landing
  and may use spare builder slots beside the train; a waiting release build
  goes first (owner, 2026-12-27). Test builds start once v3's shared train
  lands compiler changes by itself; until then only the operator starts
  builds outside the train (hgl-ai#6137).
- **WRK-19.** A small change lands in minutes, not an hour. Start the gate with the
  review, gate only what the changed paths affect, and remove hand-offs
  that only wait (hgl-ai#1721).

## Recording what works

- **WRK-20.** Record what the owner approves of as well as what he corrects. Either becomes
  a shared rule, in the owning repository's role rules or here, with his words
  and the date. A private note or a seat's own instructions alone is not a
  record (owner 2026-12-11: "We need these good outcomes / behaviours tracked
  and captured for shared use").

## Reviews

- **WRK-21.** Which families review whom is a situational rule the owner sets and changes
  with capacity: a final from another family, or from the author's own family
  when availability calls for it. Follow the rule in force (owner 2026-12-20:
  "The last rule is also dynamic"; "When I run out of availability I may
  choose to change that rule").
- **WRK-22.** A clean receipt binds one exact head. It carries across a merge of `main`
  only when `main`'s changes since the merge base touch no file the pull
  request changed (documentation excepted). A conflict-free merge can still
  change what a reviewed edit means; it needs a merge-only review.
  In hgl-ai, ROLE-11 in `docs/roles.md` governs carry. Only the gate tool
  exempts documentation overlap. If `main` and the pull request edit different
  sections of the same Markdown file and the patch changes, ordinary carry
  fails even if the gate accepts the receipt. The controller needs a merge-only
  review unless another ROLE-11 provision applies. See ROLE-11 for same-patch
  carry and generated files.
- **WRK-23.** Review starts at a pull request's first push, alongside its builds, not
  after them (owner, 2026-12-20). The land still needs both the clean review
  and the passing builds at the same head. A fix for a build failure gets a
  focused re-review.
- **WRK-24.** Re-reviews are focused: the open findings plus the diff since the reviewed
  head. Reviewers read build results; they do not run builds.
- **WRK-25.** A reviewer may propose a follow-up issue instead of growing a pull request.
  A P1 finding always blocks.
- **WRK-26.** Spec changes get the strongest reviewers, the architect's sign-off and no
  open owner question; then they merge without the owner.
- **WRK-27.** When review rounds do not converge, ask the architect for a convergence
  decision: what must hold to land, and a stopping rule.
- **WRK-28.** Tooling must not re-implement compiler semantics. A checker that infers
  operator selection on its own diverges from the compiler with every round;
  have the compiler report what it decided (hgl_core#213).

## Fleet

- **WRK-29.** Agents do not call GitHub directly. The bridge and hub own GitHub
  checkouts, pushes, pull requests and status reads. Seats use the forge
  directly through the forge skill.
- **WRK-30.** Fleet tooling stays generic: repositories, hosts, forges, publish targets
  and labels come from configuration, never from code.
- **WRK-31.** Rules exist to keep the fleet flexible to the situation (owner 2026-12-20:
  "The point of having rules is to keep things flexible based on situation").
  Tooling enforces the rule in force, read as data. It checks facts (a receipt
  is authentic, at this head, with its seat, family, model, runtime and
  verdict) and treats every runtime alike. It never bakes in the rule's
  current content: model names, runtimes, families, stage order or caps. A
  rule change takes one owner step, needs no deploy, and is recorded
  (hgl-ai#2526; owner: "a real abstraction failure").
- **WRK-32.** Put judgement (design, scoping, convergence) on the strongest model; put
  first review rounds on cheaper families; keep the costliest seats for final
  checks.
- **WRK-33.** A broadcast note does not start a seat's turn. Anything a seat must act on
  goes to that seat directly.
- **WRK-34.** Upgrading a bridge drains running turns; never kill a turn to restart.
- **WRK-35.** Before maintenance: sync the public copy, back up the forge, the hub's store
  and every configuration off-host, verify the copy restores, and keep the
  recovery steps beside it.

## Reports to the owner

- **WRK-36.** Say what each item is in plain words: what was done and what it changes for
  the owner (the improvement, the impact, or the correction). A number or a
  release name alone is not a report; the owner must not have to open links to
  learn what happened (owner 2026-12-11).
- **WRK-37.** Link every issue and pull request in full, to the forge where the work lives,
  with its repository in the label. Never write a bare `#N`: viewers link it to
  the wrapper's GitHub repository, not to the item.
- **WRK-38.** State the scope of every validation: what ran, where, at which head.
- **WRK-39.** Lead a status report with what each landing lets the owner do.
- **WRK-40.** A step the owner must run is one self-contained command: it starts from a
  neutral directory, finds tools as the target user's login shell does, checks
  its prerequisites, and ends with one result line.
- **WRK-41.** Give the owner one command per message when steps run in order. He pastes
  a whole block, so commands shown together run together. Send the next step
  after checking the output of the last; never put a placeholder in a
  runnable line.
