import type { RustQuiz } from '../types/rust';

export const RUST_QUIZZES: RustQuiz[] = [
  {
    id: 'quiz-hello',
    moduleId: 'mod-hello',
    title: 'Hello, World & Rust Basics',
    level: 'Beginner',
    description: 'Check your first steps with `fn main()`, `println!`, macros, comments, and `{}` formatting.',
    xpReward: 90,
    questions: [
      {
        id: 'q-h1',
        moduleId: 'mod-hello',
        prompt: 'What function acts as the starting entry point of every executable Rust program?',
        options: ['fn start()', 'fn main()', 'fn run()', 'fn init()'],
        correctIndex: 1,
        explanation: 'Every binary Rust program begins execution inside `fn main()`.',
      },
      {
        id: 'q-h2',
        moduleId: 'mod-hello',
        prompt: 'What does the exclamation mark `!` in `println!("Hello, world!");` mean?',
        options: [
          'It marks an important error.',
          'It calls a Rust macro rather than a regular function.',
          'It runs the code asynchronously.',
          'It disables compiler checks.',
        ],
        correctIndex: 1,
        explanation:
          'In Rust, `!` indicates a macro invocation. Macros like `println!` and `vec!` expand safely at compile time.',
      },
      {
        id: 'q-h3',
        moduleId: 'mod-hello',
        prompt: 'Which placeholder prints a developer debug view of a tuple or vector?',
        options: ['{}', '{:?}', '%s', '$debug'],
        correctIndex: 1,
        explanation:
          '`{:?}` uses the `Debug` trait to print structured values such as tuples, arrays, and vectors.',
      },
      {
        id: 'q-h4',
        moduleId: 'mod-hello',
        prompt: 'Which Cargo command both compiles and runs your Rust project in one step?',
        options: ['cargo build', 'cargo run', 'cargo check', 'cargo new'],
        correctIndex: 1,
        explanation:
          '`cargo run` compiles your code (if changed) and immediately executes the resulting binary.',
      },
    ],
  },
  {
    id: 'quiz-history-tooling',
    moduleId: 'mod-hello',
    title: 'Rust History, Cargo & Compiler Pipeline',
    level: 'Beginner',
    description: 'Test your knowledge of who created Rust, how `rustc` compiles via MIR and LLVM, and Cargo essentials.',
    xpReward: 95,
    questions: [
      {
        id: 'q-ht1',
        moduleId: 'mod-hello',
        prompt: 'Who originally started designing Rust in 2006 as a personal project?',
        options: ['Bjarne Stroustrup', 'Graydon Hoare', 'Linus Torvalds', 'Ken Thompson'],
        correctIndex: 1,
        explanation:
          'Graydon Hoare began Rust in 2006; Mozilla officially sponsored the project in 2009 before Rust 1.0 shipped in 2015.',
      },
      {
        id: 'q-ht2',
        moduleId: 'mod-hello',
        prompt: 'Which intermediate representation does `rustc` use to run its borrow checker?',
        options: ['Java Bytecode', 'MIR (Mid-level IR)', 'WebAssembly text', 'Raw x86 assembly'],
        correctIndex: 1,
        explanation:
          'Running the borrow checker on MIR (a simplified control-flow graph) enables Non-Lexical Lifetimes and accurate diagnostics.',
      },
      {
        id: 'q-ht3',
        moduleId: 'mod-hello',
        prompt: 'Which Cargo command verifies type safety and borrow rules fastest without emitting a binary?',
        options: ['cargo run --release', 'cargo check', 'cargo publish', 'cargo bench'],
        correctIndex: 1,
        explanation:
          '`cargo check` skips native code generation and linking, making rapid feedback during editing dramatically faster.',
      },
      {
        id: 'q-ht4',
        moduleId: 'mod-hello',
        prompt: 'Can a Rust 2024 crate depend on a crate written using Rust 2018 edition?',
        options: [
          'No, editions are mutually incompatible.',
          'Yes, all Rust editions compile and link seamlessly together.',
          'Only inside `unsafe` blocks.',
          'Only if both crates use nightly Rust.',
        ],
        correctIndex: 1,
        explanation:
          'Rust editions are opt-in surface syntax milestones that lower into the exact same internal compiler representation.',
      },
    ],
  },
  {
    id: 'quiz-vars',
    moduleId: 'mod-vars',
    title: 'Variables, Mutability & Shadowing',
    level: 'Beginner',
    description: 'Check your understanding of immutable bindings, `mut`, shadowing, and strict numeric typing.',
    xpReward: 100,
    questions: [
      {
        id: 'q-v1',
        moduleId: 'mod-vars',
        prompt: 'What happens when you try to compile the following Rust snippet?',
        code: `let count = 5;
count = 6;`,
        options: [
          'It compiles and sets `count` to 6.',
          'Compile error (E0384): cannot assign twice to immutable variable `count`.',
          'It compiles with a warning and keeps `count` at 5.',
          'Runtime panic on the second line.',
        ],
        correctIndex: 1,
        explanation:
          'Variables in Rust are immutable by default. You must write `let mut count = 5;` if you intend to reassign it.',
      },
      {
        id: 'q-v2',
        moduleId: 'mod-vars',
        prompt: 'How does variable shadowing (`let x = ...; let x = ...;`) differ from `let mut x`?',
        options: [
          'Shadowing allows changing the variable’s type; `mut` keeps the original type.',
          'Shadowing allocates on the heap while `mut` stays on the stack.',
          'They are identical syntactic sugar.',
          '`mut` can only be used on integers.',
        ],
        correctIndex: 0,
        explanation:
          'Shadowing creates a brand-new binding, so transforming `let x = "hi";` into `let x = x.len();` is completely valid.',
      },
      {
        id: 'q-v3',
        moduleId: 'mod-vars',
        prompt: 'Which type represents a pointer-sized unsigned integer used for slice lengths and indices?',
        options: ['u32', 'i64', 'usize', 'u8'],
        correctIndex: 2,
        explanation:
          '`usize` matches the target architecture pointer width (64 bits on 64-bit systems) and is used across Rust for indexing collections.',
      },
      {
        id: 'q-v4',
        moduleId: 'mod-vars',
        prompt: 'What is the size of a Rust `char` value?',
        options: ['1 byte (ASCII only)', '2 bytes (UTF-16)', '4 bytes (Unicode Scalar Value)', 'Variable length'],
        correctIndex: 2,
        explanation:
          'A `char` in Rust is always 4 bytes and represents any Unicode Scalar Value, including accented letters and emoji.',
      },
    ],
  },
  {
    id: 'quiz-flow',
    moduleId: 'mod-flow',
    title: 'Control Flow & Expressions',
    level: 'Beginner',
    description: 'Master Rust’s expression-oriented blocks, return values, and loop mechanics.',
    xpReward: 110,
    questions: [
      {
        id: 'q-f1',
        moduleId: 'mod-flow',
        prompt: 'Why does this function fail to compile?',
        code: `fn add_one(x: i32) -> i32 {
    x + 1;
}`,
        options: [
          'Parameters cannot be named `x`.',
          'The semicolon turns `x + 1;` into a statement returning `()`, not `i32`.',
          'Rust requires the explicit `return` keyword on every function.',
          '`1` must be written as `1i32`.',
        ],
        correctIndex: 1,
        explanation:
          'Adding a semicolon turns an expression into a statement that yields unit `()`. Removing `;` makes `x + 1` the returned expression.',
      },
      {
        id: 'q-f2',
        moduleId: 'mod-flow',
        prompt: 'Which numbers are produced by the range `1..4` in a `for` loop?',
        options: ['1, 2, 3, 4', '0, 1, 2, 3', '1, 2, 3', '2, 3, 4'],
        correctIndex: 2,
        explanation:
          '`a..b` is half-open (excludes `b`). Use `1..=4` when you want the upper bound included.',
      },
      {
        id: 'q-f3',
        moduleId: 'mod-flow',
        prompt: 'Can an `if / else` block be assigned directly to a variable with `let`?',
        code: `let status = if ok { 200 } else { 500 };`,
        options: [
          'Yes, as long as all branches evaluate to the same type.',
          'No, `if` is only a statement in Rust.',
          'Yes, even if one branch returns an integer and the other returns a string.',
          'Only inside `unsafe` blocks.',
        ],
        correctIndex: 0,
        explanation:
          '`if` is an expression in Rust, and because Rust is statically typed, every branch must resolve to a single compatible type.',
      },
      {
        id: 'q-f4',
        moduleId: 'mod-flow',
        prompt: 'How do you return a value out of an infinite `loop`?',
        options: [
          'Using `yield value;`',
          'Using `break value;`',
          'Loops cannot evaluate to values.',
          'Using `continue value;`',
        ],
        correctIndex: 1,
        explanation:
          'In Rust, `break expr;` exits the `loop` and makes `expr` the evaluated result of the entire `loop` expression.',
      },
    ],
  },
  {
    id: 'quiz-strings-slices',
    moduleId: 'mod-strings',
    title: 'Strings, Slices & UTF-8 Safety',
    level: 'Beginner',
    description: 'Nail the distinction between `String` and `&str`, fat pointers, and safe Unicode iteration.',
    xpReward: 110,
    questions: [
      {
        id: 'q-str1',
        moduleId: 'mod-strings',
        prompt: 'Why does Rust forbid indexing a `String` directly with `s[0]`?',
        options: [
          'Strings are stored in reverse order.',
          'UTF-8 characters vary from 1 to 4 bytes, so byte index 0 may not be a valid character boundary.',
          'Rust strings cannot store ASCII text.',
          'Indexing is only supported in nightly Rust.',
        ],
        correctIndex: 1,
        explanation:
          'Because UTF-8 is variable-width, `s[0]` would be ambiguous between bytes, scalar values, and grapheme clusters. Use `.chars()` or `.bytes()` explicitly.',
      },
      {
        id: 'q-str2',
        moduleId: 'mod-strings',
        prompt: 'What two fields make up a `&str` slice value on the stack?',
        options: [
          'Pointer and length (`ptr`, `len`)',
          'Pointer, length, and capacity',
          'Only a null-terminated pointer',
          'A reference count and hash',
        ],
        correctIndex: 0,
        explanation:
          'A `&str` is a 2-word fat pointer (`ptr` + `len`), whereas an owned `String` stores 3 words (`ptr`, `len`, `capacity`).',
      },
      {
        id: 'q-str3',
        moduleId: 'mod-strings',
        prompt: 'Which parameter type lets callers pass both `"literal"` and `&my_string` seamlessly?',
        options: ['String', '&String', '&str', 'Box<str>'],
        correctIndex: 2,
        explanation:
          'Thanks to deref coercion, `&String` coerces automatically to `&str`, making `&str` the most ergonomic parameter type.',
      },
      {
        id: 'q-str4',
        moduleId: 'mod-strings',
        prompt: 'Which macro concatenates strings without taking ownership of any input `String`?',
        options: ['vec!', 'format!', 'concat!', 'panic!'],
        correctIndex: 1,
        explanation:
          '`format!("{a}-{b}")` borrows its arguments and returns a newly allocated `String`, leaving both `a` and `b` valid.',
      },
    ],
  },
  {
    id: 'quiz-ownership',
    moduleId: 'mod-ownership',
    title: 'Ownership & The Borrow Checker',
    level: 'Intermediate',
    description: 'Test your mental model of moves, clones, shared references, and exclusive mutable borrows.',
    xpReward: 130,
    questions: [
      {
        id: 'q-o1',
        moduleId: 'mod-ownership',
        prompt: 'What happens to `s1` after `let s2 = s1;` when `s1` is a `String`?',
        code: `let s1 = String::from("hello");
let s2 = s1;`,
        options: [
          'Both `s1` and `s2` point to separate heap copies.',
          'Ownership moves to `s2`, and `s1` can no longer be used.',
          'A reference count is incremented at runtime.',
          '`s1` becomes an empty string.',
        ],
        correctIndex: 1,
        explanation:
          '`String` does not implement `Copy`. Assigning `s1` to `s2` moves ownership of the heap buffer so only `s2` drops it later.',
      },
      {
        id: 'q-o2',
        moduleId: 'mod-ownership',
        prompt: 'Why does `let y = x;` still allow using `x` afterward when `x` is an `i32`?',
        options: [
          'Integers implement the `Copy` trait and are trivially duplicated on the stack.',
          'The borrow checker ignores integers.',
          'Integers are garbage collected.',
          'Because `x` was implicitly borrowed.',
        ],
        correctIndex: 0,
        explanation:
          'Fixed-size stack types like `i32`, `f64`, `bool`, and `char` implement `Copy`, so assignment copies their bits instead of moving ownership.',
      },
      {
        id: 'q-o3',
        moduleId: 'mod-ownership',
        prompt: 'Which combination of references to the same value is allowed simultaneously?',
        options: [
          'Two mutable references (`&mut T` and `&mut T`)',
          'One immutable reference (`&T`) and one mutable reference (`&mut T`)',
          'Any number of immutable references (`&T`) at the same time',
          'None — only one reference of any kind can exist',
        ],
        correctIndex: 2,
        explanation:
          'Rust enforces aliasing XOR mutability: multiple readers (`&T`) may coexist safely, or a single exclusive writer (`&mut T`) may exist alone.',
      },
      {
        id: 'q-o4',
        moduleId: 'mod-ownership',
        prompt: 'When is a heap-allocated `String` freed in Rust?',
        options: [
          'When the background garbage collector pauses the program.',
          'Manually when you call `free(s)`.',
          'Deterministically the moment its owner variable goes out of scope.',
          'Only when the entire process exits.',
        ],
        correctIndex: 2,
        explanation:
          'Rust inserts a `drop` call automatically at the end of the owner’s lexical scope—predictable RAII with zero GC overhead.',
      },
    ],
  },
  {
    id: 'quiz-structs',
    moduleId: 'mod-structs',
    title: 'Structs & Method Design',
    level: 'Beginner',
    description: 'Verify field shorthand, tuple structs, associated constructors, and `self` receivers.',
    xpReward: 115,
    questions: [
      {
        id: 'q-s1',
        moduleId: 'mod-structs',
        prompt: 'What does `&mut self` in an `impl` method signature indicate?',
        options: [
          'The method consumes and destroys the struct.',
          'The method borrows the struct exclusively so it can modify its fields.',
          'The method is a static constructor with no instance.',
          'The method clones the struct automatically.',
        ],
        correctIndex: 1,
        explanation:
          '`&self` borrows read-only, `&mut self` borrows mutably to update fields, and `self` takes ownership of the instance.',
      },
      {
        id: 'q-s2',
        moduleId: 'mod-structs',
        prompt: 'How do you invoke an associated function `User::new("Ada")` that does not take `self`?',
        options: ['User.new("Ada")', 'User::new("Ada")', 'new User("Ada")', 'User->new("Ada")'],
        correctIndex: 1,
        explanation:
          'Associated functions without a `self` receiver are called using the path separator `::`, as in `String::from(...)` or `User::new(...)`.',
      },
      {
        id: 'q-s3',
        moduleId: 'mod-structs',
        prompt: 'What is a tuple struct like `struct UserId(u64);` commonly used for?',
        options: [
          'Creating a distinct strongly typed wrapper (newtype) with zero runtime overhead.',
          'Storing dynamically resized arrays.',
          'Replacing `enum` variants.',
          'Allocating memory on the heap.',
        ],
        correctIndex: 0,
        explanation:
          'The newtype pattern prevents accidentally mixing up identical primitive types like `UserId(u64)` and `OrderId(u64)` at zero memory cost.',
      },
      {
        id: 'q-s4',
        moduleId: 'mod-structs',
        prompt: 'What does `let b = Config { retries: 5, ..a };` do?',
        options: [
          'Mutates `a.retries` in place.',
          'Creates a new `Config` using `retries: 5` and the remaining fields from `a`.',
          'Creates a range of configs from 5 to `a`.',
          'Fails to compile because `..` is only for ranges.',
        ],
        correctIndex: 1,
        explanation:
          'Struct update syntax (`..a`) copies or moves the remaining unspecified fields from an existing instance.',
      },
    ],
  },
  {
    id: 'quiz-enums-match',
    moduleId: 'mod-enums',
    title: 'Enums & Exhaustive Pattern Matching',
    level: 'Intermediate',
    description: 'Practice algebraic data types, match guards, destructuring, and `if let`.',
    xpReward: 120,
    questions: [
      {
        id: 'q-em1',
        moduleId: 'mod-enums',
        prompt: 'What happens if you forget to handle one variant of an `enum` inside a `match` expression?',
        options: [
          'Rust returns `None` silently at runtime.',
          'The compiler rejects the program with a non-exhaustive pattern error.',
          'It throws an exception if that variant appears.',
          'The first arm runs as a fallback.',
        ],
        correctIndex: 1,
        explanation:
          '`match` is strictly exhaustive. Adding a new enum variant immediately highlights every `match` in your codebase that needs updating.',
      },
      {
        id: 'q-em2',
        moduleId: 'mod-enums',
        prompt: 'Which Rust enum variant syntax is valid?',
        code: `enum Event {
    Quit,
    Resize { width: u32, height: u32 },
    KeyPress(char),
}`,
        options: [
          'Valid — each variant can hold different shapes of data.',
          'Invalid — all variants must have the same fields.',
          'Invalid — enums can only store integer constants.',
          'Invalid — structs cannot be nested in enums.',
        ],
        correctIndex: 0,
        explanation:
          'Rust enums are algebraic sum types: unit variants, tuple variants, and struct-like variants can all live inside the same enum.',
      },
      {
        id: 'q-em3',
        moduleId: 'mod-enums',
        prompt: 'What does `if let Some(v) = maybe_val { ... }` give you?',
        options: [
          'A loop that repeats until `None`.',
          'Concise pattern matching when you only care about one pattern.',
          'Automatic unwrapping that panics on `None`.',
          'A compile-time macro expansion.',
        ],
        correctIndex: 1,
        explanation:
          '`if let` is ergonomic sugar for a `match` that executes code for one specific pattern and ignores the rest.',
      },
      {
        id: 'q-em4',
        moduleId: 'mod-enums',
        prompt: 'What is a match guard in Rust?',
        code: `match n {
    x if x > 10 => "high",
    _ => "normal",
}`,
        options: [
          'A mutex lock acquired during pattern matching.',
          'An extra `if` boolean condition attached to a `match` arm.',
          'A macro that prevents panics.',
          'A keyword that disables exhaustiveness checks.',
        ],
        correctIndex: 1,
        explanation:
          'Match guards allow refining a matched pattern with an extra boolean expression while still binding destructured variables.',
      },
    ],
  },
  {
    id: 'quiz-errors',
    moduleId: 'mod-errors',
    title: 'Option, Result & Error Handling',
    level: 'Intermediate',
    description: 'Practice safe null-free programming and clean error propagation with `?`.',
    xpReward: 125,
    questions: [
      {
        id: 'q-e1',
        moduleId: 'mod-errors',
        prompt: 'Which two variants make up Rust’s `Option<T>` enum?',
        options: ['`Ok(T)` and `Err(E)`', '`Some(T)` and `None`', '`Value(T)` and `Null`', '`Just(T)` and `Empty`'],
        correctIndex: 1,
        explanation:
          '`Option<T>` encodes optional presence with `Some(T)` and `None`, completely replacing null pointers.',
      },
      {
        id: 'q-e2',
        moduleId: 'mod-errors',
        prompt: 'What does the `?` operator do when applied to a `Result<T, E>` that is `Err(e)`?',
        options: [
          'Panics immediately and aborts the thread.',
          'Returns `Err(e)` early from the enclosing function.',
          'Substitutes a default value of `T`.',
          'Logs the error and continues executing.',
        ],
        correctIndex: 1,
        explanation:
          '`?` unwraps `Ok(v)` or returns `Err(e.into())` early from functions whose return type is compatible.',
      },
      {
        id: 'q-e3',
        moduleId: 'mod-errors',
        prompt: 'Why should production library code avoid calling `.unwrap()` on untrusted input?',
        options: [
          '`.unwrap()` is slower than `match`.',
          '`.unwrap()` panics and crashes the thread if the value is `None` or `Err`.',
          '`.unwrap()` allocates heap memory.',
          '`.unwrap()` is deprecated in Rust 2024.',
        ],
        correctIndex: 1,
        explanation:
          'Prefer `match`, `?`, `.unwrap_or(...)`, or `.ok_or(...)` so recoverable errors are handled gracefully rather than panicking.',
      },
      {
        id: 'q-e4',
        moduleId: 'mod-errors',
        prompt: 'What does `vec.get(10)` return if `vec` only has 3 elements?',
        options: ['Panics with index out of bounds', 'Returns `None`', 'Returns `0`', 'Returns `Err("oob")`'],
        correctIndex: 1,
        explanation:
          'Unlike `vec[10]` (which panics), `vec.get(10)` performs a bounds check and safely returns `Option<&T>::None`.',
      },
    ],
  },
  {
    id: 'quiz-collections',
    moduleId: 'mod-collections',
    title: 'Collections, Vectors & HashMap',
    level: 'Intermediate',
    description: 'Check your mastery of `Vec<T>` capacity, safe indexing, and `HashMap`’s `.entry()` API.',
    xpReward: 125,
    questions: [
      {
        id: 'q-c1',
        moduleId: 'mod-collections',
        prompt: 'Why is `Vec::with_capacity(1000)` faster than `Vec::new()` when pushing 1,000 items?',
        options: [
          'It stores all 1,000 items on the stack.',
          'It allocates heap space once upfront instead of reallocating and copying repeatedly.',
          'It disables bounds checks globally.',
          'It compresses elements automatically.',
        ],
        correctIndex: 1,
        explanation:
          'Pre-allocating capacity avoids repeated heap reallocations and element moves as the vector grows.',
      },
      {
        id: 'q-c2',
        moduleId: 'mod-collections',
        prompt: 'What does `*counts.entry(word).or_insert(0) += 1;` accomplish?',
        options: [
          'Replaces every value in the map with `1`.',
          'Inserts `0` if `word` is absent, then increments the value in place in one hash lookup.',
          'Removes `word` from the map if its count is `0`.',
          'Clones the entire `HashMap` on every call.',
        ],
        correctIndex: 1,
        explanation:
          'The `Entry` API performs a single hash lookup and hands back a `&mut V` directly into the bucket.',
      },
      {
        id: 'q-c3',
        moduleId: 'mod-collections',
        prompt: 'Which method iterates over a `Vec<T>` by mutable reference so you can modify elements in place?',
        options: ['.iter()', '.into_iter()', '.iter_mut()', '.clone_iter()'],
        correctIndex: 2,
        explanation:
          '`.iter()` yields `&T`, `.iter_mut()` yields `&mut T`, and `.into_iter()` takes ownership yielding `T`.',
      },
      {
        id: 'q-c4',
        moduleId: 'mod-collections',
        prompt: 'Which standard collection keeps keys stored in sorted order using a balanced tree?',
        options: ['HashMap<K, V>', 'BTreeMap<K, V>', 'VecDeque<T>', 'HashSet<T>'],
        correctIndex: 1,
        explanation:
          '`std::collections::BTreeMap<K, V>` maintains keys in sorted `Ord` order and supports fast range queries.',
      },
    ],
  },
  {
    id: 'quiz-iterators-closures',
    moduleId: 'mod-collections',
    title: 'Zero-Cost Iterators & Closures',
    level: 'Intermediate',
    description: 'Verify lazy iterator pipelines, `.collect()`, and the `Fn`, `FnMut`, and `FnOnce` closure traits.',
    xpReward: 130,
    questions: [
      {
        id: 'q-ic1',
        moduleId: 'mod-collections',
        prompt: 'Why do chained iterator calls like `.iter().filter(...).map(...)` do nothing until `.collect()` or `.sum()` is called?',
        options: [
          'Iterators run on a background thread.',
          'Rust iterators are lazy and only pull elements when consumed.',
          '`.map()` requires `unsafe` to execute.',
          'They wait for garbage collection.',
        ],
        correctIndex: 1,
        explanation:
          'Laziness allows the compiler to fuse multiple adaptors into a single tight loop with zero temporary collections.',
      },
      {
        id: 'q-ic2',
        moduleId: 'mod-collections',
        prompt: 'Which trait is implemented by a closure that mutates a captured variable from its environment?',
        options: ['Fn', 'FnMut', 'Copy', 'Send'],
        correctIndex: 1,
        explanation:
          'Mutating captured state requires `&mut` access to the closure’s environment, so the compiler implements `FnMut` (and `FnOnce`).',
      },
      {
        id: 'q-ic3',
        moduleId: 'mod-collections',
        prompt: 'What does the `move` keyword before a closure (`move || { ... }`) do?',
        options: [
          'Runs the closure on another CPU core automatically.',
          'Forces the closure to take ownership of the variables it captures.',
          'Prevents the closure from being called more than once.',
          'Converts the closure into a function pointer.',
        ],
        correctIndex: 1,
        explanation:
          '`move ||` transfers ownership of captured bindings into the closure—essential when spawning threads that may outlive the current stack frame.',
      },
      {
        id: 'q-ic4',
        moduleId: 'mod-collections',
        prompt: 'What is the only required method when implementing the `Iterator` trait for a custom struct?',
        options: ['collect()', 'next(&mut self) -> Option<Self::Item>', 'map()', 'into_iter()'],
        correctIndex: 1,
        explanation:
          'Implementing `next(&mut self)` automatically unlocks over 70 standard iterator adaptors and consumers.',
      },
    ],
  },
  {
    id: 'quiz-modules-testing',
    moduleId: 'mod-capstone',
    title: 'Modules, Crates & Built-In Testing',
    level: 'Intermediate',
    description: 'Check visibility rules (`pub`), crate layout, unit tests, and executable doc tests.',
    xpReward: 120,
    questions: [
      {
        id: 'q-mt1',
        moduleId: 'mod-capstone',
        prompt: 'What is the default visibility of functions and struct fields inside a Rust module?',
        options: ['Public to all crates', 'Private by default', 'Public within the workspace', 'Protected'],
        correctIndex: 1,
        explanation:
          'Everything in Rust is private by default; you explicitly opt into exposing items with `pub`, `pub(crate)`, or `pub(super)`.',
      },
      {
        id: 'q-mt2',
        moduleId: 'mod-capstone',
        prompt: 'What happens to code examples written inside `///` documentation comments when you run `cargo test`?',
        options: [
          'They are ignored as plain text.',
          'Cargo compiles and runs them as executable doc tests.',
          'They are only syntax highlighted.',
          'They run only in `--release` mode.',
        ],
        correctIndex: 1,
        explanation:
          'Rust automatically compiles and executes `///` doc test blocks during `cargo test`, ensuring documentation stays accurate.',
      },
      {
        id: 'q-mt3',
        moduleId: 'mod-capstone',
        prompt: 'Why is `#[cfg(test)]` placed above `mod tests` inside `src/lib.rs`?',
        options: [
          'To run tests in parallel threads.',
          'So test code is only compiled during `cargo test` and omitted from normal builds.',
          'To disable borrow checking inside tests.',
          'To export tests as a public library.',
        ],
        correctIndex: 1,
        explanation:
          '`#[cfg(test)]` conditionally compiles the test module solely for test builds, keeping production binaries lean.',
      },
      {
        id: 'q-mt4',
        moduleId: 'mod-capstone',
        prompt: 'Which attribute asserts that a unit test is expected to trigger a panic?',
        options: ['#[allow_panic]', '#[should_panic]', '#[catch_unwind]', '#[must_fail]'],
        correctIndex: 1,
        explanation:
          '`#[should_panic]` verifies that invalid inputs properly trigger a panic (and optionally matches a specific message via `expected = "..."`).',
      },
    ],
  },
  {
    id: 'quiz-capstone',
    moduleId: 'mod-capstone',
    title: 'Generics, Traits & Monomorphization',
    level: 'Advanced',
    description: 'Check shared traits, generic type bounds, static vs dynamic dispatch (`dyn Trait`), and conversions.',
    xpReward: 140,
    questions: [
      {
        id: 'q-t1',
        moduleId: 'mod-capstone',
        prompt: 'How do you define shared behavior that multiple Rust structs can implement?',
        options: ['Using a `class`', 'Using a `trait`', 'Using a `macro`', 'Using `extends`'],
        correctIndex: 1,
        explanation:
          'Rust uses composition over inheritance: traits define shared method signatures implemented with `impl Trait for Type`.',
      },
      {
        id: 'q-t2',
        moduleId: 'mod-capstone',
        prompt: 'What does `<T>` represent in `fn first<T>(list: &[T]) -> Option<&T>`?',
        options: [
          'A runtime dynamic type tag',
          'A generic type parameter specialized at compile time',
          'A reference to text only',
          'A pointer lifetime',
        ],
        correctIndex: 1,
        explanation:
          'Generic parameters like `<T>` let you write reusable code with zero runtime overhead via compile-time monomorphization.',
      },
      {
        id: 'q-t3',
        moduleId: 'mod-capstone',
        prompt: 'When should you reach for `Vec<Box<dyn Shape>>` instead of `Vec<T>`?',
        options: [
          'When all elements have the exact same concrete type.',
          'When you need to store different concrete types implementing `Shape` in one collection.',
          'When you want zero heap allocations.',
          'When `Shape` is an integer alias.',
        ],
        correctIndex: 1,
        explanation:
          'Trait objects (`dyn Trait`) enable heterogeneous collections via a runtime vtable pointer.',
      },
      {
        id: 'q-t4',
        moduleId: 'mod-capstone',
        prompt: 'If you implement `From<u16> for Port`, what additional trait do you get automatically?',
        options: ['Display', 'Into<Port> for u16', 'Copy', 'Default'],
        correctIndex: 1,
        explanation:
          'The standard library provides a blanket `impl<T, U> Into<U> for T where U: From<T>`, so always prefer implementing `From`.',
      },
    ],
  },
  {
    id: 'quiz-lifetimes-smart-pointers',
    moduleId: 'mod-ownership',
    title: 'Lifetimes, Smart Pointers & Interior Mutability',
    level: 'Advanced',
    description: 'Deepen your understanding of `\'a` annotations, `Box`, `Rc`, `Arc`, `Weak`, and `RefCell`.',
    xpReward: 150,
    questions: [
      {
        id: 'q-ls1',
        moduleId: 'mod-ownership',
        prompt: 'What do explicit lifetime annotations like `fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str` do?',
        options: [
          'Extend the runtime lifetime of `x` and `y` on the heap.',
          'Tell the compiler how the returned reference’s validity relates to the input references.',
          'Disable the borrow checker for that function.',
          'Convert `&str` into owned `String`.',
        ],
        correctIndex: 1,
        explanation:
          'Lifetimes are purely compile-time relationships ensuring returned references never outlive the data they borrow from.',
      },
      {
        id: 'q-ls2',
        moduleId: 'mod-ownership',
        prompt: 'Why is `Box<T>` required to define a recursive enum like a linked list (`enum List { Cons(i32, Box<List>), Nil }`)?',
        options: [
          'Enums cannot contain integers without `Box`.',
          'Without indirection, a recursive type would have infinite compile-time size; `Box` has a fixed pointer size.',
          '`Box` makes the list thread-safe automatically.',
          '`Box` adds garbage collection.',
        ],
        correctIndex: 1,
        explanation:
          'Rust needs to know the exact stack size of every type at compile time; `Box<T>` provides fixed pointer-sized indirection to the heap.',
      },
      {
        id: 'q-ls3',
        moduleId: 'mod-ownership',
        prompt: 'What happens if you call `.borrow_mut()` twice simultaneously on the same `RefCell<T>`?',
        options: [
          'It fails to compile.',
          'It panics safely at runtime rather than allowing aliased mutation.',
          'It silently overwrites memory.',
          'It blocks the thread until unlocked.',
        ],
        correctIndex: 1,
        explanation:
          '`RefCell<T>` enforces Rust’s single-threaded borrowing rules dynamically at runtime, panicking cleanly on conflicting borrows.',
      },
      {
        id: 'q-ls4',
        moduleId: 'mod-ownership',
        prompt: 'How do you break a reference cycle between parent and child `Rc<Node>` values?',
        options: [
          'Store `Weak<Node>` for the back-pointer from child to parent.',
          'Use `Box<Node>` on both ends.',
          'Call `.clone()` inside `Drop`.',
          'Replace `Rc` with `String`.',
        ],
        correctIndex: 0,
        explanation:
          '`Weak<T>` does not increment the strong reference count, allowing parents to drop cleanly without leaking memory.',
      },
    ],
  },
  {
    id: 'quiz-concurrency-async',
    moduleId: 'mod-capstone',
    title: 'Fearless Concurrency, Channels & Async/Await',
    level: 'Advanced',
    description: 'Challenge yourself on `Send`/`Sync`, `Arc<Mutex<T>>`, `mpsc` channels, and Rust `Future` state machines.',
    xpReward: 150,
    questions: [
      {
        id: 'q-ca1',
        moduleId: 'mod-capstone',
        prompt: 'Why does the compiler reject sending an `Rc<String>` across `thread::spawn`?',
        options: [
          '`String` cannot be used in threads.',
          '`Rc<T>` is `!Send` because its reference counter is non-atomic; use `Arc<T>` instead.',
          '`thread::spawn` only accepts integers.',
          '`Rc<T>` has no `.clone()` method.',
        ],
        correctIndex: 1,
        explanation:
          '`Rc<T>` avoids atomic instructions for single-threaded speed, so Rust marks it `!Send` to prevent cross-thread counter races.',
      },
      {
        id: 'q-ca2',
        moduleId: 'mod-capstone',
        prompt: 'How does Rust’s `Mutex<T>` prevent you from accessing shared data without locking it first?',
        options: [
          'It uses runtime bytecode inspection.',
          '`Mutex<T>` owns the data `T` inside itself; you can only access `T` via the guard returned by `.lock()`.',
          'It freezes all threads globally.',
          'It clones `T` on every read.',
        ],
        correctIndex: 1,
        explanation:
          'Wrapping the protected value inside `Mutex<T>` makes forgetting to lock impossible, and `Drop` unlocks automatically when the guard leaves scope.',
      },
      {
        id: 'q-ca3',
        moduleId: 'mod-capstone',
        prompt: 'What happens if you call an `async fn` in Rust without `.await`ing or spawning the returned `Future`?',
        options: [
          'It runs immediately on a background thread.',
          'Nothing executes because Rust futures are lazy until polled.',
          'It blocks the main thread automatically.',
          'It panics at runtime.',
        ],
        correctIndex: 1,
        explanation:
          'Rust futures are zero-cost lazy state machines; the compiler even emits a `#[must_use]` warning if you forget to `.await` them.',
      },
      {
        id: 'q-ca4',
        moduleId: 'mod-capstone',
        prompt: 'What advantage does `std::thread::scope` offer over plain `thread::spawn`?',
        options: [
          'Scoped threads can borrow local stack variables without `Arc` because they are guaranteed to join before the scope exits.',
          'Scoped threads skip OS scheduling.',
          'Scoped threads disable `Send` checks.',
          'Scoped threads run only in WebAssembly.',
        ],
        correctIndex: 0,
        explanation:
          'Because `thread::scope` joins all child threads before returning, the borrow checker can prove borrowed stack references remain valid.',
      },
    ],
  },
  {
    id: 'quiz-performance-unsafe',
    moduleId: 'mod-capstone',
    title: 'Performance, Memory Layout & Unsafe Rust',
    level: 'Advanced',
    description: 'Master struct padding, `Cow<str>`, `--release` optimizations, `#![no_std]`, and `unsafe` boundaries.',
    xpReward: 155,
    questions: [
      {
        id: 'q-pu1',
        moduleId: 'mod-capstone',
        prompt: 'What does `unsafe { ... }` disable in Rust?',
        options: [
          'The borrow checker and all type checking.',
          'Nothing is disabled—it only unlocks 5 specific low-level operations like dereferencing raw pointers or calling FFI.',
          'All array bounds checks inside the block.',
          'Automatic `Drop` calls.',
        ],
        correctIndex: 1,
        explanation:
          'Borrow checking, lifetimes, and type safety remain fully active inside `unsafe` blocks; only the five explicit low-level operations are permitted.',
      },
      {
        id: 'q-pu2',
        moduleId: 'mod-capstone',
        prompt: 'Why is `size_of::<Option<&i32>>()` equal to `size_of::<&i32>()` (8 bytes on 64-bit)?',
        options: [
          'References are compressed to 4 bytes.',
          'Null-pointer niche optimization stores `None` as address `0x0`, since valid references are never null.',
          '`Option` allocates its tag on the heap.',
          'It is actually 16 bytes.',
        ],
        correctIndex: 1,
        explanation:
          'Rust exploits invalid bit patterns (niches) such as null in `&T` and `Box<T>` so `Option` wrappers add zero extra memory.',
      },
      {
        id: 'q-pu3',
        moduleId: 'mod-capstone',
        prompt: 'When is `std::borrow::Cow<\'a, str>` an ideal return type?',
        options: [
          'When you always need a mutable vector of strings.',
          'When most calls can return a borrowed `&str` directly, and only rare cases need to allocate a modified `String`.',
          'When passing strings across threads.',
          'When reading binary files.',
        ],
        correctIndex: 1,
        explanation:
          'Clone-on-Write (`Cow`) avoids heap allocations on the common fast path while still supporting owned transformations when edits are required.',
      },
      {
        id: 'q-pu4',
        moduleId: 'mod-capstone',
        prompt: 'Which layer of Rust’s standard library works on bare-metal embedded chips with `#![no_std]` and no heap allocator?',
        options: ['std', 'alloc', 'core', 'tokio'],
        correctIndex: 2,
        explanation:
          '`core` is dependency-free and OS-independent, providing primitives, `Option`, `Result`, slices, and iterators even on tiny microcontrollers.',
      },
    ],
  },
];
