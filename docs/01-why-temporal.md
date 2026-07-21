# 1. Why Temporal Exists

**Difficulty:** ⭐☆☆☆☆  
**Time:** ~10 minutes

## The problem

Imagine an order flow:

```text
Save Order
   ↓
Charge Card
   ↓
Reserve Inventory
   ↓
Create Shipment
   ↓
Send Confirmation
```

Some steps take seconds. Others may take hours. Some fail transiently. Some require a human decision.

Without durable orchestration, application code has to remember:

- Which steps completed?
- Which step failed?
- Should it retry?
- Where should execution resume after a crash?
- What if the process restarts tomorrow?
- What if the customer responds three days later?

That bookkeeping quickly becomes business logic of its own.

## What Temporal gives you

Temporal provides a durable execution model:

```text
Start Workflow
      ↓
Record execution progress
      ↓
Run work through Workers
      ↓
Persist the resulting history
      ↓
Recover after failure
      ↓
Continue from the durable state
```

The core idea is not "Temporal runs my application."

The better mental model is:

> **Your application does the work. Temporal makes the orchestration durable.**

The source conversation repeatedly separated these responsibilities: Workers execute application code, the Temporal Server coordinates and tracks execution, and persistence makes recovery possible. fileciteturn0file0L373-L383

## Why ordinary retries are not enough

A retry around an HTTP request can help with a transient network failure:

```ts
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    return await chargeCard();
  } catch {
    // retry
  }
}
```

But a real business process is larger:

```text
Charge Card
   ↓
Worker crashes
   ↓
Process restarts
   ↓
Did payment succeed?
Did inventory reserve?
Did shipment start?
```

A local retry loop does not give you durable knowledge of the whole process.

Temporal's model is closer to:

```text
Workflow
   ↓
Schedule work
   ↓
Record what happened
   ↓
Continue
   ↓
Recover and replay if needed
```

## Intuition

Think of Temporal as a highly reliable coordinator.

- The **Workflow** is the plan.
- The **Activity** is the real-world task.
- The **Worker** is the employee doing the task.
- The **Temporal Server** coordinates and records progress.
- The **Event History** is the durable record of what happened.

The manager does not cook the food. The chef does. The manager makes sure the order is tracked and does not disappear.

## When Temporal is a good fit

Temporal is especially useful for:

- multi-step business processes,
- long-running workflows,
- asynchronous operations,
- human approval flows,
- payment and fulfillment processes,
- retries and transient failures,
- scheduled or delayed work,
- processes that must survive restarts,
- distributed workflows spanning multiple services.

## When Temporal may be unnecessary

If the work is simply:

```text
HTTP request
  ↓
one database write
  ↓
HTTP response
```

you may not need a durable Workflow.

Temporal becomes more valuable as the process becomes:

```text
Start
 ↓
Call service A
 ↓
Wait
 ↓
Retry if needed
 ↓
Call service B
 ↓
Wait for user
 ↓
Wait 30 days
 ↓
Run another process
 ↓
Finish
```

## Key takeaway

Temporal is best understood as **durable orchestration**.

It is not a replacement for your business application. It is the infrastructure that lets your application express long-running, failure-prone processes without manually rebuilding all the state-management machinery.

> **Rule of thumb:** If a business process must reliably continue even when machines, processes, or Workers restart, Temporal is worth considering.
