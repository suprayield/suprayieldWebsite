"use client";

import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from "react";
import { newSession, session, type Session, type SessionAction } from "@/lib/supra/session";

/**
 * Holds one conversation for the whole visit, so it survives moving between pages. It lives in
 * memory only: nothing is written to browser storage or sent anywhere, and a refresh clears it.
 */
const SupraContext = createContext<{
  chat: Session;
  dispatch: (a: SessionAction) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
} | null>(null);

export const useSupra = () => {
  const ctx = useContext(SupraContext);
  if (!ctx) throw new Error("useSupra must be used inside SupraProvider");
  return ctx;
};

export default function SupraProvider({ children }: { children: ReactNode }) {
  const [chat, dispatch] = useReducer(session, undefined, newSession);
  const [open, setOpen] = useState(false);

  // Short local pause so the reply reads like a conversation. No request is made.
  useEffect(() => {
    if (!chat.pending) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => dispatch({ type: "reveal" }), reduced ? 100 : 550);
    return () => clearTimeout(id);
  }, [chat.pending]);

  return <SupraContext.Provider value={{ chat, dispatch, open, setOpen }}>{children}</SupraContext.Provider>;
}
