# 13. Production Best Practices

**Difficulty:** ⭐⭐⭐⭐⭐  
**Time:** ~20 minutes

The goal of production Temporal engineering is not merely "the Workflow runs."

The goal is:

```text
Correct
+
Durable
+
Observable
+
Retry-safe
+
Deployable
+
Operable
```

## 1. Keep Workflows deterministic

Before merging Workflow changes, ask:

> Can replay produce different decisions?

If yes, investigate.

---

## 2. Put external work in Activities

```text
Workflow
   ↓
Activity
   ↓
External System
```

This creates a clean boundary.

---

## 3. Make Activities idempotent

Assume an Activity can be retried.

Use:

- business IDs,
- idempotency keys,
- deduplication,
- safe upserts,
- transactional boundaries where appropriate.

---

## 4. Set meaningful timeouts

At minimum, think deliberately about Activity execution time.

The source material specifically highlights `startToCloseTimeout` as a timeout that should be set for Activities. fileciteturn0file0L418-L422

For long-running Activities, consider heartbeat behavior.

---

## 5. Retry only what should be retried

Retry transient failures.

Do not blindly retry permanent failures or non-idempotent side effects.

---

## 6. Use meaningful Workflow IDs

Prefer business identifiers where appropriate:

```text
order-123
payment-456
customer-onboarding-789
```

They make operations and debugging easier.

---

## 7. Use descriptive Task Queue names

Good:

```text
order-tasks
payment-tasks
image-processing
```

Avoid:

```text
q1
abc
temp
```

The source explicitly recommends descriptive Task Queue names. fileciteturn0file0L837-L840

---

## 8. Keep Activities focused

Smaller Activities provide better:

- retry isolation,
- failure boundaries,
- observability,
- operational clarity.

---

## 9. Separate business orchestration from infrastructure

Workflow:

```text
Should we charge?
Should we retry?
Should we wait?
Should we notify?
```

Activity:

```text
Call payment API.
Write database.
Send email.
```

This separation makes the system easier to reason about.

---

## 10. Treat Worker lifecycle as independent

Do not assume:

```text
Worker restart = Workflow failure
```

A healthy Temporal system is designed so Workflows can outlive individual Worker processes.

---

## 11. Observe the right things

Monitor:

- Workflow failures,
- Activity failures,
- retry rates,
- Activity latency,
- queue latency,
- Worker availability,
- Workflow duration,
- history growth,
- stuck or unusually long processes.

Metrics and dashboards help, but operational visibility should be tied to business outcomes.

---

## 12. Plan for long-running Workflows

Ask:

- Will history grow indefinitely?
- Should we Continue-As-New?
- Does the Workflow need to wait for human input?
- Are timers appropriate?
- Can the process span deployments?

---

## 13. Plan Workflow changes before deployment

Before changing Workflow code:

```text
What is running now?
        ↓
What will replay?
        ↓
Will old history still match?
        ↓
Do we need versioning?
```

---

## 14. Use meaningful boundaries

A good architecture might look like:

```text
Order Workflow
   ├── Payment Activity
   ├── Inventory Activity
   ├── Shipping Activity
   ├── Delivery Signal
   ├── Refund Timer
   └── Invoice Child Workflow
```

Each primitive has a clear job.

---

## 15. Prefer simple Workflow code

If Workflow code is hard to understand, simplify it.

Good Workflow code often reads like business logic:

```ts
await validateOrder();
await chargePayment();
await reserveInventory();

await condition(() => deliveryConfirmed);

await createInvoice();
```

The complexity should live in the right boundary, not everywhere.

## Production review checklist

Before shipping:

- [ ] Workflow logic is deterministic.
- [ ] External I/O is in Activities.
- [ ] Activity timeouts are intentional.
- [ ] Retry policies are intentional.
- [ ] Activities are idempotent where necessary.
- [ ] Long Activities heartbeat when appropriate.
- [ ] Task Queues are named clearly.
- [ ] Workflow IDs are meaningful.
- [ ] Signals and Queries have clear semantics.
- [ ] Long-running history is considered.
- [ ] Workflow versioning strategy is understood.
- [ ] Metrics and failure visibility exist.
- [ ] Cancellation and compensation behavior are defined.

## Key takeaway

Production Temporal engineering is mostly about **making failure and change safe**.

The happy path is easy.

The engineering value appears when:

```text
Worker crashes
API fails
Network disappears
Activity retries
Human responds tomorrow
Workflow runs for months
Code is deployed
```

and the business process still behaves correctly.
