# 9. Signals and Queries

**Difficulty:** ⭐⭐⭐⭐☆  
**Time:** ~20 minutes

Signals and Queries solve two opposite communication problems.

```text
Signal → send information into a Workflow
Query  → read information from a Workflow
```

---

## Signals

A Signal is a message sent to a running Workflow.

Use Signals when the outside world needs to tell the Workflow something.

Example:

```text
Order Workflow
   ↓
Waiting for payment
   ↓
Customer pays
   ↓
PaymentReceived Signal
   ↓
Workflow wakes up
```

This is better than polling:

```text
Check payment?
Check payment?
Check payment?
Check payment?
```

The source conversation uses exactly this mental model for a `PaymentReceived` signal. fileciteturn2file11L1630-L1653

### Example

```ts
import { defineSignal, setHandler } from "@temporalio/workflow";

export const paymentReceived = defineSignal<[string]>(
  "paymentReceived",
);

export async function orderWorkflow() {
  let paymentId: string | undefined;

  setHandler(paymentReceived, (id) => {
    paymentId = id;
  });

  // Workflow can wait for paymentId to be populated.
}
```

Conceptually:

```text
External System
      │
      │ Signal
      ▼
Temporal Server
      │
      ▼
Running Workflow
```

---

## Queries

A Query reads Workflow state.

Example:

```text
Frontend
  ↓
"What is the order status?"
  ↓
Workflow
  ↓
"Waiting for shipment"
```

A Query is for observing state, not changing it.

Examples:

- current order status,
- current approval stage,
- current shipping state,
- current progress.

The source describes Queries as asking a Workflow for its current state without changing the process. fileciteturn2file5L701-L710

---

## Signal vs Query

| Need | Use |
|---|---|
| Tell Workflow something happened | Signal |
| Ask Workflow for current state | Query |
| Start a new business process | Start Workflow |
| Wait for a fixed duration | Timer |
| Run external work | Activity |

---

## Signal flow

```text
Workflow waiting
      ↓
External event
      ↓
Signal sent
      ↓
Temporal Server
      ↓
Workflow receives Signal
      ↓
State changes
      ↓
Workflow continues
```

## Query flow

```text
Client
  ↓
Query
  ↓
Temporal Server
  ↓
Workflow state
  ↓
Response
```

## Signals are durable communication

Do not think of a Signal as a random function call into a process.

Think:

> "The external world has provided new information to the durable Workflow."

This is especially useful for:

- approvals,
- payments,
- shipment updates,
- human decisions,
- callbacks,
- asynchronous external events.

## Common mistakes

### Polling instead of signaling

If an external event can push information into the Workflow, a Signal is often cleaner.

### Using a Query to mutate state

Queries should be read-only.

### Treating Signals as guaranteed business transactions

A Signal communicates with a Workflow, but your business process still needs careful semantics around duplicates, ordering, and validation.

## Key takeaway

Remember:

```text
Signal = "Here is new information."
Query  = "What is your current state?"
```

Together they let a long-running Workflow interact with the outside world without turning the Workflow into a constantly polling process.
