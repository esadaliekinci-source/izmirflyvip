import { json } from "@/lib/api";
import { destroyCustomerSession } from "@/lib/customer";

export const runtime = "nodejs";

export async function POST() {
  await destroyCustomerSession();
  return json({ ok: true });
}
