# Architecture Diagram

```text
                         ┌─────────────────────┐
                         │       User          │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │ Your Application    │
                         │ Temporal Client     │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │  Temporal Server    │
                         │  / Cluster          │
                         │                     │
                         │  Coordinates +      │
                         │  persists history   │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │    Task Queue       │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │       Worker        │
                         │                     │
                         │ Workflow + Activity │
                         │ execution           │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │ External Systems    │
                         │ DB / HTTP / Payment │
                         └─────────────────────┘
```
