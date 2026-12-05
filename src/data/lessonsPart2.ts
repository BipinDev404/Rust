import type { RustModule } from '../types/rust';

export const RUST_MODULES_PART_2: RustModule[] = [
  {
    id: 'mod-structs',
    number: '06',
    title: 'Structs & Methods',
    subtitle: 'Model custom data with classic structs, shorthand syntax, tuple structs, &self methods, and constructors.',
    difficulty: 'Intermediate',
    estimatedMinutes: 38,
    lessons: [
      {
        id: 'l-struct-1',
        moduleId: 'mod-structs',
        order: 1,
        title: 'Defining Classic Structs',
        summary: 'Bundle related fields into a custom named type and read them with dot notation.',
        durationMin: 7,
        xpReward: 95,
        rustFact: 'Rust structs have zero hidden object headers or virtual-table pointers—their memory footprint is just the sum of their fields (plus CPU alignment).',
        quickQuiz: {
          question: 'When creating a struct instance in Rust, can you leave out a required field?',
          options: [
            'Yes, omitted fields default to null',
            'No, you must initialize every field explicitly',
            'Only boolean fields can be skipped',
            'Yes, if the struct is mutable',
          ],
          correctIndex: 1,
          explanation: 'Rust ensures no field is ever uninitialized by requiring every field when instantiating a struct.',
        },
        sections: [
          {
            heading: 'Grouping Related Data',
            body: 'Define a `struct` with PascalCase names and typed fields, then access fields using dot syntax (`member.level`).',
            code: `struct Book {
    title: String,
    pages: u32,
}`,
          },
        ],
        exercise: {
          prompt: 'Instantiate `User { active: true, level: 1 }` as `member` and print `member.level`.',
          starterCode: `struct User {
    active: bool,
    level: u32,
}

fn main() {
    let member = User {
        // Fill in active and level
        
    };
    println!("Level: {}", member.level);
}`,
          solution: `struct User {
    active: bool,
    level: u32,
}

fn main() {
    let member = User {
        active: true,
        level: 1,
    };
    println!("Level: {}", member.level);
}`,
          expectedOutput: 'Level: 1',
          xpReward: 60,
          rules: [
            {
              id: 'field-active',
              label: 'Initialize `active: true`',
              type: 'regex',
              pattern: 'active\\s*:\\s*true',
              errorCode: 'E0063',
              errorMessage: 'missing field `active` in initializer of `User`',
              hint: 'Add `active: true,` inside `User { ... }`.',
            },
            {
              id: 'field-level',
              label: 'Initialize `level: 1`',
              type: 'regex',
              pattern: 'level\\s*:\\s*1',
              errorCode: 'E0063',
              errorMessage: 'missing field `level` in initializer of `User`',
              hint: 'Add `level: 1,` inside `User { ... }`.',
            },
          ],
        },
      },
      {
        id: 'l-struct-2',
        moduleId: 'mod-structs',
        order: 2,
        title: 'Field Shorthand & Update Syntax (`..`)',
        summary: 'Skip repetitive `field: field` boilerplate and clone defaults from another struct with `..base`.',
        durationMin: 7,
        xpReward: 95,
        rustFact: 'Rust’s struct update syntax (`..base`) must come last inside the braces and moves any non-Copy fields it copies from `base`.',
        quickQuiz: {
          question: 'When a variable has the same name as a struct field (`width`), how can you shorten `Rect { width: width, height: 10 }`?',
          options: [
            'Rect { width, height: 10 }',
            'Rect { *width, height: 10 }',
            'Rect { =width, height: 10 }',
            'Shorthand is not supported',
          ],
          correctIndex: 0,
          explanation: 'Field init shorthand lets you write `width` once when the variable and field share the same name.',
        },
        sections: [
          {
            heading: 'Clean Struct Construction',
            body: 'Use field shorthand (`width`) and update syntax (`..base`) to create variants concisely.',
            code: `let width = 30;
let base = Config { width, dark: true };
let light = Config { dark: false, ..base };`,
          },
        ],
        exercise: {
          prompt: 'Create `let second = Point { x: 10, ..first };` reusing `y` from `first`.',
          starterCode: `struct Point {
    x: i32,
    y: i32,
}

fn main() {
    let first = Point { x: 1, y: 5 };
    // Create second with x: 10 and ..first
    let second = ;
    println!("({}, {})", second.x, second.y);
}`,
          solution: `struct Point {
    x: i32,
    y: i32,
}

fn main() {
    let first = Point { x: 1, y: 5 };
    let second = Point { x: 10, ..first };
    println!("({}, {})", second.x, second.y);
}`,
          expectedOutput: '(10, 5)',
          xpReward: 60,
          rules: [
            {
              id: 'struct-update',
              label: 'Use struct update syntax `..first`',
              type: 'regex',
              pattern: 'Point\\s*\\{\\s*x\\s*:\\s*10\\s*,\\s*\\.\\.first\\s*\\}',
              errorCode: 'E0063',
              errorMessage: 'Expected `Point { x: 10, ..first }`.',
              hint: 'Write `let second = Point { x: 10, ..first };`.',
            },
          ],
        },
      },
      {
        id: 'l-struct-3',
        moduleId: 'mod-structs',
        order: 3,
        title: 'Tuple Structs & Strong Types',
        summary: 'Wrap primitives like `struct Color(u8, u8, u8)` or `struct Meters(f64)` to prevent unit mix-ups.',
        durationMin: 8,
        xpReward: 100,
        rustFact: 'Wrapping a single number in a tuple struct (`struct Kilometers(f64)`) is called the "newtype pattern"—it adds compile-time unit safety with literally zero runtime memory cost!',
        quickQuiz: {
          question: 'Can you pass a `struct Meters(f64)` into a function expecting `struct Seconds(f64)`?',
          options: [
            'Yes, both wrap `f64`',
            'No, Rust treats them as completely distinct types',
            'Yes, with a warning',
            'Only in debug builds',
          ],
          correctIndex: 1,
          explanation: 'Each tuple struct defines its own unique type, eliminating accidental unit or ID swaps.',
        },
        sections: [
          {
            heading: 'Named Tuples',
            body: 'Tuple structs give a meaningful type name without naming every field, accessed via `.0`, `.1`, etc.',
            code: `struct Color(u8, u8, u8);
let obsidian = Color(9, 9, 11);
println!("Red channel: {}", obsidian.0);`,
          },
        ],
        exercise: {
          prompt: 'Define `struct Meters(f64);`, create `let dist = Meters(42.0);`, and print `dist.0`.',
          starterCode: `// Define tuple struct Meters(f64) below

fn main() {
    let dist = Meters(42.0);
    println!("{}m", dist.0);
}`,
          solution: `struct Meters(f64);

fn main() {
    let dist = Meters(42.0);
    println!("{}m", dist.0);
}`,
          expectedOutput: '42m',
          xpReward: 60,
          rules: [
            {
              id: 'tuple-struct',
              label: 'Define `struct Meters(f64);`',
              type: 'regex',
              pattern: 'struct\\s+Meters\\s*\\(\\s*f64\\s*\\)\\s*;',
              errorCode: 'E0422',
              errorMessage: 'cannot find struct `Meters` in this scope',
              hint: 'Add `struct Meters(f64);` at the top.',
            },
          ],
        },
      },
      {
        id: 'l-struct-4',
        moduleId: 'mod-structs',
        order: 4,
        title: 'Read-Only Methods (`&self`) in `impl`',
        summary: 'Attach methods cleanly to structs using `impl` blocks borrowing `&self`.',
        durationMin: 8,
        xpReward: 105,
        rustFact: 'Rust performs "automatic referencing" on method calls—so `rect.area()` automatically passes `&rect` without making you write `(&rect).area()`.',
        quickQuiz: {
          question: 'What does `&self` mean as the first parameter of a method inside `impl Rect`?',
          options: [
            'The method consumes and destroys `Rect`',
            'The method borrows the `Rect` instance read-only',
            'The method creates a brand-new `Rect`',
            'The method is global',
          ],
          correctIndex: 1,
          explanation: '`&self` is shorthand for `self: &Self`, borrowing the struct immutably.',
        },
        sections: [
          {
            heading: 'Methods Keep Logic Close to Data',
            body: 'Place methods inside `impl StructName { ... }` and access fields through `self.field`.',
            code: `impl Rect {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}`,
          },
        ],
        exercise: {
          prompt: 'Implement `fn perimeter(&self) -> u32` returning `2 * (self.width + self.height)`.',
          starterCode: `struct Rect {
    width: u32,
    height: u32,
}

impl Rect {
    fn perimeter(&self) -> u32 {
        // Return 2 * (self.width + self.height)
        
    }
}`,
          solution: `struct Rect {
    width: u32,
    height: u32,
}

impl Rect {
    fn perimeter(&self) -> u32 {
        2 * (self.width + self.height)
    }
}`,
          expectedOutput: 'Perimeter method compiled: 2 * (w + h)',
          xpReward: 65,
          rules: [
            {
              id: 'impl-rect',
              label: 'Keep `fn perimeter(&self) -> u32`',
              type: 'regex',
              pattern: 'fn\\s+perimeter\\s*\\(\\s*&self\\s*\\)\\s*->\\s*u32',
              errorCode: 'E0599',
              errorMessage: 'Missing method `perimeter(&self) -> u32`.',
              hint: 'Keep the method signature intact.',
            },
            {
              id: 'uses-fields',
              label: 'Combine `self.width` and `self.height`',
              type: 'regex',
              pattern: 'self\\.width[\\s\\S]*self\\.height|self\\.height[\\s\\S]*self\\.width',
              errorCode: 'E0308',
              errorMessage: 'Expected expression using `self.width` and `self.height`.',
              hint: 'Write `2 * (self.width + self.height)` without a semicolon.',
            },
          ],
        },
      },
      {
        id: 'l-struct-5',
        moduleId: 'mod-structs',
        order: 5,
        title: 'Constructors (`Self::new`) & `&mut self`',
        summary: 'Create clean constructors with `::new` and update struct fields via `&mut self`.',
        durationMin: 8,
        xpReward: 110,
        rustFact: 'Rust does not have a special `constructor` keyword—by universal convention, types simply provide an associated function named `new() -> Self`.',
        quickQuiz: {
          question: 'How do you call an associated function like `Counter::new()` that does not take `self`?',
          options: ['counter.new()', 'Counter::new()', 'new Counter()', 'Counter->new()'],
          correctIndex: 1,
          explanation: 'Associated functions without `self` are called on the type name using `::`.',
        },
        sections: [
          {
            heading: 'Mutating State Cleanly',
            body: 'Use `Self` inside `impl` to refer to the struct type, and `&mut self` when a method updates fields.',
            code: `struct Counter { count: u32 }

impl Counter {
    fn new() -> Self { Self { count: 0 } }
    fn tick(&mut self) { self.count += 1; }
}`,
          },
        ],
        exercise: {
          prompt: 'Implement `fn bump(&mut self)` inside `impl Score` so it adds `10` to `self.points`.',
          starterCode: `struct Score { points: u32 }

impl Score {
    // Add fn bump(&mut self) that adds 10 to self.points
    
}

fn main() {
    let mut s = Score { points: 0 };
    s.bump();
    println!("{}", s.points);
}`,
          solution: `struct Score { points: u32 }

impl Score {
    fn bump(&mut self) {
        self.points += 10;
    }
}

fn main() {
    let mut s = Score { points: 0 };
    s.bump();
    println!("{}", s.points);
}`,
          expectedOutput: '10',
          xpReward: 70,
          rules: [
            {
              id: 'bump-sig',
              label: 'Define `fn bump(&mut self)`',
              type: 'regex',
              pattern: 'fn\\s+bump\\s*\\(\\s*&mut\\s+self\\s*\\)',
              errorCode: 'E0599',
              errorMessage: 'no method named `bump` found for struct `Score`',
              hint: 'Add `fn bump(&mut self) { self.points += 10; }` inside `impl Score`.',
            },
            {
              id: 'adds-ten',
              label: 'Add `10` to `self.points`',
              type: 'regex',
              pattern: 'self\\.points\\s*\\+=\\s*10\\s*;',
              errorCode: 'E0594',
              errorMessage: 'Expected `self.points += 10;`.',
              hint: 'Update `self.points += 10;` inside `bump`.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-enums',
    number: '07',
    title: 'Enums & Pattern Matching',
    subtitle: 'Design expressive state enums, attach variant data, write exhaustive matches, guards, and if let.',
    difficulty: 'Intermediate',
    estimatedMinutes: 38,
    lessons: [
      {
        id: 'l-enum-1',
        moduleId: 'mod-enums',
        order: 1,
        title: 'Defining Enums for Clear States',
        summary: 'Replace fragile magic strings or numbers with type-checked enum variants.',
        durationMin: 7,
        xpReward: 95,
        rustFact: 'Rust enums are mathematically known as "sum types" (tagged unions) and use only as much memory as their largest variant plus a tiny discriminant tag.',
        quickQuiz: {
          question: 'How do you refer to the `North` variant of `enum Direction`?',
          options: ['Direction.North', 'Direction::North', 'North<Direction>', 'Direction->North'],
          correctIndex: 1,
          explanation: 'Enum variants are namespaced under the enum name using `::`.',
        },
        sections: [
          {
            heading: 'One Value From a Fixed Set',
            body: 'Whenever something can be exactly one of several choices—like theme modes or compass directions—an `enum` models it with zero ambiguity.',
            code: `enum Direction { North, South, East, West }
let heading = Direction::North;`,
          },
        ],
        exercise: {
          prompt: 'Define `enum Theme { Dark, Light }` and bind `let mode = Theme::Dark;`.',
          starterCode: `// Define enum Theme with Dark and Light variants

fn main() {
    let mode = Theme::Dark;
    let _ = mode;
}`,
          solution: `enum Theme {
    Dark,
    Light,
}

fn main() {
    let mode = Theme::Dark;
    let _ = mode;
}`,
          expectedOutput: 'Theme::Dark initialized',
          xpReward: 55,
          rules: [
            {
              id: 'enum-theme',
              label: 'Define `enum Theme` containing `Dark` and `Light`',
              type: 'regex',
              pattern: 'enum\\s+Theme\\s*\\{[\\s\\S]*Dark[\\s\\S]*Light[\\s\\S]*\\}',
              errorCode: 'E0433',
              errorMessage: 'failed to resolve: use of undeclared type `Theme`',
              hint: 'Add `enum Theme { Dark, Light }` above `main`.',
            },
          ],
        },
      },
      {
        id: 'l-enum-2',
        moduleId: 'mod-enums',
        order: 2,
        title: 'Data-Carrying Enum Variants',
        summary: 'Attach different typed payloads to each variant inside the same enum.',
        durationMin: 8,
        xpReward: 105,
        rustFact: 'Because Rust enum variants carry their own data directly, you don’t need a separate class hierarchy just to represent different message types!',
        quickQuiz: {
          question: 'Can one Rust enum mix unit variants, tuple variants, and struct-like variants?',
          options: [
            'Yes, every variant can hold its own shape of data',
            'No, all variants must have identical fields',
            'Only up to 2 variants',
            'Only with `unsafe`',
          ],
          correctIndex: 0,
          explanation: 'Rust lets each variant store exactly the data valid for that specific state.',
        },
        sections: [
          {
            heading: 'Payloads Per State',
            body: 'Each variant carries only what makes sense for that case—like `Move { x: i32, y: i32 }` or `Write(String)`.',
            code: `enum Event {
    Quit,
    Click { x: i32, y: i32 },
    Text(String),
}`,
          },
        ],
        exercise: {
          prompt: 'Create `let msg = Message::Text(String::from("Hi"));` using the `Message` enum.',
          starterCode: `enum Message {
    Ping,
    Text(String),
}

fn main() {
    // Construct Message::Text holding String::from("Hi")
    let msg = ;
    let _ = msg;
}`,
          solution: `enum Message {
    Ping,
    Text(String),
}

fn main() {
    let msg = Message::Text(String::from("Hi"));
    let _ = msg;
}`,
          expectedOutput: 'Message::Text("Hi") constructed',
          xpReward: 60,
          rules: [
            {
              id: 'msg-text',
              label: 'Construct `Message::Text(String::from("Hi"))`',
              type: 'regex',
              pattern: 'Message::Text\\(\\s*(String::from\\(\\s*"Hi"\\s*\\)|"Hi"\\.to_string\\(\\))\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'Expected `Message::Text(String::from("Hi"))`.',
              hint: 'Write `let msg = Message::Text(String::from("Hi"));`.',
            },
          ],
        },
      },
      {
        id: 'l-enum-3',
        moduleId: 'mod-enums',
        order: 3,
        title: 'Exhaustive `match` Expressions',
        summary: 'Let the Rust compiler guarantee you never forget to handle a single enum variant.',
        durationMin: 8,
        xpReward: 110,
        rustFact: 'When you add a new variant to an enum in a 100,000-line Rust app, the compiler immediately shows every `match` expression that needs updating!',
        quickQuiz: {
          question: 'What happens if a `match` expression misses one enum variant and has no `_` wildcard?',
          options: [
            'It returns `None` at runtime',
            'Compile error E0004: non-exhaustive patterns',
            'It runs the first arm by default',
            'It skips the block silently',
          ],
          correctIndex: 1,
          explanation: 'Exhaustiveness checking is one of Rust’s greatest refactoring superpowers.',
        },
        sections: [
          {
            heading: 'Handling Every Case',
            body: 'Each `match` arm pairs a pattern with `=>` and a result expression.',
            code: `enum Coin { Penny, Dime }
fn cents(c: Coin) -> u8 {
    match c {
        Coin::Penny => 1,
        Coin::Dime => 10,
    }
}`,
          },
        ],
        exercise: {
          prompt: 'Add the missing `Light::Yellow` and `Light::Green` arms inside `match light`.',
          starterCode: `enum Light { Red, Yellow, Green }

fn action(light: Light) -> &'static str {
    match light {
        Light::Red => "Stop",
        // Add Yellow and Green arms below
        
    }
}`,
          solution: `enum Light { Red, Yellow, Green }

fn action(light: Light) -> &'static str {
    match light {
        Light::Red => "Stop",
        Light::Yellow => "Slow",
        Light::Green => "Go",
    }
}`,
          expectedOutput: 'Exhaustive match compiled with 0 warnings',
          xpReward: 70,
          rules: [
            {
              id: 'match-yellow',
              label: 'Handle `Light::Yellow => ...`',
              type: 'regex',
              pattern: 'Light::Yellow\\s*=>',
              errorCode: 'E0004',
              errorMessage: 'non-exhaustive patterns: `Light::Yellow` not covered',
              hint: 'Add `Light::Yellow => "Slow",`.',
            },
            {
              id: 'match-green',
              label: 'Handle `Light::Green => ...`',
              type: 'regex',
              pattern: 'Light::Green\\s*=>',
              errorCode: 'E0004',
              errorMessage: 'non-exhaustive patterns: `Light::Green` not covered',
              hint: 'Add `Light::Green => "Go",`.',
            },
          ],
        },
      },
      {
        id: 'l-enum-4',
        moduleId: 'mod-enums',
        order: 4,
        title: 'Range Patterns & Wildcard `_`',
        summary: 'Match numeric ranges (`1..=5`), combine alternatives with `|`, and catch remaining values with `_`.',
        durationMin: 8,
        xpReward: 105,
        rustFact: 'You can match multiple patterns in a single arm using `|`, such as `1 | 2 | 3 => "small"`!',
        quickQuiz: {
          question: 'What does `_ => ...` match at the end of a `match` block?',
          options: [
            'Only negative numbers',
            'Any remaining value not matched by earlier arms, without binding it',
            'Only `None`',
            'Nothing — it is a comment',
          ],
          correctIndex: 1,
          explanation: '`_` acts as a clean catch-all wildcard pattern.',
        },
        sections: [
          {
            heading: 'Expressive Number Matching',
            body: 'Inclusive range patterns like `90..=100` make scoring, HTTP status grouping, and tier checks super clean.',
            code: `let code = 200;
let kind = match code {
    200..=299 => "Success",
    400..=499 => "Client Error",
    _ => "Other",
};`,
          },
        ],
        exercise: {
          prompt: 'Complete `match n` with `1..=5 => "low"` and `_ => "high"`.',
          starterCode: `fn bucket(n: u32) -> &'static str {
    match n {
        // Match 1..=5 => "low" and _ => "high"
        
    }
}`,
          solution: `fn bucket(n: u32) -> &'static str {
    match n {
        1..=5 => "low",
        _ => "high",
    }
}`,
          expectedOutput: 'Range match compiled cleanly',
          xpReward: 65,
          rules: [
            {
              id: 'range-low',
              label: 'Match `1..=5 => "low"`',
              type: 'regex',
              pattern: '1\\.\\.=5\\s*=>\\s*"low"',
              errorCode: 'E0004',
              errorMessage: 'Expected `1..=5 => "low",` arm.',
              hint: 'Add `1..=5 => "low",`.',
            },
            {
              id: 'wild-high',
              label: 'Cover remaining numbers with `_ => "high"`',
              type: 'regex',
              pattern: '_\\s*=>\\s*"high"',
              errorCode: 'E0004',
              errorMessage: 'non-exhaustive patterns: add `_ => "high",`.',
              hint: 'Add `_ => "high",` at the bottom.',
            },
          ],
        },
      },
      {
        id: 'l-enum-5',
        moduleId: 'mod-enums',
        order: 5,
        title: 'Concise Matching with `if let`',
        summary: 'Extract one pattern cleanly without writing an empty `_ => ()` arm.',
        durationMin: 7,
        xpReward: 100,
        rustFact: 'Rust also supports `while let Some(item) = stack.pop() { ... }` for looping cleanly as long as a pattern continues matching!',
        quickQuiz: {
          question: 'When is `if let` a great choice over a full `match`?',
          options: [
            'When you only want to handle one single pattern and ignore the rest',
            'When you need to check every single variant exhaustively',
            'When declaring a struct',
            'When importing modules',
          ],
          correctIndex: 0,
          explanation: '`if let` removes boilerplate when you only care about one matching case.',
        },
        sections: [
          {
            heading: 'Single-Pattern Sugar',
            body: 'Instead of a 4-line `match`, `if let Some(port) = config` runs only when the value is `Some`.',
            code: `if let Some(badge) = Some("Ferris") {
    println!("Badge: {}", badge);
}`,
          },
        ],
        exercise: {
          prompt: 'Use `if let Some(port) = config_port` to print `"Port: {}"`.',
          starterCode: `fn main() {
    let config_port: Option<u16> = Some(3000);
    // Match Some(port) with if let and print it
    
}`,
          solution: `fn main() {
    let config_port: Option<u16> = Some(3000);
    if let Some(port) = config_port {
        println!("Port: {}", port);
    }
}`,
          expectedOutput: 'Port: 3000',
          xpReward: 65,
          rules: [
            {
              id: 'if-let-port',
              label: 'Use `if let Some(port) = config_port`',
              type: 'regex',
              pattern: 'if\\s+let\\s+Some\\s*\\(\\s*[a-zA-Z_][a-zA-Z0-9_]*\\s*\\)\\s*=\\s*config_port',
              errorCode: 'E0308',
              errorMessage: 'Expected `if let Some(port) = config_port { ... }`.',
              hint: 'Write `if let Some(port) = config_port { println!("Port: {}", port); }`.',
            },
            {
              id: 'prints-port',
              label: 'Print the extracted port',
              type: 'includes',
              pattern: 'println!',
              errorCode: 'E0425',
              errorMessage: 'Print `port` inside the `if let` block.',
              hint: 'Add `println!("Port: {}", port);`.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-errors',
    number: '08',
    title: 'Safe Errors: Option & Result',
    subtitle: 'Eliminate null crashes with Option<T>, safe defaults, Result<T, E>, the ? operator, and panic discipline.',
    difficulty: 'Intermediate',
    estimatedMinutes: 38,
    lessons: [
      {
        id: 'l-err-1',
        moduleId: 'mod-errors',
        order: 1,
        title: 'Eliminating Null with `Option<T>`',
        summary: 'Encode optional values cleanly using `Some(T)` and `None`.',
        durationMin: 8,
        xpReward: 105,
        rustFact: 'Thanks to "null pointer optimization", `Option<&T>` and `Option<Box<T>>` take the exact same size in memory as a raw pointer—zero overhead for null safety!',
        quickQuiz: {
          question: 'Which two variants belong to Rust’s `Option<T>` enum?',
          options: ['Ok and Err', 'Some(T) and None', 'Just and Null', 'True and False'],
          correctIndex: 1,
          explanation: '`Option<T>` represents either a value (`Some(T)`) or its explicit absence (`None`).',
        },
        sections: [
          {
            heading: 'Explicit Absence Prevents Crashes',
            body: 'Returning `Option<i32>` tells callers immediately that a function might not find a result—like dividing by zero.',
            code: `fn safe_divide(a: i32, b: i32) -> Option<i32> {
    if b == 0 { None } else { Some(a / b) }
}`,
          },
        ],
        exercise: {
          prompt: 'Return `None` when `b == 0`, otherwise return `Some(a / b)`.',
          starterCode: `fn safe_divide(a: i32, b: i32) -> Option<i32> {
    if b == 0 {
        // Return None
        
    } else {
        // Return Some(a / b)
        
    }
}`,
          solution: `fn safe_divide(a: i32, b: i32) -> Option<i32> {
    if b == 0 {
        None
    } else {
        Some(a / b)
    }
}`,
          expectedOutput: 'safe_divide(10, 2) => Some(5) | safe_divide(10, 0) => None',
          xpReward: 65,
          rules: [
            {
              id: 'ret-none',
              label: 'Return `None` for zero divisor',
              type: 'regex',
              pattern: '\\bNone\\b',
              errorCode: 'E0308',
              errorMessage: 'Expected `None` in the `if b == 0` branch.',
              hint: 'Place `None` inside `if b == 0`.',
            },
            {
              id: 'ret-some',
              label: 'Return `Some(a / b)` otherwise',
              type: 'regex',
              pattern: 'Some\\s*\\(\\s*a\\s*/\\s*b\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'Expected `Some(a / b)` in the `else` branch.',
              hint: 'Place `Some(a / b)` inside `else`.',
            },
          ],
        },
      },
      {
        id: 'l-err-2',
        moduleId: 'mod-errors',
        order: 2,
        title: 'Safe Defaults with `.unwrap_or()`',
        summary: 'Extract values from `Option<T>` cleanly with fallback defaults instead of crashing on `.unwrap()`.',
        durationMin: 7,
        xpReward: 100,
        rustFact: 'If computing your fallback value is expensive, use `.unwrap_or_else(|| ...)`—the closure only runs when the value is actually `None`!',
        quickQuiz: {
          question: 'What does `None.unwrap_or("Guest")` evaluate to?',
          options: ['Panics at runtime', '"Guest"', 'None', '""'],
          correctIndex: 1,
          explanation: '`.unwrap_or(default)` returns the inner value for `Some(v)` and safely returns `default` for `None`.',
        },
        sections: [
          {
            heading: 'One-Line Safe Extraction',
            body: 'Avoid `.unwrap()` in production code—use `.unwrap_or(fallback)` or `.map(...)` instead.',
            code: `let nickname: Option<&str> = None;
let display = nickname.unwrap_or("Guest");`,
          },
        ],
        exercise: {
          prompt: 'Replace `nickname.unwrap()` with `nickname.unwrap_or("Guest")` so `None` never panics.',
          starterCode: `fn main() {
    let nickname: Option<&str> = None;
    let display = nickname.unwrap();
    println!("Welcome, {}", display);
}`,
          solution: `fn main() {
    let nickname: Option<&str> = None;
    let display = nickname.unwrap_or("Guest");
    println!("Welcome, {}", display);
}`,
          expectedOutput: 'Welcome, Guest',
          xpReward: 60,
          rules: [
            {
              id: 'no-unwrap',
              label: 'Remove panic-prone `.unwrap()`',
              type: 'notIncludes',
              pattern: '.unwrap()',
              errorCode: 'WARN-PANIC',
              errorMessage: '`.unwrap()` will panic on `None`.',
              hint: 'Replace `.unwrap()` with `.unwrap_or("Guest")`.',
            },
            {
              id: 'unwrap-or-guest',
              label: 'Use `.unwrap_or("Guest")`',
              type: 'regex',
              pattern: 'unwrap_or\\(\\s*"Guest"\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'Expected `nickname.unwrap_or("Guest")`.',
              hint: 'Write `let display = nickname.unwrap_or("Guest");`.',
            },
          ],
        },
      },
      {
        id: 'l-err-3',
        moduleId: 'mod-errors',
        order: 3,
        title: 'Recoverable Errors with `Result<T, E>`',
        summary: 'Return `Ok(value)` on success or `Err(reason)` when an operation fails recoverably.',
        durationMin: 8,
        xpReward: 110,
        rustFact: 'Rust has NO exceptions or `try/catch` blocks—errors are plain typed values (`Result<T, E>`), so every failure path is visible in the function signature!',
        quickQuiz: {
          question: 'Which two variants make up `Result<T, E>`?',
          options: ['Some(T) and None', 'Ok(T) and Err(E)', 'Pass(T) and Fail(E)', 'Try(T) and Catch(E)'],
          correctIndex: 1,
          explanation: '`Result<T, E>` returns `Ok(T)` for success and `Err(E)` for structured error details.',
        },
        sections: [
          {
            heading: 'Explicit Success or Failure',
            body: 'Return `Ok(...)` or `Err(...)` whenever callers should decide how to recover from invalid input.',
            code: `fn check_age(age: u8) -> Result<u8, &'static str> {
    if age >= 18 { Ok(age) } else { Err("Must be 18+") }
}`,
          },
        ],
        exercise: {
          prompt: 'Return `Ok(n)` if `n > 0`, else return `Err("Must be positive")` inside `require_positive`.',
          starterCode: `fn require_positive(n: i32) -> Result<i32, &'static str> {
    if n > 0 {
        // Return Ok(n)
        
    } else {
        // Return Err("Must be positive")
        
    }
}`,
          solution: `fn require_positive(n: i32) -> Result<i32, &'static str> {
    if n > 0 {
        Ok(n)
    } else {
        Err("Must be positive")
    }
}`,
          expectedOutput: 'Result<i32, &str> compiled cleanly',
          xpReward: 65,
          rules: [
            {
              id: 'ret-ok',
              label: 'Return `Ok(n)` when positive',
              type: 'regex',
              pattern: 'Ok\\s*\\(\\s*n\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'Expected `Ok(n)` in the `if n > 0` branch.',
              hint: 'Add `Ok(n)` inside `if n > 0`.',
            },
            {
              id: 'ret-err',
              label: 'Return `Err("Must be positive")` otherwise',
              type: 'regex',
              pattern: 'Err\\s*\\(\\s*"Must be positive"\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'Expected `Err("Must be positive")` in the `else` branch.',
              hint: 'Add `Err("Must be positive")` in the `else` branch.',
            },
          ],
        },
      },
      {
        id: 'l-err-4',
        moduleId: 'mod-errors',
        order: 4,
        title: 'Propagating Errors with `?`',
        summary: 'Write clean happy-path code that automatically returns `Err(e)` early whenever a step fails.',
        durationMin: 8,
        xpReward: 115,
        rustFact: 'You can even make `fn main() -> Result<(), Box<dyn std::error::Error>>` so you can use `?` directly inside `main`!',
        quickQuiz: {
          question: 'What happens when `?` encounters an `Err(e)` value?',
          options: [
            'It panics immediately',
            'It returns `Err(e)` early from the enclosing function',
            'It retries the operation',
            'It converts `Err` to `0`',
          ],
          correctIndex: 1,
          explanation: '`?` unwraps `Ok(v)` or returns `Err(e)` early to the caller cleanly.',
        },
        sections: [
          {
            heading: 'Zero Boilerplate Error Propagation',
            body: 'Instead of nested `match` blocks, append `?` to any `Result` inside a function returning `Result`.',
            code: `fn parse_port(raw: &str) -> Result<u16, std::num::ParseIntError> {
    let port = raw.trim().parse::<u16>()?;
    Ok(port)
}`,
          },
        ],
        exercise: {
          prompt: 'Use `parse::<i32>()?` and return `Ok(n * 2)` inside `parse_double`.',
          starterCode: `fn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {
    let n = s.trim().parse::<i32>()?;
    // Return Ok(n * 2)
    
}`,
          solution: `fn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {
    let n = s.trim().parse::<i32>()?;
    Ok(n * 2)
}`,
          expectedOutput: 'parse_double("21") => Ok(42)',
          xpReward: 70,
          rules: [
            {
              id: 'uses-qmark',
              label: 'Keep `.parse::<i32>()?` propagation',
              type: 'includes',
              pattern: 'parse::<i32>()?',
              errorCode: 'E0277',
              errorMessage: 'Expected `.parse::<i32>()?`.',
              hint: 'Keep `let n = s.trim().parse::<i32>()?;`.',
            },
            {
              id: 'ok-double',
              label: 'Return `Ok(n * 2)`',
              type: 'regex',
              pattern: 'Ok\\s*\\(\\s*(n\\s*\\*\\s*2|2\\s*\\*\\s*n)\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'Expected `Ok(n * 2)` on the final line.',
              hint: 'Write `Ok(n * 2)` without a trailing semicolon.',
            },
          ],
        },
      },
      {
        id: 'l-err-5',
        moduleId: 'mod-errors',
        order: 5,
        title: 'Using `.expect()` vs `Result`',
        summary: 'Know when to provide clear `.expect("reason")` messages in prototypes vs returning `Result` in libraries.',
        durationMin: 7,
        xpReward: 105,
        rustFact: 'In Rust, panics unwind the stack cleanly running all `Drop` destructors—so even if a thread panics, resources like files and locks are safely released.',
        quickQuiz: {
          question: 'Why is `.expect("PORT env var must be numeric")` better than `.unwrap()` in quick scripts?',
          options: [
            'It prevents panics completely',
            'It prints a helpful human-readable failure message if it panics',
            'It runs faster at runtime',
            'It returns an `Option`',
          ],
          correctIndex: 1,
          explanation: '`.expect("...")` documents why you believe a value cannot fail and gives immediate context if that assumption ever breaks.',
        },
        sections: [
          {
            heading: 'Clear Diagnostics Over Silent Crashes',
            body: 'Use `Result` for recoverable errors, and `.expect("clear message")` only when an invariant is guaranteed by code.',
            code: `let port: u16 = "8080".parse().expect("valid static port");`,
          },
        ],
        exercise: {
          prompt: 'Parse `"42"` into `n: i32` using `.parse().expect("valid number")` and print `n`.',
          starterCode: `fn main() {
    // Parse "42" using .parse().expect("valid number")
    let n: i32 = ;
    println!("{}", n);
}`,
          solution: `fn main() {
    let n: i32 = "42".parse().expect("valid number");
    println!("{}", n);
}`,
          expectedOutput: '42',
          xpReward: 65,
          rules: [
            {
              id: 'uses-expect',
              label: 'Parse `"42"` with `.expect(...)`',
              type: 'regex',
              pattern: '"42"\\.parse\\(\\)\\.expect\\(\\s*"[^"]+"\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'Expected `"42".parse().expect("valid number")`.',
              hint: 'Write `let n: i32 = "42".parse().expect("valid number");`.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-collections',
    number: '09',
    title: 'Collections & Zero-Cost Iterators',
    subtitle: 'Work with Vec<T>, safe .get() indexing, HashMap key-value maps, .entry() updates, and iterator pipelines.',
    difficulty: 'Intermediate',
    estimatedMinutes: 38,
    lessons: [
      {
        id: 'l-col-1',
        moduleId: 'mod-collections',
        order: 1,
        title: 'Growable Vectors (`Vec<T>`)',
        summary: 'Create dynamic heap lists with `vec!` and grow them on demand with `.push()`.',
        durationMin: 7,
        xpReward: 100,
        rustFact: 'When a `Vec<T>` runs out of heap capacity, it doubles its allocation size—making `.push()` amortized O(1) time!',
        quickQuiz: {
          question: 'Which macro creates a pre-populated `Vec<T>` in one expression?',
          options: ['list![]', 'vec![]', 'array![]', 'new_vec![]'],
          correctIndex: 1,
          explanation: '`vec![1, 2, 3]` constructs a `Vec<i32>` containing `1`, `2`, and `3`.',
        },
        sections: [
          {
            heading: 'Dynamic Lists on the Heap',
            body: 'Unlike fixed arrays `[T; N]`, `Vec<T>` can grow and shrink freely at runtime.',
            code: `let mut nums = vec![1, 2, 3];
nums.push(4);
println!("Count: {}", nums.len());`,
          },
        ],
        exercise: {
          prompt: 'Push `4` onto `nums` using `nums.push(4);` and print `nums.len()`.',
          starterCode: `fn main() {
    let mut nums = vec![1, 2, 3];
    // Push 4 onto nums
    
    println!("Length: {}", nums.len());
}`,
          solution: `fn main() {
    let mut nums = vec![1, 2, 3];
    nums.push(4);
    println!("Length: {}", nums.len());
}`,
          expectedOutput: 'Length: 4',
          xpReward: 60,
          rules: [
            {
              id: 'vec-push',
              label: 'Append `4` with `nums.push(4);`',
              type: 'regex',
              pattern: 'nums\\.push\\(\\s*4\\s*\\)\\s*;',
              errorCode: 'E0596',
              errorMessage: 'Expected `nums.push(4);`.',
              hint: 'Add `nums.push(4);` before `println!`.',
            },
          ],
        },
      },
      {
        id: 'l-col-2',
        moduleId: 'mod-collections',
        order: 2,
        title: 'Safe Indexing with `.get()`',
        summary: 'Read vector items without risking out-of-bounds panics using `.get(index)`.',
        durationMin: 7,
        xpReward: 100,
        rustFact: '`v.get(i)` returns `Option<&T>`, meaning Rust forces you to handle missing indices cleanly instead of crashing.',
        quickQuiz: {
          question: 'What does `vec![10, 20].get(5)` return?',
          options: ['Panics with index out of bounds', 'None', 'Some(&0)', 'Err("oob")'],
          correctIndex: 1,
          explanation: '`.get()` performs bounds checking and safely returns `None` when out of range.',
        },
        sections: [
          {
            heading: 'Never Crash on Bad Indices',
            body: 'Combine `.get()` with `if let Some(val)` or `.unwrap_or(&0)` for rock-solid indexing.',
            code: `let scores = vec![88, 94];
if let Some(second) = scores.get(1) {
    println!("Second: {}", second);
}`,
          },
        ],
        exercise: {
          prompt: 'Read index `1` of `items` safely with `items.get(1)` inside `if let Some(val) = items.get(1)`.',
          starterCode: `fn main() {
    let items = vec!["cargo", "rustc"];
    // Safely read index 1 using if let Some(val) = items.get(1)
    
}`,
          solution: `fn main() {
    let items = vec!["cargo", "rustc"];
    if let Some(val) = items.get(1) {
        println!("{}", val);
    }
}`,
          expectedOutput: 'rustc',
          xpReward: 60,
          rules: [
            {
              id: 'uses-get',
              label: 'Read element with `items.get(1)`',
              type: 'regex',
              pattern: 'items\\.get\\(\\s*1\\s*\\)',
              errorCode: 'E0308',
              errorMessage: 'Expected safe lookup with `items.get(1)`.',
              hint: 'Write `if let Some(val) = items.get(1) { println!("{}", val); }`.',
            },
          ],
        },
      },
      {
        id: 'l-col-3',
        moduleId: 'mod-collections',
        order: 3,
        title: 'Key-Value Maps (`HashMap<K, V>`)',
        summary: 'Store and look up named values in average O(1) time with `std::collections::HashMap`.',
        durationMin: 8,
        xpReward: 110,
        rustFact: 'Rust’s default `HashMap` uses SipHash 1-3 to defend automatically against hash-flooding Denial-of-Service attacks!',
        quickQuiz: {
          question: 'Which module do you import `HashMap` from?',
          options: ['std::map::HashMap', 'std::collections::HashMap', 'std::hash::HashMap', 'core::HashMap'],
          correctIndex: 1,
          explanation: 'Import `use std::collections::HashMap;` at the top of your file.',
        },
        sections: [
          {
            heading: 'Inserting & Reading Keys',
            body: 'Create a map with `HashMap::new()`, insert pairs with `.insert(k, v)`, and look up values safely with `.get(&k)`.',
            code: `use std::collections::HashMap;

let mut scores = HashMap::new();
scores.insert("Blue", 10);
println!("{:?}", scores.get("Blue"));`,
          },
        ],
        exercise: {
          prompt: 'Insert `("Rust", 100)` into `scores` using `scores.insert("Rust", 100);`.',
          starterCode: `use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    // Insert key "Rust" with value 100
    
    println!("{:?}", scores.get("Rust"));
}`,
          solution: `use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert("Rust", 100);
    println!("{:?}", scores.get("Rust"));
}`,
          expectedOutput: 'Some(100)',
          xpReward: 65,
          rules: [
            {
              id: 'map-insert',
              label: 'Insert `("Rust", 100)` with `scores.insert(...)`',
              type: 'regex',
              pattern: 'scores\\.insert\\(\\s*"Rust"\\s*,\\s*100\\s*\\)\\s*;',
              errorCode: 'E0599',
              errorMessage: 'Expected `scores.insert("Rust", 100);`.',
              hint: 'Add `scores.insert("Rust", 100);` before `println!`.',
            },
          ],
        },
      },
      {
        id: 'l-col-4',
        moduleId: 'mod-collections',
        order: 4,
        title: 'Smart Updates with `.entry().or_insert()`',
        summary: 'Insert a default value only if a key is missing—and mutate it immediately in one lookup.',
        durationMin: 8,
        xpReward: 115,
        rustFact: 'The `.entry()` API hashes the key only ONCE instead of twice (once to check existence, once to insert), making frequency counters super fast and clean!',
        quickQuiz: {
          question: 'What does `counts.entry("rust").or_insert(0)` return?',
          options: [
            'A copy of the integer',
            'A mutable reference `&mut V` to the value inside the map',
            'A boolean',
            'An immutable reference `&V`',
          ],
          correctIndex: 1,
          explanation: 'It returns `&mut V` so you can write `*counts.entry(word).or_insert(0) += 1;`.',
        },
        sections: [
          {
            heading: 'One-Line Word Counting',
            body: 'Dereference the `&mut` returned by `.or_insert(0)` to increment counters in place.',
            code: `let count = counts.entry("rust").or_insert(0);
*count += 1;`,
          },
        ],
        exercise: {
          prompt: 'Use `counts.entry("ok").or_insert(0)` and increment `*val += 1;`.',
          starterCode: `use std::collections::HashMap;

fn main() {
    let mut counts = HashMap::new();
    // Use counts.entry("ok").or_insert(0) and increment it by 1
    
    println!("{:?}", counts.get("ok"));
}`,
          solution: `use std::collections::HashMap;

fn main() {
    let mut counts = HashMap::new();
    let val = counts.entry("ok").or_insert(0);
    *val += 1;
    println!("{:?}", counts.get("ok"));
}`,
          expectedOutput: 'Some(1)',
          xpReward: 70,
          rules: [
            {
              id: 'entry-api',
              label: 'Use `counts.entry("ok").or_insert(0)`',
              type: 'regex',
              pattern: 'counts\\.entry\\(\\s*"ok"\\s*\\)\\.or_insert\\(\\s*0\\s*\\)',
              errorCode: 'E0599',
              errorMessage: 'Expected `counts.entry("ok").or_insert(0)`.',
              hint: 'Call `let val = counts.entry("ok").or_insert(0);`.',
            },
            {
              id: 'deref-inc',
              label: 'Increment the mutable reference with `+= 1`',
              type: 'regex',
              pattern: '\\*[^;]+\\+=\\s*1',
              errorCode: 'E0368',
              errorMessage: 'Dereference and increment the counter (`*val += 1;`).',
              hint: 'Add `*val += 1;`.',
            },
          ],
        },
      },
      {
        id: 'l-col-5',
        moduleId: 'mod-collections',
        order: 5,
        title: 'Iterator Pipelines: `.filter()`, `.map()`, `.collect()`',
        summary: 'Chain expressive functional pipelines that compile down to zero-allocation native loops.',
        durationMin: 8,
        xpReward: 120,
        rustFact: 'In benchmarks, Rust’s high-level `.iter().filter().map().sum()` pipelines compile to the exact same (or faster!) SIMD-vectorized machine code as hand-written C loops.',
        quickQuiz: {
          question: 'Why are Rust iterator adaptors like `.map()` and `.filter()` called "lazy"?',
          options: [
            'They wait 1 second before running',
            'They perform zero work until a consumer like `.collect()` or `.sum()` pulls values',
            'They skip every other item',
            'They run in a separate process',
          ],
          correctIndex: 1,
          explanation: 'Laziness lets LLVM fuse all steps into a single tight register loop with no intermediate vectors.',
        },
        sections: [
          {
            heading: 'Composable Data Transforms',
            body: 'Chain `.iter()`, `.map(...)`, and `.collect()` to transform lists cleanly.',
            code: `let nums = vec![1, 2, 3];
let doubled: Vec<i32> = nums.iter().map(|n| n * 2).collect();`,
          },
        ],
        exercise: {
          prompt: 'Chain `.map(|n| n * 10).collect()` onto `values.iter()` to scale each item by 10.',
          starterCode: `fn main() {
    let values = vec![1, 2, 3];
    let scaled: Vec<i32> = values
        .iter()
        // Add .map(...) and .collect()
        ;
    println!("{:?}", scaled);
}`,
          solution: `fn main() {
    let values = vec![1, 2, 3];
    let scaled: Vec<i32> = values
        .iter()
        .map(|n| n * 10)
        .collect();
    println!("{:?}", scaled);
}`,
          expectedOutput: '[10, 20, 30]',
          xpReward: 75,
          rules: [
            {
              id: 'iter-map',
              label: 'Transform items with `.map(|...| ... * 10)`',
              type: 'regex',
              pattern: '\\.map\\(\\s*\\|[^|]+\\|[^{;]*\\*\\s*10',
              errorCode: 'E0308',
              errorMessage: 'Expected `.map(|n| n * 10)` in the pipeline.',
              hint: 'Add `.map(|n| n * 10)`.',
            },
            {
              id: 'iter-collect',
              label: 'Finish with `.collect()`',
              type: 'includes',
              pattern: '.collect()',
              errorCode: 'E0308',
              errorMessage: 'Call `.collect()` to build the `Vec<i32>`.',
              hint: 'Add `.collect()` right before `;`.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-capstone',
    number: '10',
    title: 'Generics, Traits, Modules & Capstone',
    subtitle: 'Write reusable generics, define traits, use #[derive], organize modules with pub, and build a complete Rust mini-app.',
    difficulty: 'Core Concept',
    estimatedMinutes: 42,
    lessons: [
      {
        id: 'l-cap-1',
        moduleId: 'mod-capstone',
        order: 1,
        title: 'Writing Generic Functions (`<T>`)',
        summary: 'Eliminate duplicate code by writing functions that work cleanly across many types.',
        durationMin: 8,
        xpReward: 115,
        rustFact: 'Rust compiles generic code via "monomorphization"—generating specialized machine code for each concrete type you actually call it with, so generics have zero runtime cost!',
        quickQuiz: {
          question: 'Where do you declare a generic type parameter `T` on a function?',
          options: [
            'fn first(list: &[T])<T>',
            'fn first<T>(list: &[T]) -> Option<&T>',
            'generic fn first(list: &[T])',
            'fn<T> first(list: &[T])',
          ],
          correctIndex: 1,
          explanation: 'Place `<T>` right after the function name: `fn first<T>(...)`.',
        },
        sections: [
          {
            heading: 'One Function, Any Type',
            body: 'Type parameters like `<T>` let a helper like `first` work on `&[i32]`, `&[&str]`, or `&[User]`.',
            code: `fn first<T>(items: &[T]) -> Option<&T> {
    items.first()
}`,
          },
        ],
        exercise: {
          prompt: 'Complete the generic `fn identity<T>(value: T) -> T` so it returns `value`.',
          starterCode: `// Define generic fn identity<T>(value: T) -> T returning value

fn main() {
    println!("{}", identity(42));
}`,
          solution: `fn identity<T>(value: T) -> T {
    value
}

fn main() {
    println!("{}", identity(42));
}`,
          expectedOutput: '42',
          xpReward: 70,
          rules: [
            {
              id: 'generic-fn',
              label: 'Define `fn identity<T>(value: T) -> T`',
              type: 'regex',
              pattern: 'fn\\s+identity\\s*<\\s*T\\s*>\\s*\\(\\s*value\\s*:\\s*T\\s*\\)\\s*->\\s*T',
              errorCode: 'E0425',
              errorMessage: 'Expected generic function `fn identity<T>(value: T) -> T`.',
              hint: 'Write `fn identity<T>(value: T) -> T { value }`.',
            },
          ],
        },
      },
      {
        id: 'l-cap-2',
        moduleId: 'mod-capstone',
        order: 2,
        title: 'Defining & Implementing Traits',
        summary: 'Share behavior cleanly across types using `trait` and `impl Trait for Type`.',
        durationMin: 8,
        xpReward: 120,
        rustFact: 'Rust embraces composition over class inheritance—traits let you add shared interfaces to structs without fragile deep class trees.',
        quickQuiz: {
          question: 'Which syntax implements trait `Greet` for struct `Robot`?',
          options: [
            'struct Robot implements Greet',
            'impl Greet for Robot { ... }',
            'Robot : Greet { ... }',
            'trait Robot for Greet { ... }',
          ],
          correctIndex: 1,
          explanation: 'Rust always uses `impl TraitName for TypeName { ... }`.',
        },
        sections: [
          {
            heading: 'Shared Capabilities',
            body: 'A `trait` declares method signatures that any struct can implement.',
            code: `trait Summary {
    fn summarize(&self) -> String;
}`,
          },
        ],
        exercise: {
          prompt: 'Implement `impl Greet for Robot` returning `String::from("Beep boop!")`.',
          starterCode: `trait Greet {
    fn say_hi(&self) -> String;
}

struct Robot;

// Implement Greet for Robot below

fn main() {
    let bot = Robot;
    println!("{}", bot.say_hi());
}`,
          solution: `trait Greet {
    fn say_hi(&self) -> String;
}

struct Robot;

impl Greet for Robot {
    fn say_hi(&self) -> String {
        String::from("Beep boop!")
    }
}

fn main() {
    let bot = Robot;
    println!("{}", bot.say_hi());
}`,
          expectedOutput: 'Beep boop!',
          xpReward: 75,
          rules: [
            {
              id: 'impl-trait',
              label: 'Implement `impl Greet for Robot`',
              type: 'regex',
              pattern: 'impl\\s+Greet\\s+for\\s+Robot',
              errorCode: 'E0277',
              errorMessage: 'the trait bound `Robot: Greet` is not satisfied',
              hint: 'Add `impl Greet for Robot { fn say_hi(&self) -> String { String::from("Beep boop!") } }`.',
            },
            {
              id: 'say-hi-fn',
              label: 'Implement `fn say_hi(&self) -> String`',
              type: 'regex',
              pattern: 'fn\\s+say_hi\\s*\\(\\s*&self\\s*\\)\\s*->\\s*String',
              errorCode: 'E0046',
              errorMessage: 'missing trait method `say_hi`',
              hint: 'Define `fn say_hi(&self) -> String`.',
            },
          ],
        },
      },
      {
        id: 'l-cap-3',
        moduleId: 'mod-capstone',
        order: 3,
        title: 'Derive Macros (`#[derive(Debug)]`)',
        summary: 'Let the compiler auto-generate `Debug`, `Clone`, and `PartialEq` for your structs in one line.',
        durationMin: 8,
        xpReward: 115,
        rustFact: '`#[derive(Debug, Clone, PartialEq)]` writes hundreds of lines of boilerplate trait implementations for you automatically at compile time!',
        quickQuiz: {
          question: 'What attribute lets you print a custom struct with `println!("{:?}", item)`?',
          options: ['#[print]', '#[derive(Debug)]', '#[debug_mode]', '#[stringify]'],
          correctIndex: 1,
          explanation: 'Adding `#[derive(Debug)]` above your struct generates debug formatting automatically.',
        },
        sections: [
          {
            heading: 'Instant Debug & Equality',
            body: 'Place `#[derive(Debug, PartialEq)]` directly above any struct or enum.',
            code: `#[derive(Debug, PartialEq)]
struct Badge { name: String }`,
          },
        ],
        exercise: {
          prompt: 'Add `#[derive(Debug)]` above `struct Tag` so `println!("{:?}", tag);` compiles.',
          starterCode: `// Add #[derive(Debug)] above struct Tag
struct Tag {
    label: &'static str,
}

fn main() {
    let tag = Tag { label: "v1" };
    println!("{:?}", tag);
}`,
          solution: `#[derive(Debug)]
struct Tag {
    label: &'static str,
}

fn main() {
    let tag = Tag { label: "v1" };
    println!("{:?}", tag);
}`,
          expectedOutput: 'Tag { label: "v1" }',
          xpReward: 65,
          rules: [
            {
              id: 'has-derive-debug',
              label: 'Add `#[derive(Debug)]` above `struct Tag`',
              type: 'regex',
              pattern: '#\\[\\s*derive\\s*\\([^)]*Debug[^)]*\\)\\s*\\]',
              errorCode: 'E0277',
              errorMessage: '`Tag` doesn\'t implement `Debug`',
              hint: 'Place `#[derive(Debug)]` on the line right above `struct Tag`.',
            },
          ],
        },
      },
      {
        id: 'l-cap-4',
        moduleId: 'mod-capstone',
        order: 4,
        title: 'Organizing Code with `mod` & `pub`',
        summary: 'Group functions into modules and expose only the public API you want callers to use.',
        durationMin: 8,
        xpReward: 115,
        rustFact: 'Everything inside a Rust module is private by default—keeping internal helper details safely hidden unless you explicitly add `pub`.',
        quickQuiz: {
          question: 'By default in Rust, items inside a `mod math { ... }` block are:',
          options: ['Public everywhere', 'Private to the module unless marked `pub`', 'Read-only globally', 'Exported as C symbols'],
          correctIndex: 1,
          explanation: 'Rust enforces clean encapsulation by making items private until marked `pub`.',
        },
        sections: [
          {
            heading: 'Clean Module Boundaries',
            body: 'Group related helpers inside `mod name { ... }` and mark external functions `pub fn`.',
            code: `mod math {
    pub fn add(a: i32, b: i32) -> i32 {
        a + b
    }
}`,
          },
        ],
        exercise: {
          prompt: 'Mark `fn double` inside `mod math` as `pub fn double` so `main` can call `math::double(6)`.',
          starterCode: `mod math {
    // Make this function public so main can call it
    fn double(x: i32) -> i32 {
        x * 2
    }
}

fn main() {
    println!("{}", math::double(6));
}`,
          solution: `mod math {
    pub fn double(x: i32) -> i32 {
        x * 2
    }
}

fn main() {
    println!("{}", math::double(6));
}`,
          expectedOutput: '12',
          xpReward: 65,
          rules: [
            {
              id: 'pub-double',
              label: 'Mark `pub fn double` inside `mod math`',
              type: 'regex',
              pattern: 'pub\\s+fn\\s+double\\s*\\(',
              errorCode: 'E0603',
              errorMessage: 'function `double` is private',
              hint: 'Add `pub` before `fn double`.',
            },
          ],
        },
      },
      {
        id: 'l-cap-5',
        moduleId: 'mod-capstone',
        order: 5,
        title: 'Capstone Mini-Project: Rust Task Tracker',
        summary: 'Combine structs, vectors, borrowing, and `format!` into a complete idiomatic Rust program.',
        durationMin: 10,
        xpReward: 150,
        rustFact: 'You have now practiced the exact core foundations used in real Rust production systems—from the Linux kernel and Cloudflare’s edge proxy to Discord and AWS Firecracker!',
        quickQuiz: {
          question: 'Which Rust combination best models a list of tasks with clear states?',
          options: [
            'A `Vec<Task>` where `Task` is a `struct` holding a `State` enum',
            'Three separate global arrays of strings',
            'Nested raw pointers',
            'A single comma-separated string',
          ],
          correctIndex: 0,
          explanation: 'Pairing `Vec<T>`, `struct`, and `enum` keeps data structured, type-safe, and easy to maintain.',
        },
        sections: [
          {
            heading: 'Putting Every Piece Together',
            body: 'From your very first `println!("Hello, world!");` to traits, modules, and safe collections—now finish the `TodoList::summary` method to complete the curriculum!',
            code: `struct TodoList {
    items: Vec<String>,
}

impl TodoList {
    fn summary(&self) -> String {
        format!("{} tasks", self.items.len())
    }
}`,
          },
        ],
        exercise: {
          prompt: 'Complete `fn summary(&self) -> String` returning `format!("{} tasks", self.items.len())`.',
          starterCode: `struct TodoList {
    items: Vec<String>,
}

impl TodoList {
    fn summary(&self) -> String {
        // Return format!("{} tasks", self.items.len())
        
    }
}

fn main() {
    let list = TodoList {
        items: vec![String::from("Hello World"), String::from("Master Rust")],
    };
    println!("{}", list.summary());
}`,
          solution: `struct TodoList {
    items: Vec<String>,
}

impl TodoList {
    fn summary(&self) -> String {
        format!("{} tasks", self.items.len())
    }
}

fn main() {
    let list = TodoList {
        items: vec![String::from("Hello World"), String::from("Master Rust")],
    };
    println!("{}", list.summary());
}`,
          expectedOutput: '2 tasks',
          xpReward: 100,
          rules: [
            {
              id: 'uses-format',
              label: 'Return formatted summary with `format!`',
              type: 'includes',
              pattern: 'format!(',
              errorCode: 'E0308',
              errorMessage: 'Expected `format!(...)` returning a `String`.',
              hint: 'Use `format!("{} tasks", self.items.len())` with no semicolon.',
            },
            {
              id: 'reads-len',
              label: 'Read task count via `self.items.len()`',
              type: 'includes',
              pattern: 'self.items.len()',
              errorCode: 'E0425',
              errorMessage: 'Use `self.items.len()` to count tasks.',
              hint: 'Pass `self.items.len()` into `format!`.',
            },
          ],
        },
      },
    ],
  },
];
