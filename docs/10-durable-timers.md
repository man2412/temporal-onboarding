# 10. Durable Timers

**Difficulty:** ⭐⭐⭐☆☆  
**Time:** ~10 minutes

A normal application sleep is tied to a running process.

A Temporal timer is tied to the durable Workflow.

That distinction is enormous.

## The problem

Imagine:

```text
Order delivered
   ↓
Wait 30 days
   ↓
Refund window expires
```

A normal server process should not stay alive for 30 days just to remember a deadline.

Temporal lets the Workflow express durable waiting.

Conceptually:

```ts
await sleep("30 days");
```

The exact SDK syntax depends on the language and API version; the important idea is that the Workflow can wait durably.

## What happens?

```text
Workflow reaches timer
       ↓
Timer is scheduled
       ↓
Worker does not need to remain busy
       ↓
Worker can restart
       ↓
Time passes
       ↓
Temporal makes the Workflow runnable again
       ↓
Workflow continues
```

The source conversation describes this as one of Temporal's superpowers: a Workflow can wait for a long duration while Workers restart or shut down, then continue later. fileciteturn2file5L710-L727

## Example

```text
Order placed
   ↓
Payment
   ↓
Shipping
   ↓
Wait for delivery
   ↓
Delivery Signal
   ↓
Wait 30 days
   ↓
Refund window closes
```

The Workflow does not need to implement:

```text
setTimeout(...)
database deadline
cron job
polling loop
```

for the core durable wait.

## Timer vs Activity

Use a Timer when the requirement is:

> "Wait until time X."

Use an Activity when the requirement is:

> "Do work in the external world."

Example:

```text
Wait 30 days        → Timer
Send reminder email → Activity
```

## Common mistakes

### Using an Activity to sleep

A long Activity just to wait is usually the wrong abstraction.

### Polling for time

Prefer a durable timer.

### Forgetting the business meaning

A timer is easy to create. The harder question is what should happen when it fires.

Make the Workflow's business intent explicit.

## Key takeaway

```text
Timer = durable waiting
Activity = external work
```

If the requirement is "wake me up later," think Timer first.
