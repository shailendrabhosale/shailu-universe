/**
 * Your blog ("Field notes"). Posts are built from blocks, so a post can mix
 * writing with things readers can play with. Edit or add posts here; nothing
 * else needs to change.
 *
 * Inline text supports **bold**, `code` and [link text](https://example.com).
 * Posts with `placeholder: true` show in previews and are hidden in production.
 */
import type { RegionKey } from '../art/regions'

/** Trail grades, like ski-run signs: how hard the read is. */
export type Grade = 'easy' | 'moderate' | 'hard'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'code'; lang: string; code: string; caption?: string }
  | { type: 'callout'; tone: 'tip' | 'warn' | 'note'; text: string }
  | { type: 'quiz'; question: string; options: string[]; answer: number; explain: string }
  | { type: 'reveal'; prompt: string; answer: string }
  | { type: 'steps'; title: string; steps: { title: string; text: string }[] }
  | { type: 'flip'; cards: { front: string; back: string }[] }
  /** Interactive demos that live in src/blog/widgets.tsx */
  | { type: 'widget'; name: 'backoff' }

export interface Post {
  /** URL id: lowercase letters, digits and dashes. The post opens at #note-<slug>. */
  slug: string
  title: string
  /** One-line summary shown on the card. */
  dek: string
  /** ISO date, e.g. "2027-01-14". null = undated draft. */
  date: string | null
  tags: string[]
  grade: Grade
  /** Colour family of the generated cover art. */
  hue: RegionKey
  blocks: Block[]
  placeholder?: boolean
}

export const POSTS: Post[] = [
  {
    slug: 'retries-without-the-stampede',
    title: 'Retries without the stampede',
    dek: 'Exponential backoff and jitter, with a slider you can break things with.',
    date: null,
    tags: ['backend', 'distributed systems', 'java'],
    grade: 'moderate',
    hue: 'vlogs',
    placeholder: true,
    blocks: [
      { type: 'callout', tone: 'note', text: 'Sample post that shows what the blog can do. Replace it with your own in `src/data/blog.ts`.' },
      { type: 'p', text: 'When a service hiccups, every client retries. If they all retry on the same schedule, they hit the recovering service **at the same instant**, and it falls over again. That pile-up is the thundering herd.' },
      { type: 'h', text: 'Back off, exponentially' },
      { type: 'p', text: 'Wait longer after each failure: `base × 2^attempt`, capped at a maximum. Fewer retries land while the service is still down.' },
      { type: 'widget', name: 'backoff' },
      { type: 'p', text: 'Exponential backoff alone still keeps clients in lockstep, because they all compute the same delays. **Jitter** picks a random wait between 0 and the computed delay, which spreads the herd out.' },
      { type: 'code', lang: 'java', caption: 'Full jitter in plain Java', code: 'long delay = Math.min(capMs, baseMs * (1L << attempt));\nlong sleep = ThreadLocalRandom.current().nextLong(delay + 1); // 0..delay\nThread.sleep(sleep);' },
      { type: 'quiz', question: 'Your payment call fails with HTTP 400 Bad Request. Should the client retry with backoff?', options: ['Yes, always retry', 'No, the request itself is wrong', 'Only with jitter'], answer: 1, explain: 'A 400 means the request is invalid, so sending it again gives the same answer. Retry timeouts, 429s and most 5xx errors instead.' },
      { type: 'callout', tone: 'warn', text: 'Only retry operations that are safe to repeat. For writes, pair retries with an idempotency key.' },
    ],
  },
  {
    slug: 'idempotency-keys-in-five-minutes',
    title: 'Idempotency keys in five minutes',
    dek: 'How a server makes "pay ₹500" safe to send twice.',
    date: null,
    tags: ['backend', 'apis'],
    grade: 'easy',
    hue: 'wins',
    placeholder: true,
    blocks: [
      { type: 'callout', tone: 'note', text: 'Sample post that shows what the blog can do. Replace it with your own in `src/data/blog.ts`.' },
      { type: 'p', text: 'A network can drop the response after the server already did the work. The client cannot tell, so it retries, and without protection the customer pays twice.' },
      {
        type: 'steps', title: 'Walk the request', steps: [
          { title: 'Client picks a key', text: 'Before the first attempt, the client generates a unique key (a UUID) and sends it in an `Idempotency-Key` header.' },
          { title: 'Server checks the key', text: 'The server looks the key up. If it is new, it records it as in progress and does the work.' },
          { title: 'Server stores the result', text: 'The response is saved against the key, with an expiry such as 24 hours.' },
          { title: 'Retry arrives', text: 'Same key, so the server skips the work and returns the saved response. The charge happens once.' },
        ],
      },
      { type: 'reveal', prompt: 'Two retries with the same key arrive at the same moment. What stops both from charging?', answer: 'Store the key with a unique constraint (or an atomic insert) before doing the work. The second insert fails, and that request waits for or returns the first one\'s result.' },
      {
        type: 'flip', cards: [
          { front: 'Idempotent', back: 'Doing it twice has the same effect as doing it once.' },
          { front: 'PUT vs POST', back: 'PUT replaces a resource, so it is idempotent by design. POST creates, so it usually is not.' },
          { front: 'Key expiry', back: 'Keys are kept for a window, then deleted, so storage does not grow forever.' },
        ],
      },
    ],
  },
]
