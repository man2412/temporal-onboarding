# 5. Workflow Execution

**Difficulty:** ⭐⭐☆☆☆  
**Time:** ~15 minutes

This chapter follows one Workflow from start to finish.

## Step 1: Application starts the Workflow

```ts
const handle = await client.workflow.start(orderWorkflow, {
  args: [{ orderId: "order-123" }],
  taskQueue: "order-tasks",
  workflowId: "order-123",
});
```

The Client sends the request to Temporal.

## Step 2: Temporal records the Workflow start

Temporal creates the Workflow Execution and schedules the required work.

```text
Application
   ↓
Temporal Client
   ↓
Temporal Server
```

## Step 3: Task is routed to a Task Queue

```text
Temporal Server
   ↓
order-tasks
```

## Step 4: Worker picks up work

A Worker polling `order-tasks` receives a task.

```text
order-tasks
   ↓
Worker
```

Workers use long polling: they wait for work rather than continuously hammering the server with empty requests. The source explains that an apparently idle Worker is normally just waiting for tasks. fileciteturn0file0L1095-L1117

## Step 5: Workflow executes

The Workflow may reach:

```ts
await chargePayment(order.payment);
```

Conceptually, the Workflow is asking Temporal to schedule an Activity.

## Step 6: Activity executes

The Worker executes the Activity.

```text
Workflow
   ↓
Temporal
   ↓
Task
   ↓
Worker
   ↓
Activity
   ↓
Payment API
```

## Step 7: Result is recorded

The Activity completes and its result becomes part of the durable execution history.

The Workflow can continue:

```text
Charge Payment
   ↓
Reserve Inventory
   ↓
Create Shipment
```

## Step 8: Application optionally waits

Starting a Workflow does not mean waiting for it to finish.

```ts
const handle = await client.workflow.start(...);

// continue doing other work

const result = await handle.result();
```

This matters because a Workflow can run for seconds, days, or much longer.

The source explicitly explains that `start()` returns promptly and `handle.result()` is the separate operation that waits for completion. fileciteturn1file11L1547-L1555

---

## End-to-end diagram

```text
User
 ↓
Application
 ↓
Temporal Client
 ↓
Temporal Server
 ↓
Task Queue
 ↓
Worker
 ↓
Workflow
 ↓
Activity
 ↓
External API
 ↓
Activity Result
 ↓
Event History
 ↓
Workflow continues
```

## What if the Worker crashes?

Suppose:

```text
Payment completed
   ↓
Worker crashes
   ↓
Inventory not yet completed
```

Temporal already has durable knowledge of the completed payment.

When another Worker becomes available:

```text
New Worker
   ↓
Reads history
   ↓
Reconstructs Workflow state
   ↓
Continues
```

This is the central reason Temporal is different from a normal in-memory process.

## A critical distinction

### Workflow Execution lifetime

How long the business process exists.

### Worker process lifetime

How long one Worker process is alive.

They are independent.

```text
Workflow: ────────────────────────────────
Worker A: ────────┐
                  └── Worker B: ─────────
```

A Worker can restart while the Workflow continues.

## Key takeaway

The normal execution path is:

```text
Start
 → Schedule
 → Worker executes
 → Record result
 → Continue
```

The recovery path is:

```text
Worker failure
 → New Worker
 → Replay history
 → Rebuild state
 → Continue
```
