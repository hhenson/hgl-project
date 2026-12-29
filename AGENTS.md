# Project rules

For writing or testing HGL programs, start with [Build with HGL](docs/build-with-hgl.md).
Use the exact Context7 ID for the owning repository and confirm the compiler/spec/core pair.

- Work on the forge. GitHub is only the public mirror and the release target;
  do not open pull requests or issues there.
- For a person or a session that pushes from a clone of its own (a worker has no
  Git; its tool commits, pushes and opens the pull request): before every push,
  check the branch's pull request on the forge. If it is
  merged, start a fresh branch from the forge's `main` and carry forward only
  the new changes. Never push follow-up commits to a merged pull request's
  branch.
- How to capture a lesson, ask the owner or measure a change: the skills in
  `.agents/skills/`.
- Keep documents, discussions, issues, and reviews terse. Avoid extended dialogue.
- Read [FOUNDATION.md](FOUNDATION.md); preserve its agreed/proposed/open labels.
- Follow [agent working rules](context/agent-working-rules.md): lessons the
  owner set while running the agent fleet.
- Keep open questions and decision checklists in the owning repository's issue
  tracker, outside specification and explanation documents.
- Keep historical knowledge in this wrapper. Member projects must be usable alone.
- Reuse reviewed ideas. Existing behavior does not silently become a rule.
- Member repositories own their contracts and files. After member commits there
  is nothing to pin unless `projects.toml` sets a `ref`; never edit generated
  copies of their sources.
- Spec documents contain rules, example code/APIs, and diagrams where useful.
  Explanations justify complex concepts only when needed. Executable HGL and
  required native implementation code live in core or library repositories.
- Mark required native surfaces explicitly. Do not invent a native API or HGL
  spelling to fill an open decision.
- Report validation with its scope. A workspace configuration is not conformance.
- Reports say in plain words what each item is and what it changed; numbers go
  with that text, never instead of it. Link items in full to the forge; never
  write a bare `#N`.
- Record what the owner approves of as well as what he corrects, as a shared
  rule in [agent working rules](context/agent-working-rules.md) or the owning
  repository's role rules, and keep those current.
- Keep host details, credentials, local paths, and private projects out of commits.
