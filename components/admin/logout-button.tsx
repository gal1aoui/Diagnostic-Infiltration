"use client";

import { SignOut } from "@phosphor-icons/react";
import { logoutAction } from "@/app/admin/login/actions";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="flex w-full items-center gap-2 rounded-[--radius] px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <SignOut size={15} />
        Se déconnecter
      </button>
    </form>
  );
}
