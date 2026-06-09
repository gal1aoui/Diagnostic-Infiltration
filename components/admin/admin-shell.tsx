"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { LogoutButton } from "./logout-button";
import { SidebarNav } from "./sidebar-nav";

type AdminShellProps = {
  children: React.ReactNode;
  adminEmail: string;
};

export function AdminShell({ children, adminEmail }: AdminShellProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-muted/20">
      {/* Mobile backdrop */}
      {open && (
        <button
          type="button"
          aria-label="Fermer le menu"
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-60 shrink-0 flex-col border-r border-border bg-background transition-transform duration-200 ease-in-out lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/60 px-4">
          <Link
            href="/admin"
            className="flex items-center gap-2 select-none"
            onClick={() => setOpen(false)}
          >
            <span className="flex size-6 items-center justify-center rounded-[--radius] bg-primary text-[9px] font-bold text-primary-foreground">
              DI
            </span>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              Admin
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-[--radius] p-1 text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <SidebarNav />

        {/* Footer */}
        <div className="shrink-0 border-t border-border/60 px-3 py-3">
          <p className="mb-1 truncate px-3 text-xs text-muted-foreground">
            {adminEmail}
          </p>
          <LogoutButton />
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center gap-1.5 rounded-[--radius] px-3 py-1.5 text-xs text-muted-foreground/60 transition-colors hover:text-muted-foreground"
          >
            Voir le site →
          </a>
        </div>
      </aside>

      {/* Content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border/60 bg-background px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-[--radius] p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Ouvrir la navigation"
          >
            <List size={18} />
          </button>
          <span className="text-sm font-semibold tracking-tight">
            Diagnostic Infiltration
          </span>
        </header>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
