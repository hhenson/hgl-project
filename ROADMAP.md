# Roadmap

The core objectives and the themes that serve them. Each theme names its
status, its tracking issues and the next milestone. Issues hold the detail;
this page keeps the direction visible above them.

Status labels follow [FOUNDATION.md](FOUNDATION.md): **agreed** (an owner
decision), **proposed** (designed, not yet decided), **open** (not designed).

Kept by the operator. Update a theme when its status or next milestone
changes, and review the whole page every Monday. A theme closes when its
objective holds on `main`. Record the date and move it to *Done*.

## Objectives

1. HGL is defined by its own rules. Behaviour lives in the language, core and
   compiler, not in what a runtime happens to do.
2. The compiler can target a runtime other than hgraph. The hgraph runtime
   can then be replaced completely.
3. The fleet runs itself. The owner only takes part in design and owner
   decisions; everything else is automated.

## Language and compiler

### Compiler clean-up and refactor: two streams — agreed

Make the compiler simpler to change and ready for a second runtime. At least
two seats work on it at all times (owner 2026-12-20). The files at each
stage's choke point are frozen ahead of it, and feature work keeps clear of
them.

- **Stream A: architecture.** Layering, the lowered form, the Graph IR,
  analysis complexity and engine portability. Tracking: hgl-compiler#1942.
  `Lowered` and its printed form with goldens and a checker have landed
  (#1948, #1949). Next: `run_plan` (#1950). The Graph IR's step (#1657) is
  blocked.
- **Stream B: the analyser.** Its layers, cycles and complexity, cut stage
  by stage with no change in behaviour. Tracking: hgl-compiler#1951. Stage 1
  (pass order, #1958) and stage 2 (typing state into its own layer, #1959)
  have landed. Next: stage 3 (#2016).
- Stream A's engine portability is the compiler's half of *The compiler off
  the hgraph SDK*.

### One cycle, one change — agreed 2026-12-20

Writing to an output builds one delta, applied when the cycle ends. An empty
delta is no change and no tick. A write after `invalidate` in the same cycle
is an error. A node does not read its own delta mid-cycle. A service request
takes one effect a cycle: removal, then result, then time-out.

- Tracking: hgl_spec#511 · text hgl_spec#510 (PR #512), hgl_core#601
- Work: hgl-compiler#2023, #2024, #2025, #2026. The compiler carries a
  struct's lost fields itself, with no hgraph feature (hgraph#2232 is on
  hold). Owner choice later: whether hgraph keeps cancelling a tick
  (hgraph#2234).
- Next: #512 lands, then core's rows.

### Services and adaptors — agreed 2026-12-13 and 2026-12-20

Four service kinds plus `publish`: a ticking input with no output, one
`requestor_id` per client, served by an adaptor implementation. Collapsing
queues of deltas, and no framework back-pressure. A window behind a feedback
is replicated: its held value is sampled with no delta, and it runs one
step behind.

- Tracking: hgl_spec#481, hgl_core#566
- Text: hgl_spec#505 and hgl_core#626 landed; hgl_spec#506 and hgl_core#629
  (`publish`) are signed off.
- Work: hgl-compiler#1993 to #2001 (services), #2008 to #2012 (`publish`) ·
  hgraph#2230. hgraph#2229 asks hgraph for a feature, so it is in the
  designer's review under *The compiler off the hgraph SDK*.
- Next: services stage 1a (#1994) and the pin raise (#1993) are under way.
  hgl_spec#506 and hgl_core#629 (`publish`) are signed off; the `publish`
  stages start once they land.

### The compiler off the hgraph SDK — agreed direction 2026-12-20

Reduce what the compiler and its runtime use from the hgraph SDK, one
landable step at a time. Where a behaviour could live in the compiler or in
hgraph, it goes in the compiler. HGL asks hgraph for no new features.

- Tracking: hgl-compiler#2029, the inventory of 28 dependencies in libhglrt,
  the emitter and the build. The designer's review of specs and issues is
  queued after its current work.
- hgraph's tick rewind goes when hgl-compiler#2026 lands.
- Next: step 0 (docs/hgraph-target.md takes the direction), then step 1
  (*One cycle, one change*). Steps 3 to 10 are proposals, and none starts
  without the owner.

### A replacement runtime — open

A native engine for HGL graphs. The prior review is
[context/rust-runtime-port.md](context/rust-runtime-port.md); the code is in
the hgl-runtime repository. A new runtime design starts as a live discussion
with the owner.

- Next: what is left after hgl-compiler#2029's step 10 is where the design
  starts. The owner decides when.

### Conformance: the measure of objective 1 — agreed

Core's two conformance packs, with the compiler's behaviour fixtures moving
into them. `check-core` runs them; `unsupported_cases.toml` lists the cases
the hgraph target does not run.

- Tracking: hgl_core#244
- Next: the list shrinks as each compiler stage lands the cases it was filed
  with. hgl-compiler#2029's steps keep Core's packs passing.

### Libraries — agreed 2026-12-19

How a project names, locks and fetches its libraries
([LIBRARIES.md](LIBRARIES.md)).

- Tracking: hgl-project#404 · hgl-compiler#1928, #1933 to #1936 (the
  rootless commands landed as #2007) · the solver later (hgl-project#405).

### The standard library — agreed 2026-12-11

hgl_std: the optional contracts, HGL code and tests beside core. Its shape,
modules and first example are agreed; how it ships was decided on 2026-12-18
(hgl_std#32, hgl-project#401).

- Tracking: hgl_std#1 (open decisions). Next: hgl_std#27.

### Rules a person can read — agreed

The rewrite of the generics chapter, an owner priority.

- Tracking: hgl_spec#365

### Examples, release notes and platforms — agreed; platforms open

- Tracking: hgl-compiler#1216. Windows support is an open owner decision
  (hgl-compiler#1241).

### Real-time plugins — open

hgraph's extensions and Fabric wait for this design.

### Speed — open

docs/hgraph-target.md makes the hgraph target the reference for behaviour
and for speed of a later runtime. Nothing measures speed yet.

## hgraph

Priority: P0 build effort (CI, toolchain, flakes), P1 what affects the
compiler, P2 the rest. No new features for HGL's sake. Extensions are parked
until HGL's real-time plugins are designed.

- Next: the tests for windows behind feedbacks (hgraph#2230). Later, the
  owner's choice on hgraph#2234.

## The fleet (hgl-ai)

### v3: orthogonal components and task-bound workers — agreed 2026-12-18 and 2026-12-19

hgl-ai is split into units with shallow dependencies, so a change builds and
tests only its own unit. Workers are bound to a task, not to named seats. The
Windows pilot is skipped for now; a builder running on Windows is preferred
to the ssh route, though that preference is open to challenge.

- Tracking: hgl-ai#2379 (the build plan and the owner's decisions),
  hgl-ai#2395 (seat adaptors); the design is in `design/v3/` (hgl-ai#2445,
  closed).
- Next: the tree, deploy, builder and cap units land; then the seat adaptors.

### Landing: a stacked delivery queue — agreed 2026-11-30, reaffirmed 2026-12-15

On Ready, each PR joins its repository's stack. It is gated once on `main`
plus every car ahead of it, and the cars land in order. A car is re-gated
only when something ahead of it changes. A task holds its slot until it
lands. Ready PRs may land together as one batch, gated once.

- Tracking: hgl-ai#2268 (slots and stack), hgl-ai#2617 (queue membership,
  automatic cancels)
- Blocker: hgl-ai#2526. Receipts must not depend on the runtime, and review
  policy is data. Without receipts, Gemini-reviewed PRs fall out of the
  stack.
- Next: #2526 slice A (#2592), then slice B, then #2617.

### Rules are situational, enforced as data — agreed 2026-12-20

The tooling enforces the rule in force as data. It never bakes in a rule's
content. A rule changes in one step, with no deploy. Code guards only facts.

- Tracking: hgl-project#409, hgl-ai#2526

### Forge first — agreed

The forge is the working source. GitHub is the mirror and the release target
only.

- Tracking: hgl-ai#1725

### The owner only takes part where needed — agreed 2026-12-18

No routine owner logins. Hosts manage their own SDKs, upgrades and config.
Agents have no direct GitHub access; the hub and bridge own every read and
write.

- Tracking: hgl-ai#2356 (priorities), hgl-ai#2036, hgl-ai#755

## Trials in flight

Each trial is dated and has a question to answer. It ends with the owner's
decision.

- **Controller on Gemini Helium** (since 2026-12-20; Hydrogen before it). Can
  a Gemini model run the controller? Neon is the fallback.
- **Helium xhigh coding** (since 2026-12-20). Can Helium take standard to
  slightly complex code? Measured per PR.
- **GPT reviews GPT** (since 2026-12-20). Sol or Astra reviews first, then a
  blind Carbon back-stop. Is a same-family review safe? How do Sol and Astra
  compare as reviewers?

## Done

None recorded yet.
