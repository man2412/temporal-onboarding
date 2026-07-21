# 8. Activities

**Difficulty:** ⭐⭐⭐⭐☆  
**Time:** ~25 minutes

Activities are where real external work happens.

## Typical Activity examples

```text
Charge payment
Send email
Call REST API
Write database record
Upload file
Call OpenAI
Publish Kafka message
Generate PDF
```

The Workflow coordinates these operations. The Worker executes them.

---

## Basic Activity

```ts
export async function chargePayment(
  orderId: string,
  amount: number,
): Promise<void> {
  // Call payment provider here.
}
```

Workflow:

```ts
const { chargePayment } = proxyActivities<typeof activities>({
  startToCloseTimeout: "1 minute",
});

await chargePayment(orderId, amount);
```

The source TypeScript example uses `proxyActivities` and a `startToCloseTimeout`; it describes this timeout as the maximum time allowed for an Activity after it starts before Temporal considers it timed out. fileciteturn0file0L401-L424

---

## Timeouts

A timeout protects you from work that silently stops making progress.

Important timeout concepts:

### Start-to-Close

How long an Activity can run after a Worker starts it.

```text
Activity starts
    ↓
30 seconds
    ↓
Activity must complete
```

This is the most common Activity timeout to understand first.

### Schedule-to-Start

How long a task can wait before a Worker starts it.

Useful for detecting:

- Worker outages,
- capacity issues,
- queueing problems.

### Schedule-to-Close

The total duration from scheduling through completion, including queueing and retries.

### Heartbeat Timeout

Useful for long-running Activities.

The source explains the difference between a long legitimate Activity and a crashed Activity: heartbeats let Temporal know that a long-running Activity is still alive and progressing. fileciteturn2file9L1360-L1417

---

## Retries

Activities often fail transiently.

Example:

```text
Attempt 1 ❌
   ↓
wait
   ↓
Attempt 2 ❌
   ↓
wait
   ↓
Attempt 3 ✅
```

Retry policies should be deliberate.

Good retry candidates:

- transient network errors,
- temporary service unavailability,
- rate limits,
- recoverable infrastructure failures.

Bad retry candidates:

- invalid input,
- permanent business-rule failures,
- malformed requests,
- operations where repetition is dangerous.

---

## Idempotency

This is one of the most important production concepts.

Suppose:

```text
Charge Card
   ↓
Payment succeeds
   ↓
Worker crashes before your app sees the result
```

The Activity may be retried.

If the retry charges the card again, you have a duplicate payment.

Use an idempotency key:

```ts
await paymentProvider.charge({
  amount,
  idempotencyKey: `order-${orderId}`,
});
```

The business operation should tolerate repeated attempts safely.

> **Rule of thumb:** Design Activities assuming they may be retried.

---

## Heartbeats

Long-running Activities can report progress:

```ts
import { heartbeat } from "@temporalio/activity";

export async function processVideo() {
  for (let i = 0; i < 100; i++) {
    await processChunk(i);
    heartbeat(`processed chunk ${i}`);
  }
}
```

Heartbeats help detect crashed Activities and can support progress tracking / cancellation behavior.

---

## Cancellation

Long-running external work may need to stop.

Think:

```text
Workflow cancelled
   ↓
Activity should stop
   ↓
External operation should be cancelled if possible
```

Design cancellation intentionally.

A Workflow cancellation does not magically undo an external side effect.

If a payment already succeeded, cancellation cannot make the money unmove.

---

## Compensation

For multi-step business processes, use compensating actions when appropriate.

Example:

```text
Reserve Inventory
   ↓
Charge Payment
   ↓
Shipping fails
```

A compensation might be:

```text
Refund Payment
Release Inventory
```

This is a business-level rollback, not a database transaction rollback.

---

## Activity sizing

Prefer Activities that are:

- focused,
- independently retryable,
- observable,
- idempotent where necessary.

Avoid giant Activities that perform an entire multi-step business process.

Better:

```text
Activity: charge payment
Activity: reserve inventory
Activity: create shipment
```

than:

```text
Activity: do absolutely everything
```

The Workflow should own orchestration.

---

## Common mistakes

### Calling external APIs from Workflow

Wrong:

```ts
await fetch(...)
```

inside Workflow code.

Correct:

```text
Workflow
  ↓
Activity
  ↓
fetch()
```

### No timeout

An Activity that hangs forever is operationally dangerous.

### Blind retries

Retries can duplicate side effects.

### Non-idempotent payment operations

Use business IDs / idempotency keys.

### Giant Activities

Large Activities make retry and failure handling harder.

---

## Key takeaway

Activities are the **failure boundary for external work**.

Design them with:

```text
Timeout
+
Retry policy
+
Idempotency
+
Cancellation behavior
+
Observability
```

The Workflow decides *when*. The Activity performs *what*.
