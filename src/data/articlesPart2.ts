import type { RustArticle } from '../types/rust';

export const RUST_ARTICLES_PART_2: RustArticle[] = [
  // =========================================================================
  // TYPE SYSTEM (8 Articles)
  // =========================================================================
  {
    id: 'art-algebraic-types',
    title: 'Thinking in Algebraic Data Types: Enums & Exhaustive Match',
    subtitle:
      'Replace fragile boolean flags and nullable fields with expressive enums that make invalid application states unrepresentable.',
    category: 'Type System',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Design Patterns',
    xpReward: 40,
    svgDiagram: 'adt',
    keyTakeaways: [
      'Boolean flags multiply combinations (`is_loading` + `has_error` + `data`), creating impossible states.',
      'Modeling states as a Rust `enum` guarantees only valid data exists for each phase.',
      'Exhaustive `match` turns refactoring into a guided compiler checklist.',
    ],
    sections: [
      {
        heading: 'Make Illegal States Unrepresentable',
        paragraphs: [
          'Consider a network request tracked with three separate fields: `loading: bool`, `error: Option<String>`, and `payload: Option<Data>`. Nothing stops a bug from setting both `loading = true` and `error = Some(...)` at once.',
          'By modeling the workflow as `enum RequestState { Idle, Loading, Ready(Data), Failed(String) }`, impossible combinations literally cannot compile.',
        ],
        code: `enum CheckoutState {
    Draft { items: usize },
    Submitted { order_id: u64 },
    Settled { receipt_url: String },
}`,
        codeTitle: 'Each phase carries strictly the fields valid for that state',
      },
    ],
  },
  {
    id: 'art-structs-methods-impl',
    title: 'Structs, Methods, and Associated Functions in Idiomatic Rust',
    subtitle:
      'Model domain entities cleanly with named structs, tuple structs, unit structs, and `&self` vs `&mut self` methods.',
    category: 'Type System',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Core Types',
    xpReward: 40,
    keyTakeaways: [
      'Rust separates data layout (`struct`) from behavior (`impl`), allowing multiple focused `impl` blocks.',
      'Constructors are conventional associated functions named `new(...) -> Self` called with `::`.',
      'Choose `&self` (read), `&mut self` (mutate), or `self` (consume/transform) deliberately.',
    ],
    sections: [
      {
        heading: 'Composition Over Deep Class Hierarchies',
        paragraphs: [
          'Rust intentionally omits classical inheritance. Instead of deep subclass trees where base-class changes trigger fragile side effects, Rust models objects as clean data structs composed together and extended via traits.',
        ],
        code: `struct Viewport {
    width: u32,
    height: u32,
}

impl Viewport {
    fn new(width: u32, height: u32) -> Self {
        Self { width, height }
    }
    fn area(&self) -> u32 {
        self.width * self.height
    }
}`,
        codeTitle: 'Clean constructor and borrowed method inside `impl`',
      },
    ],
  },
  {
    id: 'art-option-no-null',
    title: 'Option<T> and Eliminating the Billion-Dollar Mistake',
    subtitle:
      'How Rust removes `null` from the language entirely—turning NullPointerExceptions into compile-time guarantees.',
    category: 'Type System',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Safety Foundations',
    xpReward: 40,
    keyTakeaways: [
      'Tony Hoare called inventing null references his "billion-dollar mistake"; Rust has no `null`.',
      '`Option<T>` (`Some(T)` | `None`) forces you to handle absence before accessing `T`.',
      'Null-pointer optimization means `Option<&T>` and `Option<Box<T>>` occupy the exact same bytes as a raw pointer!',
    ],
    sections: [
      {
        heading: 'Zero Overhead Niche Optimization',
        paragraphs: [
          'Many developers assume wrapping references in `Option<&T>` must add an extra tag byte in memory. In fact, because valid Rust references can never be address `0x0`, the compiler stores `None` as the all-zero bit pattern—giving you complete compile-time null safety at literally zero memory cost.',
        ],
        code: `fn find_port(env: Option<&str>) -> u16 {
    env.and_then(|s| s.parse().ok()).unwrap_or(8080)
}`,
        codeTitle: 'Expressive `Option` combinators replace nested null checks',
      },
    ],
  },
  {
    id: 'art-result-question-mark',
    title: 'Result<T, E> and Ergonomic Error Propagation with `?`',
    subtitle:
      'Write resilient, exception-free error handling that makes failure paths visible in every function signature.',
    category: 'Type System',
    level: 'Beginner',
    readTimeMin: 6,
    publishedLabel: 'Error Handling',
    xpReward: 45,
    keyTakeaways: [
      'Rust distinguishes recoverable errors (`Result<T, E>`) from unrecoverable bugs (`panic!`).',
      'The `?` operator unwraps `Ok(v)` or returns `Err(e.into())` early, automatically converting error types via `From`.',
      'Use custom enum errors in libraries (`thiserror`) and rich context chains in applications (`anyhow`).',
    ],
    sections: [
      {
        heading: 'Errors as Values, Not Hidden Control Jumps',
        paragraphs: [
          'Exceptions in other languages can fly invisibly across ten stack frames, skipping cleanup or surprising callers. In Rust, any function that can fail explicitly returns `Result<T, E>`, and the `?` operator keeps the happy path clean and readable without hiding failure points.',
        ],
        code: `use std::fs;
use std::io;

fn read_username(path: &str) -> Result<String, io::Error> {
    let raw = fs::read_to_string(path)?;
    Ok(raw.trim().to_string())
}`,
        codeTitle: 'Concise, explicit error propagation with `?`',
      },
    ],
  },
  {
    id: 'art-generics-monomorphization',
    title: 'Generics and Monomorphization: Reusable Code at Full Speed',
    subtitle:
      'See how generic functions and structs specialize at compile time with zero runtime boxing or type erasure.',
    category: 'Type System',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Type System',
    xpReward: 45,
    keyTakeaways: [
      'Generics let one algorithm work across any type satisfying trait bounds like `T: PartialOrd`.',
      'Monomorphization generates concrete machine code for each type you use—no runtime type tags or boxing.',
      'Use `where` clauses to keep multi-bound generic signatures crisp and readable.',
    ],
    sections: [
      {
        heading: 'Write Once, Specialize Per Type',
        paragraphs: [
          'Unlike Java generics (which erase types at runtime and box primitives on the heap), Rust monomorphizes every generic function into specialized code for `i32`, `f64`, or custom structs—achieving the same speed as writing each version by hand.',
        ],
        code: `fn largest<T: PartialOrd>(slice: &[T]) -> Option<&T> {
    let mut best = slice.first()?;
    for item in &slice[1..] {
        if item > best {
            best = item;
        }
    }
    Some(best)
}`,
        codeTitle: 'A single generic function that compiles to tight loops for any ordered type',
      },
    ],
  },
  {
    id: 'art-traits-composition',
    title: 'Traits: Shared Behavior, Default Methods, and Standard Conversions',
    subtitle:
      'Master Rust’s trait system—including `Display`, `Debug`, `From`/`Into`, `Default`, and orphan rules.',
    category: 'Type System',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Core Architecture',
    xpReward: 45,
    keyTakeaways: [
      'Traits define shared interfaces without forcing inheritance hierarchies.',
      'Implementing `From<A> for B` automatically grants `Into<B> for A` via a blanket implementation in `std`.',
      'The coherence (orphan) rule prevents conflicting third-party trait implementations across crates.',
    ],
    sections: [
      {
        heading: 'The Standard Trait Ecosystem',
        paragraphs: [
          'Much of Rust’s ergonomics comes from a small set of standard traits: `Debug` (`{:?}`), `Display` (`{}`), `Default`, `Clone`, `PartialEq`, `Ord`, `Hash`, and `From`/`Into`. Most can be derived automatically in one line with `#[derive(...)]`.',
        ],
        code: `#[derive(Debug, Default, PartialEq)]
struct Config {
    retries: u8,
    timeout_ms: u64,
}

fn main() {
    let cfg = Config { retries: 3, ..Config::default() };
    println!("{cfg:?}");
}`,
        codeTitle: 'Struct update syntax combined with `#[derive(Default)]`',
      },
    ],
  },
  {
    id: 'art-trait-objects-dyn',
    title: 'Static Dispatch (impl Trait) vs Dynamic Dispatch (dyn Trait)',
    subtitle:
      'Understand vtables, fat pointers, object safety, and when to choose `Box<dyn Trait>` over generics.',
    category: 'Type System',
    level: 'Advanced',
    readTimeMin: 7,
    publishedLabel: 'Advanced Types',
    xpReward: 55,
    keyTakeaways: [
      'Static dispatch (`<T: Trait>` / `impl Trait`) inlines calls for maximum speed but requires homogeneous collections.',
      'Dynamic dispatch (`&dyn Trait` / `Box<dyn Trait>`) stores a data pointer + vtable pointer so mixed types can live in one `Vec`.',
      'Dynamic dispatch also reduces binary size and compile times when many plugin types implement one interface.',
    ],
    sections: [
      {
        heading: 'How a Trait Object Works in Memory',
        paragraphs: [
          'A `&dyn Draw` is a 16-byte fat pointer: 8 bytes pointing to the concrete struct data, and 8 bytes pointing to its compile-time vtable of function pointers. Rust makes that indirection visible right in the type (`dyn`) so dynamic dispatch never surprises you.',
        ],
        code: `trait Formatter {
    fn format(&self) -> String;
}

fn print_all(items: &[Box<dyn Formatter>]) {
    for item in items {
        println!("{}", item.format());
    }
}`,
        codeTitle: 'Heterogeneous collections powered by `Box<dyn Formatter>`',
      },
    ],
  },
  {
    id: 'art-newtype-typestate',
    title: 'The Newtype Pattern and Compile-Time Type-State Machines',
    subtitle:
      'Encode business rules, physical units, and protocol order directly into Rust types so bugs fail to compile.',
    category: 'Type System',
    level: 'Advanced',
    readTimeMin: 7,
    publishedLabel: 'Design Patterns',
    xpReward: 55,
    keyTakeaways: [
      'Wrapping `struct UserId(u64)` prevents accidentally passing an `OrderId(u64)` into a user lookup—at zero runtime cost.',
      'Type-state APIs consume `self` on state transitions (`Draft` → `Published`), preventing out-of-order method calls.',
      '`PhantomData<T>` lets zero-sized marker types participate in compile-time checks without adding a single byte.',
    ],
    sections: [
      {
        heading: 'Turning Runtime Protocol Checks Into Compile Errors',
        paragraphs: [
          'If an HTTP builder requires calling `.url(...)` before `.send()`, encoding `Builder<NeedsUrl>` and `Builder<Ready>` in the type system makes forgetting the URL impossible to compile—without any runtime `if self.url.is_none()` checks.',
        ],
        code: `struct Meters(f64);
struct Seconds(f64);
struct MetersPerSecond(f64);

fn speed(d: Meters, t: Seconds) -> MetersPerSecond {
    MetersPerSecond(d.0 / t.0)
}`,
        codeTitle: 'Zero-cost domain units prevent mixing up raw floats',
      },
    ],
  },

  // =========================================================================
  // COLLECTIONS & ITERATORS (6 Articles)
  // =========================================================================
  {
    id: 'art-vec-capacity-growth',
    title: 'Inside Vec<T>: Contiguous Memory, Capacity, and Pre-Allocation',
    subtitle:
      'Look under the hood of Rust’s most used collection to eliminate hidden reallocations in hot loops.',
    category: 'Collections & Iterators',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Standard Library',
    xpReward: 40,
    keyTakeaways: [
      '`Vec<T>` stores elements contiguously on the heap for optimal CPU cache locality.',
      'When `len == capacity`, `Vec::push` doubles capacity, reallocates, and moves elements—giving O(1) amortized pushes.',
      'Use `Vec::with_capacity(n)` whenever you know the approximate item count ahead of time.',
    ],
    sections: [
      {
        heading: 'Length vs Capacity',
        paragraphs: [
          'Every `Vec<T>` tracks two numbers alongside its heap pointer: `len` (active initialized elements) and `capacity` (total slots reserved before the next reallocation). Calling `Vec::with_capacity(1_000)` allocates once up front, eliminating roughly ten reallocations and copies.',
        ],
        code: `fn main() {
    let mut ids = Vec::with_capacity(4);
    for i in 0..4 {
        ids.push(i * 10);
    }
    println!("len={}, cap={}", ids.len(), ids.capacity());
}`,
        codeTitle: 'Avoiding incremental heap reallocations with `with_capacity`',
      },
    ],
  },
  {
    id: 'art-safe-indexing-slices',
    title: 'Safe Indexing (.get) vs Panicking Bounds Checks',
    subtitle:
      'Write crash-free slice code and understand when LLVM eliminates Rust’s bounds checks automatically.',
    category: 'Collections & Iterators',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Safety & Speed',
    xpReward: 40,
    keyTakeaways: [
      'Indexing with `v[i]` checks bounds at runtime and panics safely instead of reading corrupt memory like C.',
      'Use `v.get(i)` whenever an index comes from user input or untrusted data to receive `Option<&T>`.',
      'Iterating with `.iter()` or `.windows(n)` lets LLVM prove bounds statically and emit zero branch checks.',
    ],
    sections: [
      {
        heading: 'Replacing Raw Indices with Slice Combinators',
        paragraphs: [
          'Rust provides rich slice helpers like `.first()`, `.last()`, `.split_first()`, `.chunks(n)`, and `.windows(2)`. Not only are they impossible to panic on empty slices, they also give the optimizer complete visibility to vectorize your loop.',
        ],
        code: `fn max_step(readings: &[i32]) -> i32 {
    readings
        .windows(2)
        .map(|pair| (pair[1] - pair[0]).abs())
        .max()
        .unwrap_or(0)
}`,
        codeTitle: 'Sliding windows with zero manual index math',
      },
    ],
  },
  {
    id: 'art-hashmap-entry-api',
    title: 'HashMap Internals, SipHash Security, and the Entry API',
    subtitle:
      'Update maps in a single lookup using `.entry().or_insert()` and understand Rust’s DoS-resistant default hasher.',
    category: 'Collections & Iterators',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Collections',
    xpReward: 45,
    keyTakeaways: [
      'Rust’s `HashMap` uses SwissTable layout (`hashbrown`) for fast SIMD-probed open addressing.',
      'The default `SipHash 1-3` hasher protects web services from hash-flooding denial-of-service attacks.',
      '`.entry(key).or_insert(default)` hashes the key once instead of doing a double lookup.',
    ],
    sections: [
      {
        heading: 'One Lookup Instead of Two',
        paragraphs: [
          'Checking `if map.contains_key(&k)` followed by `map.insert(k, v)` hashes the key twice and often requires cloning it. Rust’s `Entry` enum represents either an `Occupied` or `Vacant` slot in the table so you can insert or update in place in one pass.',
        ],
        code: `use std::collections::HashMap;

fn word_counts(text: &str) -> HashMap<&str, usize> {
    let mut counts = HashMap::new();
    for word in text.split_whitespace() {
        *counts.entry(word).or_insert(0) += 1;
    }
    counts
}`,
        codeTitle: 'Idiomatic single-pass frequency counter with `.entry()`',
      },
    ],
  },
  {
    id: 'art-lazy-iterators-adaptors',
    title: 'Zero-Cost Lazy Iterators: map, filter, fold, and collect',
    subtitle:
      'Master functional data pipelines in Rust that fuse into single-pass machine loops without temporary vectors.',
    category: 'Collections & Iterators',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Idiomatic Rust',
    xpReward: 45,
    keyTakeaways: [
      'Iterator adaptors (`.map`, `.filter`, `.take`, `.enumerate`) are lazy and allocate zero intermediate memory.',
      'Consumers (`.collect`, `.sum`, `.fold`, `.any`, `.find`) drive the pipeline one item at a time.',
      '`.collect::<Result<Vec<_>, _>>()` short-circuits on the very first `Err`, turning a list of Results into one Result.',
    ],
    sections: [
      {
        heading: 'Collecting Directly Into Result or Option',
        paragraphs: [
          'One of Rust’s cleanest hidden superpowers is `FromIterator` for `Result` and `Option`. Parsing a slice of strings into `Result<Vec<i32>, ParseIntError>` stops immediately on the first invalid entry without writing a single `for` loop.',
        ],
        code: `fn parse_all(inputs: &[&str]) -> Result<Vec<i32>, std::num::ParseIntError> {
    inputs.iter().map(|s| s.trim().parse::<i32>()).collect()
}`,
        codeTitle: 'Short-circuiting error collection in a single expression',
      },
    ],
  },
  {
    id: 'art-closures-fn-traits',
    title: 'Closures Under the Hood: Fn, FnMut, and FnOnce Explained',
    subtitle:
      'Understand how closures capture environment variables and why Rust defines three distinct callable traits.',
    category: 'Collections & Iterators',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Functional Rust',
    xpReward: 45,
    keyTakeaways: [
      'Each Rust closure compiles to a unique anonymous struct storing only the variables it captures.',
      '`FnOnce` consumes captured values (callable once), `FnMut` borrows mutably, and `Fn` borrows immutably.',
      'Use `move ||` to transfer ownership of captured values into spawned threads or returned closures.',
    ],
    sections: [
      {
        heading: 'Minimal Capture by Default',
        paragraphs: [
          'Rust infers the least restrictive capture mode automatically: reading a variable captures `&T` (`Fn`), mutating it captures `&mut T` (`FnMut`), and dropping or returning it captures `T` by value (`FnOnce`). Every `Fn` also implements `FnMut` and `FnOnce`.',
        ],
        code: `fn apply_twice<F: FnMut()>(mut action: F) {
    action();
    action();
}

fn main() {
    let mut hits = 0;
    apply_twice(|| hits += 1);
    println!("Hits: {hits}");
}`,
        codeTitle: 'Accepting stateful closures cleanly via `FnMut`',
      },
    ],
  },
  {
    id: 'art-custom-iterators',
    title: 'Building Your Own Custom Iterator in 15 Lines of Rust',
    subtitle:
      'Implement one `next(&mut self)` method and unlock over 70 standard library combinators automatically.',
    category: 'Collections & Iterators',
    level: 'Intermediate',
    readTimeMin: 5,
    publishedLabel: 'Traits in Action',
    xpReward: 45,
    keyTakeaways: [
      'Implementing `Iterator` only requires defining `type Item` and `fn next(&mut self) -> Option<Self::Item>`.',
      'Instantly unlocks `.map()`, `.filter()`, `.zip()`, `.take()`, `.sum()`, and `for` loop syntax for free.',
      'Infinite streams (like Fibonacci or ID generators) remain bounded and safe when paired with `.take(n)`.',
    ],
    sections: [
      {
        heading: 'One Method Unlocks the Whole Ecosystem',
        paragraphs: [
          'Because every standard iterator adaptor is built as a default method on top of `next()`, writing a tiny stateful struct gives callers an expressive, zero-allocation streaming API.',
        ],
        code: `struct Fibonacci { curr: u64, next: u64 }

impl Iterator for Fibonacci {
    type Item = u64;
    fn next(&mut self) -> Option<u64> {
        let out = self.curr;
        self.curr = self.next;
        self.next = out + self.next;
        Some(out)
    }
}

fn main() {
    let fib = Fibonacci { curr: 0, next: 1 };
    let first_six: Vec<u64> = fib.take(6).collect();
    println!("{first_six:?}");
}`,
        codeTitle: 'An infinite Fibonacci stream consumed lazily with `.take(6)`',
      },
    ],
  },

  // =========================================================================
  // PERFORMANCE (6 Articles)
  // =========================================================================
  {
    id: 'art-zero-cost',
    title: 'Zero-Cost Abstractions: High-Level Ergonomics at Bare-Metal Speed',
    subtitle:
      'How Rust compiles expressive generics, traits, and functional iterator chains into the same tight assembly as hand-written C loops.',
    category: 'Performance',
    level: 'Intermediate',
    readTimeMin: 5,
    publishedLabel: 'Systems Deep Dive',
    xpReward: 45,
    image: '/src/assets/images/article_zero_cost_abstractions_1796468235143.jpg',
    imageAlt: 'High-contrast matte white geometric fins aligned precisely over dark anodized metal channels',
    keyTakeaways: [
      'Monomorphization specializes generic functions for each concrete type at compile time.',
      'Iterator chains (`.filter()`, `.map()`, `.sum()`) fuse into a single loop without intermediate heap allocations.',
      'Expressive abstractions carry no hidden runtime dispatch unless you explicitly opt into `dyn Trait`.',
    ],
    sections: [
      {
        heading: 'What "Zero-Cost" Actually Means',
        paragraphs: [
          'Coined by Bjarne Stroustrup and embraced deeply in Rust, the zero-cost principle states: what you don’t use, you don’t pay for; and what you do use, you couldn’t hand-code any faster.',
          'In many languages, chaining `.filter().map().reduce()` allocates multiple temporary arrays and invokes dynamic closures on every step. In Rust, each adaptor is a tiny zero-overhead struct wrapping the previous iterator.',
        ],
        code: `pub fn total_active_latency(samples: &[u32]) -> u32 {
    samples
        .iter()
        .copied()
        .filter(|&ms| ms > 0 && ms < 500)
        .map(|ms| ms + 2)
        .sum()
}`,
        codeTitle: 'LLVM fuses this iterator pipeline into a single register loop',
      },
    ],
  },
  {
    id: 'art-memory-layout-repr',
    title: 'Memory Layout, Alignment, Padding, and #[repr(C)]',
    subtitle:
      'Learn how `rustc` reorders struct fields to eliminate wasted padding bytes and how to match C ABI layouts cleanly.',
    category: 'Performance',
    level: 'Advanced',
    readTimeMin: 6,
    publishedLabel: 'Low-Level Systems',
    xpReward: 55,
    keyTakeaways: [
      'By default (`#[repr(Rust)]`), the compiler automatically reorders struct fields to minimize padding bytes.',
      'Use `std::mem::size_of::<T>()` and `align_of::<T>()` to verify exact struct footprints.',
      'Apply `#[repr(C)]` when passing structs across FFI boundaries to C, C++, or GPU shaders.',
    ],
    sections: [
      {
        heading: 'Automatic Field Reordering Saves Megabytes',
        paragraphs: [
          'In C, declaring `u8`, `u64`, `u8` in that order forces 14 bytes of invisible padding (24 bytes total). Rust’s default representation is free to place the `u64` first followed by both `u8` fields, shrinking the struct to 16 bytes automatically!',
          'When interoperating with external C libraries, adding `#[repr(C)]` guarantees exact C field order and alignment.',
        ],
        code: `use std::mem::size_of;

struct Compact { a: u8, b: u64, c: u8 }

#[repr(C)]
struct CLayout { a: u8, b: u64, c: u8 }

fn main() {
    println!("Rust: {} bytes, C: {} bytes", size_of::<Compact>(), size_of::<CLayout>());
}`,
        codeTitle: 'Inspecting struct layout packing with `std::mem::size_of`',
      },
    ],
  },
  {
    id: 'art-cow-zero-copy',
    title: 'Clone-on-Write (Cow<str>): Avoiding Allocations on the Fast Path',
    subtitle:
      'Return borrowed slices when no edits are needed and allocate owned strings only when mutations occur.',
    category: 'Performance',
    level: 'Advanced',
    readTimeMin: 6,
    publishedLabel: 'Optimization Idiom',
    xpReward: 50,
    keyTakeaways: [
      '`std::borrow::Cow<\'a, str>` is an enum holding either `Borrowed(&\'a str)` or `Owned(String)`.',
      'Ideal for sanitizers, URL decoders, and text normalizers where 95% of inputs need no modification.',
      'Zero heap allocation happens whenever the input is already clean.',
    ],
    sections: [
      {
        heading: 'Allocate Only When Strictly Necessary',
        paragraphs: [
          'If a function strips spaces from incoming usernames, returning `String` forces a heap allocation even when the username has no spaces. Returning `Cow<\'_, str>` borrows the original input directly in the common case and allocates only when replacements happen.',
        ],
        code: `use std::borrow::Cow;

fn normalize_tag(input: &str) -> Cow<'_, str> {
    if input.contains(' ') {
        Cow::Owned(input.replace(' ', "-"))
    } else {
        Cow::Borrowed(input)
    }
}`,
        codeTitle: 'Zero heap allocations when input needs no transformation',
      },
    ],
  },
  {
    id: 'art-release-profiles-lto',
    title: 'Release Builds, LTO, and Profiling Rust Programs',
    subtitle:
      'Always benchmark with `--release`, and learn how Link-Time Optimization and `codegen-units` squeeze out extra speed.',
    category: 'Performance',
    level: 'Intermediate',
    readTimeMin: 5,
    publishedLabel: 'Performance Engineering',
    xpReward: 45,
    keyTakeaways: [
      'Debug builds (`cargo run`) skip optimizations and enable overflow checks—often 10x–50x slower than `--release`.',
      'Enabling `lto = "thin"` or `lto = true` allows LLVM to inline functions across crate boundaries.',
      'Use `criterion` for statistically sound microbenchmarks and `cargo flamegraph` to spot real hotspots.',
    ],
    sections: [
      {
        heading: 'Tuning Cargo.toml for Production',
        paragraphs: [
          'A single `[profile.release]` section in `Cargo.toml` lets you trade a few extra seconds of CI build time for tighter binaries, smaller WebAssembly bundles (`opt-level = "z"`), and cross-crate inlining.',
        ],
        code: `# Cargo.toml
[profile.release]
lto = "thin"
codegen-units = 1
strip = "symbols"`,
        codeTitle: 'Production release tuning inside `Cargo.toml`',
      },
    ],
  },
  {
    id: 'art-simd-auto-vectorization',
    title: 'Auto-Vectorization & Data-Oriented Loops in Safe Rust',
    subtitle:
      'Write simple, safe slice loops that LLVM compiles directly into AVX2 and NEON SIMD vector instructions.',
    category: 'Performance',
    level: 'Advanced',
    readTimeMin: 6,
    publishedLabel: 'CPU Optimization',
    xpReward: 55,
    keyTakeaways: [
      'Rust’s `&mut [T]` exclusivity tells LLVM two buffers cannot alias (`noalias`), unlocking aggressive vectorization C often misses.',
      'Iterating fixed-size `.chunks_exact(4)` gives the compiler crystal-clear loop trip counts.',
      'Always verify generated assembly or benchmarks rather than guessing what vectorized.',
    ],
    sections: [
      {
        heading: 'How Aliasing Guarantees Boost Speed Beyond C',
        paragraphs: [
          'In C, two pointers `float* a` and `float* b` might overlap in memory, forcing conservative scalar loads unless you manually mark them `restrict`. In Rust, `&mut [f32]` is mathematically guaranteed never to alias any other active slice, giving LLVM automatic `noalias` metadata on every safe function.',
        ],
        code: `pub fn scale_add(dst: &mut [f32], src: &[f32], factor: f32) {
    for (d, &s) in dst.iter_mut().zip(src.iter()) {
        *d += s * factor;
    }
}`,
        codeTitle: 'Safe, bounds-check-free loop ready for LLVM SIMD vectorization',
      },
    ],
  },
  {
    id: 'art-unsafe-rust-soundness',
    title: 'Understanding Unsafe Rust: Five Superpowers and Soundness',
    subtitle:
      'Learn what `unsafe` actually allows (and what stays checked), plus how Rust isolates low-level code inside safe APIs.',
    category: 'Performance',
    level: 'Advanced',
    readTimeMin: 7,
    publishedLabel: 'Systems Safety',
    xpReward: 55,
    keyTakeaways: [
      '`unsafe` does NOT turn off the borrow checker; it unlocks exactly five low-level capabilities (like raw pointer dereference and FFI).',
      'Encapsulate small `unsafe` blocks behind safe wrapper functions documented with `// SAFETY:` proofs.',
      'Run `cargo +nightly miri test` to detect subtle undefined behavior in unsafe code automatically.',
    ],
    sections: [
      {
        heading: 'Auditable Safety Boundaries',
        paragraphs: [
          'Hardware registers, operating system syscalls, and C libraries inherently require raw pointers. Instead of abandoning safety everywhere, Rust lets 99% of your codebase remain provably safe while marking the tiny low-level boundary explicitly with `unsafe` so security audits focus right where invariants matter.',
        ],
        code: `fn split_at_mid<T>(slice: &mut [T]) -> (&mut [T], &mut [T]) {
    let mid = slice.len() / 2;
    // Standard library wraps minimal unsafe pointer math in a 100% safe API:
    slice.split_at_mut(mid)
}`,
        codeTitle: 'Rust’s `std` wraps careful unsafe internals inside safe, zero-cost abstractions',
      },
    ],
  },

  // =========================================================================
  // CONCURRENCY & SYSTEMS (6 Articles)
  // =========================================================================
  {
    id: 'art-fearless-concurrency',
    title: 'Fearless Concurrency: How the Type System Prevents Data Races',
    subtitle:
      'Discover how `Send`, `Sync`, and ownership turn subtle multithreading bugs into instant compile-time feedback.',
    category: 'Concurrency & Systems',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Architecture Essay',
    xpReward: 45,
    image: '/src/assets/images/article_fearless_concurrency_1796468236813.jpg',
    imageAlt: 'Three parallel frosted glass and anodized titanium rails in clean symmetry on a dark surface',
    keyTakeaways: [
      'Data races require shared mutable state across threads without synchronization—Rust’s ownership rules make unsynchronized sharing impossible.',
      '`Mutex<T>` wraps the protected data itself, preventing you from forgetting to lock before reading or writing.',
      'Message passing via channels (`std::sync::mpsc`) transfers ownership cleanly between threads.',
    ],
    sections: [
      {
        heading: 'The Same Rules, Multiplied Across Cores',
        paragraphs: [
          'A data race occurs when two threads access the same memory concurrently, at least one writes, and no synchronization coordinates them. Notice how closely that mirrors Rust’s single-threaded borrowing rule: never allow mutable aliasing!',
          'Because Rust already enforces aliasing XOR mutability everywhere, multithreading requires no separate safety bolt-on. The compiler simply checks two marker traits: `Send` (safe to transfer ownership to another thread) and `Sync` (safe to share `&T` across threads).',
        ],
        code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..4 {
        let shared = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            let mut guard = shared.lock().unwrap();
            *guard += 1;
        }));
    }

    for h in handles { h.join().unwrap(); }
    println!("Final safe count: {}", *counter.lock().unwrap());
}`,
        codeTitle: 'Thread-safe shared mutation verified at compile time',
      },
    ],
  },
  {
    id: 'art-send-and-sync-traits',
    title: 'Send and Sync: The Two Auto-Traits Behind Thread Safety',
    subtitle:
      'Learn why `Rc<T>` refuses to cross thread boundaries while `Arc<T>` compiles cleanly.',
    category: 'Concurrency & Systems',
    level: 'Advanced',
    readTimeMin: 6,
    publishedLabel: 'Concurrency Model',
    xpReward: 50,
    keyTakeaways: [
      '`T: Send` means ownership of `T` can safely move to another thread.',
      '`T: Sync` means `&T` can safely be shared across multiple threads simultaneously (`&T` is `Send`).',
      'Both traits are automatically derived by the compiler whenever all fields of a struct satisfy them.',
    ],
    sections: [
      {
        heading: 'Catching Non-Atomic Sharing Before Launch',
        paragraphs: [
          'Because `Rc<T>` updates its reference count with fast non-atomic integer instructions, cloning it from two threads simultaneously would corrupt memory. Rust marks `Rc<T>` as `!Send` and `!Sync`—so attempting to pass an `Rc` into `thread::spawn` fails immediately with a clear error pointing you to `Arc<T>`.',
        ],
        code: `use std::sync::Arc;
