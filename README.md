# Temporal Onboarding Handbook

> A practical, production-oriented Temporal onboarding path designed to get a new engineer from zero to productive in roughly **2–4 hours**, without turning onboarding into a 30+ hour course marathon.

**Audience:** Backend, platform, and AI engineers  
**Prerequisites:** Basic programming, async programming concepts, and basic TypeScript/JavaScript  
**Running example:** An e-commerce order system  
**Primary goal:** Understand *how Temporal thinks*, then read and modify a real Temporal codebase with confidence.

---

## The 30-second mental model

```text
Workflow       → decides and orchestrates
Activity       → performs external / side-effecting work
Worker         → executes Workflow and Activity code
Temporal Server→ coordinates work and persists execution history
Task Queue     → routes tasks to Workers
Client         → starts and interacts with Workflow Executions
Event History  → durable record used to reconstruct Workflow state
Replay         → rebuilds Workflow state from history after failure/restart
```

The single most important rule:

> **If code interacts with the outside world, it usually belongs in an Activity.**

That means HTTP calls, databases, payments, email, object storage, third-party APIs, and other side effects should not be performed directly from Workflow code.

---

## Start here

### Foundations
1. [Why Temporal Exists](docs/01-why-temporal.md)
2. [Mental Model](docs/02-mental-model.md)
3. [Architecture](docs/03-architecture.md)
4. [Core Components](docs/04-core-components.md)

### The conceptual core
5. [Workflow Execution](docs/05-workflow-execution.md)
6. [Event History & Replay](docs/06-event-history-replay.md)
7. [Determinism](docs/07-determinism.md)

### Building applications
8. [Activities](docs/08-activities.md)
9. [Signals and Queries](docs/09-signals-and-queries.md)
10. [Durable Timers](docs/10-durable-timers.md)
11. [Child Workflows](docs/11-child-workflows.md)
12. [Workflow Versioning](docs/12-versioning.md)

### Production
13. [Production Best Practices](docs/13-production-best-practices.md)
14. [Decision Tree](docs/14-decision-tree.md)
15. [Common Mistakes](docs/15-common-mistakes.md)
16. [Cheat Sheet](docs/16-cheat-sheet.md)

---

## Quick navigation

| I need to... | Read |
|---|---|
| Understand why Temporal exists | [Why Temporal Exists](docs/01-why-temporal.md) |
| Understand the architecture | [Architecture](docs/03-architecture.md) |
| Know what code goes where | [Core Components](docs/04-core-components.md) |
| Understand what happens after `workflow.start()` | [Workflow Execution](docs/05-workflow-execution.md) |
| Understand crashes and recovery | [Event History & Replay](docs/06-event-history-replay.md) |
| Know what is safe inside a Workflow | [Determinism](docs/07-determinism.md) |
| Call APIs / databases / external systems | [Activities](docs/08-activities.md) |
| Wait for external input | [Signals and Queries](docs/09-signals-and-queries.md) |
| Read current Workflow state | [Signals and Queries](docs/09-signals-and-queries.md) |
| Wait days or months | [Durable Timers](docs/10-durable-timers.md) |
| Split a large business process | [Child Workflows](docs/11-child-workflows.md) |
| Change Workflow code safely | [Workflow Versioning](docs/12-versioning.md) |
| Decide which Temporal primitive to use | [Decision Tree](docs/14-decision-tree.md) |
| Review common failure modes | [Common Mistakes](docs/15-common-mistakes.md) |
| Refresh everything quickly | [Cheat Sheet](docs/16-cheat-sheet.md) |

---

## Running example

The handbook evolves one system throughout:

```text
Customer
   │
   ▼
Client starts Order Workflow
   │
   ▼
Validate Order Activity
   │
   ▼
Charge Payment Activity
   │
   ▼
Reserve Inventory Activity
   │
   ▼
Create Shipment Activity
   │
   ▼
Wait for Delivery Signal
   │
   ▼
30-day refund / confirmation Timer
   │
   ▼
Invoice Child Workflow
   │
   ▼
Version 2 adds SMS notification
```

The point is not to build a complete commerce platform. The point is to show how Temporal primitives compose into a production-style application.

---

## Repository structure

```text
temporal-onboarding/
├── README.md
├── docs/
│   ├── 01-why-temporal.md
│   ├── 02-mental-model.md
│   ├── 03-architecture.md
│   ├── 04-core-components.md
│   ├── 05-workflow-execution.md
│   ├── 06-event-history-replay.md
│   ├── 07-determinism.md
│   ├── 08-activities.md
│   ├── 09-signals-and-queries.md
│   ├── 10-durable-timers.md
│   ├── 11-child-workflows.md
│   ├── 12-versioning.md
│   ├── 13-production-best-practices.md
│   ├── 14-decision-tree.md
│   ├── 15-common-mistakes.md
│   └── 16-cheat-sheet.md
├── examples/
│   ├── package.json
│   ├── workflows.ts
│   ├── activities.ts
│   ├── worker.ts
│   ├── client.ts
│   └── order-workflow.ts
├── diagrams/
│   ├── architecture.md
│   ├── execution-flow.md
│   ├── replay.md
│   └── signals.md
└── assets/
```

---

## One principle to carry into the codebase

When reading an unfamiliar Temporal application, ask:

1. **What is the Workflow?** What business process is being coordinated?
2. **What are the Activities?** Where does real external work happen?
3. **Which Worker runs them?** What Workflow and Activity code is registered?
4. **Which Task Queue connects them?**
5. **How is the Workflow started?** Find the Client or API handler.
6. **What can wake it up?** Look for Signals, timers, and child Workflows.
7. **What happens if a Worker dies?** Trace history, retries, and replay.
8. **What happens when code changes?** Check Workflow versioning and deployment strategy.

If you can answer those eight questions, you can usually start contributing.

---

## Source basis

This handbook was assembled from the supplied conversation transcript and its teaching material. The source explicitly emphasized:
- a 2–4 hour onboarding target,
- simple explanations with production-oriented intuition,
- one consistent e-commerce example,
- clickable module navigation,
- replay and determinism before deeper Activity topics,
- no interview-question section,
- diagrams and code examples,
- and a repository-style structure rather than one giant document.

See the supplied source document for the original conversation context and course-derived material. fileciteturn0file0L299-L313
