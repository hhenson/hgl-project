# Libraries

Date: 2026-12-22. Status: LIB-1 to LIB-15 agreed by the owner on 2026-12-18,
and LIB-16 on 2026-12-19. The records are on the forge: `hgl_std` issue 32,
comment 83974 (LIB-1), `hgl-project` issue 401, comment 84559 (LIB-2 to
LIB-5), comment 85508 (what LIB-1, LIB-9 and LIB-12 say of a library's own
libraries), comment 85536
(the rest of LIB-6 to LIB-15, as comment 85508 revises them) and comment
85547 (LIB-9: the project's own `rev` or `path` entry decides a library,
with no error), and `hgl-project` issue 404, comment 86504 (LIB-16: every
module of a library starts with the library's name, the standard library is
`std` and a repository's name is not a library's name, and a library's file
in another library's module or in `core` is refused). LIB-15a to LIB-15g, a
library's native code, agreed by the owner on 2026-12-21: `hgl-project` issue
417 (Q2 to Q5) and `hgl-compiler` issue 2106 (Q6). Each quotes its record:
the owner's words for Q2 to Q5, and for Q6 the designer's account of the live
discussion, which quotes none of his words. Not agreed by the owner, of
2026-12-22: under Proposed, LIB-15h and LIB-15i, the architect's, and
LIB-15j, the designer's; and three readings of the architect's, each
labelled where it stands: in LIB-15a, that `native/` is beside the manifest,
in LIB-15d, that every command that writes the lock writes the digest, and
in LIB-15f, what a build says of a fetched library. Not agreed by the
owner, and the architect's working design. Of 2026-12-19, the four readings
of comment 86504 in LIB-16: a name is one identifier, the rule is on
`source` and not on `tests`, it holds for the project where the project is a
library, and the project names no module under the name of a library of its
build. Of 2026-12-18: the six changes of `hgl-project` issue 404 to
LIB-6, LIB-7, LIB-9, LIB-10 and LIB-12, what comment 85514 of that issue
adds to LIB-9 (a `rev` at the commit of the greatest release, and the
project's two tables), and the last two sentences of LIB-12.

A library is HGL source that a project uses and the compiler does not carry.
Core is not a library: it is in the compiler (FND-2, FND-11). The standard
library, `std`, is the first library.

## Agreed

- **LIB-1 — Not carried.** The compiler carries core and no library. A library
  reaches a project by a package mechanism, as source. A project has a library
  only where its own manifest names it, or a library of its build does
  (LIB-9).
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
  library used, which is one whose module a file names in a `use` (LIB-12),
  and `[test-dependencies]` those that only `hgl test` uses and
  that a library's users do not get. A key that the compiler does not know is
  a warning and is otherwise ignored. A `source` or `tests` directory that is
  absolute, or that leaves the manifest's directory, is refused: a project
  that shares source with another names it as a `path` library. There is no
  default directory: a command that needs the project's source and finds no
  `source` key refuses and names the key.
- **LIB-7 — The forms of an entry.** `NAME = "RELEASE"` for a library
  found by name; `{ git = "ADDRESS", release = "RELEASE" }`; `{ git =
  "ADDRESS", rev = "COMMIT" }` for one commit, with or without a tag; and
  `{ path = "DIRECTORY" }` for a tree on the machine. A relative `path` is
  taken from the
  directory of the manifest that holds it. An entry with both `release` and
  `rev`, or with `path` and one of `git`, `release` and `rev`, is refused. A
  key that is not one of these four gets the warning of LIB-6. The entry's name
  is the `name` of the library's own manifest, and another name there is
  refused. No library is named `core`. A `rev` is the whole commit id, and a
  shorter one is refused. An address is an `https` or `ssh` address or a
  directory, and one that begins with `-` is refused.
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
  of the project or of a library that stays. A `rev` entry counts in every
  manifest, and a `path` entry only in the project's own. The project's own
  `path` or `rev` entry decides that library whatever a library names.
  Otherwise a library has one commit: that of the tag of the greatest release
  named, and each `rev` named in LIB-3's manifests. Two different commits are
  refused, and the message names both and the manifests that name each. Where
  a `rev` and that release name one commit, the library is that release, in
  the lock too. A `path` entry in a library's manifest is refused, and the
  manifests that name it are given, unless the project's own `path` or `rev`
  entry decides that library. Where the project's own manifest names a
  library by a release, its address is used for that library whatever a library
  names, and the release is still the greatest that any manifest names. A
  library that libraries alone name, under two addresses, is refused, and the
  manifests that name it are given. Where both tables of the project's
  manifest name one library, the two entries are the same, or they name two
  releases at one address and the greater is used. Any other pair is refused
  where the manifest is read, since neither entry could be the one that
  decides.
- **LIB-10 — The lock.** `hgl.lock`, beside the manifest, has one
  entry for each library of the build, in name order: its name, and its
  release or `rev` with its address and its commit, or its `path`. The
  entry of a fetched library that has native code also holds the digest of
  LIB-15d. It is resolved once over `[dependencies]` and `[test-dependencies]` together, so a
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
  refused, and both commits are named. A manifest that names no library needs
  no lock: a missing `hgl.lock` is in step with it. A library's own
  `hgl.lock` is not read by a project that uses it.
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
- **LIB-12 — Commands.** `hgl check`, `test`, `build`, `run`, `doc` and
  `emit` given no root find `hgl.toml` from the current directory upward. They
  use its `source` and the `source` of each library of the build whose lock
  entry is not marked `test`. `hgl test` also uses the manifest's `tests` and
  the libraries that are marked. A `use` of a library's module (UNIT-2 of
  `hgl_spec`) is accepted only where the `[dependencies]` of the manifest of
  the file's own project or library names that library, and in a file under
  the project's `tests` also where its
  `[test-dependencies]` names it. A module of the file's own tree, and core,
  need no entry. A library that a named library uses is in the build
  (LIB-9). What a named library's exported declarations reach of it, a type,
  a field, an operator's candidates, is used with no entry. A file that
  writes a `use` of its module needs the entry, and the refusal says that
  the build has the library and how to name it.
  Given a root the commands work as before and read no manifest. `hgl fetch`
  brings the lock and the cache in step with the manifest. `hgl add NAME` and
  `hgl add --git ADDRESS` add an entry at the newest release that fits the
  installed compiler, and `hgl update [NAME]` raises entries to it; both then
  fetch. `hgl libraries --json` prints, for a tool to read, each library's
  name, what names it (`release`, `rev` or `path`, with its value), its commit
  where it has one, the directory of its tree, and its state. It also says
  where the project's own manifest names the library, `dependencies`,
  `test-dependencies` or neither, and for a library that it does not name,
  the libraries of the build that name it. A library that both tables name
  is `dependencies`.
- **LIB-13 — The compiler check.** A build checks each library of the
  build against FND-12. It refuses a library that needs a later compiler and
  names both releases, unless the build tells it to go on (FND-12). A build
  chooses nothing. `hgl fetch` refuses nothing on this ground: it writes the
  lock and names each library that this compiler would refuse, so a build that
  is told to go on has its lock. Only `hgl add` and `hgl update` choose by the
  installed compiler.
- **LIB-14 — std.** The compiler knows the address of std's repository,
  so `std = "RELEASE"` needs no address. An entry that gives `std` an address
  or a path uses that. A program that uses a `std` module in a project that
  does not name `std` is told to run `hgl add std`.
- **LIB-15 — Native code.** A provider is a library's native code for one
  target. LIB-15a to LIB-15g hold for a library that has one. More than one
  library in a repository is not covered.
  - **LIB-15a — The directory.** A library holds the provider for a target
    under `native/TARGET/`. TARGET is the compiler target's name:
    `native/hgraph/`. The directory is beside the library's `hgl.toml`: the
    architect's reading of Q2 (`hgl-compiler` issue 2352), not the owner's
    words. For the module `std.socket` the files
    are `native/hgraph/std/socket.hpp` and `native/hgraph/std/socket.cpp`.
    The directory selects nothing: the target is selected explicitly, with no
    search and no fallback (NATIVE-4 of `hgl_spec`). Owner, Q2: "we go with
    the hgraph as suggested".
  - **LIB-15b — Source, built with the program.** `hgl build`,
    `hgl test --target hgraph` and `hgl run` compile the selected provider's
    source and link it with the program. There is no prebuilt provider.
    Owner, Q3: "For now, we ship source and require a build. I want to change
    that eventually but that will be a later phase."
  - **LIB-15c — External packages.** A library names its external native
    dependencies in its `hgl.toml`. The build finds them as installed system
    packages. The library does not vendor them. Owner, Q4: "Putting external
    deps into the hgl.toml makes sense."
  - **LIB-15d — The lock.** For a fetched library, `hgl add` pins the digest
    of the provider's source in `hgl.lock`, beside the HGL. The commit of
    LIB-10 stays. Owner, Q5: "Go with suggestion for now." The suggestion, in
    the record: "`hgl add` pins the provider source digest in `hgl.lock`
    alongside the HGL." The architect's reading (`hgl-compiler` issue 2356),
    not the owner's words: `hgl fetch` and `hgl update` write the digest as
    `hgl add` does. `hgl add` and `hgl update` write the lock by `hgl fetch`
    (LIB-12), and the digest is of the tree at the entry's commit, so the
    same manifests still give the same lock (LIB-10).
  - **LIB-15e — The header.** `hgl prepare` writes a minimal, marked,
    deterministic header from the checked declaration and the selected part,
    and the author commits it beside the provider. It refreshes only a marked
    header and reports a collision with a handwritten one. For `hgraph` the
    provider's source is the `.cpp` of LIB-15a: `hgl prepare` creates it
    once, as a stub, where there is none, and changes no byte of one that
    exists. It writes nothing to a fetched library (LIB-11). Record, Q6,
    Authoring: "Refresh only a marked header. Report a collision with a
    handwritten header. Create the `.cpp` stub once if absent. Preserve every
    byte of an existing implementation."
  - **LIB-15f — The build's check.** A build makes the same header in memory,
    with the same generator, from the checked declaration and the selected
    part. It compares it byte for byte with the committed one before it
    compiles the provider, and compiles against the committed file. A header
    that is missing, stale or edited by hand fails the build, which names the
    file and the declaration and tells the author to run `hgl prepare` and
    commit the result. A build writes no header, to the source tree or to its
    output. Record, Q6, Building: "Compare its output byte for byte with the
    committed header before compiling the provider." "Name the file and
    declaration and tell the author to run `hgl prepare` and commit the
    result." The architect's reading (`hgl-compiler` issue 2354), not the
    owner's words: for a fetched library, which its user cannot repair
    (LIB-11), the build names the library and its release or `rev` in place
    of that advice.
  - **LIB-15g — Before the program runs.** A build checks the declaration
    against the selected HGL part (NATIVE-2 and SVC-30 of `hgl_spec`), and
    then the provider, by compiling and linking it. A signature that does not
    match, a missing provider and an unimplemented stub are rejected before
    the program runs. Checking the interface alone loads no provider
    (NATIVE-1, NATIVE-7). Record, Q6, Before execution: "Check the
    declaration against the selected HGL part (NATIVE-2, SVC-30), then check
    the provider through compilation and linking. Reject a signature
    mismatch, a missing provider or an unimplemented stub before the program
    runs."
- **LIB-16 — A library's modules.** A library's name is one name of a module
  path (`IDENTIFIER`, UNIT-1 of `hgl_spec`): `pricing`, not `acme.pricing`
  and not `hgl-pricing`. It is the `name` of the library's manifest and
  nothing else: not the name of its repository or of its directory. The
  standard library is `std`, and `hgl_std` is its repository. Every module of
  a library is its name, or its name, a dot and more: the library `pricing`
  holds `pricing` and `pricing.curve`. A file under a library's `source` that
  names any other module is refused, and the library, the file and the module
  are named. This holds for every library of the build, and for the project
  where its own manifest has `[library]`. So no library adds a file to
  another library's module or to `core` (no library is named `core`, LIB-7),
  and no two libraries of a build hold one module. A file of the project,
  under `source` or `tests`, names no module whose first name is the name of
  a library of the build. One that does is refused, and the library is named.
  The source of a project whose manifest has no `[library]` may hold files of
  `core`. Given a root, nothing of this is checked (LIB-12).

## Proposed

Not agreed by the owner. Each names whose it is and its record.

- **LIB-15h — The header's format.** Proposed, the architect's (`hgl-compiler`
  issue 2106, comment 110340). The header carries a format number, and a
  compiler keeps accepting earlier formats.
- **LIB-15i — The stub.** Proposed, the architect's (the same comment). The
  stub that `hgl prepare` creates holds no definitions, so an unimplemented
  function fails the build.
- **LIB-15j — A `path` library.** Proposed, the designer's (`hgl-project`
  issue 417, the designer's proposals). For a `path` library, a digest of the
  selected provider's source and local headers, with its build settings,
  decides whether build output is reused. It is not in `hgl.lock`.

## Example

Illustration (LIB-6, LIB-7, LIB-9, LIB-10, LIB-12, LIB-16). A project:

```toml
source = ["src"]
tests = ["tests"]

[dependencies]
std = "2026.12.1"
pricing = { git = "https://github.com/acme/hgl_pricing", release = "2026.12.4" }
```

The manifest of std:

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
compiler = "2026.12.6"

[dependencies]
std = "2026.12.3"
calendars = { git = "https://github.com/acme/hgl_calendars", release = "2026.10.1" }
```

The project's `hgl.lock` after `hgl fetch`:

```toml
[project.dependencies]
std = "2026.12.1"
pricing = { git = "https://github.com/acme/hgl_pricing", release = "2026.12.4" }

[[library]]
name = "calendars"
release = "2026.10.1"
git = "https://github.com/acme/hgl_calendars"
commit = "0000000000000000000000000000000000000003"

[[library]]
name = "pricing"
release = "2026.12.4"
git = "https://github.com/acme/hgl_pricing"
commit = "0000000000000000000000000000000000000002"

[[library]]
name = "std"
release = "2026.12.3"
git = "https://github.com/hhenson/hgl_std"
commit = "0000000000000000000000000000000000000001"
```

With compiler 2026.12.6 or later, `hgl check` in the project's directory
checks `src` with std 2026.12.3, pricing 2026.12.4 and calendars 2026.10.1,
each from its tree under `libraries/`, in a directory named by its commit
(LIB-11). Compiler 2026.12.5 refuses std and pricing and names both releases
of each (FND-12).
The project names std 2026.12.1 and pricing names std 2026.12.3, so the build
uses std 2026.12.3 (LIB-3). The project does not name calendars: pricing
brings it (LIB-9). The `[project]` tables are the manifest's entries as they
were resolved. After an edit of an entry in `hgl.toml` they differ, and the
next build says to run `hgl fetch` (LIB-10).

Two `use` declarations in a file of the project (LIB-12):

```text
use pricing.curve::{discount}       # taken: the project's manifest names pricing
use calendars.days::{is_holiday}    # refused: the build has calendars through pricing, and hgl.toml does not name it
```

`discount` takes a calendar, a type that calendars declares. The file calls
it with a calendar that another function of pricing gives, and needs no
entry for calendars. With an entry for calendars under the project's
`[dependencies]`, at the address that pricing names for it and at 2026.10.1
or an earlier release, the second `use` is taken, and the lock's entry for
calendars is the same.

The `module` lines of files (LIB-16):

```text
# files under the source of the library pricing
module pricing                  # taken
module pricing.curve            # taken
module curve                    # refused: every module of pricing is pricing or starts with pricing.
module pricingx.curve           # refused: the first name is compared whole
module std.stream part extra    # refused, with the same message
module core part extra          # refused, with the same message

# files of a project whose build has pricing
module app.main                 # taken
module pricing.extra            # refused: pricing is a library of the build
```

One commit for a library (LIB-9), with libraries `a`, `b` and `c`:

```text
a names c by rev X, b names c by rev Y                          refused: X and Y, a's manifest and b's
a names c by rev X, b names c at release 2026.12.2, tag at X    taken: c 2026.12.2 at X
a names c by rev X, b names c at release 2026.12.2, tag at Y    refused: X and Y, a's manifest and b's
the first case, and the project names c by rev Z or by path     taken: the project's entry
the project names c by rev Z, b names c at release 2026.12.2    taken: Z, and the release is not used
a names c by path, the project does not name c                  refused: a's manifest
a names c by path, the project names c at release 2026.12.2     refused: a release does not decide
```

X, Y and Z stand for whole commit ids (LIB-7). Each entry by `rev` or at a
release gives c's address (LIB-7), the same in all.

The address (LIB-9): if the project named std at a mirror, by
`{ git = "https://git.example.com/mirror/hgl_std", release = "2026.12.1" }`,
std 2026.12.3 would be fetched from the mirror, though pricing names std
with no address.

A library with native code (LIB-15a, LIB-15e to LIB-15g), for `hgraph`. The
tree of std, whose module `std.socket` declares natives:

```text
hgl.toml
hgl/std/socket.hgl
native/hgraph/std/socket.hpp    # written by hgl prepare, committed
native/hgraph/std/socket.cpp    # the author's
```

```text
hgl prepare, no socket.hpp or socket.cpp              both are written
hgl prepare, a marked socket.hpp                      refreshed
hgl prepare, a handwritten socket.hpp                 a collision is reported
hgl prepare, a socket.cpp                             no byte of it is changed
hgl prepare, the tree is a fetched library            nothing is written
a build, socket.hpp as hgl prepare writes it,
  socket.cpp implements each native as declared       taken: socket.cpp is compiled and linked with the program
a build, socket.hpp missing, stale or hand-edited     refused: the file and the declaration are named,
                                                      run hgl prepare and commit the result
the same, and std is a fetched library                refused: std and its release are named
a build, a native of std.socket not implemented,
  or with another signature                           refused before the program runs
hgl check                                             loads no provider
```
