# End-to-End Execution

```text
Application
    │
    │ client.workflow.start()
    ▼
Temporal Server
    │
    │ create Workflow + schedule task
    ▼
Task Queue
    │
    │ poll / long poll
    ▼
Worker
    │
    │ execute Workflow code
    ▼
Workflow
    │
    │ schedule Activity
    ▼
Activity
    │
    │ external side effect
    ▼
External Service
    │
    │ result
    ▼
Temporal Server
    │
    │ record history
    ▼
Workflow continues
    │
    ▼
Workflow completes
    │
    ▼
Client may await handle.result()
```
