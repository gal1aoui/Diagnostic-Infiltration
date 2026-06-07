"use client";

import {
  ArrowsLeftRight,
  Article,
  Gear,
  House,
  Images,
  MapPin,
  Question,
  Star,
  UsersThree,
  Wrench,
} from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  exact?: boolean;
};

const TOP_ITEMS: NavItem[] = [
  {
    label: "Tableau de bord",
    href: "/admin",
    icon: <House size={15} weight="duotone" />,
    exact: true,
  },
  {
    label: "Leads",
    href: "/admin/leads",
    icon: <UsersThree size={15} weight="duotone" />,
  },
];

const CONTENT_ITEMS: NavItem[] = [
  {
    label: "Services",
    href: "/admin/services",
    icon: <Wrench size={15} weight="duotone" />,
  },
  {
    label: "Zones",
    href: "/admin/zones",
    icon: <MapPin size={15} weight="duotone" />,
  },
  {
    label: "Blog",
    href: "/admin/blog",
    icon: <Article size={15} weight="duotone" />,
  },
  {
    label: "FAQ",
    href: "/admin/faq",
    icon: <Question size={15} weight="duotone" />,
  },
  {
    label: "Témoignages",
    href: "/admin/testimonials",
    icon: <Star size={15} weight="duotone" />,
  },
];

const TECH_ITEMS: NavItem[] = [
  {
    label: "Médias",
    href: "/admin/media",
    icon: <Images size={15} weight="duotone" />,
  },
  {
    label: "Redirections",
    href: "/admin/redirects",
    icon: <ArrowsLeftRight size={15} weight="duotone" />,
  },
];

const BOTTOM_ITEMS: NavItem[] = [
  {
    label: "Réglages",
    href: "/admin/settings",
    icon: <Gear size={15} weight="duotone" />,
  },
];

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const isActive = item.exact
    ? pathname === item.href
    : pathname.startsWith(item.href);

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-2.5 rounded-[--radius] px-3 py-2 text-sm transition-colors",
        isActive
          ? "bg-primary/10 font-medium text-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {item.icon}
      {item.label}
    </Link>
  );
}

function NavGroup({
  label,
  items,
  pathname,
}: {
  label: string;
  items: NavItem[];
  pathname: string;
}) {
  return (
    <div className="space-y-0.5">
      <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
        {label}
      </p>
      {items.map((item) => (
        <NavLink key={item.href} item={item} pathname={pathname} />
      ))}
    </div>
  );
}

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-4">
      {TOP_ITEMS.map((item) => (
        <NavLink key={item.href} item={item} pathname={pathname} />
      ))}

      <div className="my-3 border-t border-border/60" />

      <NavGroup label="Contenu" items={CONTENT_ITEMS} pathname={pathname} />

      <div className="my-3 border-t border-border/60" />

      <NavGroup label="Technique" items={TECH_ITEMS} pathname={pathname} />

      <div className="my-3 border-t border-border/60" />

      {BOTTOM_ITEMS.map((item) => (
        <NavLink key={item.href} item={item} pathname={pathname} />
      ))}
    </nav>
  );
}
