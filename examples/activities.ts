export async function validateOrder(orderId: string): Promise<void> {
  console.log(`Validating order ${orderId}`);
}

export async function chargePayment(
  orderId: string,
  amount: number,
): Promise<string> {
  console.log(`Charging ${amount} for ${orderId}`);

  // Real code would call a payment provider here.
  // Use an idempotency key derived from orderId.
  return `payment-${orderId}`;
}

export async function reserveInventory(orderId: string): Promise<void> {
  console.log(`Reserving inventory for ${orderId}`);
}

export async function createShipment(orderId: string): Promise<string> {
  console.log(`Creating shipment for ${orderId}`);
  return `shipment-${orderId}`;
}

export async function createInvoice(orderId: string): Promise<string> {
  console.log(`Creating invoice for ${orderId}`);
  return `invoice-${orderId}`;
}
