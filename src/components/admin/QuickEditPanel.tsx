"use client";

import { ExternalLink, Loader2, Lock, LogOut, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ApiError, api } from "@/lib/client-api";
import { RoutesTab } from "./AdminDashboard";

const MESSAGES: Record<string, string> = {
  invalid_credentials: "E-posta veya şifre hatalı.",
  rate_limited: "Çok fazla deneme yapıldı. 15 dakika sonra tekrar deneyin.",
  admin_not_configured: "Admin bilgileri (.env) tanımlı değil.",
  auth_secret_invalid: "AUTH_SECRET tanımlı değil.",
  generic: "Bir hata oluştu. Lütfen tekrar deneyin.",
};

/** Full-screen route & price editor opened with Ctrl+Shift+L. Shows a login form first when needed. */
export default function QuickEditPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [state, setState] = useState<"checking" | "login" | "edit">("checking");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/api/admin/destinations")
      .then(() => setState("edit"))
      .catch(() => setState("login"));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function close() {
    onClose();
    router.refresh(); // show the new prices/routes on the page behind
  }

  async function login(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api("/api/admin/login", { method: "POST", body: JSON.stringify({ email, password }) });
      setPassword("");
      setState("edit");
    } catch (err) {
      setError(MESSAGES[err instanceof ApiError ? err.code : "generic"] ?? MESSAGES.generic);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    try {
      await api("/api/admin/logout", { method: "POST" });
    } finally {
      setState("login");
    }
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="Fiyat düzenleme" className="fixed inset-0 z-[300] overflow-y-auto bg-ink/95 backdrop-blur-sm">
      <div className="container-x max-w-6xl py-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Güzergah & Fiyat Düzenleme</h2>
          <div className="flex items-center gap-2">
            {state === "edit" && (
              <>
                <a href="/admin" target="_blank" rel="noopener noreferrer" className="btn-ghost !px-3 !py-2 text-sm">
                  <ExternalLink className="h-4 w-4" /> Tam panel
                </a>
                <button type="button" onClick={() => void logout()} className="btn-ghost !px-3 !py-2 text-sm">
                  <LogOut className="h-4 w-4" /> Çıkış
                </button>
              </>
            )}
            <button type="button" onClick={close} aria-label="Kapat" className="btn-ghost !px-3 !py-2">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {state === "checking" && (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-gold" />
          </div>
        )}

        {state === "login" && (
          <form onSubmit={login} className="card mx-auto mt-10 w-full max-w-sm p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
              <Lock className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">Yönetici girişi</h3>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="qe-email" className="label">E-posta</label>
                <input id="qe-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
              </div>
              <div>
                <label htmlFor="qe-pass" className="label">Şifre</label>
                <input id="qe-pass" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="field" />
              </div>
            </div>
            {error && <p role="alert" className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
            <button type="submit" disabled={busy} className="btn-gold mt-6 w-full">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />} Giriş Yap
            </button>
          </form>
        )}

        {state === "edit" && <RoutesTab />}
      </div>
    </div>
  );
}
