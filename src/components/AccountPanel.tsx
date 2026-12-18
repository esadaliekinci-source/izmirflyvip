"use client";

import { Loader2, LogOut } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ApiError, api } from "@/lib/client-api";
import { cn } from "@/lib/cn";
import { fmt } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import { formatNumber } from "@/lib/pricing";
import { useI18n } from "./I18nProvider";

type Customer = { id: string; name: string; email: string };
type MyBooking = {
  id: string;
  reference: string;
  fromAddress: string;
  toAddress: string;
  date: string;
  time: string;
  vehicleName: string;
  price: number;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
};

/** Sign in / register, and the logged-in view with the customer's bookings. */
export default function AccountPanel() {
  const { dict, locale } = useI18n();
  const t = dict.account;
  const [state, setState] = useState<"loading" | "guest" | "user">("loading");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [bookings, setBookings] = useState<MyBooking[]>([]);
  const [tab, setTab] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function load() {
    try {
      const res = await api<{ customer: Customer | null; bookings?: MyBooking[] }>("/api/account/me");
      setCustomer(res.customer);
      setBookings(res.bookings ?? []);
      setState(res.customer ? "user" : "guest");
    } catch {
      setState("guest");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api(tab === "login" ? "/api/account/login" : "/api/account/register", {
        method: "POST",
        body: JSON.stringify(tab === "login" ? { email, password } : { name, email, password, website }),
      });
      setPassword("");
      await load();
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "generic";
      const messages = t.errors as Record<string, string>;
      setError(messages[code] ?? t.errors.generic);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await api("/api/account/logout", { method: "POST" }).catch(() => {});
    setCustomer(null);
    setBookings([]);
    setState("guest");
  }

  async function deleteAccount() {
    setBusy(true);
    try {
      await api("/api/account/me", { method: "DELETE" });
      setCustomer(null);
      setBookings([]);
      setConfirmDelete(false);
      setNotice(t.deleted);
      setState("guest");
    } catch {
      setError(t.errors.generic);
    } finally {
      setBusy(false);
    }
  }

  if (state === "loading") {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-gold" aria-hidden="true" />
      </div>
    );
  }

  if (state === "user" && customer) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className="font-display text-2xl font-semibold">{fmt(t.welcome, { name: customer.name })}</p>
            <p className="mt-1 text-sm text-white/55">{customer.email}</p>
          </div>
          <button type="button" onClick={() => void logout()} className="btn-ghost">
            <LogOut className="h-4 w-4" aria-hidden="true" /> {t.logout}
          </button>
        </div>

        <h2 className="mt-10 font-display text-2xl font-semibold">{t.myBookings}</h2>
        {bookings.length === 0 ? (
          <p className="mt-4 text-white/60">{t.noBookings}</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {bookings.map((b) => (
              <li key={b.id} className="card flex flex-wrap items-center justify-between gap-3 p-5 text-sm">
                <div className="min-w-0">
                  <p className="font-semibold text-gold">{b.reference}</p>
                  <p className="mt-1 text-white/80">{b.fromAddress} → {b.toAddress}</p>
                  <p className="mt-1 text-white/55">{b.date} · {b.time} · {b.vehicleName}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-semibold">{formatNumber(b.price, locale)} TL</p>
                  <p className="text-xs text-white/60">{t.status[b.status]}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        <Link href={localePath(locale, "/transfer")} className="btn-gold mt-8 inline-flex">
          {dict.nav.book}
        </Link>

        <div className="mt-12 border-t border-white/10 pt-6">
          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="text-sm text-red-300 underline-offset-4 hover:underline"
            >
              {t.deleteAccount}
            </button>
          ) : (
            <div role="alertdialog" aria-labelledby="acc-delete-text" className="rounded-2xl border border-red-400/40 bg-red-500/10 p-5">
              <p id="acc-delete-text" className="text-sm text-red-100">{t.deleteConfirm}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void deleteAccount()}
                  className="btn rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
                >
                  {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {t.deleteConfirmYes}
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="btn-ghost">
                  {t.deleteCancel}
                </button>
              </div>
              {error && <p role="alert" className="mt-3 text-sm text-red-200">{error}</p>}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card mx-auto w-full max-w-md p-6 sm:p-8">
      {notice && (
        <p role="status" className="mb-6 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{notice}</p>
      )}
      <div className="mb-6 grid grid-cols-2 gap-2" role="group" aria-label={t.title}>
        {(["login", "register"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={tab === k}
            onClick={() => {
              setTab(k);
              setError(null);
            }}
            className={cn(
              "rounded-xl border px-4 py-2.5 text-sm font-semibold transition",
              tab === k ? "border-gold bg-gold/15 text-gold" : "border-white/15 text-white/70 hover:bg-white/10",
            )}
          >
            {k === "login" ? t.loginTab : t.registerTab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {tab === "register" && (
          <div>
            <label htmlFor="acc-name" className="label">{t.name}</label>
            <input id="acc-name" autoComplete="name" required minLength={2} maxLength={60} value={name} onChange={(e) => setName(e.target.value)} className="field" />
          </div>
        )}
        <div>
          <label htmlFor="acc-email" className="label">{t.email}</label>
          <input id="acc-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
        </div>
        <div>
          <label htmlFor="acc-pass" className="label">{t.password}</label>
          <input
            id="acc-pass"
            type="password"
            autoComplete={tab === "login" ? "current-password" : "new-password"}
            required
            minLength={tab === "register" ? 8 : 1}
            maxLength={100}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby={tab === "register" ? "acc-pass-hint" : undefined}
            aria-invalid={error ? true : undefined}
            className="field"
          />
          {tab === "register" && <p id="acc-pass-hint" className="mt-1 text-xs text-white/60">{t.passwordHint}</p>}
        </div>
        {/* Honeypot: hidden from people, bots fill it in. */}
        <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} className="absolute left-[-9999px] h-0 w-0 opacity-0" name="website" />
      </div>

      {error && <p role="alert" className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}

      <button type="submit" disabled={busy} className="btn-gold mt-6 w-full">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />}
        {busy ? t.working : tab === "login" ? t.submitLogin : t.submitRegister}
      </button>

      {tab === "register" && (
        <p className="mt-4 text-xs leading-relaxed text-white/60">
          {t.consent}{" "}
          <Link href={localePath(locale, "/legal/kvkk")} target="_blank" className="underline hover:text-gold">
            {dict.footer.legalLinks.kvkk}
          </Link>
        </p>
      )}
    </form>
  );
}
