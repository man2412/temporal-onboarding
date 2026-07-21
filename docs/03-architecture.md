# 3. Architecture

**Difficulty:** ⭐⭐☆☆☆  
**Time:** ~15 minutes

## The complete picture

```text
User
  ↓
Your Application
  ↓
Temporal Client
  ↓
Temporal Server / Cluster
  ↓
Task Queue
  ↓
Worker
  ↓
Workflow
  ↓
Activity
  ↓
External systems
```

The Temporal Server does not execute your business logic. Workers execute your code while the server coordinates and tracks progress. fileciteturn0file0L373-L383

---

## Temporal Server / Cluster

A **Temporal Server** is the software that coordinates Workflow Execution.

A **cluster** is the server-side system running as a reliable distributed service, with its supporting persistence and infrastructure.

The server is responsible for things such as:

- accepting Workflow requests,
- scheduling work,
- tracking execution state,
- recording history,
- coordinating timers and signals,
- managing retries and task delivery.

Think of it as the control plane for durable execution.

## Frontend Service

The Frontend Service is the entry point for requests from clients.

A useful analogy is a receptionist:

```text
Client
  ↓
Frontend
  ↓
Correct internal Temporal service
```

The client does not need to know the internal service topology.

## Persistence

Temporal needs durable storage so that execution history survives process and machine failures.

The conversation described the database as the durable notebook that lets Temporal know what happened before a crash. fileciteturn0file0L151-L161

The exact persistence architecture depends on the deployment and Temporal version. For onboarding, remember the responsibility:

> **Persistent history is what allows the system to reconstruct durable execution state.**

## Client

A Client is application-side code that communicates with Temporal.

Typical operations include:

- start a Workflow,
- get a Workflow handle,
- retrieve a result,
- signal a Workflow,
- query a Workflow,
- terminate or otherwise interact with a Workflow.

Conceptually:

```text
Application
    ↓
Connection
    ↓
Client
    ↓
Temporal Server
```

The source example uses `Connection.connect()` and a `Client` to start a Workflow. fileciteturn1file6L945-L969

## Worker

A Worker is a running process that:

- connects to Temporal,
- polls one or more Task Queues,
- executes registered Workflow code,
- executes registered Activity code,
- reports results back.

Workers are long-running processes. A Worker can execute many short Workflows, while a single Workflow can survive multiple Worker restarts. fileciteturn0file0L826-L836

## Task Queue

A Task Queue is a named routing mechanism.

```text
Temporal Server
      ↓
"order-tasks"
      ↓
Workers polling "order-tasks"
```

Workers only receive tasks from the queues they poll.

This gives you a natural way to separate workloads:

```text
payment-tasks
email-tasks
image-processing
order-tasks
```

Task Queue names are case-sensitive; descriptive, short names are easier to operate than cryptic abbreviations. fileciteturn0file0L837-L840

## gRPC, Protocol Buffers, TLS

You do not need to master these before writing Workflows.

At a high level:

- **gRPC**: communication between services and clients.
- **Protocol Buffers**: structured message format.
- **TLS**: encryption for data in transit.

The important onboarding idea is that these are infrastructure details supporting reliable communication, not core Workflow concepts.

## Optional supporting components

### Search

Search infrastructure can make it easier to find Workflows by attributes or fields in large installations.

### Metrics

Prometheus-style metrics can collect operational data.

### Dashboards

Grafana-style dashboards can visualize those metrics.

These are valuable in production, but they should not distract from the first mental model.

## Architecture in one diagram

```text
                 ┌─────────────────┐
                 │ Your Application│
                 │  Temporal Client│
                 └────────┬────────┘
                          │
                          ▼
                 ┌─────────────────┐
                 │ Temporal Server │
                 │  / Cluster      │
                 └────────┬────────┘
                          │
                   creates tasks
                          │
                          ▼
                 ┌─────────────────┐
                 │   Task Queue    │
                 └────────┬────────┘
                          │
                       polls
                          │
                          ▼
                 ┌─────────────────┐
                 │     Worker      │
                 │ Workflow + Acts │
                 └────────┬────────┘
                          │
                          ▼
                 ┌─────────────────┐
                 │ External Systems│
                 │ DB/API/Payment  │
                 └─────────────────┘
```

## Key takeaway

The architecture is easier when you keep two worlds separate:

**Control / durability**

```text
Client
Temporal Server
Task Queue
Event History
```

**Code execution**

```text
Worker
Workflow code
Activity code
External systems
```
