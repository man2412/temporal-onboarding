# 15. Common Mistakes

**Difficulty:** ⭐⭐☆☆☆  
**Time:** ~10 minutes

## 1. "Temporal executes my business code."

No.

```text
Worker → executes your code
Temporal Server → coordinates and records
```

The source conversation repeatedly highlights this distinction. fileciteturn0file0L373-L383

---

## 2. Calling external APIs from Workflow code

Bad:

```ts
await fetch(...)
```

inside Workflow code.

Why?

Replay.

Correct:

```text
Workflow
 ↓
Activity
 ↓
fetch()
```

---

## 3. Calling database code from Workflow

Same rule.

Bad:

```ts
await db.orders.insert(...)
```

Correct:

```text
Workflow
 ↓
Activity
 ↓
Database
```

---

## 4. Using random values in Workflow decisions

Bad:

```ts
Math.random()
```

If it affects Workflow decisions, replay can diverge.

---

## 5. Using wall-clock time directly

Bad:

```ts
Date.now()
```

for Workflow decisions.

Use Workflow-safe time semantics or move the external time interaction to an Activity.

---

## 6. Forgetting the Worker

Starting a Workflow does not mean a Worker magically appears.

```text
Workflow started
 ↓
Task Queue
 ↓
No Worker
 ↓
No progress
```

---

## 7. Worker polls the wrong Task Queue

```text
Workflow → order-tasks
Worker   → payment-tasks
```

No match.

---

## 8. Treating `start()` as "wait until done"

`start()` starts.

`result()` waits for completion.

They are intentionally separate.

---

## 9. Blind Activity retries

Retries can duplicate side effects.

Always ask:

> Is this Activity safe to run again?

---

## 10. No timeout

An Activity that hangs can leave a process waiting indefinitely.

Set intentional timeout behavior.

---

## 11. Giant Activities

Bad:

```text
Activity: entire order system
```

Better:

```text
Charge Payment Activity
Reserve Inventory Activity
Create Shipment Activity
```

---

## 12. Giant Workflows

Not every function needs to be a Workflow.

Use the smallest meaningful durable boundary.

---

## 13. Treating cancellation as rollback

Cancellation does not automatically undo external side effects.

If a payment succeeded, cancellation does not reverse it.

Use compensation when the business requires it.

---

## 14. Changing Workflow code casually

Old Workflows may still be running.

New code can break replay compatibility.

Treat Workflow code changes as a compatibility problem.

---

## 15. Ignoring long histories

Very long-lived Workflows may need Continue-As-New.

Think about history growth early.

---

## 16. Overusing Child Workflows

A Child Workflow is not just a fancy function.

Use one when the child process deserves a durable lifecycle.

---

## 17. Polling for everything

If an external event can notify the Workflow, consider a Signal.

```text
Bad:
Check?
Check?
Check?

Better:
Signal arrives
```

---

## The three mistakes to remember

If you remember only three:

### 1. External work in Workflow

❌ Wrong

### 2. Non-deterministic Workflow code

❌ Dangerous

### 3. Non-idempotent Activities

❌ Retry hazard

The safer pattern is:

```text
Workflow
  ↓ deterministic decisions
Activity
  ↓ idempotent external work
Temporal
  ↓ durable history
Replay
  ↓ safe reconstruction
```
