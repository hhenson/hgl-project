cmake_minimum_required(VERSION 3.25)
project(hgl_workspace LANGUAGES NONE)

# Expose member sources without imposing a target toolchain.
file(GLOB_RECURSE HGL_MEMBER_FILES CONFIGURE_DEPENDS
    "${CMAKE_CURRENT_SOURCE_DIR}/context/*.md"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_spec/*.md"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_core/*.md"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_core/*.hgl"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_core/*.h"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_core/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_core/*.rs"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_std/*.md"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_std/*.hgl"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_std/*.h"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_std/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl_std/*.rs"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-runtime/docs/*.md"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-compiler/docs/*.md"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-compiler/crates/*.rs"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-compiler/crates/*.toml"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-compiler/crates/*.hgl"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-compiler/crates/*.ebnf"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-ai/docs/*.md"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-ai/crates/*.rs"
    "${CMAKE_CURRENT_SOURCE_DIR}/hgl-ai/crates/*.toml")
set(HGL_WORKSPACE_FILES
    README.md AGENTS.md FOUNDATION.md LIBRARIES.md projects.toml scripts/checkout
    hgl-runtime/README.md hgl-runtime/AGENTS.md hgl-runtime/LICENSE
    hgl-compiler/README.md hgl-compiler/AGENTS.md hgl-compiler/LICENSE
    hgl-compiler/Cargo.toml hgl-compiler/Cargo.lock hgl-compiler/rust-toolchain.toml
    hgl-ai/README.md hgl-ai/AGENTS.md hgl-ai/LICENSE
    hgl-ai/Cargo.toml hgl-ai/Cargo.lock
    ${HGL_MEMBER_FILES})
add_custom_target(hgl_workspace_files SOURCES ${HGL_WORKSPACE_FILES})
source_group(TREE "${CMAKE_CURRENT_SOURCE_DIR}" FILES ${HGL_MEMBER_FILES})
