# Signals and Queries

## Signal

```text
External System
      │
      │ "Payment received"
      ▼
Temporal Server
      │
      ▼
Running Workflow
      │
      ▼
Workflow state changes
      │
      ▼
Workflow continues
```

## Query

```text
Client
  │
  │ "What is the current state?"
  ▼
Temporal Server
  │
  ▼
Workflow state
  │
  ▼
Response
```

## Decision

```text
Need to change Workflow state?
    → Signal

Need to read Workflow state?
    → Query
```
