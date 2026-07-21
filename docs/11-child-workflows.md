# 11. Child Workflows

**Difficulty:** ⭐⭐⭐⭐☆  
**Time:** ~15 minutes

A Child Workflow is a Workflow started by another Workflow.

Use it when a business process is naturally composed of other durable processes.

## Example

```text
Order Workflow
   │
   ├── Payment Workflow
   │
   ├── Shipping Workflow
   │
   └── Notification Workflow
```

The source running example uses an Invoice / Notification-style Child Workflow to demonstrate decomposition of a larger business process. fileciteturn2file1L105-L135

## Why not one giant Workflow?

A giant Workflow can become hard to reason about:

```text
Order
 ├─ payment
 ├─ inventory
 ├─ shipping
 ├─ invoice
 ├─ notification
 ├─ fraud
 ├─ refunds
 └─ ...
```

Sometimes a sub-process has its own:

- lifecycle,
- failure behavior,
- retries,
- state,
- ownership,
- operational concerns.

That may be a good Child Workflow boundary.

## Child Workflow mental model

```text
Parent Workflow
      ↓
Start Child Workflow
      ↓
Child executes independently
      ↓
Parent waits / continues
```

## Example

```ts
await executeChild(invoiceWorkflow, {
  args: [{ orderId }],
  workflowId: `invoice-${orderId}`,
});
```

The exact API depends on SDK version, but the architectural idea is stable.

## When to use a Child Workflow

Good reasons:

- separate business process,
- independent lifecycle,
- meaningful operational boundary,
- reusable durable process,
- logically large sub-process.

Do not create Child Workflows merely to make every function look "distributed."

A normal function is still a normal function.

An Activity is for external work.

A Child Workflow is for another durable orchestration process.

## Child Workflow vs Activity

| Question | Use |
|---|---|
| Does this call an external API? | Activity |
| Is this another durable business process? | Child Workflow |
| Is this local orchestration logic? | Workflow function |

## Key takeaway

> **Child Workflows are a decomposition tool for durable business processes.**

Use them when the child process deserves its own Workflow lifecycle—not just because the code is getting long.
