# 16. Temporal Cheat Sheet

## The one-line model

```text
Workflow decides
Activity works
Worker executes
Client interacts
Task Queue routes
Temporal Server coordinates
Event History records
Replay recovers
Signal tells
Query asks
Timer waits
Child Workflow delegates
```

---

## Core components

| Concept | Remember this |
|---|---|
| Workflow | Durable orchestration logic |
| Activity | External / side-effecting work |
| Worker | Executes Workflow and Activity code |
| Client | Starts and interacts with Workflows |
| Task Queue | Routes tasks to Workers |
| Temporal Server | Coordinates execution |
| Event History | Durable execution record |
| Replay | Reconstructs Workflow state |
| Signal | Sends information into a Workflow |
| Query | Reads Workflow state |
| Timer | Durable waiting |
| Child Workflow | Another durable business process |

---

## The architecture

```text
Application
    ↓
Client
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
External System
```

---

## The recovery model

```text
Worker crashes
    ↓
New Worker
    ↓
Read Event History
    ↓
Replay Workflow
    ↓
Reuse recorded Activity results
    ↓
Rebuild state
    ↓
Continue
```

---

## The determinism rule

```text
Same Input
+
Same History
=
Same Workflow Decisions
```

Avoid direct:

```text
HTTP
DB
Randomness
Wall-clock time
External side effects
```

inside Workflow code.

---

## The Activity rule

For every Activity, ask:

```text
Timeout?
Retry policy?
Idempotent?
Heartbeat?
Cancellation?
Compensation?
Observability?
```

---

## Primitive decision table

| Requirement | Primitive |
|---|---|
| Orchestrate business process | Workflow |
| Call external system | Activity |
| Start Workflow | Client |
| Execute code | Worker |
| Route tasks | Task Queue |
| Receive external event | Signal |
| Read current state | Query |
| Wait for time | Timer |
| Run another durable process | Child Workflow |

---

## Debugging checklist

### Workflow is not progressing

Check:

- Is a Worker running?
- Is it polling the correct Task Queue?
- Is the Workflow waiting on a Signal?
- Is it waiting on a Timer?
- Is an Activity stuck or retrying?

### Activity keeps failing

Check:

- timeout,
- retry policy,
- external service,
- input,
- idempotency,
- Worker logs.

### Replay / nondeterminism error

Check recent Workflow code changes:

- `Date.now()`
- `Math.random()`
- external I/O
- changed command order
- changed timer behavior
- changed Signal / Child Workflow logic

### Duplicate side effect

Check:

- Activity idempotency,
- retry behavior,
- idempotency keys,
- external transaction semantics.

---

## Production checklist

```text
[ ] Workflow deterministic
[ ] External I/O in Activities
[ ] Activities have timeouts
[ ] Retry policies intentional
[ ] Side effects idempotent
[ ] Long Activities heartbeat
[ ] Cancellation understood
[ ] Task Queue names descriptive
[ ] Workflow IDs meaningful
[ ] Signals used for external input
[ ] Queries used for read-only state
[ ] Long histories considered
[ ] Continue-As-New considered
[ ] Workflow versioning strategy defined
[ ] Metrics and logs available
```

---

## The mental model to memorize

```text
            "What should happen?"
                    │
                    ▼
                Workflow
                    │
                    │ schedules
                    ▼
                Activity
                    │
                    │ executes
                    ▼
            External System

Worker executes both.
Temporal Server coordinates.
Event History remembers.
Replay reconstructs.
```

---

## Final rule

> **If you can explain why a piece of code is a Workflow, Activity, Worker, Client, Signal, Query, Timer, or Child Workflow, you probably understand the architecture well enough to start contributing.**
