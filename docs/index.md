# HGL specification

HGL is a language for temporal computation. These documents define its language,
mandatory core, and optional standard library. Agreed rules and proposals retain
the status stated on each page; document examples do not establish executable
conformance.

This site follows the member revisions named by the workspace's `projects.toml`
(`main` by default, optional `ref`). Each page links to its repository source.
Historical projects and audit records are not part of the published
specification.

[Build with HGL](build-with-hgl.md) is the starting point for writing and testing programs.
The [HGL videos](https://www.youtube.com/playlist?list=PLCOQ1sn-sg4A) explain the language in eleven short episodes.

```{toctree}
:maxdepth: 3

Build with HGL <build-with-hgl.md>
Foundation <reference/FOUNDATION.md>
Language <reference/hgl_spec/README.md>
Language status <reference/language-status.md>
Core <reference/hgl_core/README.md>
Standard library <reference/hgl_std/README.md>
```
