# Libraries

Date: 2026-12-18. Status: agreed by the owner on 2026-12-18. The records are
on the forge: `hgl_std` issue 32, comment 83974 (LIB-1), and `hgl-project`
issue 401, comment 84559 (LIB-2 to LIB-5) and comment 85508 (LIB-6 to LIB-15,
with what LIB-9 and LIB-12 say of a library's own libraries).

A library is HGL source that a project uses and the compiler does not carry.
Core is not a library: it is in the compiler (FND-2, FND-11). `hgl_std` is the
first library.

## Agreed

- **LIB-1 — Not carried.** The compiler carries core and no library. A library
  reaches a project by a package mechanism, as source. A project that does not
  name a library has none of it.
- **LIB-2 — One manifest.** `hgl.toml`, at the top of a project or of a
  library, is its one manifest. It names the libraries used. A library's
  manifest has a `[library]` table. There is no `library.toml`, and `hgl.toml`
  takes over from the plugin's `hgl.json`.
- **LIB-3 — A requirement is a minimum.** A requirement names one release of
  a library. A build uses, for each library, the greatest release that any
  manifest in the build names.
- **LIB-4 — Finding a library.** A library is found by the git address that
  its requirement gives. `std` is found by its name. There is no index of
  names yet.
- **LIB-5 — The starter.** A new project's manifest names `std`.
- **LIB-6 — The manifest's keys.** `source` and `tests` are lists of
  directories, relative to the manifest, and are the project's source roots
  and test roots. `[library]` has `name`, the name others list the library
  under, and `compiler` (FND-12). `[dependencies]` has one entry for each
  library used, and `[test-dependencies]` those that only `hgl test` uses and
  that a library's users do not get. A key that the compiler does not know is
  a warning and is otherwise ignored.
- **LIB-7 — The forms of an entry.** `NAME = "RELEASE"` for a library
  found by name; `{ git = "ADDRESS", release = "RELEASE" }`; `{ git =
  "ADDRESS", rev = "COMMIT" }` for a commit that has no tag; and `{ path =
  "DIRECTORY" }` for a tree on the machine. A relative `path` is taken from the
  directory of the manifest that holds it. An entry with both `release` and
  `rev`, or with `path` and one of `git`, `release` and `rev`, is refused. A
  key that is not one of these four gets the warning of LIB-6. The entry's name
  is the `name` of the library's own manifest, and another name there is
  refused.
- **LIB-8 — A release is a tag.** A library is one git repository
  with `hgl.toml` at its top, and a release of it is a tag in the project's
  release format, `YEAR.MONTH.COUNT`. Publishing is the tag: nothing is built
  and nothing is uploaded. The manifest holds no release number. Releases
  compare number by number.
- **LIB-9 — Which tree is used.** LIB-3's manifests are every
  manifest that `hgl fetch` reaches: the project's, and that of each library
  that a manifest it has reached names, at the release, `rev` or `path`
  named, also of a release that a greater one then replaces. So a library
  brings the libraries that its own manifest names into the build, and the
  project does not name them for that. Of a library's
  manifest only `[dependencies]` counts: its `[test-dependencies]` are for
  its own tests. So no solver is needed, and the same manifests give the same
  result in any order. Then a library is left out where no manifest names it,
  of the project or of a library that stays. A `path` or `rev` entry in the
  project's own manifest decides that library whatever a library names.
  Without such an entry, a `rev` entry in a library's manifest counts, and
  the library is used at that commit. A library that LIB-3's manifests then
  name at two different commits is refused: by two `rev` entries, or by a
  `rev` entry and a release, the greatest that is named, whose tag is at
  another commit. The message gives both commits and the manifests that name
  them. Where a `rev` entry and that release name one commit, the library is
  that release, in the lock too. A `path` entry counts only in the project's
  own manifest. Without such an entry of the project, a library named under
  two addresses, or by `path` in a library's manifest, is refused, and the
  manifests that name it are given.
- **LIB-10 — The lock.** `hgl.lock`, beside the manifest, has one
  entry for each library of the build, in name order: its name, and its
  release or `rev` with its address and its commit, or its `path`. It is
  resolved once over `[dependencies]` and `[test-dependencies]` together, so a
  library has one release for every command. An entry that is reached only
  through the project's `[test-dependencies]` is marked `test`. The lock also
  holds what it was resolved from, where that can change: the two tables of
  the project's manifest, and with each `path` entry the `[dependencies]` of
  that library's manifest. A release is fixed by its tag and a `rev` by its
  commit, so their manifests are not held. Only `hgl fetch`, `hgl add` and
  `hgl update` write the lock. It is in step when the tables it holds have
  the same entries as those manifests have now. So a build checks the lock
  with no network. Where it is not in step, a build stops and says to run
  `hgl fetch`, and `hgl fetch` resolves anew from the manifests. What the
  lock chose before decides nothing, so the same manifests give the same lock
  whatever lock came before. A tag found at another commit than the lock's is
  refused, and both commits are named.
- **LIB-11 — The cache.** A fetched tree is kept at
  `libraries/NAME/COMMIT/`, under the commit that the lock holds, beside the
  compiler's build cache. It is shared by every project on the machine and
  never edited. A tree is used only for a lock entry of that name and that
  commit. So two different commits never share a tree, and two repositories
  that hold one commit under one name share its tree, which is the same
  source. A `path` library is read where it lies and is not kept here. With
  the lock and the cache in place a build uses no network. A locked tree that
  is missing is fetched at its commit, and under `--offline` the build stops
  instead.
- **LIB-12 — Commands.** `hgl check`, `test`, `build`, `run` and
  `doc` given no root find `hgl.toml` from the current directory upward. They
  use its `source` and the `source` of each library of the build whose lock
  entry is not marked `test`. `hgl test` also uses the manifest's `tests` and
  the libraries that are marked. An import (UNIT-2 of `hgl_spec`) may name a
  library's module only where the manifest of the file's own project or
  library names that library, and in a test also where `[test-dependencies]`
  names it: a library of the build is a source root, and is not seen by every
  file. An import of a library that the build has and that manifest does not
  name is refused, and the message says to name it. What a library exports is
  used through it: where an exported type or signature mentions a declaration
  of a library that the exporting library's manifest names, a file that uses
  the export needs no entry for that library and no import of it. Only an
  import that a file itself writes needs the entry.
  Given a root the commands work as before and read no manifest. `hgl fetch`
  brings the lock and the cache in step with the manifest. `hgl add NAME` and
  `hgl add --git ADDRESS` add an entry at the newest release that fits the
  installed compiler, and `hgl update [NAME]` raises entries to it; both then
  fetch. `hgl libraries --json` prints, for a tool to read, each library's
  name, what names it (`release`, `rev` or `path`, with its value), its commit
  where it has one, the directory of its tree, and its state.
- **LIB-13 — The compiler check.** A build checks each library of the
  build against FND-12. It refuses a library that needs a later compiler and
  names both releases, unless the build tells it to go on (FND-12). A build
  chooses nothing. `hgl fetch` refuses nothing on this ground: it writes the
  lock and names each library that this compiler would refuse, so a build that
  is told to go on has its lock. Only `hgl add` and `hgl update` choose by the
  installed compiler.
- **LIB-14 — std.** The compiler knows the address of `hgl_std`,
  so `std = "RELEASE"` needs no address. An entry that gives `std` an address
  or a path uses that. A program that uses a `std` module in a project that
  does not name `std` is told to run `hgl add std`.
- **LIB-15 — Not covered.** A library with native code, and more
  than one library in a repository.

## Example

Illustration (LIB-6, LIB-7, LIB-9, LIB-10, LIB-12). A project:

```toml
source = ["src"]
tests = ["tests"]

[dependencies]
std = "2026.12.1"
pricing = { git = "https://github.com/acme/hgl_pricing", release = "2026.11.2" }
```

The manifest of `hgl_std`:

```toml
source = ["hgl"]
tests = ["tests"]

[library]
name = "std"
compiler = "2026.12.6"
```

The manifest of pricing, a library that uses two libraries:

```toml
source = ["hgl"]

[library]
name = "pricing"
compiler = "2026.11.4"

[dependencies]
std = "2026.12.3"
calendars = { git = "https://github.com/acme/hgl_calendars", release = "2026.10.1" }
```

The project's `hgl.lock` after `hgl fetch`:

```toml
[project.dependencies]
std = "2026.12.1"
pricing = { git = "https://github.com/acme/hgl_pricing", release = "2026.11.2" }

[[library]]
name = "calendars"
release = "2026.10.1"
git = "https://github.com/acme/hgl_calendars"
commit = "0000000000000000000000000000000000000003"

[[library]]
name = "pricing"
release = "2026.11.2"
git = "https://github.com/acme/hgl_pricing"
commit = "0000000000000000000000000000000000000002"

[[library]]
name = "std"
release = "2026.12.3"
git = "https://github.com/hhenson/hgl_std"
commit = "0000000000000000000000000000000000000001"
```

With compiler 2026.12.6 or later, `hgl check` in the project's directory
checks `src` with std 2026.12.3, pricing 2026.11.2 and calendars 2026.10.1,
each from its tree under `libraries/`, in a directory named by its commit
(LIB-11). Compiler 2026.12.5 refuses std and names both releases (FND-12).
The project names std 2026.12.1 and pricing names std 2026.12.3, so the build
uses std 2026.12.3 (LIB-3). The project does not name calendars: pricing
brings it (LIB-9). The `[project]` tables are the manifest's entries as they
were resolved. After an edit of an entry in `hgl.toml` they differ, and the
next build says to run `hgl fetch` (LIB-10).

Two imports in a file of the project (LIB-12):

```text
use pricing.curve::{discount}
use calendars.days::{is_holiday}
```

The first is accepted: the project's manifest names pricing. `discount` takes
a calendar, a type that calendars declares. The file calls it with a calendar
that another function of pricing gives, and needs no entry for calendars and
no import of it. The second is refused, though the build has calendars: the
project's manifest does not name it, and the message says to name it. With an
entry for calendars under the project's `[dependencies]`, at the same address
and at 2026.10.1 or an earlier release, it is accepted, and the lock's entry
for calendars is the same.

If pricing named calendars at a commit instead:

```toml
calendars = { git = "https://github.com/acme/hgl_calendars", rev = "0000000000000000000000000000000000000009" }
```

and the project named calendars at the same address by release 2026.10.1,
whose tag is at the commit that ends in 3, `hgl fetch` would refuse. The
message gives both commits, and the project's manifest and pricing's as the
two that name them. A `rev` or a `path` entry for calendars in the project's
manifest decides it instead, and nothing is refused (LIB-9).
