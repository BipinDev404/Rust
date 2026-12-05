import type { RustChallenge } from '../types/rust';

export const RUST_CHALLENGES: RustChallenge[] = [
  {
    id: 'ch-hello-world',
    title: 'Hello, Rustacean! First Output',
    category: 'Syntax',
    difficulty: 'Beginner',
    xpReward: 60,
    estimatedMin: 3,
    description:
      'Start from scratch! Inside `fn main()`, bind `name` to `"Rustacean"` and print `"Hello, Rustacean!"` using the `println!` macro.',
    requirements: [
      'Bind `let name = "Rustacean";`',
      'Use `println!` with `{}` formatting',
      'End statements cleanly with semicolons',
    ],
    starterCode: `fn main() {
    let name = "Rustacean";
    // Print "Hello, Rustacean!" using println! below
    
}`,
    solution: `fn main() {
    let name = "Rustacean";
    println!("Hello, {}!", name);
}`,
    expectedOutput: 'Hello, Rustacean!',
    hints: [
      'Remember the `!` at the end of `println!` because it is a Rust macro.',
      'Write `println!("Hello, {}!", name);` inside `main`.',
    ],
    rules: [
      {
        id: 'hello-name',
        label: 'Keep `let name = "Rustacean";` binding',
        type: 'regex',
        pattern: 'let\\s+name\\s*=\\s*"Rustacean"\\s*;',
        errorCode: 'E0425',
        errorMessage: 'Expected binding `let name = "Rustacean";`.',
        hint: 'Keep `let name = "Rustacean";` on line 2.',
      },
      {
        id: 'hello-print',
        label: 'Print formatted greeting with `println!`',
        type: 'regex',
        pattern: 'println!\\s*\\(\\s*"Hello,\\s*(\\{\\}|\\{name\\})!"(\\s*,\\s*name)?\\s*\\)\\s*;',
        errorCode: 'E0425',
        errorMessage: 'Expected `println!("Hello, {}!", name);`.',
        hint: 'Write `println!("Hello, {}!", name);` with a trailing semicolon.',
      },
    ],
  },
  {
    id: 'ch-mut-counter',
    title: 'Fix the Immutable Counter',
    category: 'Syntax',
    difficulty: 'Beginner',
    xpReward: 75,
    estimatedMin: 4,
    description:
      'The counter below fails to compile because Rust variables are immutable by default. Make `counter` mutable so the loop can increment it three times.',
    requirements: [
      'Declare `counter` with `let mut`',
      'Increment `counter` inside the `for` loop',
      'Print the final counter value using `println!`',
    ],
    starterCode: `fn main() {
    let counter = 0;
    for _ in 0..3 {
        counter += 1;
    }
    println!("Final count: {}", counter);
}`,
    solution: `fn main() {
    let mut counter = 0;
    for _ in 0..3 {
        counter += 1;
    }
    println!("Final count: {}", counter);
}`,
    expectedOutput: 'Final count: 3',
    hints: [
      'Rust reports E0384 when you try to modify a `let` binding without `mut`.',
      'Change `let counter = 0;` to `let mut counter = 0;`.',
    ],
    rules: [
      {
        id: 'mut-counter',
        label: 'Mutable binding `let mut counter`',
        type: 'regex',
        pattern: 'let\\s+mut\\s+counter\\s*=',
        errorCode: 'E0384',
        errorMessage: 'cannot assign twice to immutable variable `counter`',
        hint: 'Add `mut` after `let` on line 2.',
      },
      {
        id: 'loop-inc',
        label: 'Increment inside `for` loop',
        type: 'regex',
        pattern: 'counter\\s*\\+=\\s*1',
        errorCode: 'E0277',
        errorMessage: 'Expected `counter += 1` inside the loop.',
        hint: 'Keep `counter += 1;` inside the `for` loop.',
      },
    ],
  },
  {
    id: 'ch-borrow-reader',
    title: 'Repair the Moved String',
    category: 'Ownership',
    difficulty: 'Core Concept',
    xpReward: 110,
    estimatedMin: 6,
    description:
      'Passing `String` by value moves ownership into `print_banner`, leaving `name` unusable in `main`. Refactor `print_banner` to borrow `&str` or `&String` so `main` retains ownership.',
    requirements: [
      'Change `print_banner` parameter to borrow (`&str` or `&String`)',
      'Pass `&name` at the call site',
      'Keep printing `name` again on the final line of `main`',
    ],
    starterCode: `fn print_banner(label: String) {
    println!("=== {} ===", label);
}

fn main() {
    let name = String::from("Rustacean");
    print_banner(name);
    println!("Welcome back, {}", name);
}`,
    solution: `fn print_banner(label: &str) {
    println!("=== {} ===", label);
}

fn main() {
    let name = String::from("Rustacean");
    print_banner(&name);
    println!("Welcome back, {}", name);
}`,
    expectedOutput: '=== Rustacean ===\nWelcome back, Rustacean',
    hints: [
      'Borrowing lets a function inspect data without taking ownership.',
      'Update the signature to `fn print_banner(label: &str)` and call `print_banner(&name);`.',
    ],
    rules: [
      {
        id: 'borrow-param',
        label: 'Borrow parameter with `&str` or `&String`',
        type: 'regex',
        pattern: 'fn\\s+print_banner\\s*\\(\\s*label\\s*:\\s*&(str|String)\\s*\\)',
        errorCode: 'E0382',
        errorMessage: 'borrow of moved value: `name` — `print_banner` took ownership by value',
        hint: 'Change `label: String` to `label: &str` (or `&String`).',
      },
      {
        id: 'borrow-call',
        label: 'Pass `&name` reference to `print_banner`',
        type: 'regex',
        pattern: 'print_banner\\s*\\(\\s*&name\\s*\\)',
        errorCode: 'E0308',
        errorMessage: 'mismatched types: expected reference, found `String`',
        hint: 'Pass `&name` when calling `print_banner(&name);`.',
      },
      {
        id: 'reuse-name',
        label: 'Reuse `name` in the second `println!`',
        type: 'regex',
        pattern: 'Welcome back.*name',
        errorCode: 'E0382',
        errorMessage: 'Keep the second `println!` using `name` to prove ownership stayed in `main`.',
        hint: 'Do not delete the `println!("Welcome back, {}", name);` line.',
      },
    ],
  },
  {
    id: 'ch-temp-convert',
    title: 'Celsius to Fahrenheit Expression',
    category: 'Control Flow',
    difficulty: 'Beginner',
    xpReward: 90,
    estimatedMin: 5,
    description:
      'Write a pure function `to_fahrenheit(c: f64) -> f64` using Rust’s expression-based return style (no `return` keyword or trailing semicolon required).',
    requirements: [
      'Keep signature `fn to_fahrenheit(c: f64) -> f64`',
      'Return `c * 1.8 + 32.0` as an expression',
      'Avoid integer-float type mismatch (`32.0`, not `32`)',
    ],
    starterCode: `fn to_fahrenheit(c: f64) -> f64 {
    // Convert Celsius to Fahrenheit using f64 literals
    
}

fn main() {
    println!("20C = {}F", to_fahrenheit(20.0));
}`,
    solution: `fn to_fahrenheit(c: f64) -> f64 {
    c * 1.8 + 32.0
}

fn main() {
    println!("20C = {}F", to_fahrenheit(20.0));
}`,
    expectedOutput: '20C = 68F',
    hints: [
      'Rust does not implicitly cast integers (`32`) to floats (`f64`). Always write `32.0`.',
      'Use `c * 1.8 + 32.0` (or `c * 9.0 / 5.0 + 32.0`) without a semicolon.',
    ],
    rules: [
      {
        id: 'sig',
        label: 'Function signature `fn to_fahrenheit(c: f64) -> f64`',
        type: 'regex',
        pattern: 'fn\\s+to_fahrenheit\\s*\\(\\s*c\\s*:\\s*f64\\s*\\)\\s*->\\s*f64',
        errorCode: 'E0308',
        errorMessage: 'Expected `fn to_fahrenheit(c: f64) -> f64`.',
        hint: 'Preserve the original function signature.',
      },
      {
        id: 'float-formula',
        label: 'Compute with `f64` literals (`1.8` or `9.0 / 5.0` and `32.0`)',
        type: 'regex',
        pattern: '(1\\.8|9\\.0\\s*/\\s*5\\.0)[\\s\\S]*32\\.0',
        errorCode: 'E0277',
        errorMessage: 'cannot add `{integer}` to `f64` — use floating-point literals like `1.8` and `32.0`',
        hint: 'Write `c * 1.8 + 32.0` using decimal points on float constants.',
      },
      {
        id: 'expr-return',
        label: 'Return expression without trailing semicolon',
        type: 'regex',
        pattern: '32\\.0\\s*\\n?\\s*\\}',
        errorCode: 'E0308',
        errorMessage: 'mismatched types: expected `f64`, found `()` — remove the trailing semicolon',
        hint: 'Remove any `;` after `32.0`.',
      },
    ],
  },
  {
    id: 'ch-match-grade',
    title: 'Score Tier Pattern Matcher',
    category: 'Enums & Safety',
    difficulty: 'Intermediate',
    xpReward: 120,
    estimatedMin: 7,
    description:
      'Use Rust range patterns inside a `match` expression to classify a numeric score (`0..=100`) into `"Distinction"`, `"Proficient"`, or `"Keep Practicing"`.',
    requirements: [
      'Use a `match score` expression',
      'Match inclusive range `90..=100` for `"Distinction"`',
      'Match `70..=89` for `"Proficient"` and wildcard `_` for everything else',
    ],
    starterCode: `fn classify(score: u8) -> &'static str {
    // Match inclusive ranges 90..=100, 70..=89, and _
    
}

fn main() {
    println!("{}", classify(94));
}`,
    solution: `fn classify(score: u8) -> &'static str {
    match score {
        90..=100 => "Distinction",
        70..=89 => "Proficient",
        _ => "Keep Practicing",
    }
}

fn main() {
    println!("{}", classify(94));
}`,
    expectedOutput: 'Distinction',
    hints: [
      'Range patterns in `match` use inclusive syntax: `90..=100 => "..."`.',
      'Every `u8` value must be covered, so end with a wildcard arm `_ => "Keep Practicing"`.',
    ],
    rules: [
      {
        id: 'uses-match',
        label: 'Use `match score` expression',
        type: 'regex',
        pattern: 'match\\s+score\\s*\\{',
        errorCode: 'E0308',
        errorMessage: 'Expected a `match score { ... }` expression.',
        hint: 'Start the function body with `match score {`.',
      },
      {
        id: 'range-high',
        label: 'Match `90..=100 => "Distinction"`',
        type: 'regex',
        pattern: '90\\.\\.=100\\s*=>\\s*"Distinction"',
        errorCode: 'E0004',
        errorMessage: 'Missing `90..=100 => "Distinction"` arm.',
        hint: 'Add `90..=100 => "Distinction",`.',
      },
      {
        id: 'range-mid',
        label: 'Match `70..=89 => "Proficient"`',
        type: 'regex',
        pattern: '70\\.\\.=89\\s*=>\\s*"Proficient"',
        errorCode: 'E0004',
        errorMessage: 'Missing `70..=89 => "Proficient"` arm.',
        hint: 'Add `70..=89 => "Proficient",`.',
      },
      {
        id: 'wildcard',
        label: 'Cover remaining scores with `_ =>`',
        type: 'regex',
        pattern: '_\\s*=>\\s*"[^"]+"',
        errorCode: 'E0004',
        errorMessage: 'non-exhaustive patterns: `0_u8..=69_u8` not covered',
        hint: 'Add a catch-all `_ => "Keep Practicing",` arm.',
      },
    ],
  },
  {
    id: 'ch-option-default',
    title: 'Safe Username Fallback',
    category: 'Enums & Safety',
    difficulty: 'Intermediate',
    xpReward: 115,
    estimatedMin: 6,
    description:
      'Extract a username from `Option<&str>` safely without `.unwrap()` (which panics on `None`). Return `"Guest"` when the option is `None`.',
    requirements: [
      'Avoid calling `.unwrap()`',
      'Handle `Option<&str>` via `.unwrap_or("Guest")` or a `match` on `Some`/`None`',
      'Return `&str` cleanly',
    ],
    starterCode: `fn display_name(name: Option<&str>) -> &str {
    // Replace panic-prone unwrap() with a safe fallback to "Guest"
    name.unwrap()
}

fn main() {
    println!("Hello, {}", display_name(None));
}`,
    solution: `fn display_name(name: Option<&str>) -> &str {
    name.unwrap_or("Guest")
}

fn main() {
    println!("Hello, {}", display_name(None));
}`,
    expectedOutput: 'Hello, Guest',
    hints: [
      '`Option::unwrap_or(default)` returns the inner value for `Some(v)` and `default` for `None`.',
      'You can also write `match name { Some(n) => n, None => "Guest" }`.',
    ],
    rules: [
      {
        id: 'no-unwrap',
        label: 'Eliminate panic-prone `.unwrap()`',
        type: 'notIncludes',
        pattern: '.unwrap()',
        errorCode: 'WARN-PANIC',
        errorMessage: 'Calling `.unwrap()` panics at runtime when `name` is `None`.',
        hint: 'Replace `.unwrap()` with `.unwrap_or("Guest")` or a `match` expression.',
      },
      {
        id: 'guest-fallback',
        label: 'Fallback to `"Guest"` when `None`',
        type: 'regex',
        pattern: '(unwrap_or\\(\\s*"Guest"\\s*\\)|None\\s*=>\\s*"Guest")',
        errorCode: 'E0308',
        errorMessage: 'Expected `"Guest"` fallback for the `None` case.',
        hint: 'Use `name.unwrap_or("Guest")` or `None => "Guest"`.',
      },
    ],
  },
  {
    id: 'ch-mut-slice',
    title: 'In-Place Vector Normalization',
    category: 'Ownership',
    difficulty: 'Core Concept',
    xpReward: 135,
    estimatedMin: 8,
    description:
      'Iterate mutably over a slice `&mut [i32]` so negative readings are clamped to `0` in place without allocating a second vector.',
    requirements: [
      'Accept `items: &mut [i32]`',
      'Iterate over mutable references (`for item in items.iter_mut()` or `for item in items`)',
      'Clamp negative values using `*item = 0;`',
    ],
    starterCode: `fn clamp_negatives(items: &mut [i32]) {
    // Mutably iterate and set any negative element to 0
    
}

fn main() {
    let mut data = vec![-5, 12, -1, 8];
    clamp_negatives(&mut data);
    println!("{:?}", data);
}`,
    solution: `fn clamp_negatives(items: &mut [i32]) {
    for item in items.iter_mut() {
        if *item < 0 {
            *item = 0;
        }
    }
}

fn main() {
    let mut data = vec![-5, 12, -1, 8];
    clamp_negatives(&mut data);
    println!("{:?}", data);
}`,
    expectedOutput: '[0, 12, 0, 8]',
    hints: [
      'Looping over `items.iter_mut()` yields `&mut i32` references.',
      'Check `if *item < 0 { *item = 0; }` to update the element through its mutable reference.',
    ],
    rules: [
      {
        id: 'for-loop',
        label: 'Iterate over `items` with a `for` loop',
        type: 'regex',
        pattern: 'for\\s+[a-zA-Z_][a-zA-Z0-9_]*\\s+in\\s+items',
        errorCode: 'E0277',
        errorMessage: 'Expected a `for` loop iterating over `items` or `items.iter_mut()`.',
        hint: 'Write `for item in items.iter_mut() { ... }`.',
      },
      {
        id: 'deref-zero',
        label: 'Dereference and clamp negative values to `0`',
        type: 'regex',
        pattern: '\\*[a-zA-Z_][a-zA-Z0-9_]*\\s*=\\s*0\\s*;',
        errorCode: 'E0308',
        errorMessage: 'Dereference the mutable reference (`*item = 0;`) to modify the element in place.',
        hint: 'Inside `if *item < 0`, assign `*item = 0;`.',
      },
    ],
  },
  {
    id: 'ch-iter-sum-evens',
    title: 'Sum of Squared Evens Pipeline',
    category: 'Collections',
    difficulty: 'Intermediate',
    xpReward: 140,
    estimatedMin: 8,
    description:
      'Build a zero-cost iterator chain that filters only even numbers from a slice, squares each one, and sums the result.',
    requirements: [
      'Start from `nums.iter()`',
      'Filter even numbers (`n % 2 == 0`)',
      'Square each number with `.map(...)` and finish with `.sum()`',
    ],
    starterCode: `fn sum_even_squares(nums: &[i32]) -> i32 {
    nums.iter()
        // Chain .filter(...), .map(...), and .sum()
        
}

fn main() {
    println!("{}", sum_even_squares(&[1, 2, 3, 4]));
}`,
    solution: `fn sum_even_squares(nums: &[i32]) -> i32 {
    nums.iter()
        .filter(|&&n| n % 2 == 0)
        .map(|&n| n * n)
        .sum()
}

fn main() {
    println!("{}", sum_even_squares(&[1, 2, 3, 4]));
}`,
    expectedOutput: '20',
    hints: [
      '`.filter(|&&n| n % 2 == 0)` selects even numbers.',
      'Chain `.map(|&n| n * n)` followed by `.sum()` without a semicolon.',
    ],
    rules: [
      {
        id: 'has-filter',
        label: 'Filter even numbers with `.filter(...)`',
        type: 'regex',
        pattern: '\\.filter\\([\\s\\S]*%\\s*2\\s*==\\s*0',
        errorCode: 'E0277',
        errorMessage: 'Expected `.filter(...)` checking `n % 2 == 0`.',
        hint: 'Add `.filter(|&&n| n % 2 == 0)`.',
      },
      {
        id: 'has-map',
        label: 'Square values with `.map(...)`',
        type: 'regex',
        pattern: '\\.map\\([\\s\\S]*(\\*|pow\\(2\\))',
        errorCode: 'E0277',
        errorMessage: 'Expected `.map(...)` squaring each element.',
        hint: 'Add `.map(|&n| n * n)`.',
      },
      {
        id: 'has-sum',
        label: 'Consume the pipeline with `.sum()`',
        type: 'includes',
        pattern: '.sum()',
        errorCode: 'E0308',
        errorMessage: 'Expected `.sum()` to produce the `i32` total.',
        hint: 'Finish the chain with `.sum()` and no semicolon.',
      },
    ],
  },
  {
    id: 'ch-struct-builder',
    title: 'Zero-Boilerplate Struct Method',
    category: 'Syntax',
    difficulty: 'Intermediate',
    xpReward: 125,
    estimatedMin: 7,
    description:
      'Add a constructor `Task::new(title: &str) -> Self` and a mutable method `complete(&mut self)` to flip `done` to `true`.',
    requirements: [
      'Implement `fn complete(&mut self)` inside `impl Task`',
      'Set `self.done = true;` inside `complete`',
      'Call `task.complete();` inside `main`',
    ],
    starterCode: `struct Task {
    title: String,
    done: bool,
}

impl Task {
    fn new(title: &str) -> Self {
        Self { title: title.to_string(), done: false }
    }

    // Add fn complete(&mut self) below
    
}

fn main() {
    let mut task = Task::new("Learn Ownership");
    task.complete();
    println!("{} -> {}", task.title, task.done);
}`,
    solution: `struct Task {
    title: String,
    done: bool,
}

impl Task {
    fn new(title: &str) -> Self {
        Self { title: title.to_string(), done: false }
    }

    fn complete(&mut self) {
        self.done = true;
    }
}

fn main() {
    let mut task = Task::new("Learn Ownership");
    task.complete();
    println!("{} -> {}", task.title, task.done);
}`,
    expectedOutput: 'Learn Ownership -> true',
    hints: [
      'Methods that mutate fields must take `&mut self` as their first parameter.',
      'Inside `fn complete(&mut self)`, write `self.done = true;`.',
    ],
    rules: [
      {
        id: 'complete-sig',
        label: 'Define `fn complete(&mut self)`',
        type: 'regex',
        pattern: 'fn\\s+complete\\s*\\(\\s*&mut\\s+self\\s*\\)',
        errorCode: 'E0599',
        errorMessage: 'no method named `complete` found for struct `Task`',
        hint: 'Add `fn complete(&mut self) { self.done = true; }` inside `impl Task`.',
      },
      {
        id: 'set-done',
        label: 'Mutate `self.done = true;`',
        type: 'regex',
        pattern: 'self\\.done\\s*=\\s*true\\s*;',
        errorCode: 'E0594',
        errorMessage: 'Expected `self.done = true;` inside `complete`.',
        hint: 'Set `self.done = true;` in the method body.',
      },
    ],
  },
];
