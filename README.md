# HGL project

HGL is a language for temporal computation. This workspace brings its
specification, mandatory core, standard library, compiler, and Rust runtime together.

**New to HGL?** [Build with HGL](docs/build-with-hgl.md) routes you to the right
reference and gives you a small example to check and run.

**Prefer to watch?** The [HGL videos](https://www.youtube.com/playlist?list=PLCOQ1sn-sg4A) explain the language in eleven
short episodes, all with one small trading desk.

| Repository | Owns |
| --- | --- |
| [hgl_spec](https://github.com/hhenson/hgl_spec) | Language, runtime concepts, and testing specifications; explanations |
| [hgl_core](https://github.com/hhenson/hgl_core) | Mandatory core API, runtime contract, HGL code, and runtime conformance |
| [hgl_std](https://github.com/hhenson/hgl_std) | Optional standard-library contracts, HGL code, and tests |
| [hgl-compiler](https://github.com/hhenson/hgl-compiler) | Compiler implementation, CLI, and implementation tests |
| [hgl-runtime](https://github.com/hhenson/hgl-runtime) | Rust graph execution engine and native support for HGL core |
| [hgl-ai](https://github.com/hhenson/hgl-ai) | Coordination of the agent fleet across hosts: hub, bridge, coordinator, owner console |

Start with the [foundation charter](FOUNDATION.md) and the [roadmap](ROADMAP.md) of core
objectives and design themes. Historical context stays
in [existing work](context/existing-work.md); member repositories stand alone.
Track [open decisions](https://github.com/hhenson/hgl-project/issues/2) in issues.
[Libraries](LIBRARIES.md) says how a project names and fetches its libraries.
The [language baseline review](context/language-baseline-review.md) summarizes
the initial thirteen-chapter specification and its improvement priorities.

On Apple silicon with macOS 26.0 or later, install the compiler and its SDK with
`brew install hhenson/hgraph/hgl`.

## Checkout and CLion

```sh
git clone https://github.com/hhenson/hgl-project.git
hgl-project/scripts/checkout
cmake -S hgl-project -B hgl-project/build
```

Open `hgl-project` in CLion and load its root `CMakeLists.txt`. The CMake target
lists workspace files; it builds no compiler or runtime.

[`projects.toml`](projects.toml) lists the member projects. Each tracks `main`
unless it sets `ref` (a branch, tag, or SHA), e.g. for a release.
`scripts/checkout` (Python 3.11+) clones missing members, fast-forwards clean
ones to their `ref`, and updates their own submodules, including the compiler's
nested specification and core. It skips and reports a member with local changes,
and is safe to rerun. Rerun it to pick up member commits; commit member changes
in their owning repository. Members are ignored by the wrapper's Git.
The wrapper's specification and core checkouts are independent of the
compiler's nested copies, which may name different revisions.

The compiler's Cargo workspace is `hgl-compiler/Cargo.toml`; its
[README](hgl-compiler/README.md) describes the build and CLI commands.
The compiler's [HGRAPH_TAG](hgl-compiler/HGRAPH_TAG) pins the hgraph SDK used by C++ CI.
The language chapters preserve agreed rules and labelled proposals; compiler
implementation status does not establish runtime conformance.

The [runtime design drafts](hgl-runtime) cover graph execution,
endpoint storage and the first porting slice. The [native engine review](context/rust-runtime-port.md)
records the C++ mechanisms that informed those proposals.

## Documentation site

The Read the Docs configuration builds one specification site from the member
documents at their `projects.toml` refs (`main` by default). [Publishing and local preview](docs/publishing.md)
describes the configuration and account setup. Generated pages are not committed;
edit each document in its owning repository.
