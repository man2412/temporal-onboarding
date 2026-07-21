# 6. Event History & Replay

**Difficulty:** ⭐⭐⭐⭐☆  
**Time:** ~20 minutes

This is the most important conceptual chapter.

If you understand replay, many other Temporal concepts become intuitive.

## What is Event History?

Event History is the durable record of what happened during a Workflow Execution.

Think of it as:

```text
Workflow Started
Activity Scheduled
Activity Completed
Timer Started
Signal Received
Activity Scheduled
Activity Failed
Activity Retried
Workflow Completed
```

It is not a snapshot of JavaScript memory.

Temporal does not simply save:

```text
variables
objects
stack
heap
```

Instead, it records the durable events and commands that describe execution.

The source conversation explicitly contrasts stored execution events with ordinary in-memory variables and stack state. fileciteturn2file11L1584-L1596

## Why replay exists

Imagine:

```text
Workflow starts
   ↓
Payment Activity completes
   ↓
Worker crashes
```

A new Worker must reconstruct the Workflow's state.

It can use:

```text
Event History
   ↓
Replay Workflow code
   ↓
Rebuild state
   ↓
Continue from the right point
```

## The key rule

During replay, previously completed Activities are not simply performed again as if nothing happened.

Conceptually:

```text
Original run:
Workflow
  ↓
Activity executes
  ↓
Result recorded

Replay:
Workflow code runs again
  ↓
History says Activity already completed
  ↓
Recorded result is reused
  ↓
Workflow continues
```

This is why directly calling an external API from Workflow code is dangerous.

If replay executes:

```ts
await fetch("https://payment.example");
```

the same external operation could happen again.

That violates the intended durable execution model.

---

## Replay mental model

```text
Worker crashes
     ↓
New Worker starts
     ↓
Reads Event History
     ↓
Runs Workflow code
     ↓
Matches decisions with history
     ↓
Reuses recorded Activity results
     ↓
Reconstructs state
     ↓
Continues
```

## Example

Original:

```text
1. Workflow started
2. Payment Activity scheduled
3. Payment Activity completed → "paid"
4. Worker crashes
```

Replay:

```text
1. Workflow starts again from code
2. History says payment was already scheduled
3. History says payment completed
4. Reuse "paid"
5. Continue to inventory
```

The Activity does not need to charge the card again.

## Why this changes how you write code

You must write Workflow code that behaves predictably when replayed.

That means:

- avoid arbitrary external side effects,
- avoid non-deterministic operations,
- use Temporal's Workflow-safe APIs,
- keep external interactions in Activities.

## Event History is not a normal database

Do not think:

> "I'll just read the Workflow's variables from the database."

Think:

> "Temporal can reconstruct the Workflow's durable state by replaying the Workflow against its recorded history."

That distinction matters.

## Long-running Workflows and history growth

Long-running Workflows can accumulate large histories.

A common solution is **Continue-As-New**:

```text
Long Workflow
   ↓
History grows
   ↓
Replay becomes expensive
   ↓
Continue-As-New
   ↓
Fresh execution
   ↓
Carry forward current state
```

This keeps the logical process going while starting a new execution with a fresh history.

## Key takeaway

The most important mental equation is:

```text
Workflow Code
+
Event History
=
Reconstructed Workflow State
```

Replay is not "run everything from scratch and repeat side effects."

It is the mechanism by which Temporal reconstructs durable Workflow state while honoring what has already happened.

> **If you understand replay, you understand why determinism and Activities matter.**
