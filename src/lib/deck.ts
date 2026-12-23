export interface Card {
  id: string
  q: string
  a: string
  tag: 'js' | 'ts' | 'algo' | 'system' | 'llm' | 'rag'
}

export const DECK: Card[] = [
  {
    id: 'js-closure',
    tag: 'js',
    q: 'What is a closure in JavaScript?',
    a: 'A function together with the lexical environment it was created in. It keeps access to variables from that scope even after the outer function has returned.',
  },
  {
    id: 'ts-unknown-vs-any',
    tag: 'ts',
    q: 'How does unknown differ from any?',
    a: 'Both accept every value, but any switches off type checking for that value. With unknown, you must narrow or assert the type before you can call it or read its properties.',
  },
  {
    id: 'algo-hash-table-lookup',
    tag: 'algo',
    q: 'What does a hash table lookup cost, and when does it degrade?',
    a: 'Expected O(1) with a good hash function and a bounded load factor. The worst case is O(n), when most keys collide.',
  },
  {
    id: 'system-cap',
    tag: 'system',
    q: 'What does the CAP theorem say?',
    a: 'During a network partition, a distributed data store must give up either linearizable consistency or availability. With no partition, it can provide both.',
  },
  {
    id: 'llm-temperature',
    tag: 'llm',
    q: 'What does temperature do when you sample from an LLM?',
    a: 'It divides the logits before the softmax, so values below 1 sharpen the distribution and values above 1 flatten it. As it approaches 0, sampling approaches always picking the most likely token.',
  },
  {
    id: 'rag-purpose',
    tag: 'rag',
    q: "Why use retrieval-augmented generation instead of relying on the model's weights alone?",
    a: 'It puts relevant documents into the prompt at query time. Answers can then use fresh or private data and cite their sources, with no retraining.',
  },
  {
    id: 'js-microtasks',
    tag: 'js',
    q: 'Which runs first: a resolved promise callback or a setTimeout(0) callback queued in the same script?',
    a: 'The promise callback. It is a microtask, and the microtask queue drains after the current script finishes and before the next task, such as a timer callback, starts.',
  },
  {
    id: 'ts-discriminated-union',
    tag: 'ts',
    q: 'What is a discriminated union?',
    a: 'A union of object types that share a property with a distinct literal type in each member. Checking that property narrows the value to the matching member.',
  },
  {
    id: 'algo-binary-search',
    tag: 'algo',
    q: 'What does binary search need from its input, and what does it cost?',
    a: 'It needs sorted data with constant-time random access. Each comparison halves the remaining range, so a search takes O(log n) time.',
  },
  {
    id: 'system-idempotency-key',
    tag: 'system',
    q: 'How does an idempotency key make it safe to retry a payment request?',
    a: 'The client sends the same unique key with every retry of one payment. The server stores the key with the outcome, so a repeat returns the stored outcome instead of charging again.',
  },
  {
    id: 'llm-kv-cache',
    tag: 'llm',
    q: 'What does the KV cache store during LLM inference, and why?',
    a: 'It stores the attention keys and values of tokens already processed, for every layer. Each new token then needs only its own query, key and value computed, not those of the whole sequence.',
  },
  {
    id: 'rag-chunk-size',
    tag: 'rag',
    q: 'What is the trade-off when you choose a chunk size?',
    a: 'Small chunks match a query precisely but can lose the surrounding context. Large chunks keep the context but blur several topics into one embedding and use more of the prompt.',
  },
  {
    id: 'js-arrow-this',
    tag: 'js',
    q: "How does 'this' behave inside an arrow function?",
    a: "An arrow function has no 'this' of its own and uses the one from the enclosing scope. call, apply and bind cannot change it.",
  },
  {
    id: 'ts-type-erasure',
    tag: 'ts',
    q: 'Why does instanceof not work with a TypeScript interface?',
    a: "Interfaces are erased at compile time, so there is no runtime value to check against. Use a type guard that inspects the value's properties, or use a class.",
  },
  {
    id: 'algo-heap-top-k',
    tag: 'algo',
    q: 'How do you find the k largest items in a stream of n items?',
    a: 'Keep a min-heap of size k and replace its root whenever a larger item arrives. This takes O(n log k) time and O(k) space.',
  },
  {
    id: 'system-cache-stampede',
    tag: 'system',
    q: 'What is a cache stampede, and how do you prevent one?',
    a: 'A popular key expires and many requests miss at once, so they all hit the database. Let one request recompute the value while the others wait or get stale data, and add jitter to expiry times so that keys do not expire together.',
  },
  {
    id: 'llm-lora',
    tag: 'llm',
    q: 'How does LoRA make fine-tuning cheaper?',
    a: 'It freezes the base weights and trains pairs of small low-rank matrices whose product is added to chosen weight matrices. Far fewer parameters need gradients and optimizer state.',
  },
  {
    id: 'rag-hybrid-search',
    tag: 'rag',
    q: 'Why combine keyword search with vector search?',
    a: 'Keyword ranking such as BM25 catches exact terms like names and error codes, while vector search catches paraphrases. A method such as reciprocal rank fusion merges the two ranked lists.',
  },
  {
    id: 'js-nan',
    tag: 'js',
    q: 'Why is NaN === NaN false, and how do you test for NaN?',
    a: 'IEEE 754 defines NaN as unequal to every value, including itself. Use Number.isNaN(x) or Object.is(x, NaN).',
  },
  {
    id: 'ts-satisfies',
    tag: 'ts',
    q: 'What does the satisfies operator give you that a type annotation does not?',
    a: 'It checks an expression against a type but keeps the more specific type inferred for the expression. An annotation makes the variable take the declared type instead.',
  },
  {
    id: 'algo-dijkstra-negative',
    tag: 'algo',
    q: "Why can Dijkstra's algorithm fail when an edge weight is negative?",
    a: 'It treats the distance to a node as final once that node leaves the priority queue, but a negative edge found later could shorten it. Bellman-Ford handles negative edges and detects negative cycles reachable from the source.',
  },
  {
    id: 'system-consistent-hashing',
    tag: 'system',
    q: 'What problem does consistent hashing solve?',
    a: 'With hash(key) mod N, changing the number of nodes N remaps most keys. With consistent hashing, adding or removing one node moves only about 1/N of the keys on average.',
  },
  {
    id: 'llm-attention-cost',
    tag: 'llm',
    q: 'Why do long contexts get expensive for a standard transformer?',
    a: 'Self-attention scores pairs of tokens, so its compute grows quadratically with sequence length. During generation, the KV cache also grows linearly with the number of tokens.',
  },
  {
    id: 'rag-reranker',
    tag: 'rag',
    q: 'Why add a cross-encoder reranker after retrieval?',
    a: 'A cross-encoder reads the query and a document together, which usually judges relevance better than comparing two separate embeddings. It is too slow to run on the whole corpus, so it reorders only the top candidates.',
  },
]
