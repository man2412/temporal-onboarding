/**
 * A compact, readable version of the running example.
 *
 * The purpose is to show the shape of a production-style Workflow:
 *
 * Client
 *   ↓
 * Order Workflow
 *   ↓
 * Activities
 *   ↓
 * Signal / Timer / Child Workflow
 */

import {
  condition,
  defineQuery,
  defineSignal,
  setHandler,
  sleep,
  proxyActivities,
} from "@temporalio/workflow";

import type * as activities from "./activities";

const { validateOrder, chargePayment, reserveInventory, createShipment } =
  proxyActivities<typeof activities>({
    startToCloseTimeout: "1 minute",
  });

export type Status =
  | "created"
  | "paid"
  | "inventory_reserved"
  | "shipped"
  | "delivered";

export const deliveryConfirmed = defineSignal("deliveryConfirmed");
export const statusQuery = defineQuery<Status>("status");

export async function orderWorkflow(orderId: string, amount: number) {
  let status: Status = "created";
  let delivered = false;

  setHandler(statusQuery, () => status);

  setHandler(deliveryConfirmed, () => {
    delivered = true;
    status = "delivered";
  });

  await validateOrder(orderId);

  await chargePayment(orderId, amount);
  status = "paid";

  await reserveInventory(orderId);
  status = "inventory_reserved";

  await createShipment(orderId);
  status = "shipped";

  // Wait for an external delivery Signal.
  await condition(() => delivered);

  // Example durable wait.
  // In a real business process, this could represent a refund window.
  await sleep("1 day");

  return {
    orderId,
    status,
  };
}
