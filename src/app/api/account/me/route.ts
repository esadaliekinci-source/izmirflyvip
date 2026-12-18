import { prisma } from "@/lib/db";
import { json } from "@/lib/api";
import { destroyCustomerSession, getCurrentCustomer } from "@/lib/customer";

export const runtime = "nodejs";

/** The logged-in customer plus their bookings (newest first), or { customer: null }. */
export async function GET() {
  const customer = await getCurrentCustomer();
  if (!customer) return json({ customer: null });
  const bookings = await prisma.booking.findMany({
    where: { customerId: customer.id },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: { id: true, fromAddress: true, toAddress: true, date: true, time: true, vehicleName: true, price: true, status: true },
  });
  return json({
    customer,
    bookings: bookings.map((b) => ({ ...b, reference: b.id.slice(-8).toUpperCase() })),
  });
}

/**
 * Deletes the logged-in customer's account and reviews (KVKK m.7 / GDPR Art. 17).
 * Bookings stay for the legal retention period but are unlinked from the account.
 */
export async function DELETE() {
  const customer = await getCurrentCustomer();
  if (!customer) return json({ error: "unauthorized" }, 401);
  await prisma.$transaction([
    prisma.review.deleteMany({ where: { customerId: customer.id } }),
    prisma.booking.updateMany({ where: { customerId: customer.id }, data: { customerId: null } }),
    prisma.customer.delete({ where: { id: customer.id } }),
  ]);
  await destroyCustomerSession();
  return json({ ok: true });
}
