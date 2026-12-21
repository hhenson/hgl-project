# Build with HGL

Use this workspace as a map, not a second specification. With Context7,
query the exact library ID for the question rather than searching for “HGL”.

| Question | Context7 library ID | Authority |
| --- | --- | --- |
| Where do I start? | `/hhenson/hgl-project` | This guide and the [foundation charter](https://github.com/hhenson/hgl-project/blob/main/FOUNDATION.md) |
| What does the language mean? | `/hhenson/hgl_spec` | [Language rules](https://github.com/hhenson/hgl_spec), including types and phases |
| What must a target provide? | `/hhenson/hgl_core` | [Mandatory core API, runtime contract, and conformance](https://github.com/hhenson/hgl_core) |
| How do I use an optional library API? | `/hhenson/hgl_std` | [Standard library](https://github.com/hhenson/hgl_std), including its runnable examples |
| What can this compiler and target run? | `/hhenson/hgl-compiler` | [Compiler CLI, supported forms and release notes](https://github.com/hhenson/hgl-compiler) |

Use `/hhenson/hgl-runtime` for Rust runtime work and `/hhenson/hgl-ai` for
fleet tooling, not as authorities for writing HGL programs. A runtime proposal
is not an implemented compiler feature.

## Check the version and run a small example

Pick an [HGL compiler release](https://github.com/hhenson/hgl-compiler/releases)
for your host. Confirm the compiler version with `hgl --version` and use the
bundled hgraph SDK for native tests.

In the compiler repository, select the matching release tag and follow the
`spec/hgl_spec` and `spec/hgl_core` submodule links to the paired specification
and core commits (FND-11). If Context7 serves a different revision, verify
the rule at the pinned commit. Preserve **Agreed** and **Proposed** labels.
A passing example does not settle a proposal.

A small starting point is the [2026.12.7 quote withdrawal fixture](https://github.com/hhenson/hgl-compiler/blob/2026.12.7/docs/releases/2026.12.7/quotes.hgl).
With that release's compiler on your path, run from the fixture's directory:

```sh
hgl test . --target hgraph
```

Expect `notes.quotes::a_withdrawal_clears_the_quote` to report `passed` and
the deliberately invalid `spread` declaration to report a matched rejection.
A zero exit with no tests selected, or a `not run` result, does not validate
the example. The compiler [release notes](https://github.com/hhenson/hgl-compiler/releases/tag/2026.12.7)
record the expected output and platform requirements.
