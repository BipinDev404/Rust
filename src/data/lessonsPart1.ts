import type { RustModule } from '../types/rust';

export const RUST_MODULES_PART_1: RustModule[] = [
  {
    id: 'mod-hello',
    number: '01',
    title: 'Hello, World & First Steps',
    subtitle: 'Write your first Rust program, understand macros, format output, comment cleanly, and master Cargo basics.',
    difficulty: 'Beginner',
    estimatedMinutes: 30,
    lessons: [
      {
        id: 'l-hello-1',
        moduleId: 'mod-hello',
        order: 1,
        title: 'Your First Program: Hello, World!',
        summary: 'Learn how every Rust executable begins inside `fn main()` and prints text with `println!`.',
        durationMin: 6,
        xpReward: 60,
        rustFact: 'Rust was started as a personal project by Graydon Hoare in 2006 and named after a family of remarkably resilient fungi.',
        quickQuiz: {
          question: 'Which function runs automatically when you start a Rust program?',
          options: ['fn start()', 'fn main()', 'fn init()', 'fn entry()'],
          correctIndex: 1,
          explanation: 'Every Rust binary begins execution inside `fn main()`.',
        },
        sections: [
          {
            heading: 'Where Every Rust Program Starts',
            body: 'Every executable Rust program starts running inside `fn main()`. The `fn` keyword introduces a function, `()` holds inputs (empty here), and `{}` wraps the statements that run.',
            code: `fn main() {
    println!("Hello, world!");
}`,
            codeCaption: 'The classic Hello, World program in Rust',
          },
        ],
        exercise: {
          prompt: 'Inside `fn main()`, use `println!` to print `"Hello, world!"` and end the line with a semicolon `;`.',
          starterCode: `fn main() {
    // Print "Hello, world!" below
    
}`,
          solution: `fn main() {
    println!("Hello, world!");
}`,
          expectedOutput: 'Hello, world!',
          xpReward: 40,
          rules: [
            {
              id: 'has-main',
              label: 'Define `fn main()` entry point',
              type: 'regex',
              pattern: 'fn\\s+main\\s*\\(\\s*\\)',
              errorCode: 'E0601',
              errorMessage: '`main` function not found in crate',
              hint: 'Keep `fn main() { ... }` as your entry function.',
            },
            {
              id: 'println-hello',
              label: 'Print `"Hello, world!"` using `println!`',
              type: 'regex',
              pattern: 'println!\\s*\\(\\s*"Hello,\\s*world!"\\s*\\)\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected `println!("Hello, world!");` inside `main`.',
              hint: 'Write `println!("Hello, world!");` including the `!` and `;`.',
            },
          ],
        },
      },
      {
        id: 'l-hello-2',
        moduleId: 'mod-hello',
        order: 2,
        title: 'Macros (`!`) & Semicolons',
        summary: 'Discover why `println!` ends with `!`, how `print!` differs, and when Rust expects semicolons.',
        durationMin: 6,
        xpReward: 60,
        rustFact: 'Rust macros are checked at compile time—so passing the wrong number of `{}` placeholders to `println!` is caught before your program ever runs!',
        quickQuiz: {
          question: 'What does the exclamation mark `!` at the end of `println!` tell you?',
          options: [
            'The line can panic at runtime',
            'You are invoking a Rust macro, not a normal function',
            'The output prints in bold text',
            'The semicolon is optional',
          ],
          correctIndex: 1,
          explanation: 'In Rust, `!` always signals a macro invocation such as `println!`, `format!`, or `vec!`.',
        },
        sections: [
          {
            heading: '`print!` vs `println!`',
            body: '`println!` prints text followed by a newline, whereas `print!` stays on the same line. Statements inside blocks end with `;` so Rust knows where one action finishes.',
            code: `fn main() {
    print!("Rust ");
    println!("rocks!");
}`,
          },
        ],
        exercise: {
          prompt: 'Use `print!("Hello, ");` on one line and `println!("Rust!");` on the next line.',
          starterCode: `fn main() {
    // Use print! and println! below
    
}`,
          solution: `fn main() {
    print!("Hello, ");
    println!("Rust!");
}`,
          expectedOutput: 'Hello, Rust!',
          xpReward: 40,
          rules: [
            {
              id: 'uses-print',
              label: 'Use `print!` macro without newline',
              type: 'regex',
              pattern: 'print!\\s*\\(\\s*"[^"]+"\\s*\\)\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected a `print!("...");` statement.',
              hint: 'Add `print!("Hello, ");` before `println!`.',
            },
            {
              id: 'uses-println',
              label: 'Finish the line with `println!`',
              type: 'regex',
              pattern: 'println!\\s*\\(\\s*"[^"]+"\\s*\\)\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected a `println!("...");` statement.',
              hint: 'Add `println!("Rust!");` on the next line.',
            },
          ],
        },
      },
      {
        id: 'l-hello-3',
        moduleId: 'mod-hello',
        order: 3,
        title: 'Formatting Output with `{}` & `{:?}`',
        summary: 'Insert variables cleanly into strings with `{}` and inspect compound values with `{:?}`.',
        durationMin: 6,
        xpReward: 65,
        rustFact: 'Rust’s unofficial mascot is Ferris the crab—a playful nod to the word "ferrous" (iron/rust) and the community name "Rustaceans".',
        quickQuiz: {
          question: 'Which placeholder prints a developer debug view of a tuple or array?',
          options: ['%v', '{:?}', '${}', '#[]'],
          correctIndex: 1,
          explanation: '`{:?}` formats any type that implements the `Debug` trait, including tuples, arrays, and vectors.',
        },
        sections: [
          {
            heading: 'Placeholders Keep Strings Clean',
            body: 'Put `{}` inside a string literal and pass values after the comma, or place the variable directly inside `{name}`. For tuples and lists, use `{:?}`.',
            code: `fn main() {
    let lang = "Rust";
    let coords = (3, 7);
    println!("Hello, {}!", lang);
    println!("Point: {:?}", coords);
}`,
          },
        ],
        exercise: {
          prompt: 'Print `"Hello, Ferris!"` using `println!` with `{}` (or `{name}`) and the `name` variable.',
          starterCode: `fn main() {
    let name = "Ferris";
    // Print "Hello, Ferris!" using formatting
    
}`,
          solution: `fn main() {
    let name = "Ferris";
    println!("Hello, {}!", name);
}`,
          expectedOutput: 'Hello, Ferris!',
          xpReward: 45,
          rules: [
            {
              id: 'name-var',
              label: 'Keep `let name = "Ferris";`',
              type: 'regex',
              pattern: 'let\\s+name\\s*=\\s*"Ferris"\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected `let name = "Ferris";`.',
              hint: 'Keep `let name = "Ferris";` intact.',
            },
            {
              id: 'format-greeting',
              label: 'Format greeting with `{}` or `{name}`',
              type: 'regex',
              pattern: 'println!\\s*\\(\\s*"Hello,\\s*(\\{\\}|\\{name\\})!"(\\s*,\\s*name)?\\s*\\)\\s*;',
              errorCode: 'E0277',
              errorMessage: 'Expected `println!("Hello, {}!", name);`',
              hint: 'Write `println!("Hello, {}!", name);`.',
            },
          ],
        },
      },
      {
        id: 'l-hello-4',
        moduleId: 'mod-hello',
        order: 4,
        title: 'Comments & Doc Comments (`///`)',
        summary: 'Explain intent with `//` comments and generate real HTML docs automatically with `///`.',
        durationMin: 6,
        xpReward: 65,
        rustFact: 'Code examples written inside Rust `///` doc comments are automatically compiled and tested whenever you run `cargo test`!',
        quickQuiz: {
          question: 'Which comment syntax generates official Rust documentation via `cargo doc`?',
          options: ['//', '/*', '///', '--'],
          correctIndex: 2,
          explanation: 'Triple-slash `///` doc comments support Markdown and turn into searchable HTML documentation with `cargo doc`.',
        },
        sections: [
          {
            heading: 'Regular vs Documentation Comments',
            body: 'Use `//` for quick notes inside functions and `///` right above functions or structs to document how others should use them.',
            code: `/// Prints a welcome banner for beginners.
fn welcome() {
    // Regular note ignored by compiler
    println!("Welcome to Rust!");
}`,
          },
        ],
        exercise: {
          prompt: 'Declare `let year = 2026;` and print `"Year: 2026"` with `println!("Year: {}", year);`.',
          starterCode: `fn main() {
    // Declare year and print "Year: 2026"
    
}`,
          solution: `fn main() {
    let year = 2026;
    println!("Year: {}", year);
}`,
          expectedOutput: 'Year: 2026',
          xpReward: 45,
          rules: [
            {
              id: 'year-let',
              label: 'Declare `let year = 2026;`',
              type: 'regex',
              pattern: 'let\\s+year\\s*=\\s*2026\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected `let year = 2026;`.',
              hint: 'Add `let year = 2026;` inside `main`.',
            },
            {
              id: 'print-year',
              label: 'Print `year` using `println!`',
              type: 'regex',
              pattern: 'println!\\s*\\(\\s*"Year:\\s*(\\{\\}|\\{year\\})"(\\s*,\\s*year)?\\s*\\)\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected `println!("Year: {}", year);`.',
              hint: 'Use `println!("Year: {}", year);`.',
            },
          ],
        },
      },
      {
        id: 'l-hello-5',
        moduleId: 'mod-hello',
        order: 5,
        title: 'Cargo Basics & Clean Expressions',
        summary: 'Learn `cargo new`, `cargo check`, and `cargo run`, and print simple math expressions.',
        durationMin: 6,
        xpReward: 70,
        rustFact: '`cargo check` verifies your code for compiler and borrow-checker errors without generating a final executable—making it much faster than a full build during development.',
        quickQuiz: {
          question: 'Which Cargo command checks for errors quickly without producing a binary?',
          options: ['cargo run', 'cargo check', 'cargo release', 'cargo init'],
          correctIndex: 1,
          explanation: '`cargo check` skips code generation so you get near-instant compiler feedback.',
        },
        sections: [
          {
            heading: 'Your Everyday Cargo Workflow',
            body: 'In real Rust projects, `Cargo.toml` lists your package name and dependencies, while `src/main.rs` holds your code. Run `cargo check` often and `cargo run` to execute.',
            code: `fn main() {
    let lessons = 5;
    println!("Unit 1 has {} lessons ({} + 0)", lessons, 2 + 3);
}`,
          },
        ],
        exercise: {
          prompt: 'Compute `let total = 10 + 15;` and print it using `println!("Total: {}", total);`.',
          starterCode: `fn main() {
    // Compute 10 + 15 into total and print it
    
}`,
          solution: `fn main() {
    let total = 10 + 15;
    println!("Total: {}", total);
}`,
          expectedOutput: 'Total: 25',
          xpReward: 45,
          rules: [
            {
              id: 'sum-total',
              label: 'Bind `let total = 10 + 15;`',
              type: 'regex',
              pattern: 'let\\s+total\\s*=\\s*(10\\s*\\+\\s*15|15\\s*\\+\\s*10)\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected `let total = 10 + 15;`.',
              hint: 'Write `let total = 10 + 15;` on line 2.',
            },
            {
              id: 'print-total',
              label: 'Print `total` with `println!`',
              type: 'includes',
              pattern: 'println!',
              errorCode: 'E0425',
              errorMessage: 'Expected `println!` printing `total`.',
              hint: 'Add `println!("Total: {}", total);`.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-vars',
    number: '02',
    title: 'Variables, Mutability & Types',
    subtitle: 'Immutability by default, mut, constants, shadowing, scalar types, tuples, and fixed-size arrays.',
    difficulty: 'Beginner',
    estimatedMinutes: 35,
    lessons: [
      {
        id: 'l-vars-1',
        moduleId: 'mod-vars',
        order: 1,
        title: 'Immutable Bindings with `let`',
        summary: 'Understand why Rust variables stay locked unless you explicitly ask for mutation.',
        durationMin: 7,
        xpReward: 75,
        rustFact: 'Making variables immutable by default was inspired by functional languages like OCaml and Haskell—it makes tracking state changes effortless in large codebases.',
        quickQuiz: {
          question: 'What happens if you reassign `x = 10;` after declaring `let x = 5;`?',
          options: [
            'Rust updates `x` to 10',
            'Compile error E0384: cannot assign twice to immutable variable',
            'Runtime exception',
            'Rust prints a warning only',
          ],
          correctIndex: 1,
          explanation: 'Rust refuses to compile reassignment to an immutable `let` binding unless `mut` is specified.',
        },
        sections: [
          {
            heading: 'Safety Through Immutability',
            body: 'When you write `let max_users = 128;`, that binding cannot be changed later in the same scope. Readers never have to guess whether another line secretly altered it.',
            code: `fn main() {
    let max_users: u32 = 128;
    println!("Max users: {}", max_users);
}`,
          },
        ],
        exercise: {
          prompt: 'Declare an immutable binding `let limit: u32 = 100;` and print `"Limit: 100"`.',
          starterCode: `fn main() {
    // Declare immutable u32 variable limit = 100 and print it
    
}`,
          solution: `fn main() {
    let limit: u32 = 100;
    println!("Limit: {}", limit);
}`,
          expectedOutput: 'Limit: 100',
          xpReward: 45,
          rules: [
            {
              id: 'let-limit',
              label: 'Declare immutable `let limit: u32 = 100;`',
              type: 'regex',
              pattern: 'let\\s+limit\\s*:\\s*u32\\s*=\\s*100\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected `let limit: u32 = 100;`.',
              hint: 'Annotate the type with `: u32` and assign `100`.',
            },
            {
              id: 'no-mut',
              label: 'Keep `limit` immutable (no `mut`)',
              type: 'notIncludes',
              pattern: 'let mut limit',
              errorCode: 'WARN-MUT',
              errorMessage: '`limit` does not need `mut` because it never changes.',
              hint: 'Use `let limit: u32 = 100;` without `mut`.',
            },
          ],
        },
      },
      {
        id: 'l-vars-2',
        moduleId: 'mod-vars',
        order: 2,
        title: 'Explicit Mutation with `let mut`',
        summary: 'Add `mut` when a variable genuinely needs to change over time.',
        durationMin: 7,
        xpReward: 80,
        rustFact: 'If you mark a variable `let mut` and never actually modify it, the Rust compiler politely warns you to remove `mut` so your code stays crystal clear.',
        quickQuiz: {
          question: 'Which declaration lets you increment `score` later?',
          options: ['var score = 0;', 'let mut score = 0;', 'mut score = 0;', 'let score: mut = 0;'],
          correctIndex: 1,
          explanation: 'Place `mut` immediately after `let`: `let mut score = 0;`.',
        },
        sections: [
          {
            heading: 'Opting Into Mutation',
            body: 'Add `mut` right after `let` to allow updates like `score += 5;`.',
            code: `fn main() {
    let mut retries = 0;
    retries += 1;
    println!("Attempt: {}", retries);
}`,
          },
        ],
        exercise: {
          prompt: 'Fix `score` to be mutable (`let mut score = 10;`), add `5`, and print it.',
          starterCode: `fn main() {
    // Fix the binding so score can be updated
    let score = 10;
    score += 5;
    println!("Score: {}", score);
}`,
          solution: `fn main() {
    let mut score = 10;
    score += 5;
    println!("Score: {}", score);
}`,
          expectedOutput: 'Score: 15',
          xpReward: 50,
          rules: [
            {
              id: 'mut-score',
              label: 'Declare mutable binding `let mut score`',
              type: 'regex',
              pattern: 'let\\s+mut\\s+score\\s*(=|:)',
              errorCode: 'E0384',
              errorMessage: 'cannot assign twice to immutable variable `score`',
              hint: 'Add `mut` right after `let`.',
            },
            {
              id: 'update-score',
              label: 'Increment `score` by 5',
              type: 'regex',
              pattern: 'score\\s*(\\+=\\s*5|=\\s*score\\s*\\+\\s*5)',
              errorCode: 'E0277',
              errorMessage: '`score` was not incremented by 5.',
              hint: 'Keep `score += 5;`.',
            },
          ],
        },
      },
      {
        id: 'l-vars-3',
        moduleId: 'mod-vars',
        order: 3,
        title: 'Constants (`const`) & Shadowing',
        summary: 'Use `const` for fixed compile-time values and `let` shadowing to transform a value’s type cleanly.',
        durationMin: 7,
        xpReward: 85,
        rustFact: 'Unlike `let`, a `const` in Rust is always immutable, MUST include an explicit type annotation, and can live at global scope outside any function.',
        quickQuiz: {
          question: 'What can shadowing (`let x = ...; let x = ...;`) do that `let mut x` cannot?',
          options: [
            'Shadowing can change the variable’s type',
            'Shadowing runs on the GPU',
            'Shadowing skips type checking',
            'Shadowing allows uninitialized memory',
          ],
          correctIndex: 0,
          explanation: 'Shadowing creates a brand-new binding, so changing `raw` from `&str` to `usize` works cleanly.',
        },
        sections: [
          {
            heading: 'Shadowing Across Types',
            body: 'Re-declaring `let` with the same name lets you transform data step by step without inventing awkward names like `raw_str` and `raw_len`.',
            code: `const MAX_RETRIES: u32 = 3;

fn main() {
    let input = "rust";
    let input = input.len();
    println!("Length {} (max retries {})", input, MAX_RETRIES);
}`,
          },
        ],
        exercise: {
          prompt: 'Shadow `raw` from `"rust"` into its length using `let raw = raw.len();` and print it.',
          starterCode: `fn main() {
    let raw = "rust";
    // Shadow raw with its length below
    
    println!("Bytes: {}", raw);
}`,
          solution: `fn main() {
    let raw = "rust";
    let raw = raw.len();
    println!("Bytes: {}", raw);
}`,
          expectedOutput: 'Bytes: 4',
          xpReward: 50,
          rules: [
            {
              id: 'shadow-let',
              label: 'Shadow `raw` with `let raw = raw.len();`',
              type: 'regex',
              pattern: 'let\\s+raw\\s*(:\\s*usize)?\\s*=\\s*raw\\.len\\(\\)\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected shadowing binding `let raw = raw.len();`',
              hint: 'Write `let raw = raw.len();`.',
            },
            {
              id: 'no-mut',
              label: 'Do not use `mut` when changing type',
              type: 'notIncludes',
              pattern: 'let mut raw',
              errorCode: 'E0308',
              errorMessage: 'Cannot mutate `&str` into `usize`; use `let` shadowing.',
              hint: 'Remove `mut` and use `let raw = raw.len();`.',
            },
          ],
        },
      },
      {
        id: 'l-vars-4',
        moduleId: 'mod-vars',
        order: 4,
        title: 'Numbers, Booleans & Characters',
        summary: 'Choose clear scalar types: signed `i32`, unsigned `u32`/`usize`, floats `f64`, `bool`, and 4-byte `char`.',
        durationMin: 7,
        xpReward: 85,
        rustFact: 'A Rust `char` is always 4 bytes (UTF-32 Unicode Scalar Value), so a single `char` can hold accented letters, Chinese characters, or even emoji!',
        quickQuiz: {
          question: 'Which quotes are used for a single `char` literal in Rust?',
          options: ['Double quotes "A"', 'Single quotes \'A\'', 'Backticks `A`', 'Brackets [A]'],
          correctIndex: 1,
          explanation: 'Single quotes (`\'A\'`) create a `char`; double quotes (`"A"`) create a `&str` string slice.',
        },
        sections: [
          {
            heading: 'Clean Scalar Literals',
            body: 'You can even add underscores inside large numbers (`1_000_000`) to make them super easy to read—Rust ignores the underscores.',
            code: `let price: f64 = 19.99;
let users: u32 = 1_000;
let online: bool = true;
let icon: char = 'R';`,
          },
        ],
        exercise: {
          prompt: 'Declare `let pi: f64 = 3.14;` and `let active: bool = true;`, then print both.',
          starterCode: `fn main() {
    // Declare pi (f64) and active (bool) below
    
    println!("{} {}", pi, active);
}`,
          solution: `fn main() {
    let pi: f64 = 3.14;
    let active: bool = true;
    println!("{} {}", pi, active);
}`,
          expectedOutput: '3.14 true',
          xpReward: 50,
          rules: [
            {
              id: 'pi-f64',
              label: 'Declare `let pi: f64 = 3.14;`',
              type: 'regex',
              pattern: 'let\\s+pi\\s*:\\s*f64\\s*=\\s*3\\.14\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected `let pi: f64 = 3.14;`.',
              hint: 'Add `let pi: f64 = 3.14;`.',
            },
            {
              id: 'active-bool',
              label: 'Declare `let active: bool = true;`',
              type: 'regex',
              pattern: 'let\\s+active\\s*:\\s*bool\\s*=\\s*true\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected `let active: bool = true;`.',
              hint: 'Add `let active: bool = true;`.',
            },
          ],
        },
      },
      {
        id: 'l-vars-5',
        moduleId: 'mod-vars',
        order: 5,
        title: 'Tuples & Fixed-Size Arrays',
        summary: 'Group mixed types in tuples `(a, b)` and fixed-length lists of one type in arrays `[T; N]`.',
        durationMin: 7,
        xpReward: 90,
        rustFact: 'Rust checks array bounds at runtime so out-of-bounds reads panic cleanly instead of silently reading random memory like C.',
        quickQuiz: {
          question: 'How do you access the second item of `let point = (10, 25);`?',
          options: ['point[1]', 'point.1', 'point(1)', 'point.second'],
          correctIndex: 1,
          explanation: 'Tuple fields use dot-index syntax starting from 0: `point.0` is `10` and `point.1` is `25`.',
        },
        sections: [
          {
            heading: 'Destructuring Tuples & Indexing Arrays',
            body: 'Tuples hold mixed types and support clean destructuring (`let (x, y) = point;`). Arrays hold one type with a fixed size known at compile time (`[i32; 3]`).',
            code: `let point: (i32, i32) = (4, 9);
let (x, y) = point;
let primes: [i32; 3] = [2, 3, 5];
println!("x={}, y={}, first prime={}", x, y, primes[0]);`,
          },
        ],
        exercise: {
          prompt: 'Create an array `let nums = [10, 20, 30];` and print `nums[1]` using `println!`.',
          starterCode: `fn main() {
    // Create array nums = [10, 20, 30] and print nums[1]
    
}`,
          solution: `fn main() {
    let nums = [10, 20, 30];
    println!("{}", nums[1]);
}`,
          expectedOutput: '20',
          xpReward: 55,
          rules: [
            {
              id: 'array-def',
              label: 'Declare array `nums` with `[10, 20, 30]`',
              type: 'regex',
              pattern: 'let\\s+nums(\\s*:\\s*\\[i32\\s*;\\s*3\\])?\\s*=\\s*\\[\\s*10\\s*,\\s*20\\s*,\\s*30\\s*\\]\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected `let nums = [10, 20, 30];`.',
              hint: 'Define `let nums = [10, 20, 30];`.',
            },
            {
              id: 'index-one',
              label: 'Index second element with `nums[1]`',
              type: 'includes',
              pattern: 'nums[1]',
              errorCode: 'E0425',
              errorMessage: 'Expected `nums[1]` inside `println!`.',
              hint: 'Print the second element with `println!("{}", nums[1]);`.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-flow',
    number: '03',
    title: 'Functions & Control Flow',
    subtitle: 'Typed functions, expression returns, if/else expressions, loop/while, and safe for ranges.',
    difficulty: 'Beginner',
    estimatedMinutes: 35,
    lessons: [
      {
        id: 'l-flow-1',
        moduleId: 'mod-flow',
        order: 1,
        title: 'Defining Functions & Parameters',
        summary: 'Break programs into clean reusable functions with explicit parameter types.',
        durationMin: 7,
        xpReward: 85,
        rustFact: 'Rust uses `snake_case` by convention for all function and variable names (e.g., `calculate_tax`) and will gently nudge you if you use camelCase.',
        quickQuiz: {
          question: 'Are parameter type annotations optional in Rust function definitions?',
          options: [
            'Yes, Rust infers parameter types',
            'No, every function parameter must declare its type',
            'Only for string parameters',
            'Only for `main`',
          ],
          correctIndex: 1,
          explanation: 'Explicit parameter types keep function signatures crystal clear and let the compiler catch call-site mistakes locally.',
        },
        sections: [
          {
            heading: 'Calling Helper Functions',
            body: 'In Rust, you can define helper functions before or after `fn main()`—order in the file does not matter.',
            code: `fn greet_user(name: &str) {
    println!("Hi, {}!", name);
}

fn main() {
    greet_user("Sam");
}`,
          },
        ],
        exercise: {
          prompt: 'Define `fn show_num(n: i32)` that prints `n` and call `show_num(7);` inside `main`.',
          starterCode: `// Define fn show_num(n: i32) below

fn main() {
    show_num(7);
}`,
          solution: `fn show_num(n: i32) {
    println!("{}", n);
}

fn main() {
    show_num(7);
}`,
          expectedOutput: '7',
          xpReward: 50,
          rules: [
            {
              id: 'fn-show-num',
              label: 'Define `fn show_num(n: i32)`',
              type: 'regex',
              pattern: 'fn\\s+show_num\\s*\\(\\s*n\\s*:\\s*i32\\s*\\)',
              errorCode: 'E0425',
              errorMessage: 'cannot find function `show_num` in this scope',
              hint: 'Write `fn show_num(n: i32) { println!("{}", n); }`.',
            },
            {
              id: 'prints-n',
              label: 'Print `n` using `println!`',
              type: 'includes',
              pattern: 'println!',
              errorCode: 'E0425',
              errorMessage: 'Print `n` inside `show_num`.',
              hint: 'Add `println!("{}", n);` inside `show_num`.',
            },
          ],
        },
      },
      {
        id: 'l-flow-2',
        moduleId: 'mod-flow',
        order: 2,
        title: 'Expressions & Return Values',
        summary: 'Learn why omitting the trailing semicolon returns the final expression automatically.',
        durationMin: 7,
        xpReward: 95,
        rustFact: 'Almost everything in Rust is an expression that produces a value—including `{ }` blocks, `if`, `match`, and even `loop`!',
        quickQuiz: {
          question: 'What does a block ending with a semicolon (`x * 2;`) evaluate to?',
          options: ['The integer `x * 2`', 'The unit type `()` (empty tuple)', '`None`', '`0`'],
          correctIndex: 1,
          explanation: 'Adding a semicolon turns an expression into a statement that yields unit `()`.',
        },
        sections: [
          {
            heading: 'Arrow Return Syntax (`->`)',
            body: 'Declare the return type after `->`. Leave off the semicolon on the final expression to return it cleanly.',
            code: `fn square(n: i32) -> i32 {
    n * n
}`,
          },
        ],
        exercise: {
          prompt: 'Fix `double(x: i32) -> i32` so it returns `x * 2` without a trailing semicolon.',
          starterCode: `fn double(x: i32) -> i32 {
    // Return x * 2 without a semicolon
    x * 2;
}

fn main() {
    println!("{}", double(21));
}`,
          solution: `fn double(x: i32) -> i32 {
    x * 2
}

fn main() {
    println!("{}", double(21));
}`,
          expectedOutput: '42',
          xpReward: 60,
          rules: [
            {
              id: 'fn-sig',
              label: 'Keep `fn double(x: i32) -> i32`',
              type: 'regex',
              pattern: 'fn\\s+double\\s*\\(\\s*x\\s*:\\s*i32\\s*\\)\\s*->\\s*i32',
              errorCode: 'E0308',
              errorMessage: 'Expected `fn double(x: i32) -> i32`.',
              hint: 'Keep the signature unchanged.',
            },
            {
              id: 'no-semi',
              label: 'Return `x * 2` with no semicolon',
              type: 'regex',
              pattern: '(x\\s*\\*\\s*2|2\\s*\\*\\s*x)\\s*\\n?\\s*\\}',
              errorCode: 'E0308',
              errorMessage: 'mismatched types: expected `i32`, found `()` — consider removing this semicolon',
              hint: 'Delete the `;` after `x * 2`.',
            },
          ],
        },
      },
      {
        id: 'l-flow-3',
        moduleId: 'mod-flow',
        order: 3,
        title: 'Branching with `if` & `else if`',
        summary: 'Make decisions with strict boolean conditions and bind `if` results directly to variables.',
        durationMin: 7,
        xpReward: 90,
        rustFact: 'Unlike JavaScript or Python, Rust forbids `if count { ... }`—conditions MUST be a true `bool` expression like `if count > 0`.',
        quickQuiz: {
          question: 'When assigning `let label = if ok { "yes" } else { "no" };`, what must be true?',
          options: [
            'Both branches must evaluate to the same type',
            'You must wrap `ok` in parentheses',
            'The `else` branch is optional',
            'It only works with integers',
          ],
          correctIndex: 0,
          explanation: 'Because `label` has one single static type, both `if` and `else` arms must produce the same type.',
        },
        sections: [
          {
            heading: 'Clean Conditional Expressions',
            body: 'Skip parentheses around conditions and assign directly from `if / else` when choosing between two values.',
            code: `let temp = 28;
let status = if temp > 25 { "Warm" } else { "Cool" };
println!("{}", status);`,
          },
        ],
        exercise: {
          prompt: 'Assign `label` using an `if / else` expression: `"Pass"` if `score >= 60`, otherwise `"Retry"`.',
          starterCode: `fn main() {
    let score = 85;
    // Use if/else expression to bind label to "Pass" or "Retry"
    let label = ;
    println!("{}", label);
}`,
          solution: `fn main() {
    let score = 85;
    let label = if score >= 60 { "Pass" } else { "Retry" };
    println!("{}", label);
}`,
          expectedOutput: 'Pass',
          xpReward: 55,
          rules: [
            {
              id: 'if-expr',
              label: 'Use `if score >= 60 { "Pass" } else { "Retry" }`',
              type: 'regex',
              pattern: 'let\\s+label\\s*=\\s*if\\s+score\\s*>=\\s*60\\s*\\{\\s*"Pass"\\s*\\}\\s*else\\s*\\{\\s*"Retry"\\s*\\}\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected `let label = if score >= 60 { "Pass" } else { "Retry" };`',
              hint: 'Write `let label = if score >= 60 { "Pass" } else { "Retry" };`.',
            },
          ],
        },
      },
      {
        id: 'l-flow-4',
        moduleId: 'mod-flow',
        order: 4,
        title: 'Loops: `loop` with `break` & `while`',
        summary: 'Repeat actions until a condition is met and even return values directly from `loop`.',
        durationMin: 7,
        xpReward: 95,
        rustFact: 'You can attach labels like `\'outer: loop { ... break \'outer; }` to break cleanly out of nested loops without boolean flags!',
        quickQuiz: {
          question: 'How do you return a value out of a `loop { ... }` expression?',
          options: ['return value;', 'break value;', 'yield value;', 'exit value;'],
          correctIndex: 1,
          explanation: '`break expr;` stops the `loop` and evaluates the entire `loop` expression to `expr`.',
        },
        sections: [
          {
            heading: 'Returning a Value from `loop`',
            body: '`while` repeats while a condition stays `true`. `loop` repeats forever until `break`, and `break value;` lets a `loop` evaluate to a result.',
            code: `let mut n = 0;
let result = loop {
    n += 1;
    if n == 5 {
        break n * 10;
    }
};
println!("Result: {}", result);`,
          },
        ],
        exercise: {
          prompt: 'Complete the `while count < 3` loop to increment `count += 1;` and print `"Done: 3"`.',
          starterCode: `fn main() {
    let mut count = 0;
    // Loop while count < 3 and increment count
    
    println!("Done: {}", count);
}`,
          solution: `fn main() {
    let mut count = 0;
    while count < 3 {
        count += 1;
    }
    println!("Done: {}", count);
}`,
          expectedOutput: 'Done: 3',
          xpReward: 55,
          rules: [
            {
              id: 'while-cond',
              label: 'Use `while count < 3` loop',
              type: 'regex',
              pattern: 'while\\s+count\\s*<\\s*3\\s*\\{',
              errorCode: 'E0308',
              errorMessage: 'Expected `while count < 3 { ... }`.',
              hint: 'Write `while count < 3 { count += 1; }`.',
            },
            {
              id: 'inc-count',
              label: 'Increment `count` inside the loop',
              type: 'regex',
              pattern: 'count\\s*(\\+=\\s*1|=\\s*count\\s*\\+\\s*1)',
              errorCode: 'E0384',
              errorMessage: 'Increment `count` inside the `while` loop to avoid an infinite loop.',
              hint: 'Add `count += 1;` inside the braces.',
            },
          ],
        },
      },
      {
        id: 'l-flow-5',
        moduleId: 'mod-flow',
        order: 5,
        title: 'Safe `for` Loops & Ranges',
        summary: 'Iterate over collections and numeric ranges (`1..5` vs `1..=5`) with zero off-by-one bugs.',
        durationMin: 7,
        xpReward: 95,
        rustFact: 'Rust programmers almost always prefer `for` over `while` for iterating arrays because the compiler eliminates redundant bounds checks!',
        quickQuiz: {
          question: 'Which numbers does `1..=4` produce in a `for` loop?',
          options: ['1, 2, 3', '0, 1, 2, 3', '1, 2, 3, 4', '1, 2, 3, 4, 5'],
          correctIndex: 2,
          explanation: '`..=` is an inclusive range, so `1..=4` includes both `1` and `4`.',
        },
        sections: [
          {
            heading: 'Half-Open (`..`) vs Inclusive (`..=`)',
            body: '`1..5` stops before `5`, while `1..=5` includes `5`. Add `.rev()` to count backward!',
            code: `let mut sum = 0;
for n in 1..=5 {
    sum += n;
}
println!("Sum = {}", sum);`,
          },
        ],
        exercise: {
          prompt: 'Write a `for` loop over `1..=4` that adds each number to `total` (`total += n;`).',
          starterCode: `fn main() {
    let mut total = 0;
    // Loop from 1 to 4 inclusive and add each value to total
    
    println!("Total: {}", total);
}`,
          solution: `fn main() {
    let mut total = 0;
    for n in 1..=4 {
        total += n;
    }
    println!("Total: {}", total);
}`,
          expectedOutput: 'Total: 10',
          xpReward: 60,
          rules: [
            {
              id: 'for-inclusive',
              label: 'Use inclusive range `1..=4` in `for` loop',
              type: 'regex',
              pattern: 'for\\s+[a-zA-Z_][a-zA-Z0-9_]*\\s+in\\s+1\\.\\.=4',
              errorCode: 'E0277',
              errorMessage: 'Expected `for n in 1..=4 { ... }`.',
              hint: 'Write `for n in 1..=4 { total += n; }`.',
            },
            {
              id: 'add-total',
              label: 'Accumulate into `total`',
              type: 'regex',
              pattern: 'total\\s*\\+=',
              errorCode: 'E0384',
              errorMessage: '`total` is never updated inside the loop.',
              hint: 'Add `total += n;` inside the loop body.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-ownership',
    number: '04',
    title: 'Ownership & Borrowing',
    subtitle: 'Stack vs heap, move semantics, Copy vs Clone, shared references (&T), and exclusive &mut borrows.',
    difficulty: 'Core Concept',
    estimatedMinutes: 40,
    lessons: [
      {
        id: 'l-own-1',
        moduleId: 'mod-ownership',
        order: 1,
        title: 'Stack vs Heap & Three Ownership Laws',
        summary: 'Visualize how Rust frees heap memory deterministically at scope exit with zero garbage collection.',
        durationMin: 8,
        xpReward: 110,
        hasOwnershipVisualizer: true,
        rustFact: 'Roughly 70% of high-severity security vulnerabilities in C/C++ codebases (reported by Microsoft and Chrome teams) are memory safety bugs that Rust’s ownership system prevents at compile time.',
        quickQuiz: {
          question: 'When does Rust free the heap memory owned by a `String` variable?',
          options: [
            'When a background garbage collector runs',
            'Immediately when its owner variable goes out of scope',
            'Only when the program terminates',
            'When you manually call `delete`',
          ],
          correctIndex: 1,
          explanation: 'Rust automatically inserts a deterministic `Drop` call the instant the owner leaves its `{ }` scope.',
        },
        sections: [
          {
            heading: 'Three Laws of Ownership',
            body: '1. Every value has one owner variable. 2. Only one owner exists at a time. 3. When the owner leaves scope, the value is dropped and its memory is freed immediately.',
            code: `fn main() {
    let s1 = String::from("Ferris");
    let s2 = s1; // Ownership moves to s2
    println!("Owner s2 holds: {}", s2);
}`,
          },
        ],
        exercise: {
          prompt: 'Move `book` into `let reader = book;` and print `reader` so only the active owner is used.',
          starterCode: `fn main() {
    let book = String::from("Rust Guide");
    // Move ownership into reader and print reader
    
}`,
          solution: `fn main() {
    let book = String::from("Rust Guide");
    let reader = book;
    println!("{}", reader);
}`,
          expectedOutput: 'Rust Guide',
          xpReward: 60,
          rules: [
            {
              id: 'move-reader',
              label: 'Move ownership with `let reader = book;`',
              type: 'regex',
              pattern: 'let\\s+reader\\s*=\\s*book\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected `let reader = book;`.',
              hint: 'Bind `let reader = book;` on line 3.',
            },
            {
              id: 'print-reader',
              label: 'Print the new owner `reader`',
              type: 'regex',
              pattern: 'println!\\(.*reader',
              errorCode: 'E0382',
              errorMessage: 'Print `reader` (the active owner) instead of the moved `book`.',
              hint: 'Add `println!("{}", reader);`.',
            },
          ],
        },
      },
      {
        id: 'l-own-2',
        moduleId: 'mod-ownership',
        order: 2,
        title: 'Move Semantics vs `Copy` Types',
        summary: 'Learn why simple stack numbers copy automatically while heap types like `String` move.',
        durationMin: 8,
        xpReward: 100,
        rustFact: 'Fixed-size stack types (`i32`, `f64`, `bool`, `char`, and tuples made only of `Copy` types) implement the `Copy` trait, so assigning them duplicates bytes cheaply.',
        quickQuiz: {
          question: 'Why can you still use `a` after `let a = 42; let b = a;`?',
          options: [
            'Integers live on the heap',
            'Integers implement `Copy` and duplicate trivially on the stack',
            'Rust implicitly borrows integers',
            'Only values under 100 are copied',
          ],
          correctIndex: 1,
          explanation: 'Copying a 4-byte `i32` on the stack is instantaneous, so Rust copies it instead of moving ownership.',
        },
        sections: [
          {
            heading: 'Stack Copy vs Heap Move',
            body: 'Numbers and booleans copy transparently; heap containers like `String` and `Vec<T>` move ownership unless you explicitly clone or borrow them.',
            code: `let a = 10;
let b = a; // Copied! Both a and b remain valid
println!("a = {}, b = {}", a, b);`,
          },
        ],
        exercise: {
          prompt: 'Assign `let b = a;` for integer `a = 99;` and print both `a` and `b` to see `Copy` in action.',
          starterCode: `fn main() {
    let a = 99;
    // Copy a into b and print both
    
}`,
          solution: `fn main() {
    let a = 99;
    let b = a;
    println!("{} {}", a, b);
}`,
          expectedOutput: '99 99',
          xpReward: 55,
          rules: [
            {
              id: 'copy-b',
              label: 'Copy `a` into `let b = a;`',
              type: 'regex',
              pattern: 'let\\s+b\\s*=\\s*a\\s*;',
              errorCode: 'E0425',
              errorMessage: 'Expected `let b = a;`.',
              hint: 'Add `let b = a;`.',
            },
            {
              id: 'print-both',
              label: 'Print both `a` and `b`',
              type: 'regex',
              pattern: 'println!\\([\\s\\S]*a[\\s\\S]*b',
              errorCode: 'E0425',
              errorMessage: 'Print both `a` and `b` with `println!`.',
              hint: 'Write `println!("{} {}", a, b);`.',
            },
          ],
        },
      },
      {
        id: 'l-own-3',
        moduleId: 'mod-ownership',
        order: 3,
        title: 'Explicit Deep Copies with `.clone()`',
        summary: 'Duplicate heap data intentionally when you truly need two independent owners.',
        durationMin: 8,
        xpReward: 100,
        rustFact: 'Rust makes heap duplication explicit via `.clone()` so expensive memory allocations are always visible during code review.',
        quickQuiz: {
          question: 'What does `let s2 = s1.clone();` do for a `String`?',
          options: [
            'Moves `s1` and invalidates it',
            'Creates an independent copy of the heap buffer so both `s1` and `s2` stay valid',
            'Creates a read-only reference',
            'Deletes `s1`',
          ],
          correctIndex: 1,
          explanation: '`.clone()` allocates a fresh copy of the heap bytes so both owners can be used and modified independently.',
        },
        sections: [
          {
            heading: 'When You Need Two Independent Copies',
            body: 'If you want two separate editable copies of a `String`, call `.clone()`.',
            code: `let original = String::from("Rust");
let copy = original.clone();
println!("{} and {}", original, copy);`,
          },
        ],
        exercise: {
          prompt: 'Fix the move error by cloning `first` into `second` with `first.clone()`.',
          starterCode: `fn main() {
    let first = String::from("Cargo");
    // Clone first instead of moving it
    let second = first;
    println!("{} & {}", first, second);
}`,
          solution: `fn main() {
    let first = String::from("Cargo");
    let second = first.clone();
    println!("{} & {}", first, second);
}`,
          expectedOutput: 'Cargo & Cargo',
          xpReward: 60,
          rules: [
            {
              id: 'uses-clone',
              label: 'Duplicate `first` using `first.clone()`',
              type: 'regex',
              pattern: 'let\\s+second\\s*=\\s*first\\.clone\\(\\)\\s*;',
              errorCode: 'E0382',
              errorMessage: 'borrow of moved value: `first` — call `.clone()` to keep both valid',
              hint: 'Change `let second = first;` to `let second = first.clone();`.',
            },
          ],
        },
      },
      {
        id: 'l-own-4',
        moduleId: 'mod-ownership',
        order: 4,
        title: 'Immutable Borrowing (`&T`)',
        summary: 'Let functions inspect your data via `&` references without giving away ownership or cloning.',
        durationMin: 8,
        xpReward: 110,
        rustFact: 'You can create as many simultaneous immutable `&T` references as you want—because read-only readers can never conflict with one another!',
        quickQuiz: {
          question: 'How many immutable references (`&T`) to the same variable can exist at the same time?',
          options: ['Only 1', 'At most 2', 'Any number of simultaneous readers', 'Zero'],
          correctIndex: 2,
          explanation: 'Multiple shared read-only references (`&T`) are completely safe and allowed simultaneously.',
        },
        sections: [
          {
            heading: 'Borrowing Without Moving',
            body: 'Prefixing a value with `&` creates a reference. Functions taking `&String` or `&str` read the data and return control to the original owner.',
            code: `fn length(text: &String) -> usize {
    text.len()
}`,
          },
        ],
        exercise: {
          prompt: 'Pass `&title` instead of `title` to `measure` so `title` stays usable in `println!`.',
          starterCode: `fn measure(text: &String) -> usize {
    text.len()
}

fn main() {
    let title = String::from("RustCraft");
    // Pass an immutable reference instead of moving ownership
    let len = measure(title);
    println!("{} has {} bytes", title, len);
}`,
          solution: `fn measure(text: &String) -> usize {
    text.len()
}

fn main() {
    let title = String::from("RustCraft");
    let len = measure(&title);
    println!("{} has {} bytes", title, len);
}`,
          expectedOutput: 'RustCraft has 9 bytes',
          xpReward: 70,
          rules: [
            {
              id: 'pass-ref',
              label: 'Pass immutable borrow `&title`',
              type: 'regex',
              pattern: 'measure\\s*\\(\\s*&title\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'mismatched types: expected `&String`, found `String`',
              hint: 'Change `measure(title)` to `measure(&title)`.',
            },
          ],
        },
      },
      {
        id: 'l-own-5',
        moduleId: 'mod-ownership',
        order: 5,
        title: 'Exclusive Mutable References (`&mut T`)',
        summary: 'Borrow a value exclusively with `&mut` so a helper function can edit it in place safely.',
        durationMin: 8,
        xpReward: 115,
        rustFact: 'Rust’s rule "many readers OR one exclusive writer" is also the exact foundation that prevents data races across CPU threads!',
        quickQuiz: {
          question: 'Can you hold an immutable reference `&x` and a mutable reference `&mut x` active at the exact same time?',
          options: [
            'Yes, in single-threaded programs',
            'No, the borrow checker forbids combining active `&T` and `&mut T`',
            'Only for integers',
            'Yes, if `x` is cloned',
          ],
          correctIndex: 1,
          explanation: 'Preventing active readers while a writer mutates guarantees no reference ever observes half-updated or reallocated memory.',
        },
        sections: [
          {
            heading: 'Editing Through `&mut`',
            body: 'Pass `&mut variable` to mutate a value in place. For primitive numbers behind `&mut i32`, dereference with `*val += 1;`.',
            code: `fn increment(val: &mut i32) {
    *val += 1;
}`,
          },
        ],
        exercise: {
          prompt: 'Inside `increment(val: &mut i32)`, dereference and add 1 (`*val += 1;`).',
          starterCode: `fn increment(val: &mut i32) {
    // Dereference and add 1
    
}

fn main() {
    let mut count = 41;
    increment(&mut count);
    println!("Count: {}", count);
}`,
          solution: `fn increment(val: &mut i32) {
    *val += 1;
}

fn main() {
    let mut count = 41;
    increment(&mut count);
    println!("Count: {}", count);
}`,
          expectedOutput: 'Count: 42',
          xpReward: 75,
          rules: [
            {
              id: 'deref-mut',
              label: 'Dereference `val` with `*val += 1`',
              type: 'regex',
              pattern: '\\*val\\s*(\\+=\\s*1|=\\s*\\*val\\s*\\+\\s*1)',
              errorCode: 'E0368',
              errorMessage: 'binary assignment operation `+=` cannot be applied to type `&mut i32`',
              hint: 'Write `*val += 1;` inside `increment`.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-strings',
    number: '05',
    title: 'Strings, Slices & Text',
    subtitle: 'Master String vs &str, build text cleanly, slice arrays safely, and iterate UTF-8 characters.',
    difficulty: 'Beginner',
    estimatedMinutes: 35,
    lessons: [
      {
        id: 'l-str-1',
        moduleId: 'mod-strings',
        order: 1,
        title: 'String Literals (`&str`) vs Owned `String`',
        summary: 'Understand why Rust separates borrowed fixed text (`&str`) from owned growable text (`String`).',
        durationMin: 7,
        xpReward: 85,
        rustFact: 'String literals like `"hello"` are baked directly into your compiled binary file, so they have the special lifetime `&\'static str` and live for the entire program!',
        quickQuiz: {
          question: 'Which string type owns a growable UTF-8 buffer on the heap?',
          options: ['&str', 'String', 'char', '[u8]'],
          correctIndex: 1,
          explanation: '`String` is an owned, growable heap buffer; `&str` is a lightweight borrowed slice view.',
        },
        sections: [
          {
            heading: 'Two String Types, One Clear Purpose',
            body: 'Create an owned `String` with `String::from("...")` or `"..." .to_string()` whenever you need to modify or own text.',
            code: `let greeting: &str = "Hello";
let owned: String = String::from("Rustacean");
println!("{} {}", greeting, owned);`,
          },
        ],
        exercise: {
          prompt: 'Create an owned string `let city = String::from("Tokyo");` and print it.',
          starterCode: `fn main() {
    // Create an owned String named city with "Tokyo"
    
    println!("City: {}", city);
}`,
          solution: `fn main() {
    let city = String::from("Tokyo");
    println!("City: {}", city);
}`,
          expectedOutput: 'City: Tokyo',
          xpReward: 50,
          rules: [
            {
              id: 'owned-city',
              label: 'Create owned `String` with `String::from("Tokyo")` or `.to_string()`',
              type: 'regex',
              pattern: 'let\\s+city\\s*=\\s*(String::from\\(\\s*"Tokyo"\\s*\\)|"Tokyo"\\.to_string\\(\\))\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected owned `String`: `let city = String::from("Tokyo");`.',
              hint: 'Use `let city = String::from("Tokyo");`.',
            },
          ],
        },
      },
      {
        id: 'l-str-2',
        moduleId: 'mod-strings',
        order: 2,
        title: 'Building & Appending Strings',
        summary: 'Append text with `.push_str()` or combine pieces cleanly using the `format!` macro.',
        durationMin: 7,
        xpReward: 90,
        rustFact: '`format!` works just like `println!`, except it returns a new `String` without taking ownership of any of its inputs!',
        quickQuiz: {
          question: 'Which method appends a `&str` slice onto the end of a mutable `String`?',
          options: ['.append_str()', '.push_str()', '.concat()', '.add_text()'],
          correctIndex: 1,
          explanation: 'Use `.push_str("...")` for string slices and `.push(\'!\')` for a single `char`.',
        },
        sections: [
          {
            heading: 'Growing a `String` In Place',
            body: 'Mark your `String` with `mut` and call `.push_str()` to append text cleanly without moving ownership.',
            code: `let mut msg = String::from("Hello,");
msg.push_str(" Rust!");
let banner = format!("[{}]", msg);
println!("{}", banner);`,
          },
        ],
        exercise: {
          prompt: 'Append `" Rust!"` to `msg` using `msg.push_str(" Rust!");` and print `msg`.',
          starterCode: `fn main() {
    let mut msg = String::from("Hello,");
    // Append " Rust!" to msg below
    
    println!("{}", msg);
}`,
          solution: `fn main() {
    let mut msg = String::from("Hello,");
    msg.push_str(" Rust!");
    println!("{}", msg);
}`,
          expectedOutput: 'Hello, Rust!',
          xpReward: 55,
          rules: [
            {
              id: 'push-str',
              label: 'Append `" Rust!"` with `msg.push_str(" Rust!");`',
              type: 'regex',
              pattern: 'msg\\.push_str\\(\\s*"\\s*Rust!"\\s*\\)\\s*;',
              errorCode: 'E0599',
              errorMessage: 'Expected `msg.push_str(" Rust!");`.',
              hint: 'Call `msg.push_str(" Rust!");` before `println!`.',
            },
          ],
        },
      },
      {
        id: 'l-str-3',
        moduleId: 'mod-strings',
        order: 3,
        title: 'Slicing Arrays & Strings Safely',
        summary: 'Borrow a contiguous window `&nums[start..end]` with zero copying.',
        durationMin: 7,
        xpReward: 90,
        rustFact: 'A slice `&[T]` is called a "fat pointer" because it stores two words on the stack: a pointer to the first element and the slice length.',
        quickQuiz: {
          question: 'What elements are inside `&[10, 20, 30, 40][1..3]`?',
          options: ['[10, 20, 30]', '[20, 30]', '[20, 30, 40]', '[10, 20]'],
          correctIndex: 1,
          explanation: 'Index 1 is `20`, index 2 is `30`, and index 3 is excluded in `1..3`.',
        },
        sections: [
          {
            heading: 'Zero-Copy Sub-Views',
            body: 'Slices borrow part of an existing array or vector without allocating new memory.',
            code: `let nums = [10, 20, 30, 40, 50];
let middle = &nums[1..4]; // [20, 30, 40]`,
          },
        ],
        exercise: {
          prompt: 'Borrow the first two elements of `nums` as `let first_two = &nums[0..2];`.',
          starterCode: `fn main() {
    let nums = [5, 10, 15, 20];
    // Borrow the first two elements as a slice
    let first_two = ;
    println!("{:?}", first_two);
}`,
          solution: `fn main() {
    let nums = [5, 10, 15, 20];
    let first_two = &nums[0..2];
    println!("{:?}", first_two);
}`,
          expectedOutput: '[5, 10]',
          xpReward: 55,
          rules: [
            {
              id: 'slice-range',
              label: 'Create slice `&nums[0..2]` or `&nums[..2]`',
              type: 'regex',
              pattern: 'let\\s+first_two\\s*(:\\s*&\\[i32\\])?\\s*=\\s*&nums\\[(0?\\.\\.2|0?\\.\\.=1)\\]\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected slice `&nums[0..2]` or `&nums[..2]`.',
              hint: 'Write `let first_two = &nums[0..2];`.',
            },
          ],
        },
      },
      {
        id: 'l-str-4',
        moduleId: 'mod-strings',
        order: 4,
        title: 'UTF-8 Characters & `.chars()`',
        summary: 'Learn why Rust forbids `s[0]` on strings and how `.chars()` iterates Unicode characters safely.',
        durationMin: 7,
        xpReward: 95,
        rustFact: 'Because UTF-8 characters can take 1 to 4 bytes, Rust prevents `s[0]` indexing so you never accidentally slice a multi-byte character in half!',
        quickQuiz: {
          question: 'How should you count Unicode characters (not raw bytes) in a Rust string?',
          options: ['s.len()', 's.chars().count()', 's.size()', 's.bytes_len()'],
          correctIndex: 1,
          explanation: '`.len()` returns UTF-8 byte length; `.chars().count()` counts Unicode scalar characters.',
        },
        sections: [
          {
            heading: 'Iterating Characters Cleanly',
            body: 'Use `.chars()` to loop through every Unicode scalar value in any `&str` or `String`.',
            code: `let word = "café";
println!("Bytes: {}, Chars: {}", word.len(), word.chars().count());`,
          },
        ],
        exercise: {
          prompt: 'Count the Unicode characters of `word` using `word.chars().count()` and print `count`.',
          starterCode: `fn main() {
    let word = "café";
    // Compute character count using .chars().count()
    let count = ;
    println!("Chars: {}", count);
}`,
          solution: `fn main() {
    let word = "café";
    let count = word.chars().count();
    println!("Chars: {}", count);
}`,
          expectedOutput: 'Chars: 4',
          xpReward: 60,
          rules: [
            {
              id: 'chars-count',
              label: 'Use `word.chars().count()`',
              type: 'regex',
              pattern: 'word\\.chars\\(\\)\\.count\\(\\)',
              errorCode: 'E0599',
              errorMessage: 'Expected `word.chars().count()`.',
              hint: 'Write `let count = word.chars().count();`.',
            },
          ],
        },
      },
      {
        id: 'l-str-5',
        moduleId: 'mod-strings',
        order: 5,
        title: 'Writing Idiomatic `&str` Functions',
        summary: 'Accept `&str` in function signatures so both `&String` and string literals work automatically.',
        durationMin: 7,
        xpReward: 95,
        rustFact: 'Through a feature called "deref coercion", Rust automatically turns `&String` into `&str` whenever you pass it to a function expecting `&str`.',
        quickQuiz: {
          question: 'Which parameter type is most flexible for a read-only string function?',
          options: ['text: String', 'text: &String', 'text: &str', 'text: &mut String'],
          correctIndex: 2,
          explanation: 'Accepting `&str` works with string literals, string slices, AND borrowed `&String` values.',
        },
        sections: [
          {
            heading: 'One Function for Every Caller',
            body: 'Prefer `fn shout(text: &str)` over `fn shout(text: &String)`—callers can pass literals or owned strings seamlessly.',
            code: `fn shout(text: &str) {
    println!("{}!", text.to_uppercase());
}

fn main() {
    let owned = String::from("rust");
    shout(&owned);
    shout("cargo");
}`,
          },
        ],
        exercise: {
          prompt: 'Update `fn preview(s: &str)` to print `s` and call `preview(&note);` inside `main`.',
          starterCode: `fn preview(s: &str) {
    println!("Preview: {}", s);
}

fn main() {
    let note = String::from("Ready");
    // Call preview borrowing note below
    
}`,
          solution: `fn preview(s: &str) {
    println!("Preview: {}", s);
}

fn main() {
    let note = String::from("Ready");
    preview(&note);
}`,
          expectedOutput: 'Preview: Ready',
          xpReward: 60,
          rules: [
            {
              id: 'call-preview',
              label: 'Call `preview(&note);` borrowing `note`',
              type: 'regex',
              pattern: 'preview\\s*\\(\\s*&note\\s*\\)\\s*;',
              errorCode: 'E0308',
              errorMessage: 'Expected `preview(&note);` in `main`.',
              hint: 'Pass `&note` to `preview(&note);`.',
            },
          ],
        },
      },
    ],
  },
];
