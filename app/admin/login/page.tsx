import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Administration — Connexion",
  robots: "noindex, nofollow",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-sm rounded-[--radius] border border-border bg-background p-8 shadow-sm">
        <div className="mb-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-[--radius] bg-primary text-[10px] font-bold text-primary-foreground">
              DI
            </span>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              Diagnostic<span className="text-primary"> Infiltration</span>
            </span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Administration
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Connectez-vous pour accéder au back-office.
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