use std::thread;

fn main() {
    let config = Arc::new(String::from("prod-us-east"));
    let handle = thread::spawn({
        let cfg = Arc::clone(&config);
        move || println!("Worker running in {cfg}")
    });
    handle.join().unwrap();
}`,
        codeTitle: '`Arc<T>` implements `Send + Sync` for safe cross-thread sharing',
      },
    ],
  },
  {
    id: 'art-channels-message-passing',
    title: 'Message Passing with Channels (mpsc) and Scoped Threads',
    subtitle:
      'Coordinate worker threads by transferring ownership over typed channels—plus borrow stack data safely with `thread::scope`.',
    category: 'Concurrency & Systems',
    level: 'Intermediate',
    readTimeMin: 6,
    publishedLabel: 'Concurrency Patterns',
    xpReward: 45,
    keyTakeaways: [
      '`mpsc::channel()` creates a multiple-producer, single-consumer FIFO queue.',
      'Sending a `String` or `Vec` through `tx.send(val)` moves ownership, preventing the sender from mutating it afterward.',
      '`std::thread::scope` lets worker threads borrow local stack slices without `Arc` because all workers join before the scope exits.',
    ],
    sections: [
      {
        heading: 'Zero-Copy Ownership Handoff Across Threads',
        paragraphs: [
          'Once a producer calls `tx.send(batch)`, the compiler invalidates `batch` in the sending thread. No deep copy is needed, and no lock contention occurs while the receiver processes the data.',
        ],
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        tx.send(String::from("job-complete")).unwrap();
    });
    println!("Received: {}", rx.recv().unwrap());
}`,
        codeTitle: 'Ownership transfers cleanly across thread boundaries via channels',
      },
    ],
  },
  {
    id: 'art-async-await-futures',
    title: 'Async/Await & Futures: High-Throughput Cooperative I/O',
    subtitle:
      'Understand lazy Rust `Future` state machines, `.await` suspension points, and runtimes like Tokio.',
    category: 'Concurrency & Systems',
    level: 'Advanced',
    readTimeMin: 7,
    publishedLabel: 'Async Rust',
    xpReward: 55,
    keyTakeaways: [
      'Calling an `async fn` returns a lazy `Future` that performs zero work until polled or `.await`ed.',
      'Unlike Go goroutines, Rust futures allocate no per-task call stack—each `async fn` compiles to a compact state machine.',
      'Because Rust separates the `Future` trait from the executor, you can run async code on multi-threaded servers (`tokio`) or tiny microcontrollers (`embassy`).',
    ],
    sections: [
      {
        heading: 'Zero-Cost State Machines for Millions of Connections',
        paragraphs: [
          'An OS thread typically reserves megabytes of stack memory. A Rust async task only stores the exact local variables live across `.await` points—often just a few hundred bytes—allowing a single server to multiplex hundreds of thousands of concurrent network sockets cleanly.',
        ],
        code: `async fn fetch_metric(id: u32) -> u32 {
    id * 10
}

async fn summarize() -> u32 {
    let a = fetch_metric(2).await;
    let b = fetch_metric(5).await;
    a + b
}`,
        codeTitle: 'Clean sequential syntax compiled into a non-blocking state machine',
      },
    ],
  },
  {
    id: 'art-cli-tools-in-rust',
    title: 'Why Modern CLI Tools (ripgrep, fd, uv, ruff) Are Written in Rust',
    subtitle:
      'Explore how single static binaries, instant startup time, and parallel file traversal reshaped developer tooling.',
    category: 'Concurrency & Systems',
    level: 'Beginner',
    readTimeMin: 5,
    publishedLabel: 'Real-World Rust',
    xpReward: 40,
    keyTakeaways: [
      'Rust compiles to a single self-contained native binary with millisecond startup—no JVM or interpreter warm-up.',
      'Ecosystem crates like `clap` (argument parsing), `serde` (JSON/TOML), and `rayon` (data parallelism) make CLI apps quick to write.',
      'Tools like `ripgrep`, `bat`, `starship`, `ruff`, and `uv` brought 10x–100x speedups to everyday developer workflows.',
    ],
    sections: [
      {
        heading: 'Instant Startup + Effortless Parallelism',
        paragraphs: [
          'Command-line tools run for milliseconds and exit. Scripting runtimes often spend 40–150ms just booting before processing a single byte. A compiled Rust CLI starts in ~1ms and can safely parallelize directory walking across all CPU cores with just two lines of `rayon`.',
        ],
        code: `use std::env;

fn main() {
    let args: Vec<String> = env::args().skip(1).collect();
    if args.is_empty() {
        println!("Usage: tool <input>");
    } else {
        println!("Processing {} argument(s)", args.len());
    }
}`,
        codeTitle: 'Zero-dependency argument handling via `std::env::args`',
      },
    ],
  },
  {
    id: 'art-wasm-and-embedded-nostd',
    title: 'From Browsers to Microcontrollers: WebAssembly & #![no_std] Rust',
    subtitle:
      'See how Rust’s layered standard library (`core`, `alloc`, `std`) runs everywhere from browser Wasm to bare-metal chips.',
    category: 'Concurrency & Systems',
    level: 'Advanced',
    readTimeMin: 6,
    publishedLabel: 'Systems Frontier',
    xpReward: 55,
    keyTakeaways: [
      '`core` requires zero OS and zero heap allocator—letting Rust run directly on microcontrollers and OS kernels.',
      'WebAssembly (`wasm32-unknown-unknown`) lets Rust power CAD engines, image editors, and games inside browsers at near-native speed.',
      'Because Rust has no heavy garbage-collector runtime, Wasm binaries stay compact and load rapidly.',
    ],
    sections: [
      {
        heading: 'Three Clean Layers: core, alloc, and std',
        paragraphs: [
          'Rust splits its standard library cleanly into three tiers: `core` (primitives, `Option`, `Result`, iterators, slices—zero OS needed), `alloc` (`Vec`, `String`, `Box` when a heap allocator exists), and `std` (threads, files, networking).',
          'Adding `#![no_std]` at the top of a crate lets you target ARM Cortex-M microcontrollers, Linux kernel drivers, or ultra-lean WebAssembly modules using the exact same Rust language.',
        ],
        code: `// Bare-metal / embedded Rust crate header:
// #![no_std]
// Uses only \`core\` — zero OS, zero garbage collector, deterministic timing.
pub fn crc_xor(bytes: &[u8]) -> u8 {
    let mut acc = 0u8;
    for &b in bytes {
        acc ^= b;
    }
    acc
}`,
        codeTitle: 'Pure `core`-compatible logic works identically on servers, Wasm, and chips',
      },
    ],
  },
];
