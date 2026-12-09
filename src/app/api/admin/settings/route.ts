import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { json, requireAdmin } from "@/lib/api";
import { CURRENCIES } from "@/lib/currency";
import { SETTINGS_TAG, fetchLiveRates, getManualRates } from "@/lib/settings";
import { ratesSchema } from "@/lib/validation";

export const runtime = "nodejs";

/** manual = what the owner typed (null = none); live = current internet rate, shown as a hint. */
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const [manual, live] = await Promise.all([getManualRates(), fetchLiveRates()]);
  const out = Object.fromEntries(CURRENCIES.map((c) => [c, { manual: manual[c] ?? null, live: live[c] ?? null }]));
  return json({ rates: out });
}

export async function PUT(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const parsed = ratesSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid_request" }, 400);

  for (const code of CURRENCIES) {
    const value = parsed.data[code];
    const key = `rate_${code}`;
    if (value === null) await prisma.setting.deleteMany({ where: { key } });
    else
      await prisma.setting.upsert({
        where: { key },
        create: { key, value: String(value) },
        update: { value: String(value) },
      });
  }
  revalidateTag(SETTINGS_TAG);
  return json({ ok: true });
}
