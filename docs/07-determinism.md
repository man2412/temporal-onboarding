# 7. Determinism

**Difficulty:** ⭐⭐⭐⭐☆  
**Time:** ~20 minutes

## What does deterministic mean?

A deterministic Workflow behaves consistently when replayed against the same Event History.

Conceptually:

```text
Same Workflow Input
+
Same Event History
=
Same Workflow Decisions
```

If the Workflow makes different decisions during replay, Temporal cannot reliably reconstruct the same state.

## The classic mistake

Bad:

```ts
export async function workflow() {
  const now = Date.now();

  if (now % 2 === 0) {
    await activityA();
  } else {
    await activityB();
  }
}
```

The first execution and replay may see different times.

Now the Workflow could make different decisions.

## Another mistake

Bad:

```ts
const value = Math.random();
```

Randomness can change between executions.

If randomness affects Workflow decisions, replay can diverge.

## External I/O

Bad:

```ts
const response = await fetch("https://example.com");
```

The response can change.

It is also an external side effect.

Better:

```ts
const { fetchOrder } = proxyActivities<typeof activities>({
  startToCloseTimeout: "1 minute",
});

const order = await fetchOrder(orderId);
```

Now the external interaction is an Activity.

## Why Activities solve this

Activities are where side effects belong:

```text
Workflow
  ↓
Schedule Activity
  ↓
Activity executes external work
  ↓
Result recorded
  ↓
Replay reuses recorded result
```

The source conversation's practical rule was:

> If the code interacts with the outside world, it belongs in an Activity. fileciteturn1file3L411-L421

## Workflow-safe vs unsafe thinking

### Usually safe concepts

- deterministic branching,
- local calculations,
- Workflow state,
- Temporal timers,
- Signals,
- Queries,
- Child Workflows,
- Temporal-provided deterministic utilities.

### Usually unsafe directly in Workflow code

- network requests,
- database calls,
- file I/O,
- random values,
- current wall-clock time,
- arbitrary side effects,
- mutable global state,
- non-deterministic libraries.

Exact restrictions depend on SDK and language, so always follow the SDK's Workflow sandbox / determinism rules.

## A useful code review question

When reviewing Workflow code, ask:

> "If this exact function ran again tomorrow against the same history, could it make a different decision?"

If yes, investigate.

## The "outside world" boundary

```text
             Deterministic
                 World
                  │
                  ▼
              Workflow
                  │
             schedules
                  │
                  ▼
              Activity
                  │
             external work
                  │
       ┌──────────┼──────────┐
       ▼          ▼          ▼
     HTTP        DB       Payment
```

This boundary is one of the most useful things to recognize in a Temporal codebase.

## Common mistakes

### Mistake 1: `Date.now()`

Move time-sensitive behavior into Temporal's Workflow-safe time APIs or use an Activity when real wall-clock interaction is required.

### Mistake 2: `Math.random()`

Use a deterministic mechanism or move random generation into an Activity if true randomness is required.

### Mistake 3: Direct HTTP

Put the HTTP request in an Activity.

### Mistake 4: Direct database calls

Put the database operation in an Activity.

### Mistake 5: Side effects during Workflow execution

Do not send an email, charge a card, or publish an event directly from Workflow code.

## Key takeaway

Determinism is not an abstract academic rule.

It exists because Temporal may replay your Workflow.

> **Write Workflow code so replay produces the same durable decisions. Put the outside world behind Activities.**
