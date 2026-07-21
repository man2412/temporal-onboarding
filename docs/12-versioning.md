# 12. Workflow Versioning

**Difficulty:** ⭐⭐⭐⭐⭐  
**Time:** ~20 minutes

Workflow code is special because old Workflow Executions can still be running when you deploy new code.

## The problem

Version 1:

```text
Order
 ↓
Charge Payment
 ↓
Send Email
```

Version 2:

```text
Order
 ↓
Charge Payment
 ↓
Send Email
 ↓
Send SMS
```

Now imagine an old Workflow started under Version 1.

If the Worker restarts and replays that Workflow using Version 2 code, the new code may make different decisions.

That can violate determinism.

## The key idea

Workflow code is not just "application code."

It is part of the execution history contract.

You must evolve it safely.

## Safe evolution

The exact mechanism depends on your SDK and deployment model. Common Temporal strategies include:

- Workflow code versioning APIs,
- Worker Versioning / deployment routing,
- compatible changes,
- staged migration.

The important onboarding rule is:

> **Never casually change the behavior of a Workflow that may still have old executions in flight.**

## Example

Imagine:

```text
Old execution
  ↓
expects:
Payment → Email

New code
  ↓
does:
Payment → Email → SMS
```

If the new decision appears during replay of the old execution, history may no longer match the new Workflow behavior.

## Versioning mental model

```text
Old Workflow Executions
        ↓
Need old-compatible behavior
        ↓
New Workflow Executions
        ↓
Can use new behavior
```

## What changes are risky?

Potentially risky changes include:

- changing the order of Workflow commands,
- removing a previously executed branch,
- changing timer behavior,
- changing Child Workflow behavior,
- changing Signal handling semantics,
- introducing non-deterministic behavior.

## What is usually safer?

The exact safety depends on the SDK and deployment approach, but generally:

- adding new Activities behind compatible logic,
- adding new Workflow paths carefully,
- changing Activity implementation without changing Workflow command structure,
- using explicit versioning mechanisms when behavior changes.

## Deployment thinking

When deploying Workflow changes, ask:

1. What Workflows are currently running?
2. Could old code be replayed?
3. Will new code produce the same decisions for old history?
4. How will Workers of different versions coexist?
5. Do we need version routing or explicit Workflow versioning?

## Continue-As-New and versioning

Continue-As-New can be useful for long-running processes because it starts a fresh execution with a new history.

But it is not a substitute for safe code evolution.

## Key takeaway

> **Workflow code is durable behavior. Treat changes to it like schema migrations or API compatibility changes.**

If you are changing Workflow logic in production, versioning should be part of the design—not an afterthought.
