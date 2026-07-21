# Replay

```text
Original Execution

Workflow
   │
   ▼
Activity
   │
   ▼
Activity Result
   │
   ▼
Event History
   │
   ▼
Worker crashes


Recovery

New Worker
   │
   ▼
Reads Event History
   │
   ▼
Replays Workflow code
   │
   ▼
Matches recorded decisions
   │
   ▼
Reuses recorded Activity results
   │
   ▼
Rebuilds Workflow state
   │
   ▼
Continues execution
```

The critical boundary is:

```text
Workflow code → deterministic decisions
Activity code → external side effects
```
