"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Cake as CakeIcon, LogOut } from "lucide-react";
import clsx from "clsx";

export function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Products", href: "/admin/products", icon: CakeIcon },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col hidden md:flex">
      <div className="p-6 border-b border-gray-200">
        <Link href="/" className="inline-block">
          <span className="font-serif text-2xl font-bold tracking-wider text-[var(--color-chocolate)]">
            Bake Hub
          </span>
          <span className="block text-[10px] uppercase tracking-widest text-gray-400 mt-1">
            Admin Portal
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-4 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive 
                  ? "bg-[var(--color-beige)] text-[var(--color-chocolate)]" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-[var(--color-chocolate)]"
              )}
            >
              <Icon className={clsx("w-5 h-5", isActive ? "text-[var(--color-chocolate)]" : "text-gray-400")} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <Link
          href="/"
          className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-5 h-5 text-gray-400" />
          <span>Exit Admin</span>
        </Link>
      </div>
    </aside>
  );
}
