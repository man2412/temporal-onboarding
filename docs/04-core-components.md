# 4. Core Components

**Difficulty:** ⭐⭐☆☆☆  
**Time:** ~20 minutes

This chapter answers: **What goes in each file and why?**

The TypeScript SDK examples in the source conversation commonly separate four files:

```text
workflows.ts
activities.ts
worker.ts
client.ts
```

The source describes their responsibilities as Workflow definition, business logic, Worker startup/registration, and client-side Workflow startup respectively. fileciteturn1file6L910-L918

---

## Workflow

### Definition

A Workflow is durable orchestration logic.

It describes the business process:

```text
Validate
  ↓
Charge
  ↓
Reserve
  ↓
Ship
  ↓
Wait
```

### What it should do

- make decisions,
- coordinate Activities,
- wait on Signals,
- wait on timers,
- start Child Workflows,
- maintain durable Workflow state.

### What it should not do

Do not put external side effects directly in Workflow code.

Bad:

```ts
export async function order() {
  const response = await fetch("https://payment.example");
  return response.json();
}
```

Better:

```ts
const { chargePayment } = proxyActivities<typeof activities>({
  startToCloseTimeout: "1 minute",
});

export async function order() {
  return await chargePayment();
}
```

The source material repeatedly emphasizes that the Workflow does not execute the Activity itself; it requests the Activity through Temporal and waits for its result. fileciteturn0file0L716-L736

---

## Activity

### Definition

An Activity is where real external work happens.

Examples:

- call a payment API,
- write to PostgreSQL,
- send email,
- upload to S3,
- call an AI service,
- publish to Kafka.

### Intuition

> If it touches the outside world, it probably belongs in an Activity.

Activities are executed by Workers.

---

## Worker

### Definition

A Worker is the running program that executes Workflow and Activity code.

Typical setup:

```ts
const worker = await Worker.create({
  workflowsPath: require.resolve("./workflows"),
  activities,
  taskQueue: "order-tasks",
});

await worker.run();
```

The source's Worker example registers Workflows, Activities, and a Task Queue, then starts polling the queue. fileciteturn0file0L789-L807

Without a Worker polling the correct Task Queue:

```text
Workflow started
   ↓
Task waiting
   ↓
No Worker
   ↓
No progress
```

---

## Client

The Client starts and interacts with Workflow Executions.

Example:

```ts
const connection = await Connection.connect();

const client = new Client({ connection });

const handle = await client.workflow.start(orderWorkflow, {
  args: [{ orderId: "order-123" }],
  taskQueue: "order-tasks",
  workflowId: "order-123",
});
```

Starting a Workflow returns a handle rather than waiting for completion. The source explicitly separates `client.workflow.start()` from `handle.result()`. fileciteturn1file6L960-L969

---

## Task Queue

A Task Queue connects scheduled work to Workers.

```text
Client
  ↓
Start Workflow
  ↓
Temporal Server
  ↓
order-tasks
  ↓
Worker polling order-tasks
```

The Worker and Workflow must agree on the Task Queue.

If they do not:

```text
Workflow → queue A
Worker   → queue B
```

the Worker will not receive the task.

---

## Workflow ID

A Workflow ID identifies a logical Workflow Execution.

Good examples:

```text
order-12345
customer-9821
payment-transaction-abc
```

A meaningful business ID is often more useful than a random ID because it lets operators find and reason about the process.

Be deliberate about uniqueness and Workflow ID reuse semantics.

---

## Workflow Handle

A Workflow Handle is a client-side way to interact with a Workflow.

Conceptually:

```text
Handle
 ├── Workflow ID
 ├── Result
 ├── Signals
 └── Queries
```

Think of it as a remote control for a running Workflow.

---

## The four-file model

```text
client.ts
   │
   │ starts
   ▼
workflows.ts
   │
   │ requests
   ▼
activities.ts
   │
   │ executed by
   ▼
worker.ts
```

### `workflows.ts`

Defines orchestration.

### `activities.ts`

Defines real business operations.

### `worker.ts`

Registers and executes them.

### `client.ts`

Starts and interacts with Workflow Executions.

---

## Key takeaway

When onboarding to an existing repository, find these boundaries first:

```text
Where are Workflows defined?
Where are Activities defined?
Where are Workers started?
Where are Clients created?
Which Task Queues connect them?
```

Once you have those answers, the codebase becomes much easier to navigate.
