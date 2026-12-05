import type { RustArticle } from '../types/rust';

export const HERO_ARCHITECTURE_IMAGE = '/src/assets/images/hero_rust_architecture_1796468231939.jpg';

export const RUST_ARTICLES: RustArticle[] = [
  {
    id: 'art-ownership-model',
    title: 'Why Rust’s Ownership Model Eliminates Garbage Collection',
    subtitle:
      'A clear mental model for how compile-time ownership rules deliver predictable low latency without manual `malloc` and `free`.',
    category: 'Memory Model',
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
      {
        heading: 'Learning to Collaborate with the Borrow Checker',
        paragraphs: [
          'Beginners often feel like they are "fighting" the borrow checker during their first week. In reality, the borrow checker is surfacing genuine aliasing ambiguities early—while the code is still in your editor rather than in a midnight outage.',
          'Start with two habits: accept slices (`&str`, `&[T]`) in function signatures, and keep mutable borrows short-lived. Within days, Rust’s ownership discipline becomes second nature.',
        ],
      },
    ],
  },
  {
    id: 'art-zero-cost',
    title: 'Zero-Cost Abstractions: High-Level Ergonomics at Bare-Metal Speed',
    subtitle:
      'How Rust compiles expressive generics, traits, and functional iterator chains into the same tight assembly as hand-written C loops.',
    category: 'Performance',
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
      {
        heading: 'Static Dispatch via Monomorphization',
        paragraphs: [
          'When you write `fn largest<T: Ord>(list: &[T]) -> Option<&T>`, Rust compiles a dedicated machine-code specialization for `i32`, another for `u64`, and so on. Calls to `.cmp()` are inlined directly with zero virtual table lookup.',
          'That means beginners can write clean, readable, functional Rust from day one without sacrificing systems-level performance.',
        ],
      },
    ],
  },
  {
    id: 'art-fearless-concurrency',
    title: 'Fearless Concurrency: How the Type System Prevents Data Races',
    subtitle:
      'Discover how `Send`, `Sync`, and ownership turn subtle multithreading bugs into instant compile-time feedback.',
    category: 'Concurrency',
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
      },
      {
        heading: 'Locks That Protect Data, Not Just Code',
        paragraphs: [
          'In C++ or Java, a mutex sits alongside the data it protects—nothing stops a teammate from accidentally touching the variable without locking first. In Rust, `Mutex<T>` owns `T`. The only way to access `T` is through `.lock()`, which hands back a scoped guard that unlocks automatically when dropped.',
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
    id: 'art-slices-utf8',
    title: 'Understanding `String` vs `&str`, Slices, and UTF-8 Safety',
    subtitle:
      'Stop getting tripped up by Rust string types by visualizing fat pointers, slices, and Unicode boundaries.',
    category: 'Memory Model',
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
    id: 'art-algebraic-types',
    title: 'Thinking in Algebraic Data Types: Enums & Exhaustive Match',
    subtitle:
      'Replace fragile boolean flags and nullable fields with expressive enums that make invalid application states unrepresentable.',
    category: 'Type System',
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
];
