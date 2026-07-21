import { Connection, Client } from "@temporalio/client";
import { orderWorkflow } from "./workflows";

async function run() {
  const connection = await Connection.connect();

  const client = new Client({
    connection,
  });

  const handle = await client.workflow.start(orderWorkflow, {
    args: [
      {
        orderId: "order-123",
        amount: 4999,
      },
    ],
    taskQueue: "order-tasks",
    workflowId: "order-123",
  });

  console.log(`Started Workflow: ${handle.workflowId}`);

  // Starting is asynchronous.
  // Wait for the final result only when you actually need it.
  const result = await handle.result();

  console.log("Result:", result);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
