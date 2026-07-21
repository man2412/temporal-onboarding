# 14. Decision Tree: Which Temporal Primitive Should I Use?

**Difficulty:** ⭐⭐☆☆☆  
**Time:** ~5 minutes

This is the page to bookmark.

## Start here

### Do I need to orchestrate a durable business process?

**Yes** → Workflow

```text
Order
 → Payment
 → Inventory
 → Shipping
```

---

### Does the code touch an external system?

**Yes** → Activity

```text
HTTP
Database
Payment
Email
S3
Kafka
AI API
```

---

### Does an external system need to tell the Workflow something?

**Yes** → Signal

```text
PaymentReceived
ApprovalGranted
ShipmentDelivered
```

---

### Do I only need to read current Workflow state?

**Yes** → Query

```text
"Where is my order?"
"What stage are we in?"
```

---

### Do I need to wait for a duration?

**Yes** → Timer

```text
Wait 30 days
Wait 10 minutes
Wait until a deadline
```

---

### Is this another durable business process?

**Yes** → Child Workflow

```text
Order Workflow
   ↓
Invoice Workflow
```

---

### Do I need to start or interact with a Workflow from application code?

**Yes** → Client

```text
API request
   ↓
Temporal Client
   ↓
Start Workflow
```

---

### Do I need code that executes Workflows and Activities?

**Yes** → Worker

```text
Worker
  ├── Workflow code
  └── Activity code
```

---

## One-page flow

```text
Need durable orchestration?
        │
        ├── Yes → Workflow
        │
        └── Need external work?
                │
                └── Activity

Need external input?
        │
        └── Signal

Need read-only state?
        │
        └── Query

Need durable waiting?
        │
        └── Timer

Need another durable process?
        │
        └── Child Workflow

Need to start/interact?
        │
        └── Client

Need to execute code?
        │
        └── Worker
```

## Quick comparison

| Primitive | Purpose |
|---|---|
| Workflow | Durable orchestration |
| Activity | External / side-effecting work |
| Worker | Executes code |
| Client | Starts and interacts |
| Task Queue | Routes work |
| Signal | Sends information in |
| Query | Reads information |
| Timer | Durable waiting |
| Child Workflow | Separate durable process |

## Rule of thumb

> **Workflow decides. Activity does. Signal tells. Query asks. Timer waits. Child Workflow delegates. Worker executes. Client interacts.**
