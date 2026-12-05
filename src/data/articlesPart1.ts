import type { RustArticle } from '../types/rust';

export const RUST_ARTICLES_PART_1: RustArticle[] = [
  // =========================================================================
  // HISTORY & ORIGINS (8 Articles)
  // =========================================================================
  {
    id: 'art-what-is-rust',
    title: 'What Is Rust? Memory Safety Without a Garbage Collector',
    subtitle:
      'A complete beginner overview of what Rust is, why systems engineers love it, and where it shines from CLIs to operating systems.',
    category: 'History & Origins',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Start Here',
    xpReward: 40,
    image: '/src/assets/images/hero_rust_architecture_1796468231939.jpg',
    imageAlt: 'Interlocking obsidian titanium and ceramic blocks representing Rust systems architecture',
    keyTakeaways: [
      'Rust is a compiled, statically typed systems language that guarantees memory safety and thread safety at compile time.',
      'It compiles directly to native machine code with performance on par with C and C++—and zero garbage-collection pauses.',
      'Today Rust powers Linux kernel modules, Windows components, cloud runtimes, browsers, and lightning-fast developer tools.',
    ],
    sections: [
      {
        heading: 'The Problem Rust Was Built to Solve',
        paragraphs: [
          'For over forty years, programming languages sat on two sides of a sharp divide. Low-level languages like C and C++ gave engineers full control over CPU instructions and memory layout, yet studies from Microsoft, Google, and Mozilla consistently showed that roughly 70% of severe security vulnerabilities stemmed from memory safety bugs such as use-after-free, buffer overflows, and data races.',
          'High-level languages like Python, Java, Go, and JavaScript eliminated most memory crashes by introducing a runtime garbage collector. That safety came with trade-offs: larger memory footprints, runtime overhead, and unpredictable latency pauses that make garbage-collected languages unsuitable for OS kernels, audio engines, or constrained microcontrollers.',
        ],
      },
      {
        heading: 'Safety Verified Before Your Program Runs',
        paragraphs: [
          'Rust bridges both worlds using a compile-time ownership and borrowing system. Instead of waiting for a runtime collector to reclaim unused memory, the Rust compiler (`rustc`) tracks exactly which variable owns every piece of memory and inserts cleanup automatically when that owner goes out of scope.',
          'If your code could create a dangling pointer or a concurrent data race, it simply refuses to compile—explaining the issue with clear diagnostics right inside your terminal.',
        ],
        code: `fn main() {
    let language = String::from("Rust");
    println!("{} delivers safety and speed together.", language);
} // \`language\` is freed deterministically here`,
        codeTitle: 'Deterministic memory cleanup with zero runtime overhead',
      },
    ],
  },
  {
    id: 'art-who-made-rust',
    title: 'Who Made Rust? Graydon Hoare, Mozilla, and the Broken Elevator',
    subtitle:
      'The true origin story of Rust—from a 2006 side project sparked by a crashing apartment elevator to a global open-source ecosystem.',
    category: 'History & Origins',
    level: 'Beginner',
    readTimeMin: 6,
    publishedLabel: 'History Essay',
    xpReward: 40,
    keyTakeaways: [
      'Graydon Hoare began designing Rust in 2006 as a personal project while working at Mozilla.',
      'A frequently crashing elevator in his 21-story apartment building motivated him to build a safer systems language.',
      'Mozilla officially sponsored Rust in 2009, leading to Rust 1.0 on May 15, 2015, and the independent Rust Foundation in 2021.',
    ],
    sections: [
      {
        heading: 'The 21-Story Elevator Story (2006)',
        paragraphs: [
          'In 2006, Canadian software engineer Graydon Hoare returned home to his 21st-floor apartment only to find the elevator out of order—again—because its embedded C/C++ software had crashed. Climbing twenty-one flights of stairs, he reflected on how absurd it was that humanity still wrote critical software in languages where a single stray memory bug could halt hardware.',
          'He started building a personal language named Rust—inspired by rust fungi, which he described as "over-engineered for survival," and partly as a nod to the word "robust." Over the next three years, he wrote early prototypes in OCaml before Rust eventually became self-hosting.',
        ],
      },
      {
        heading: 'Mozilla Sponsorship and Rust 1.0 (2009–2015)',
        paragraphs: [
          'In 2009, Mozilla saw Rust’s potential to power Servo, a next-generation parallel browser engine, and officially sponsored the project. A brilliant community of engineers—including Niko Matsakis, Patrick Walton, Brian Anderson, Steve Klabnik, and hundreds of global contributors—refined Rust’s iconic ownership model and removed its early green-thread runtime so Rust could run anywhere C could.',
          'On May 15, 2015, Rust 1.0 shipped with a strict promise of backward compatibility. In 2021, AWS, Google, Huawei, Microsoft, and Mozilla co-founded the independent non-profit Rust Foundation to steward the language’s infrastructure and trademarks.',
        ],
        code: `// Milestones baked into Rust’s philosophy:
// 2006: Graydon Hoare starts Rust as a personal project
// 2009: Mozilla sponsors Rust development
// 2015: Rust 1.0 releases with stability guarantees
// 2021: Independent Rust Foundation established
fn main() {
    println!("Over-engineered for survival since 2006.");
}`,
        codeTitle: 'From personal experiment to industry backbone',
      },
    ],
  },
  {
    id: 'art-how-rust-is-built',
    title: 'How Rust Is Built: Inside rustc, HIR, MIR, and LLVM',
    subtitle:
      'Trace the exact compiler pipeline that transforms your `.rs` source files into ultra-optimized native machine instructions.',
    category: 'History & Origins',
    level: 'Intermediate',
    readTimeMin: 7,
    publishedLabel: 'Compiler Architecture',
    xpReward: 45,
    keyTakeaways: [
      'Rust is self-hosted: the `rustc` compiler is itself written in Rust and bootstrapped from the previous release.',
      'Code lowers through AST → HIR → THIR → MIR (Mid-level Intermediate Representation) before reaching LLVM.',
      'The borrow checker operates on MIR, enabling precise Non-Lexical Lifetimes (NLL) and early optimizations.',
    ],
    sections: [
      {
        heading: 'From Source Text to Mid-Level IR (MIR)',
        paragraphs: [
          'When you run `cargo build`, `rustc` parses your text into an Abstract Syntax Tree (AST), expands macros like `println!` and `#[derive(Debug)]`, and desugars high-level syntax (`for` loops, `?`, `async`) into High-Level Intermediate Representation (HIR).',
          'After type checking and trait resolution, HIR lowers into MIR—a radically simplified control-flow graph. Running the borrow checker on MIR allows the compiler to understand exact control paths and release borrows the instant a reference is last used rather than waiting for the closing brace.',
        ],
      },
      {
        heading: 'Code Generation with LLVM (and Cranelift)',
        paragraphs: [
          'Once MIR passes borrow checking and Rust-specific optimizations, `rustc` emits LLVM Intermediate Representation (LLVM IR). LLVM—the same industrial-strength backend powering Clang and Swift—applies decades of loop unrolling, inlining, dead-code elimination, and SIMD vectorization to produce native machine code for x86_64, ARM64, RISC-V, and WebAssembly.',
          'Because `rustc` is pluggable, contributors also maintain alternative backends such as Cranelift (for lightning-fast debug builds) and GCC (`rustc_codegen_gcc`) for niche hardware targets.',
        ],
        code: `// Inspect MIR or LLVM IR directly with rustc:
// rustc --emit=mir main.rs
// rustc --emit=llvm-ir -O main.rs
pub fn sum_slice(nums: &[i32]) -> i32 {
    nums.iter().sum()
}`,
        codeTitle: 'You can inspect every stage of rustc’s pipeline',
      },
    ],
  },
  {
    id: 'art-rust-editions',
    title: 'Rust Editions (2015–2024): Stability Without Stagnation',
    subtitle:
      'How Rust introduces ergonomic syntax improvements every three years without ever breaking older crates.',
    category: 'History & Origins',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Ecosystem Guide',
    xpReward: 40,
    keyTakeaways: [
      'Rust ships a new minor release every 6 weeks and a new Edition roughly every 3 years (2015, 2018, 2021, 2024).',
      'Editions are opt-in per crate via `edition = "2024"` in `Cargo.toml`.',
      'Crates from different editions compile and link seamlessly inside the same project.',
    ],
    sections: [
      {
        heading: 'Avoiding the Python 2 vs Python 3 Split',
        paragraphs: [
          'Many languages struggle between freezing forever or breaking the ecosystem with incompatible major versions. Rust solved this with Editions: opt-in surface-syntax milestones that all compile into the exact same internal compiler representation.',
          'A crate written in Rust 2015 can call a library written in Rust 2024, and vice versa. That guarantees your dependencies never fracture across incompatible eras.',
        ],
      },
      {
        heading: 'Automated Migrations with cargo fix',
        paragraphs: [
          'Whenever a new edition reserves a keyword (like `async` in 2018 or `gen` in 2024) or refines closure capture rules, the Rust team ships automated migration lints. Running `cargo fix --edition` updates your codebase safely before you flip the edition field in `Cargo.toml`.',
        ],
        code: `# Cargo.toml
[package]
name = "my_app"
version = "0.1.0"
edition = "2024"`,
        codeTitle: 'Selecting an edition in Cargo.toml',
      },
    ],
  },
  {
    id: 'art-cargo-and-crates',
    title: 'Why Cargo Makes Rust a Joy to Build With',
    subtitle:
      'Explore Cargo—Rust’s unified build tool, package manager, test runner, and documentation generator.',
    category: 'History & Origins',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Tooling Foundations',
    xpReward: 40,
    keyTakeaways: [
      'Cargo replaces separate makefiles, dependency managers, and test frameworks with one consistent CLI.',
      '`Cargo.toml` declares human-readable dependencies; `Cargo.lock` pins exact versions for reproducible builds.',
      '`crates.io` hosts over 150,000 community libraries with automated documentation on `docs.rs`.',
    ],
    sections: [
      {
        heading: 'One Tool for the Entire Lifecycle',
        paragraphs: [
          'In C and C++, integrating a third-party library often means wrestling with CMake, header paths, and platform linkers. In Rust, adding a fast JSON serializer or HTTP client takes a single line (`cargo add serde`).',
          'Cargo orchestrates compilation (`cargo build`), instant type checking (`cargo check`), unit and doc testing (`cargo test`), benchmarking, formatting (`cargo fmt`), and linting (`cargo clippy`).',
        ],
        code: `// Essential everyday Cargo workflow:
// cargo new hello_rust   -> scaffold a new project
// cargo check            -> verify compilation in milliseconds
// cargo run --release    -> build with full LLVM optimizations and run
// cargo test             -> execute unit, integration, and doc tests`,
        codeTitle: 'The four commands every Rust developer uses daily',
      },
    ],
  },
  {
    id: 'art-rustup-toolchains',
    title: 'Installing & Managing Rust Toolchains with rustup',
    subtitle:
      'Understand stable, beta, and nightly channels, cross-compilation targets, and pinned project toolchains.',
    category: 'History & Origins',
    level: 'Beginner',
    readTimeMin: 4,
    publishedLabel: 'Setup Guide',
    xpReward: 35,
    keyTakeaways: [
      '`rustup` installs and updates `rustc`, `cargo`, `rustfmt`, and `clippy` cleanly without root privileges.',
      'Rust’s release train moves features from Nightly → Beta → Stable every six weeks.',
      'Cross-compiling for Linux, WebAssembly, or ARM takes one `rustup target add` command.',
    ],
    sections: [
      {
        heading: 'The Six-Week Release Train',
        paragraphs: [
          'Rust uses a predictable train model inspired by web browsers. Every six weeks, a new stable compiler ships with stabilized features, faster compile times, and improved diagnostics.',
          'Experimental features live behind feature flags on the `nightly` channel so everyday production teams enjoy rock-solid stability on `stable` without waiting years for incremental improvements.',
        ],
        code: `// Common rustup commands:
// rustup update                          -> upgrade to latest stable Rust
// rustup component add clippy rustfmt    -> install official linter & formatter
// rustup target add wasm32-unknown-unknown -> enable WebAssembly builds`,
        codeTitle: 'Managing components and targets effortlessly',
      },
    ],
  },
  {
    id: 'art-rfc-governance',
    title: 'How Rust Evolves: The RFC Process and Open Governance',
    subtitle:
      'See how anyone in the community can propose language changes through public Requests for Comments.',
    category: 'History & Origins',
    level: 'Intermediate',
    readTimeMin: 5,
    publishedLabel: 'Community & Design',
    xpReward: 40,
    keyTakeaways: [
      'Major language, standard library, and compiler features begin as public Markdown RFCs on GitHub.',
      'Specialized teams (Lang, Libs, Compiler, Cargo) review trade-offs, edge cases, and ergonomics in the open.',
      'Every feature must prove itself on Nightly before a stabilization report approves it for Stable Rust.',
    ],
    sections: [
      {
        heading: 'Design in the Open',
        paragraphs: [
          'Instead of decisions happening behind closed corporate doors, Rust relies on a public Request for Comments (RFC) process. Proposals must document motivation, detailed design, drawbacks, alternatives, and unresolved questions.',
          'This deliberate engineering culture is why Rust’s features fit together so cohesively—traits, generics, `?`, and async/await were all sharpened by hundreds of engineers scrutinizing real-world edge cases before stabilization.',
        ],
      },
    ],
  },
  {
    id: 'art-compiler-diagnostics',
    title: 'Reading Rust Compiler Diagnostics Like a Senior Engineer',
    subtitle:
      'Turn compiler error messages from intimidation into your fastest pair programmer.',
    category: 'History & Origins',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Workflow Mastery',
    xpReward: 40,
    keyTakeaways: [
      'Rust diagnostics pinpoint exact spans, explain why a rule triggered, and often print copy-pasteable fixes.',
      'Run `rustc --explain E0382` in your terminal to read built-in documentation for any error code.',
      '`cargo clippy` catches over 700 idiomatic, performance, and correctness pitfalls automatically.',
    ],
    sections: [
      {
        heading: 'Three Parts of Every Rust Error',
        paragraphs: [
          'Every `rustc` diagnostic has three structured layers: the error code and headline (e.g., `E0384: cannot assign twice to immutable variable`), underlined source spans showing where the binding originated and where the conflict happened, and an actionable `help:` suggestion.',
          'Reading errors from top to bottom—especially the first error in a file—often resolves five cascading messages at once.',
        ],
        code: `// Tip: Ask the compiler to teach you any error code:
// rustc --explain E0382   (use of moved value)
// rustc --explain E0502   (cannot borrow as mutable because also borrowed as immutable)`,
        codeTitle: 'Built-in offline compiler explanations',
      },
    ],
  },

  // =========================================================================
  // BASICS & SYNTAX (8 Articles)
  // =========================================================================
  {
    id: 'art-anatomy-hello-world',
    title: 'Anatomy of Hello, World! Functions, Macros, and Formatting',
    subtitle:
      'Break down every single character in Rust’s first program and understand why `println!` ends with `!`.',
    category: 'Basics & Syntax',
    level: 'Beginner',
    readTimeMin: 4,
    publishedLabel: 'First Steps',
    xpReward: 35,
    keyTakeaways: [
      '`fn main()` is the mandatory entry point for every standalone Rust executable.',
      'The `!` in `println!` marks a macro, allowing compile-time format-string validation and variable argument counts.',
      'Format placeholders `{}` (Display) and `{:?}` (Debug) are type-checked before your code ever runs.',
    ],
    sections: [
      {
        heading: 'Why Print Uses a Macro Instead of a Function',
        paragraphs: [
          'Regular Rust functions have a fixed number of typed parameters. Printing formatted text needs to accept any number of arguments of different types—like `println!("{} scored {}", name, score)`.',
          'Because `println!` is a macro, the compiler inspects your format string at compile time. Forget an argument or mismatch a placeholder, and Rust catches the bug immediately instead of crashing at runtime like C’s `printf`.',
        ],
        code: `fn main() {
    let user = "Ferris";
    let items = [1, 2, 3];
    println!("Hello, {user}!");        // Display formatting
    println!("Items: {items:?}");      // Debug formatting
}`,
        codeTitle: 'Inline format arguments introduced in modern Rust',
      },
    ],
  },
  {
    id: 'art-immutability-shadowing',
    title: 'Immutability by Default, mut, Constants, and Shadowing',
    subtitle:
      'Learn why Rust asks you to opt into mutation—and how shadowing lets you cleanly transform values across types.',
    category: 'Basics & Syntax',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Core Syntax',
    xpReward: 40,
    keyTakeaways: [
      'Immutable bindings prevent accidental state mutations across long functions and concurrent threads.',
      '`let mut` explicitly signals to future readers that a value will change in place.',
      'Shadowing (`let x = ...; let x = ...;`) creates a new immutable variable and can even change its type.',
    ],
    sections: [
      {
        heading: 'Mutation as Explicit Intent',
        paragraphs: [
          'When you read a Rust function and see `let total = 42;`, you have an ironclad guarantee that `total` will never change unexpectedly fifty lines later. Only bindings marked `let mut` can be reassigned.',
          'Meanwhile, `const MAX_RETRIES: u32 = 5;` requires an explicit type annotation, must be computable at compile time, and is inlined wherever it is used.',
        ],
        code: `const TAX_RATE: f64 = 0.08;

fn main() {
    let raw_input = "  42  ";
    let raw_input: i32 = raw_input.trim().parse().unwrap_or(0); // Shadowed to i32
    let mut score = raw_input;
    score += 8;
    println!("Score: {}, Tax: {}", score, TAX_RATE);
}`,
        codeTitle: 'Shadowing transforms types cleanly without `mut`',
      },
    ],
  },
  {
    id: 'art-scalar-compound-types',
    title: 'Scalar and Compound Types: Exact Sizes in Memory',
    subtitle:
      'Understand `i32`, `u64`, `usize`, `f64`, 4-byte Unicode `char`, tuples, and stack-allocated arrays.',
    category: 'Basics & Syntax',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Data Types',
    xpReward: 40,
    keyTakeaways: [
      'Integer types state signedness (`i` vs `u`) and exact bit width (`8` through `128`, plus pointer-sized `usize`/`isize`).',
      'Rust never performs silent lossy numeric conversions—use explicit `as` or safe `.try_into()`.',
      'Tuples group heterogeneous values; arrays `[T; N]` store `N` identical elements contiguously on the stack.',
    ],
    sections: [
      {
        heading: 'Predictable Widths Across Platforms',
        paragraphs: [
          'In C, `int` or `long` can vary in size across compilers and operating systems. Rust removes all guesswork: `u32` is always an unsigned 32-bit integer, and `f64` is always an IEEE-754 double-precision float.',
          'For collection indices and memory lengths, Rust standardizes on `usize`, which matches the CPU pointer width (64 bits on modern desktops and servers).',
        ],
        code: `fn main() {
    let coordinates: (f64, f64) = (37.7749, -122.4194);
    let (lat, lon) = coordinates; // Destructuring a tuple
    let rgb: [u8; 3] = [232, 111, 56];
    println!("({lat}, {lon}) RGB={rgb:?}");
}`,
        codeTitle: 'Tuples and fixed-size arrays on the stack',
      },
    ],
  },
  {
    id: 'art-expressions-vs-statements',
    title: 'Expressions vs Statements: Why That One Semicolon Matters',
    subtitle:
      'Discover Rust’s expression-oriented design where blocks, `if`, `match`, and `loop` all evaluate to values.',
    category: 'Basics & Syntax',
    level: 'Beginner',
    readTimeMin: 4,
    publishedLabel: 'Core Syntax',
    xpReward: 35,
    keyTakeaways: [
      'Statements perform an action and yield unit `()`; expressions evaluate to a typed value.',
      'Appending `;` to the final line of a block turns an expression into a statement.',
      'Idiomatic Rust functions omit `return` on their final line for concise, composable code.',
    ],
    sections: [
      {
        heading: 'Everything Evaluates Cleanly',
        paragraphs: [
          'Unlike C or Java, where `if` is purely a control statement and you need a separate ternary `? :` operator, Rust treats `if`, `match`, and `{ ... }` blocks as expressions that produce values.',
          'That single design rule makes code cleaner and eliminates uninitialized temporary variables.',
        ],
        code: `fn shipping_fee(subtotal: u32) -> u32 {
    let free_threshold = 50;
    if subtotal >= free_threshold {
        0
    } else {
        7
    } // No semicolon -> this value is returned
}`,
        codeTitle: 'Returning values directly from expression blocks',
      },
    ],
  },
  {
    id: 'art-control-flow-patterns',
    title: 'Control Flow Mastery: if, loop, while, and Safe for Ranges',
    subtitle:
      'Write clean, panic-free loops using iterators, labeled breaks, and value-returning `loop` expressions.',
    category: 'Basics & Syntax',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Control Flow',
    xpReward: 40,
    keyTakeaways: [
      'Prefer `for item in collection` over manual index loops to eliminate off-by-one bugs and runtime bounds checks.',
      '`loop` can return a value directly via `break result;`.',
      'Loop labels like `\'outer: loop` let you break cleanly out of nested loops.',
    ],
    sections: [
      {
        heading: 'Why Rust Prefers for Over Index Counters',
        paragraphs: [
          'Manual `while i < arr.len()` loops force the compiler to verify index bounds on every iteration and invite off-by-one errors. Rust’s `for` loop iterates over ranges (`0..5`, `1..=5`) or slices directly with zero bounds-check overhead.',
          'When retrying an operation until it succeeds, `loop` pairs naturally with `break value;` so the compiler proves the variable is always initialized.',
        ],
        code: `fn first_multiple_of_seven(start: u32) -> u32 {
    let mut n = start;
    loop {
        if n % 7 == 0 {
            break n;
        }
        n += 1;
    }
}`,
        codeTitle: 'Returning a computed value from a `loop` expression',
      },
    ],
  },
  {
    id: 'art-slices-utf8',
    title: 'Understanding `String` vs `&str`, Slices, and UTF-8 Safety',
    subtitle:
      'Stop getting tripped up by Rust string types by visualizing fat pointers, slices, and Unicode boundaries.',
    category: 'Basics & Syntax',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Syntax & Idioms',
    xpReward: 40,
    svgDiagram: 'slices',
    keyTakeaways: [
      'A `String` owns a pointer, length, and capacity on the stack pointing to heap UTF-8 bytes.',
      'A `&str` is a lightweight 2-word fat pointer (`ptr` + `len`) borrowing any valid UTF-8 text.',
      'Function parameters should almost always take `&str` so callers can pass either literals or `&String`.',
    ],
    sections: [
      {
        heading: 'Why Does Rust Have Two String Types?',
        paragraphs: [
          'Every Rust beginner asks this question in their first hour. The answer is memory clarity: `String` is an owned, growable buffer stored on the heap (like `Vec<u8>` guaranteed to be valid UTF-8), whereas `&str` is an immutable borrowed view into UTF-8 bytes stored anywhere—in the binary, on the stack, or inside a `String`.',
          'Because `&String` automatically dereferences to `&str`, writing `fn greet(name: &str)` makes your function flexible for every caller with zero unnecessary clones.',
        ],
        code: `fn initials(full_name: &str) -> String {
    full_name
        .split_whitespace()
        .filter_map(|word| word.chars().next())
        .collect()
}`,
        codeTitle: 'Iterating Unicode characters safely with `.chars()`',
      },
    ],
  },
  {
    id: 'art-modules-crates-visibility',
    title: 'Organizing Growing Projects: Crates, Modules, and pub',
    subtitle:
      'Structure clean multi-file Rust applications with private-by-default encapsulation and clear module trees.',
    category: 'Basics & Syntax',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Project Architecture',
    xpReward: 45,
    keyTakeaways: [
      'Everything in Rust is private by default; expose intentional API surfaces with `pub`, `pub(crate)`, or `pub(super)`.',
      'A package can contain a library crate (`src/lib.rs`) alongside one or more binaries (`src/main.rs`).',
      'Re-export key types with `pub use` to present a clean public facade to callers.',
    ],
    sections: [
      {
        heading: 'Private by Default Prevents Accidental Coupling',
        paragraphs: [
          'In Rust, child modules can inspect their parent’s private items, while parents and external crates only see items explicitly marked `pub`. Struct fields are also private by default, allowing you to enforce invariants through constructors.',
          'When your program grows past a single file, keeping core logic in `src/lib.rs` and a thin CLI entry point in `src/main.rs` makes integration testing effortless.',
        ],
        code: `pub mod billing {
    pub struct Invoice {
        total_cents: u64, // Private field protects invariant
    }

    impl Invoice {
        pub fn new(total_cents: u64) -> Self {
            Self { total_cents }
        }
        pub fn total(&self) -> u64 {
            self.total_cents
        }
    }
}`,
        codeTitle: 'Encapsulating invariants cleanly with `mod` and `pub`',
      },
    ],
  },
  {
    id: 'art-testing-doctests',
    title: 'Built-In Testing & Executable Documentation Tests',
    subtitle:
      'Learn how `#[test]`, `#[cfg(test)]`, and `///` doc tests keep your code and documentation permanently in sync.',
    category: 'Basics & Syntax',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Quality Engineering',
    xpReward: 40,
    keyTakeaways: [
      'Unit tests live directly beside private functions inside `#[cfg(test)] mod tests` and are stripped from release builds.',
      'Code blocks inside `///` documentation comments are automatically compiled and executed by `cargo test`.',
      'Integration tests in `tests/` verify your crate strictly through its public API.',
    ],
    sections: [
      {
        heading: 'Documentation That Cannot Go Stale',
        paragraphs: [
          'One of Rust’s most beloved features is executable doc tests. Whenever you write an example inside `///` doc comments, `cargo test` compiles and runs that example automatically. If an API changes and breaks your docs, your test suite catches it immediately.',
        ],
        code: `/// Doubles an integer.
///
/// \`\`\`
/// assert_eq!(my_crate::double(4), 8);
/// \`\`\`
pub fn double(n: i32) -> i32 {
    n * 2
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn doubles_negative_numbers() {
        assert_eq!(double(-3), -6);
    }
}`,
        codeTitle: 'Unit tests and doc tests work out of the box with `cargo test`',
      },
    ],
  },

  // =========================================================================
  // MEMORY MODEL (10 Articles)
  // =========================================================================
  {
    id: 'art-ownership-model',
    title: 'Why Rust’s Ownership Model Eliminates Garbage Collection',
    subtitle:
      'A clear mental model for how compile-time ownership rules deliver predictable low latency without manual `malloc` and `free`.',
    category: 'Memory Model',
    level: 'Beginner',
    readTimeMin: 6,
    publishedLabel: 'Foundations Guide',
    xpReward: 45,
    image: '/src/assets/images/article_ownership_memory_1796468232250.jpg',
    imageAlt: 'Minimalist ceramic and anodized aluminum blocks connected by a hairline copper wire symbolizing memory ownership',
    keyTakeaways: [
      'Stack frames hold fixed-size values and metadata; the heap holds dynamically sized buffers like `String` and `Vec`.',
      'Transferring a non-Copy value moves its pointer metadata without cloning heap bytes.',
      'Deterministic `Drop` runs at scope exit—zero stop-the-world GC pauses and zero memory leaks.',
    ],
    sections: [
      {
        heading: 'The Traditional Memory Trade-Off',
        paragraphs: [
          'For decades, systems programmers faced an uncomfortable binary choice. Languages like C and C++ offered raw speed and deterministic memory layout, yet one forgotten `free` or dangling pointer could crash production or open a security vulnerability.',
          'Managed languages like Java, Go, and JavaScript solved memory safety with a tracing garbage collector—but at the cost of extra memory overhead and unpredictable latency pauses when the collector scans the heap.',
        ],
      },
      {
        heading: 'Ownership as a Compile-Time Contract',
        paragraphs: [
          'Rust introduces a third path: track who owns every heap allocation at compile time. Every value has exactly one owner. When that owner leaves its lexical scope, the compiler emits a cleanup call (`Drop::drop`) automatically.',
          'Because ownership moves when you assign a `String` or pass it by value, two variables can never accidentally free the same buffer twice. If you only need temporary access, you borrow a reference (`&T` or `&mut T`) whose lifetime the compiler proves never outlives the owner.',
        ],
        code: `fn inspect_buffer(buf: &[u8]) -> usize {
    buf.len() // borrows temporarily, never frees
}

fn main() {
    let payload = vec![10, 20, 30, 40];
    let size = inspect_buffer(&payload);
    println!("Payload ({} bytes) is still owned by main", size);
} // \`payload\` is deterministically freed right here`,
        codeTitle: 'Deterministic lifetime & borrowing in practice',
      },
    ],
  },
  {
    id: 'art-stack-vs-heap',
    title: 'Stack vs Heap: Visualizing Every Allocation in Rust',
    subtitle:
      'Build an exact mental picture of stack frames, heap buffers, pointers, and why stack allocation is nearly instant.',
    category: 'Memory Model',
    level: 'Beginner',
    readTimeMin: 6,
    publishedLabel: 'Memory Fundamentals',
    xpReward: 40,
    keyTakeaways: [
      'The stack is LIFO and requires a fixed compile-time size; pushing a value simply moves one CPU register.',
      'The heap stores dynamically sized or growable values like `String`, `Vec<T>`, and `Box<T>`.',
      'Even heap-backed Rust types store a small fixed-size handle (`ptr`, `len`, `cap`) on the stack.',
    ],
    sections: [
      {
        heading: 'Why Allocation Location Matters',
        paragraphs: [
          'Every thread gets a fast, contiguous call stack. Local numbers, booleans, and fixed-size structs live directly inside the function’s stack frame and disappear in a single instruction when the function returns.',
          'When data size can grow at runtime—like reading a user’s file into a `String`—the allocator reserves space on the heap and hands back a pointer. Rust’s ownership rules exist specifically to manage these heap pointers without double-frees or leaks.',
        ],
        code: `fn main() {
    let stack_num: i64 = 1024;           // 8 bytes directly on the stack
    let heap_text = String::from("Hi");  // 24-byte handle on stack -> bytes on heap
    println!("{stack_num}: {heap_text}");
}`,
        codeTitle: 'Comparing stack-only values with heap-backed handles',
      },
    ],
  },
  {
    id: 'art-moves-copy-clone',
    title: 'Move Semantics, Copy, and Clone Explained Clearly',
    subtitle:
      'Know instantly when Rust moves ownership, when it performs a bitwise Copy, and when to call `.clone()`.',
    category: 'Memory Model',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Memory Fundamentals',
    xpReward: 40,
    keyTakeaways: [
      'Assignment moves ownership by default for types owning heap resources (`String`, `Vec`, `File`).',
      'Small fixed-size types implementing `Copy` (`i32`, `bool`, `f64`, `&T`) duplicate cheaply on the stack.',
      '`.clone()` makes potentially expensive heap allocations explicit right at the call site.',
    ],
    sections: [
      {
        heading: 'No Hidden Deep Copies',
        paragraphs: [
          'In C++, passing a `std::vector` by value silently deep-copies megabytes of memory unless you remember `&`. Rust flips the default: passing a `Vec` moves only its 24-byte stack header in O(1) time and invalidates the old variable.',
          'If you truly want two independent heap buffers, you write `.clone()`. Making expensive copies visible in code makes performance audits straightforward.',
        ],
        code: `#[derive(Debug, Clone, Copy)]
struct Point { x: i32, y: i32 }

fn main() {
    let p1 = Point { x: 1, y: 2 };
    let p2 = p1; // Copied cheaply on the stack; p1 stays valid!
    println!("{p1:?} and {p2:?}");
}`,
        codeTitle: 'Opting small stack structs into `Copy`',
      },
    ],
  },
  {
    id: 'art-borrowing-aliasing-xor-mutability',
    title: 'Aliasing XOR Mutability: The Core Law of Rust Borrowing',
    subtitle:
      'Understand the single invariant that prevents iterator invalidation, dangling pointers, and data races simultaneously.',
    category: 'Memory Model',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Core Principle',
    xpReward: 45,
    keyTakeaways: [
      'At any point in time, a value can have either many shared references (`&T`) OR one exclusive mutable reference (`&mut T`).',
      'Preventing simultaneous reading and writing eliminates iterator invalidation even in single-threaded code.',
      'Non-Lexical Lifetimes (NLL) end a borrow as soon as its last usage finishes.',
    ],
    sections: [
      {
        heading: 'Why Shared Mutation Breaks Even Single-Threaded Code',
        paragraphs: [
          'Suppose you hold a reference `first = &vec[0]` and then call `vec.push(99)`. If `vec` runs out of capacity, it allocates a brand-new heap buffer and frees the old one—turning `first` into a dangling pointer!',
          'Rust prevents this bug statically: because `first` holds a shared borrow `&vec`, calling `vec.push(...)` (which requires `&mut vec`) is rejected until `first` is no longer needed.',
        ],
        code: `fn main() {
    let mut scores = vec![10, 20, 30];
    let first = scores[0]; // Copies i32 value, does not hold a borrow
    scores.push(40);       // Safe to mutate now!
    println!("First was {first}, len is {}", scores.len());
}`,
        codeTitle: 'Respecting aliasing rules keeps vector reallocations safe',
      },
    ],
  },
  {
    id: 'art-lifetimes-demystified',
    title: 'Lifetimes Demystified: What `\'a` Actually Tells the Compiler',
    subtitle:
      'Stop fearing apostrophes in function signatures—lifetimes describe relationships between references, never how long values live.',
    category: 'Memory Model',
    level: 'Intermediate',
    readTimeMin: 7,
    publishedLabel: 'Core Concept',
    xpReward: 50,
    keyTakeaways: [
      'Lifetime annotations like `\'a` never extend or alter how long any value lives at runtime.',
      'They connect the lifetime of returned references to the input references they borrow from.',
      'Lifetime elision handles ~90% of functions automatically so you only write `\'a` when ambiguity exists.',
    ],
    sections: [
      {
        heading: 'Connecting Inputs to Outputs',
        paragraphs: [
          'When a function takes two string slices `x: &str` and `y: &str` and returns `&str`, the compiler cannot tell from the signature alone whether the return value borrows from `x` or `y`.',
          'Adding `fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str` tells `rustc`: "the returned reference will remain valid for at least the overlapping lifetime `\'a` of both inputs."',
        ],
        code: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() >= y.len() { x } else { y }
}

fn main() {
    let a = String::from("systems");
    let b = "rust";
    println!("Longer: {}", longest(&a, b));
}`,
        codeTitle: 'Explicit lifetime relationship linking input borrows to the output slice',
      },
    ],
  },
  {
    id: 'art-smart-pointers-box-rc-arc',
    title: 'Smart Pointers: Box<T>, Rc<T>, and Arc<T> in Practice',
    subtitle:
      'Choose the right ownership wrapper for recursive structures, shared graphs, and multi-threaded state.',
    category: 'Memory Model',
    level: 'Intermediate',
    readTimeMin: 7,
    publishedLabel: 'Memory Architecture',
    xpReward: 50,
    keyTakeaways: [
      '`Box<T>` allocates a single owned value on the heap—essential for recursive types like trees and linked lists.',
      '`Rc<T>` enables cheap single-threaded shared ownership via non-atomic reference counting.',
      '`Arc<T>` uses atomic counters so multiple threads can safely share read-only ownership.',
    ],
    sections: [
      {
        heading: 'When Single Ownership Isn’t Enough',
        paragraphs: [
          'Most Rust programs rely on plain ownership and borrows. Yet graph nodes, UI widget trees, and shared configuration objects legitimately need multiple owners.',
          'Rather than imposing reference counting on every object in the language, Rust lets you opt in explicitly with `Rc<T>` (single thread) or `Arc<T>` (multi-thread), paying the tiny counter cost only where needed.',
        ],
        code: `use std::rc::Rc;

enum List {
    Cons(i32, Rc<List>),
    Nil,
}

fn main() {
    let shared_tail = Rc::new(List::Cons(10, Rc::new(List::Nil)));
    let branch_a = List::Cons(1, Rc::clone(&shared_tail));
    let branch_b = List::Cons(2, Rc::clone(&shared_tail));
    println!("Shared tail strong count: {}", Rc::strong_count(&shared_tail));
    let _ = (branch_a, branch_b);
}`,
        codeTitle: 'Sharing immutable subtrees cleanly with `Rc::clone`',
      },
    ],
  },
  {
    id: 'art-interior-mutability',
    title: 'Interior Mutability: Cell<T>, RefCell<T>, and OnceLock',
    subtitle:
      'Learn how Rust safely allows controlled mutation behind a shared `&T` reference without sacrificing soundness.',
    category: 'Memory Model',
    level: 'Advanced',
    readTimeMin: 7,
    publishedLabel: 'Advanced Memory',
    xpReward: 55,
    keyTakeaways: [
      '`Cell<T>` provides zero-overhead interior mutability for `Copy` types by moving values in and out.',
      '`RefCell<T>` enforces Rust’s borrowing rules dynamically at runtime for single-threaded shared graphs.',
      '`OnceLock<T>` initializes global or cached state safely once across threads.',
    ],
    sections: [
      {
        heading: 'Shifting Borrow Checks from Compile Time to Runtime',
        paragraphs: [
          'Sometimes an algorithm—like memoization caches or mock loggers in unit tests—needs to mutate internal fields through an immutable `&self` API. `RefCell<T>` tracks active `.borrow()` and `.borrow_mut()` guards at runtime, panicking cleanly if aliasing rules are violated rather than causing undefined behavior.',
        ],
        code: `use std::cell::RefCell;

fn main() {
    let log = RefCell::new(Vec::new());
    log.borrow_mut().push("started");
    log.borrow_mut().push("ready");
    println!("Events logged: {}", log.borrow().len());
}`,
        codeTitle: 'Controlled runtime-checked borrowing via `RefCell<T>`',
      },
    ],
  },
  {
    id: 'art-drop-raii-guards',
    title: 'Deterministic Cleanup: The Drop Trait and RAII Guards',
    subtitle:
      'See how files, sockets, and mutex locks release themselves automatically—even during early returns or panics.',
    category: 'Memory Model',
    level: 'Intermediate',
    readTimeMin: 5,
    publishedLabel: 'Resource Safety',
    xpReward: 45,
    keyTakeaways: [
      'Implementing `Drop` runs custom teardown code automatically when a value goes out of scope.',
      'Variables drop in exact reverse order of declaration (LIFO).',
      'Call `std::mem::drop(value)` when you want to release a lock or file handle early.',
    ],
    sections: [
      {
        heading: 'No More Forgotten close() or unlock() Calls',
        paragraphs: [
          'In Rust, memory isn’t the only resource guarded by ownership—file descriptors, database transactions, and mutex locks all implement `Drop`. When an error propagates early via `?`, Rust unwinds the scope and cleans up every open resource automatically.',
        ],
        code: `struct ScopedTimer(&'static str);

impl Drop for ScopedTimer {
    fn drop(&mut self) {
        println!("Finished scope: {}", self.0);
    }
}

fn main() {
    let _timer = ScopedTimer("parse_config");
    println!("Working...");
}`,
        codeTitle: 'RAII scope guards powered by the `Drop` trait',
      },
    ],
  },
  {
    id: 'art-pin-and-self-referential',
    title: 'Understanding Pin<P> and Why Async Futures Need It',
    subtitle:
      'Demystify pinning—how Rust guarantees a value will never move in memory so self-referential state stays sound.',
    category: 'Memory Model',
    level: 'Advanced',
    readTimeMin: 8,
    publishedLabel: 'Advanced Memory',
    xpReward: 60,
    keyTakeaways: [
      'Moving a struct in Rust copies its bytes to a new memory address, invalidating any internal pointers to its own fields.',
      '`Pin<P>` wraps a pointer (`&mut T` or `Box<T>`) to prevent obtaining a raw `&mut T` that could move the value out.',
      'Compiler-generated `async fn` state machines rely on `Pin` so local borrows remain valid across `.await` points.',
    ],
    sections: [
      {
        heading: 'Why Moving Breaks Internal References',
        paragraphs: [
          'When you write an `async fn` that borrows a local variable across an `.await`, `rustc` compiles that function into an enum state machine storing both the buffer and a reference pointing into that buffer. If the future were moved to a different stack address after polling began, that internal pointer would dangle.',
          '`Pin<&mut Self>` solves this at the type-system level: once pinned, a `!Unpin` value is contractually guaranteed to stay at its address until it is dropped.',
        ],
        code: `use std::pin::Pin;

fn inspect_pinned(boxed: Pin<Box<String>>) {
    println!("Pinned at stable heap address: {}", boxed);
}`,
        codeTitle: '`Box::pin` allocates and pins a value at a fixed heap address',
      },
    ],
  },
  {
    id: 'art-weak-references-cycles',
    title: 'Preventing Reference Cycles with Weak<T> Pointers',
    subtitle:
      'Break parent-child `Rc` memory leaks cleanly using non-owning `Weak` handles and `.upgrade()`.',
    category: 'Memory Model',
    level: 'Advanced',
    readTimeMin: 6,
    publishedLabel: 'Memory Architecture',
    xpReward: 50,
    keyTakeaways: [
      'Two `Rc<T>` nodes pointing strongly to each other never reach a strong count of zero, leaking memory.',
      'Store `Weak<T>` for back-references (such as child → parent pointers in trees).',
      'Call `.upgrade()` on a `Weak<T>` to safely get `Option<Rc<T>>` if the target is still alive.',
    ],
    sections: [
      {
        heading: 'Owning Downward, Referencing Upward',
        paragraphs: [
          'Rust guarantees memory safety (no dangling pointers), though it is still possible to leak memory by creating an `Rc` cycle. A clean tree design uses `Rc<Node>` from parent to child and `Weak<Node>` from child back to parent.',
          'When the parent is dropped, its strong count drops to zero immediately even if children still hold `Weak` links.',
        ],
        code: `use std::rc::Rc;

fn main() {
    let strong = Rc::new(String::from("Parent"));
    let weak = Rc::downgrade(&strong);
    assert_eq!(weak.upgrade().as_deref().map(String::as_str), Some("Parent"));
    drop(strong);
    assert!(weak.upgrade().is_none());
}`,
        codeTitle: '`Weak::upgrade` safely returns `None` once the owner drops',
      },
    ],
  },
];
