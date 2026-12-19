# Foundation charter

Date: 2026-11-01. Status: agreed direction; proposed details remain labelled.

## Agreed

- **FND-1 — Language.** Design HGL as a language. Implementations satisfy its
  contracts; implementation history does not define them.
- **FND-2 — Ownership.** `hgl_spec` owns language and runtime concepts.
  `hgl_core` owns the mandatory API, its runtime contract, core code, and all
  runtime conformance expectations. `hgl_std` owns optional library behavior.
  Implementation projects own compilers, engines, and target adapters.
- **FND-3 — Resources.** Use three resource types: specifications with rules,
  examples/APIs, and useful diagrams; explanations with justification and
  references when needed; executable HGL with required native implementation
  and ordinary implementation tests. Avoid duplicate authorities.
- **FND-4 — Documents only.** `hgl_spec` contains specification and explanation
  documents. Illustrative fenced code is part of a document; executable source
  files belong in core or a library. Repository metadata and agent rules are
  permitted.
- **FND-5 — Core.** Specify the minimum facilities required to support HGL.
  Separate the interface visible to HGL code from the contract an implementation
  must supply. Express requirements as behavior before choosing target symbols.
- **FND-6 — Conformance.** Core owns shared runtime cases and expected results.
  Tests observe behavior. Provider-specific code adapts a target without
  changing expectations. Ordinary implementation tests accompany code.
- **FND-7 — Independence.** Member projects require no historical repository or
  experiment record to explain their contracts. This wrapper holds that context.
  Trials stay in their existing locations and are not normative dependencies.
- **FND-8 — Writing.** Keep documentation and discussion terse. Add a separate
  explanation only when a concept needs sustained justification.
- **FND-9 — Workspace.** Use public, independent repositories listed in
  `projects.toml` and checked out by `scripts/checkout`, tracking `main` unless
  an entry sets a `ref`. The wrapper provides one CLion entry point.
- **FND-10 — Decisions.** Keep open questions and decision checklists in the
  owning repository's issue tracker, outside specification and explanation
  documents.
- **FND-11 — Release pairing.** Each compiler release tags the `hgl_spec` and
  `hgl_core` revisions it implements, and the compiler names that pair.
  Development keeps commit pins. A release pair is the published contract; a
  `projects.toml` checkout (FND-9) is workspace configuration and claims no
  pairing. Owner ruling, 2026-11-27, recorded in
  [#2](https://github.com/hhenson/hgl-project/issues/2).
- **FND-12 — Library compiler release.** A library states the compiler
  release it was built on. Owner, 2026-12-18, recorded on the forge in
  `hgl_std` issue 32, comment 83804. It states it in the `[library]` table of
  its `hgl.toml`, the one manifest of a project and of a library; there is no
  `library.toml`. Owner, 2026-12-18, recorded on the forge in `hgl-project`
  issue 401, comment 84559. Proposed, from the operator's reading in the
  first record and not the owner's words: the statement is the key `compiler`
  of that table, holding that release's number, `YEAR.MONTH.COUNT`. That
  release is the library's minimum. Releases compare number by number. A
  compiler of an earlier release refuses the library and names both releases,
  unless the build tells it to go on. A later release is not refused. A
  library whose manifest has no `compiler` is used as given.
- **FND-13 — Libraries.** The compiler carries core and no library. A
  project names the libraries it uses in `hgl.toml`, and they reach it as
  source by a package mechanism. `std` is found by its name.
  [LIBRARIES.md](LIBRARIES.md) holds the rules. Owner, 2026-12-18, recorded
  on the forge in `hgl_std` issue 32, comment 83974, and `hgl-project` issue
  401, comment 84559.

## Agreed specification work order

Use the agreed specification conventions and thirteen-chapter outline. Extract
grammar and semantic rules from reviewed examples, starting with source text
and modules. The initial language baseline now covers the full outline while
preserving proposed extensions. Next refine it through examples and core cases.

The first executable slice can demonstrate silence, repeated values, empty
inputs, fresh recordings, outputless targets, and failure separation. Run it
with core's declared dependency closure and no optional library.

An exercise's proposed behavior does not become agreed through extraction.
No implementation or conformance claim is made by this scaffold.

Member issue trackers hold detailed questions. Resolve a question explicitly
before promoting its proposed text to an agreed rule.
