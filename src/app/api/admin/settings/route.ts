import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { json, requireAdmin } from "@/lib/api";
import { SETTINGS_TAG } from "@/lib/settings";
import { ratesSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const rows = await prisma.setting.findMany({ where: { key: { in: ["rate_EUR", "rate_USD"] } } });
  const get = (k: string) => {
    const v = Number(rows.find((r) => r.key === k)?.value);
    return Number.isFinite(v) && v > 0 ? v : null;
  };
  return json({ rates: { EUR: get("rate_EUR"), USD: get("rate_USD") } });
}

export async function PUT(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const parsed = ratesSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid_request" }, 400);

  for (const code of ["EUR", "USD"] as const) {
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
