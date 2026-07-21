import { condition, defineQuery, defineSignal, proxyActivities } from "@temporalio/workflow";
import type * as activities from "./activities";

const {
  validateOrder,
  chargePayment,
  reserveInventory,
  createShipment,
} = proxyActivities<typeof activities>({
  startToCloseTimeout: "1 minute",
});

export type OrderStatus =
  | "created"
  | "paid"
  | "inventory_reserved"
  | "shipped"
  | "delivered";

export interface OrderInput {
  orderId: string;
  amount: number;
}

export const deliveryConfirmed = defineSignal("deliveryConfirmed");
export const getStatus = defineQuery<OrderStatus>("getStatus");

export async function orderWorkflow(
  input: OrderInput,
): Promise<string> {
  let status: OrderStatus = "created";

  // Workflow orchestration: no direct HTTP, DB, or payment calls here.
  await validateOrder(input.orderId);

  const paymentId = await chargePayment(
    input.orderId,
    input.amount,
  );
  status = "paid";

  await reserveInventory(input.orderId);
  status = "inventory_reserved";

  const shipmentId = await createShipment(input.orderId);
  status = "shipped";

  let delivered = false;

  // In real code, handlers would be registered before waiting.
  // This compact example focuses on the conceptual shape.
  // Use setHandler in a production implementation.
  await condition(() => delivered);

  status = "delivered";

  return `${input.orderId}:${paymentId}:${shipmentId}`;
}
