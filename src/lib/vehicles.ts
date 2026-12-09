import { unstable_cache } from "next/cache";
import { prisma } from "./db";

export const VEHICLES_TAG = "vehicles";
export const DESTINATIONS_TAG = "destinations";

/** Active vehicles for public pages. Cached for 5 minutes and refreshed instantly when admin edits (tag "vehicles"). */
export const getActiveVehicles = unstable_cache(
  async () =>
    prisma.vehicle.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { capacity: "asc" }],
      select: { id: true, name: true, capacity: true, luggageCapacity: true, image: true },
    }),
  ["vehicles-active"],
  { tags: [VEHICLES_TAG], revalidate: 300 },
);

/** Active destinations for the route pickers (tag "destinations", refreshed when admin edits). */
export const getActiveDestinations = unstable_cache(
  async () =>
    prisma.destination.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: { id: true, name: true },
    }),
  ["destinations-active"],
  { tags: [DESTINATIONS_TAG], revalidate: 300 },
);

export const REVIEWS_TAG = "reviews";

/** Approved reviews for the public site (refreshed instantly when the owner approves/rejects). */
export const getApprovedReviews = unstable_cache(
  async () => {
    try {
      const rows = await prisma.review.findMany({
        where: { status: "APPROVED" },
        orderBy: { createdAt: "desc" },
        take: 30,
        select: { id: true, authorName: true, rating: true, text: true, createdAt: true },
      });
      return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
    } catch {
      return [];
    }
  },
  ["reviews-approved"],
  { tags: [REVIEWS_TAG], revalidate: 300 },
);

/** Every active destination with its vehicle prices, for the public price list. */
export const getPriceList = unstable_cache(
  async () => {
    const [vehicles, rows] = await Promise.all([
      prisma.vehicle.findMany({
        where: { active: true },
        orderBy: [{ sortOrder: "asc" }, { capacity: "asc" }],
        select: { id: true, name: true, capacity: true },
      }),
      prisma.destination.findMany({
        where: { active: true },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        select: { id: true, name: true, prices: { select: { vehicleId: true, price: true } } },
      }),
    ]);
    return {
      vehicles,
      rows: rows.map((d) => ({
        id: d.id,
        name: d.name,
        prices: Object.fromEntries(d.prices.map((p) => [p.vehicleId, p.price])) as Record<string, number>,
      })),
    };
  },
  ["price-list"],
  { tags: [DESTINATIONS_TAG, VEHICLES_TAG], revalidate: 300 },
);
