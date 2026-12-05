import type { RustQuiz } from '../types/rust';

export const RUST_QUIZZES: RustQuiz[] = [
  {
    id: 'quiz-hello',
    moduleId: 'mod-hello',
    title: 'Hello, World & Rust Basics',
    description: 'Check your first steps with `fn main()`, `println!`, macros, comments, and `{}` formatting.',
    xpReward: 90,
    questions: [
      {
        id: 'q-h1',
        moduleId: 'mod-hello',
        prompt: 'What function acts as the starting entry point of every executable Rust program?',
        options: ['fn start()', 'fn main()', 'fn run()', 'fn init()'],
        correctIndex: 1,
        explanation:
          'Every binary Rust program begins execution inside `fn main()`.',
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
    id: 'quiz-vars',
    moduleId: 'mod-vars',
    title: 'Variables, Mutability & Shadowing',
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
    id: 'quiz-ownership',
    moduleId: 'mod-ownership',
    title: 'Ownership & The Borrow Checker',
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
    title: 'Structs, Enums & Pattern Matching',
    description: 'Verify how structs, `impl` methods, and exhaustive `match` protect program invariants.',
    xpReward: 120,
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
        id: 'q-s3',
        moduleId: 'mod-structs',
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
        id: 'q-s4',
        moduleId: 'mod-structs',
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
    ],
  },
  {
    id: 'quiz-errors',
    moduleId: 'mod-errors',
    title: 'Option, Result & Error Handling',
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
    title: 'Collections & Zero-Cost Iterators',
    description: 'Check your mastery of `Vec<T>`, slices, and lazy iterator adaptors.',
    xpReward: 125,
    questions: [
      {
        id: 'q-c1',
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
        id: 'q-c2',
        moduleId: 'mod-collections',
        prompt: 'What is the difference between `String` and `&str`?',
        options: [
          '`String` is an owned, growable UTF-8 heap buffer; `&str` is a borrowed string slice view.',
          '`&str` is mutable while `String` is immutable.',
          '`String` is ASCII only; `&str` is UTF-8.',
          'There is no difference.',
        ],
        correctIndex: 0,
        explanation:
          'Accepting `&str` in function parameters is idiomatic because both string literals and `&String` coerce cleanly to `&str`.',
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
        prompt: 'Which standard collection stores key-value pairs with average O(1) lookup?',
        options: ['Vec<T>', 'HashMap<K, V>', 'Option<T>', 'Slice<[T]>'],
        correctIndex: 1,
        explanation:
          '`std::collections::HashMap<K, V>` maps hashed keys to values and provides the powerful `.entry(key).or_insert(...)` API.',
      },
    ],
  },
  {
    id: 'quiz-capstone',
    moduleId: 'mod-capstone',
    title: 'Generics, Traits & Idiomatic Rust',
    description: 'Wrap up your foundations by checking shared traits, generic type parameters, and clean architecture.',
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
        prompt: 'Why is accepting `&str` preferred over `&String` in function parameters?',
        options: [
          '`&str` works for both string literals and borrowed `&String` values.',
          '`&String` cannot be printed.',
          '`&str` is mutable.',
          '`&String` causes memory leaks.',
        ],
        correctIndex: 0,
        explanation:
          'Thanks to deref coercion, `&String` converts automatically to `&str`, making `&str` parameters universally convenient.',
      },
      {
        id: 'q-t4',
        moduleId: 'mod-capstone',
        prompt: 'Which syntax correctly implements `DisplayName` for `struct Player`?',
        options: [
          'struct Player implements DisplayName',
          'impl DisplayName for Player { ... }',
          'Player::impl(DisplayName) { ... }',
          'trait Player for DisplayName { ... }',
        ],
        correctIndex: 1,
        explanation:
          'Rust always uses `impl TraitName for TypeName { ... }` to attach trait implementations to a type.',
      },
    ],
  },
];
