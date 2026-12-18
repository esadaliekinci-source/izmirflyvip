import "server-only";
import { cookies } from "next/headers";
import { prisma } from "./db";
import { CUSTOMER_COOKIE, CUSTOMER_MAX_AGE, signToken, verifyToken } from "./session";

export type CurrentCustomer = { id: string; name: string; email: string };

export async function createCustomerSession(customerId: string): Promise<void> {
  const token = await signToken({ typ: "customer", sub: customerId }, "30d");
  const jar = await cookies();
  jar.set(CUSTOMER_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: CUSTOMER_MAX_AGE,
  });
}

export async function destroyCustomerSession(): Promise<void> {
  (await cookies()).delete(CUSTOMER_COOKIE);
}

/** The logged-in customer, or null. Re-checks the database so deleted accounts stop working. */
export async function getCurrentCustomer(): Promise<CurrentCustomer | null> {
  try {
    const token = (await cookies()).get(CUSTOMER_COOKIE)?.value;
    if (!token) return null;
    const payload = await verifyToken(token, "customer");
    if (!payload || typeof payload.sub !== "string") return null;
    return await prisma.customer.findUnique({
      where: { id: payload.sub },
      select: { id: true, name: true, email: true },
    });
  } catch {
    return null;
  }
}

/** "Ayşe Yılmaz" -> "Ayşe Y." so public reviews don't show full names. */
export function publicName(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return parts[0] ?? "";
  return `${parts[0]} ${parts[parts.length - 1][0].toLocaleUpperCase("tr")}.`;
}
