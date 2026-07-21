# 2. Mental Model

**Difficulty:** ⭐☆☆☆☆  
**Time:** ~10 minutes

The fastest way to become productive with Temporal is to stop thinking of it as "another backend framework."

Think in responsibilities.

## The restaurant analogy

```text
Customer
   ↓
Manager
   ↓
Chef
```

Map that to Temporal:

```text
Application / Client
        ↓
Temporal Server
        ↓
Worker
```

- The application asks for a business process to start.
- Temporal tracks the process.
- The Worker performs the actual code execution.

The Worker is the running program that executes Workflow and Activity code. The source material stresses that Workflows make no progress unless a Worker is available on the relevant Task Queue. fileciteturn0file0L919-L934

## The orchestra analogy

A Workflow is like a conductor.

The conductor decides:

```text
Play payment
   ↓
Wait
   ↓
Play inventory
   ↓
Wait
   ↓
Play shipping
```

The conductor does not play every instrument.

Similarly:

```text
Workflow
   ↓
requests Activity
   ↓
Worker executes Activity
```

> **Intuition 💡**  
> The Workflow decides *what should happen next*. Activities perform *the real work*.

## The sticky-note analogy

Imagine a process with sticky notes:

```text
[Order started]
[Payment complete]
[Inventory reserved]
[Shipment created]
```

If the computer crashes, the important question is not:

> "What was the process's in-memory state?"

It is:

> "What durable facts do we have about what happened?"

Temporal's Event History provides the durable record from which Workflow state can be reconstructed.

## Normal backend thinking vs Temporal thinking

### Traditional

```text
Request
  ↓
Run code
  ↓
Return response
```

### Temporal

```text
Start Workflow
  ↓
Workflow decides
  ↓
Schedule Activity
  ↓
Worker executes
  ↓
Record result
  ↓
Continue
  ↓
Replay if recovery is needed
```

The conversation identified this mental shift as one of the biggest conceptual hurdles. fileciteturn1file8L1160-L1184

## The five questions to ask

Whenever you see Temporal code, ask:

### 1. What is the durable business process?

Usually the Workflow.

### 2. What is external work?

Usually Activities.

### 3. Who executes code?

Workers.

### 4. How does work reach the Worker?

Through Task Queues.

### 5. How does the outside world interact with the process?

Usually through:

- Client operations,
- Signals,
- Queries,
- timers,
- child Workflows.

## A practical mental map

```text
                    ┌────────────────────┐
                    │   Your Application  │
                    │   / API / Client    │
                    └─────────┬──────────┘
                              │
                              ▼
                    ┌────────────────────┐
                    │   Temporal Server  │
                    │ coordinates +      │
                    │ persists history   │
                    └─────────┬──────────┘
                              │
                              ▼
                       ┌─────────────┐
                       │ Task Queue  │
                       └──────┬──────┘
                              │
                              ▼
                       ┌─────────────┐
                       │   Worker    │
                       └──────┬──────┘
                              │
                 ┌────────────┴────────────┐
                 ▼                         ▼
             Workflow                  Activity
           orchestration             external work
```

## Key takeaway

Remember this sentence:

> **Workflow decides. Activity works. Worker executes. Temporal remembers.**

If you keep these boundaries clear, most of Temporal becomes much easier.
