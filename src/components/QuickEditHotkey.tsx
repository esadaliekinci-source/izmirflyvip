"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The editor is only downloaded after the shortcut is used, so normal visitors never load admin code.
const QuickEditPanel = dynamic(() => import("./admin/QuickEditPanel"), { ssr: false });

/** Owner shortcut: Ctrl + Shift + L opens the route/price editor on top of any page. */
export default function QuickEditHotkey() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === "KeyL") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return open ? <QuickEditPanel onClose={() => setOpen(false)} /> : null;
}
