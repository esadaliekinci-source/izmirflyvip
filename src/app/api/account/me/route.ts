import { prisma } from "@/lib/db";
import { json } from "@/lib/api";
import { getCurrentCustomer } from "@/lib/customer";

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
