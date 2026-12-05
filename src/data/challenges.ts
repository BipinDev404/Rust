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
    id: 'ch-shadow-parse',
    title: 'Shadow a String Into a Number',
    category: 'Syntax',
    difficulty: 'Beginner',
    xpReward: 80,
    estimatedMin: 4,
    description:
      'Use Rust variable shadowing to turn `let raw = "42";` into a typed `i32` named `raw` without using `mut`.',
    requirements: [
      'Keep `let raw = "42";` on line 2',
      'Shadow `raw` with `let raw: i32 = raw.parse().unwrap();` (or `.unwrap_or(0)`)',
      'Print `raw * 2` cleanly',
    ],
    starterCode: `fn main() {
    let raw = "42";
    // Shadow \`raw\` into an i32 using .parse()
    
    println!("Doubled: {}", raw * 2);
}`,
    solution: `fn main() {
    let raw = "42";
    let raw: i32 = raw.parse().unwrap_or(0);
    println!("Doubled: {}", raw * 2);
}`,
    expectedOutput: 'Doubled: 84',
    hints: [
      'Shadowing uses `let` again with the same variable name.',
      'Write `let raw: i32 = raw.parse().unwrap_or(0);`.',
    ],
    rules: [
      {
        id: 'shadow-i32',
        label: 'Shadow `raw` as `i32` with `.parse()`',
        type: 'regex',
        pattern: 'let\\s+raw\\s*:\\s*i32\\s*=\\s*raw\\.parse',
        errorCode: 'E0369',
        errorMessage: 'cannot multiply `&str` by `{integer}` — shadow `raw` to `i32` first',
        hint: 'Add `let raw: i32 = raw.parse().unwrap_or(0);`.',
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
    id: 'ch-loop-break-value',
    title: 'Return a Value from loop',
    category: 'Control Flow',
    difficulty: 'Beginner',
    xpReward: 95,
    estimatedMin: 5,
    description:
      'Use Rust’s value-returning `loop` expression to find the first multiple of `7` starting from `20`, returning it via `break n;`.',
    requirements: [
      'Assign `let found = loop { ... };`',
      'Check `if n % 7 == 0`',
      'Return the value with `break n;`',
    ],
    starterCode: `fn main() {
    let mut n = 20;
    let found = loop {
        // Break with n once n % 7 == 0, otherwise increment n
        
    };
    println!("First multiple of 7: {}", found);
}`,
    solution: `fn main() {
    let mut n = 20;
    let found = loop {
        if n % 7 == 0 {
            break n;
        }
        n += 1;
    };
    println!("First multiple of 7: {}", found);
}`,
    expectedOutput: 'First multiple of 7: 21',
    hints: [
      'Inside the loop, write `if n % 7 == 0 { break n; }`.',
      'Increment `n += 1;` when the condition is false.',
    ],
    rules: [
      {
        id: 'mod-7',
        label: 'Check divisibility by 7 (`n % 7 == 0`)',
        type: 'regex',
        pattern: 'n\\s*%\\s*7\\s*==\\s*0',
        errorCode: 'E0308',
        errorMessage: 'Expected condition checking `n % 7 == 0`.',
        hint: 'Add `if n % 7 == 0 { break n; }`.',
      },
      {
        id: 'break-n',
        label: 'Return `n` using `break n;`',
        type: 'regex',
        pattern: 'break\\s+n\\s*;',
        errorCode: 'E0308',
        errorMessage: 'Expected `break n;` to evaluate the `loop` expression.',
        hint: 'Write `break n;` inside the `if` branch.',
      },
    ],
  },
  {
    id: 'ch-fizzbuzz-match',
    title: 'Tuple Match FizzBuzz',
    category: 'Control Flow',
    difficulty: 'Intermediate',
    xpReward: 115,
    estimatedMin: 6,
    description:
      'Match on the tuple `(n % 3, n % 5)` to return `"FizzBuzz"`, `"Fizz"`, `"Buzz"`, or `"Other"` cleanly without nested `if/else` chains.',
    requirements: [
      'Match on `(n % 3, n % 5)`',
      'Handle `(0, 0) => "FizzBuzz"`, `(0, _) => "Fizz"`, `(_, 0) => "Buzz"`, and `(_, _) => "Other"`',
    ],
    starterCode: `fn label(n: u32) -> &'static str {
    // Match on (n % 3, n % 5)
    
}

fn main() {
    println!("{}", label(15));
}`,
    solution: `fn label(n: u32) -> &'static str {
    match (n % 3, n % 5) {
        (0, 0) => "FizzBuzz",
        (0, _) => "Fizz",
        (_, 0) => "Buzz",
        (_, _) => "Other",
    }
}

fn main() {
    println!("{}", label(15));
}`,
    expectedOutput: 'FizzBuzz',
    hints: [
      'Tuple pattern matching lets you inspect two remainders at once: `match (n % 3, n % 5) { ... }`.',
      'Cover `(0, 0)`, `(0, _)`, `(_, 0)`, and a wildcard arm.',
    ],
    rules: [
      {
        id: 'tuple-match',
        label: 'Match on `(n % 3, n % 5)`',
        type: 'regex',
        pattern: 'match\\s*\\(\\s*n\\s*%\\s*3\\s*,\\s*n\\s*%\\s*5\\s*\\)',
        errorCode: 'E0308',
        errorMessage: 'Expected `match (n % 3, n % 5) { ... }`.',
        hint: 'Start with `match (n % 3, n % 5) {`.',
      },
      {
        id: 'fizzbuzz-arm',
        label: 'Handle `(0, 0) => "FizzBuzz"`',
        type: 'regex',
        pattern: '\\(\\s*0\\s*,\\s*0\\s*\\)\\s*=>\\s*"FizzBuzz"',
        errorCode: 'E0004',
        errorMessage: 'Missing `(0, 0) => "FizzBuzz"` arm.',
        hint: 'Add `(0, 0) => "FizzBuzz",`.',
      },
      {
        id: 'fizz-arm',
        label: 'Handle `(0, _) => "Fizz"`',
        type: 'regex',
        pattern: '\\(\\s*0\\s*,\\s*_\\s*\\)\\s*=>\\s*"Fizz"',
        errorCode: 'E0004',
        errorMessage: 'Missing `(0, _) => "Fizz"` arm.',
        hint: 'Add `(0, _) => "Fizz",`.',
      },
      {
        id: 'buzz-arm',
        label: 'Handle `(_, 0) => "Buzz"`',
        type: 'regex',
        pattern: '\\(\\s*_\\s*,\\s*0\\s*\\)\\s*=>\\s*"Buzz"',
        errorCode: 'E0004',
        errorMessage: 'Missing `(_, 0) => "Buzz"` arm.',
        hint: 'Add `(_, 0) => "Buzz",`.',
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
    id: 'ch-safe-division-result',
    title: 'Safe Division Returning Result',
    category: 'Enums & Safety',
    difficulty: 'Intermediate',
    xpReward: 125,
    estimatedMin: 6,
    description:
      'Implement `safe_divide(a: f64, b: f64) -> Result<f64, &\'static str>` returning `Err("division by zero")` when `b == 0.0` and `Ok(a / b)` otherwise.',
    requirements: [
      'Check `if b == 0.0` and return `Err(...)`',
      'Return `Ok(a / b)` when `b` is non-zero',
    ],
    starterCode: `fn safe_divide(a: f64, b: f64) -> Result<f64, &'static str> {
    // Return Err("division by zero") if b == 0.0, else Ok(a / b)
    
}

fn main() {
    println!("{:?}", safe_divide(10.0, 2.0));
}`,
    solution: `fn safe_divide(a: f64, b: f64) -> Result<f64, &'static str> {
    if b == 0.0 {
        Err("division by zero")
    } else {
        Ok(a / b)
    }
}

fn main() {
    println!("{:?}", safe_divide(10.0, 2.0));
}`,
    expectedOutput: 'Ok(5.0)',
    hints: [
      'Use `if b == 0.0 { Err("division by zero") } else { Ok(a / b) }`.',
      'Notice no trailing semicolon on `Err(...)` or `Ok(...)` when used as expressions.',
    ],
    rules: [
      {
        id: 'check-zero',
        label: 'Guard against `b == 0.0`',
        type: 'regex',
        pattern: 'b\\s*==\\s*0\\.0',
        errorCode: 'E0308',
        errorMessage: 'Check `if b == 0.0` to prevent division by zero.',
        hint: 'Write `if b == 0.0 { Err("division by zero") }`.',
      },
      {
        id: 'return-err',
        label: 'Return `Err(...)` on zero denominator',
        type: 'regex',
        pattern: 'Err\\s*\\(\\s*"[^"]+"\\s*\\)',
        errorCode: 'E0308',
        errorMessage: 'Expected `Err("division by zero")`.',
        hint: 'Return `Err("division by zero")` when `b == 0.0`.',
      },
      {
        id: 'return-ok',
        label: 'Return `Ok(a / b)`',
        type: 'regex',
        pattern: 'Ok\\s*\\(\\s*a\\s*/\\s*b\\s*\\)',
        errorCode: 'E0308',
        errorMessage: 'Expected `Ok(a / b)` for valid divisions.',
        hint: 'Return `Ok(a / b)` in the `else` branch.',
      },
    ],
  },
  {
    id: 'ch-result-question-mark',
    title: 'Propagate Errors with `?`',
    category: 'Enums & Safety',
    difficulty: 'Intermediate',
    xpReward: 135,
    estimatedMin: 7,
    description:
      'Use the `?` operator inside `parse_sum(a: &str, b: &str)` to parse two strings into `i32` values and return `Ok(x + y)`.',
    requirements: [
      'Parse `a` and `b` using `.parse::<i32>()?` (or `let x: i32 = a.parse()?;`)',
      'Return `Ok(x + y)` without calling `.unwrap()`',
    ],
    starterCode: `use std::num::ParseIntError;

fn parse_sum(a: &str, b: &str) -> Result<i32, ParseIntError> {
    // Parse both inputs using ? and return Ok(x + y)
    
}

fn main() {
    println!("{:?}", parse_sum("14", "28"));
}`,
    solution: `use std::num::ParseIntError;

fn parse_sum(a: &str, b: &str) -> Result<i32, ParseIntError> {
    let x: i32 = a.parse()?;
    let y: i32 = b.parse()?;
    Ok(x + y)
}

fn main() {
    println!("{:?}", parse_sum("14", "28"));
}`,
    expectedOutput: 'Ok(42)',
    hints: [
      'Write `let x: i32 = a.parse()?;` and `let y: i32 = b.parse()?;`.',
      'Finish with `Ok(x + y)` (no semicolon).',
    ],
    rules: [
      {
        id: 'no-unwrap',
        label: 'Avoid `.unwrap()`',
        type: 'notIncludes',
        pattern: '.unwrap()',
        errorCode: 'WARN-PANIC',
        errorMessage: 'Use `?` instead of `.unwrap()` so parse errors propagate cleanly.',
        hint: 'Replace `.unwrap()` with `?`.',
      },
      {
        id: 'uses-qmark',
        label: 'Propagate errors using `.parse()... ?`',
        type: 'regex',
        pattern: '\\.parse[^;]*\\?',
        errorCode: 'E0308',
        errorMessage: 'Expected `?` on `.parse()` calls.',
        hint: 'Write `let x: i32 = a.parse()?;`.',
      },
      {
        id: 'returns-ok-sum',
        label: 'Return `Ok(...)` sum',
        type: 'regex',
        pattern: 'Ok\\s*\\([^)]*\\+[^)]*\\)',
        errorCode: 'E0308',
        errorMessage: 'Expected `Ok(x + y)` as the final expression.',
        hint: 'Finish the function with `Ok(x + y)`.',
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
    id: 'ch-first-word-slice',
    title: 'Zero-Copy First Word Slice',
    category: 'Ownership',
    difficulty: 'Core Concept',
    xpReward: 120,
    estimatedMin: 6,
    description:
      'Write `first_word(text: &str) -> &str` returning a borrowed slice of the first whitespace-separated word without allocating a new `String`.',
    requirements: [
      'Return `&str` borrowed from `text`',
      'Use `text.split_whitespace().next().unwrap_or("")` or slice indexing',
    ],
    starterCode: `fn first_word(text: &str) -> &str {
    // Return the first word slice without allocating a String
    
}

fn main() {
    println!("{}", first_word("fearless concurrency"));
}`,
    solution: `fn first_word(text: &str) -> &str {
    text.split_whitespace().next().unwrap_or("")
}

fn main() {
    println!("{}", first_word("fearless concurrency"));
}`,
    expectedOutput: 'fearless',
    hints: [
      '`text.split_whitespace()` yields an iterator of `&str` slices.',
      'Chain `.next().unwrap_or("")` so empty strings return `""` safely.',
    ],
    rules: [
      {
        id: 'split-or-slice',
        label: 'Extract first word slice cleanly',
        type: 'regex',
        pattern: '(split_whitespace\\(\\)\\.next\\(\\)|&text\\[)',
        errorCode: 'E0308',
        errorMessage: 'Expected `text.split_whitespace().next().unwrap_or("")` or a slice `&text[..]`.',
        hint: 'Write `text.split_whitespace().next().unwrap_or("")`.',
      },
    ],
  },
  {
    id: 'ch-lifetime-longest',
    title: 'Explicit Lifetime on Longest Slice',
    category: 'Ownership',
    difficulty: 'Core Concept',
    xpReward: 145,
    estimatedMin: 8,
    description:
      'Add explicit lifetime annotations `<\'a>` to `longest` so the Rust compiler knows the returned `&\'a str` borrows from either `x` or `y`.',
    requirements: [
      'Annotate `fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str`',
      'Return `x` if `x.len() >= y.len()`, else `y`',
    ],
    starterCode: `// Add lifetime <'a> to fix missing lifetime specifier (E0106)
fn longest(x: &str, y: &str) -> &str {
    if x.len() >= y.len() { x } else { y }
}

fn main() {
    println!("{}", longest("ownership", "rust"));
}`,
    solution: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() >= y.len() { x } else { y }
}

fn main() {
    println!("{}", longest("ownership", "rust"));
}`,
    expectedOutput: 'ownership',
    hints: [
      'Declare `<\'a>` right after the function name: `fn longest<\'a>(...)`.',
      'Attach `&\'a str` to both parameters and the return type.',
    ],
    rules: [
      {
        id: 'lifetime-sig',
        label: 'Annotate `<\'a>` on parameters and return type',
        type: 'regex',
        pattern: "fn\\s+longest\\s*<\\s*'a\\s*>\\s*\\(\\s*x\\s*:\\s*&'a\\s+str\\s*,\\s*y\\s*:\\s*&'a\\s+str\\s*\\)\\s*->\\s*&'a\\s+str",
        errorCode: 'E0106',
        errorMessage: 'missing lifetime specifier — expected named lifetime parameter `\'a`',
        hint: 'Write `fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str`.',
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
    id: 'ch-hashmap-word-count',
    title: 'HashMap Word Frequency Counter',
    category: 'Collections',
    difficulty: 'Intermediate',
    xpReward: 145,
    estimatedMin: 8,
    description:
      'Count word occurrences in a string slice using `HashMap::entry(...).or_insert(0)` in a single pass.',
    requirements: [
      'Iterate over `text.split_whitespace()`',
      'Update each count using `*counts.entry(word).or_insert(0) += 1;`',
    ],
    starterCode: `use std::collections::HashMap;

fn count_words(text: &str) -> HashMap<&str, usize> {
    let mut counts = HashMap::new();
    // Loop over text.split_whitespace() and increment using .entry().or_insert(0)
    
    counts
}

fn main() {
    let map = count_words("rust is fast and rust is safe");
    println!("rust -> {}", map.get("rust").unwrap_or(&0));
}`,
    solution: `use std::collections::HashMap;

fn count_words(text: &str) -> HashMap<&str, usize> {
    let mut counts = HashMap::new();
    for word in text.split_whitespace() {
        *counts.entry(word).or_insert(0) += 1;
    }
    counts
}

fn main() {
    let map = count_words("rust is fast and rust is safe");
    println!("rust -> {}", map.get("rust").unwrap_or(&0));
}`,
    expectedOutput: 'rust -> 2',
    hints: [
      'Write `for word in text.split_whitespace() { ... }`.',
      'Inside the loop, use `*counts.entry(word).or_insert(0) += 1;`.',
    ],
    rules: [
      {
        id: 'split-loop',
        label: 'Iterate over `text.split_whitespace()`',
        type: 'regex',
        pattern: 'for\\s+[a-zA-Z_]+\\s+in\\s+text\\.split_whitespace\\(\\)',
        errorCode: 'E0425',
        errorMessage: 'Expected a `for` loop over `text.split_whitespace()`.',
        hint: 'Add `for word in text.split_whitespace() {`.',
      },
      {
        id: 'entry-inc',
        label: 'Increment with `.entry(...).or_insert(0)`',
        type: 'regex',
        pattern: '\\*counts\\.entry\\([^)]+\\)\\.or_insert\\(\\s*0\\s*\\)\\s*\\+=\\s*1',
        errorCode: 'E0308',
        errorMessage: 'Expected `*counts.entry(word).or_insert(0) += 1;`.',
        hint: 'Dereference the mutable entry reference and add `1`.',
      },
    ],
  },
  {
    id: 'ch-vec-dedup-sort',
    title: 'Sort & Deduplicate a Vector',
    category: 'Collections',
    difficulty: 'Beginner',
    xpReward: 105,
    estimatedMin: 5,
    description:
      'Sort a mutable `Vec<i32>` in ascending order using `.sort()` and remove adjacent duplicates with `.dedup()`.',
    requirements: [
      'Call `nums.sort();` before deduplicating',
      'Call `nums.dedup();` to collapse consecutive duplicates in place',
    ],
    starterCode: `fn unique_sorted(mut nums: Vec<i32>) -> Vec<i32> {
    // Sort nums and remove duplicates in place
    
    nums
}

fn main() {
    println!("{:?}", unique_sorted(vec![3, 1, 2, 3, 1]));
}`,
    solution: `fn unique_sorted(mut nums: Vec<i32>) -> Vec<i32> {
    nums.sort();
    nums.dedup();
    nums
}

fn main() {
    println!("{:?}", unique_sorted(vec![3, 1, 2, 3, 1]));
}`,
    expectedOutput: '[1, 2, 3]',
    hints: [
      '`Vec::dedup()` only removes consecutive duplicates, so `.sort()` must come first.',
      'Add `nums.sort();` followed by `nums.dedup();`.',
    ],
    rules: [
      {
        id: 'sort-before-dedup',
        label: 'Call `nums.sort()` before `nums.dedup()`',
        type: 'regex',
        pattern: 'nums\\.sort(?:_unstable)?\\(\\)\\s*;[\\s\\S]*nums\\.dedup\\(\\)\\s*;',
        errorCode: 'LOGIC-01',
        errorMessage: 'Call `nums.sort();` before `nums.dedup();` so all duplicates become adjacent.',
        hint: 'Write `nums.sort();` on one line and `nums.dedup();` right below it.',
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
  {
    id: 'ch-generic-max',
    title: 'Generic Max Pair Function',
    category: 'Traits & Generics',
    difficulty: 'Core Concept',
    xpReward: 145,
    estimatedMin: 7,
    description:
      'Write a generic function `max_of<T: PartialOrd>(a: T, b: T) -> T` that works for integers, floats, and strings alike.',
    requirements: [
      'Constrain `<T: PartialOrd>` so values can be compared with `>=` or `>`',
      'Return `if a >= b { a } else { b }`',
    ],
    starterCode: `// Add the PartialOrd trait bound on T and return the larger value
fn max_of<T>(a: T, b: T) -> T {
    if a >= b { a } else { b }
}

fn main() {
    println!("{} and {}", max_of(12, 42), max_of("alpha", "rust"));
}`,
    solution: `fn max_of<T: PartialOrd>(a: T, b: T) -> T {
    if a >= b { a } else { b }
}

fn main() {
    println!("{} and {}", max_of(12, 42), max_of("alpha", "rust"));
}`,
    expectedOutput: '42 and rust',
    hints: [
      'Without a trait bound, Rust refuses to apply `>=` to an arbitrary `T`.',
      'Update `<T>` to `<T: PartialOrd>` (or add `where T: PartialOrd`).',
    ],
    rules: [
      {
        id: 'partial-ord',
        label: 'Constrain `T` with `PartialOrd` (or `Ord`)',
        type: 'regex',
        pattern: '(T\\s*:\\s*(PartialOrd|Ord)|where\\s+T\\s*:\\s*(PartialOrd|Ord))',
        errorCode: 'E0369',
        errorMessage: 'binary operation `>=` cannot be applied to type `T`',
        hint: 'Add `: PartialOrd` inside `<T: PartialOrd>`.',
      },
    ],
  },
  {
    id: 'ch-custom-display-trait',
    title: 'Implement fmt::Display for a Struct',
    category: 'Traits & Generics',
    difficulty: 'Core Concept',
    xpReward: 150,
    estimatedMin: 8,
    description:
      'Implement `std::fmt::Display` for `SemVer` so `println!("{}", v)` formats as `"1.84.0"` cleanly.',
    requirements: [
      'Write `impl fmt::Display for SemVer`',
      'Use `write!(f, "{}.{}.{}", self.major, self.minor, self.patch)`',
    ],
    starterCode: `use std::fmt;

struct SemVer {
    major: u16,
    minor: u16,
    patch: u16,
}

// Implement fmt::Display for SemVer below


fn main() {
    let v = SemVer { major: 1, minor: 84, patch: 0 };
    println!("{}", v);
}`,
    solution: `use std::fmt;

struct SemVer {
    major: u16,
    minor: u16,
    patch: u16,
}

impl fmt::Display for SemVer {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}.{}.{}", self.major, self.minor, self.patch)
    }
}

fn main() {
    let v = SemVer { major: 1, minor: 84, patch: 0 };
    println!("{}", v);
}`,
    expectedOutput: '1.84.0',
    hints: [
      'Write `impl fmt::Display for SemVer { fn fmt(&self, f: &mut fmt::Formatter<\'_>) -> fmt::Result { ... } }`.',
      'Use the `write!` macro without a trailing semicolon so it returns `fmt::Result`.',
    ],
    rules: [
      {
        id: 'impl-display',
        label: 'Implement `fmt::Display for SemVer`',
        type: 'regex',
        pattern: 'impl\\s+(fmt::)?Display\\s+for\\s+SemVer',
        errorCode: 'E0277',
        errorMessage: '`SemVer` doesn’t implement `std::fmt::Display`',
        hint: 'Add `impl fmt::Display for SemVer { ... }`.',
      },
      {
        id: 'write-macro',
        label: 'Format fields using `write!(f, ...)`',
        type: 'regex',
        pattern: 'write!\\s*\\(\\s*f\\s*,[\\s\\S]*self\\.major[\\s\\S]*self\\.minor[\\s\\S]*self\\.patch',
        errorCode: 'E0308',
        errorMessage: 'Expected `write!(f, "{}.{}.{}", self.major, self.minor, self.patch)`.',
        hint: 'Return `write!(f, "{}.{}.{}", self.major, self.minor, self.patch)` from `fmt`.',
      },
    ],
  },
];
