import { prisma } from "@/lib/db";
import { json } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Booking records are kept for the legal retention period (10 years: invoices / commercial books), then anonymised. */
const RETENTION_YEARS = 10;

/**
 * Daily retention job, called by Vercel Cron (see vercel.json).
 * Vercel sends "Authorization: Bearer $CRON_SECRET" when CRON_SECRET is set in the project.
 * Without that secret the job refuses to run, so nobody else can trigger it.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return json({ error: "unauthorized" }, 401);
  }

  const cutoff = new Date();
  cutoff.setFullYear(cutoff.getFullYear() - RETENTION_YEARS);

  const { count } = await prisma.booking.updateMany({
    where: { createdAt: { lt: cutoff }, customerName: { not: "[anonim]" } },
    data: {
      customerName: "[anonim]",
      phone: "",
      email: "",
      pickupAddress: "",
      dropoffAddress: "",
      flightNumber: "",
      note: "",
      customerId: null,
    },
  });

  return json({ ok: true, anonymised: count, cutoff: cutoff.toISOString() });
}
