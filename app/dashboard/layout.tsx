"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  ExternalLink,
  Link2,
  Loader2,
  LogOut,
  Menu,
  Package,
  User,
  X,
} from "lucide-react";

import { api } from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { label: "Mes liens", href: "/dashboard/links", icon: Link2 },
  { label: "Mes offres", href: "/dashboard/offers", icon: Package },
  { label: "Profil", href: "/dashboard/profile", icon: User },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const [checking, setChecking] = useState(true);
  const [publicUsername, setPublicUsername] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  async function checkAuth() {
    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      const res = await api.get("/users/me");
      const username = res.data.data.profile?.username ?? "";

      setPublicUsername(username);
      setChecking(false);
    } catch {
      logout();
      router.replace("/login");
    }
  }

  function handleLogout() {
    setMobileOpen(false);
    logout();
    router.push("/login");
  }

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] text-[#d4af37]">
        <Loader2 className="animate-spin" size={42} />
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#050505] text-white">
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#d4af3720,transparent_25%),radial-gradient(circle_at_bottom_right,#8b6f2b20,transparent_25%)]" />
      </div>

      <div className="relative flex min-h-screen w-full overflow-x-hidden">
        <aside className="hidden w-72 shrink-0 border-r border-[#d4af37]/10 bg-black/30 backdrop-blur-2xl lg:flex lg:flex-col">
          <div className="border-b border-white/5 p-6">
            <div className="flex items-center gap-4">
              <Image
                src="/logo.png"
                alt="Influence Signature"
                width={68}
                height={68}
                priority
                className="rounded-2xl object-contain"
              />

              <div className="min-w-0">
                <h1 className="truncate text-lg font-black tracking-wide">
                  Influence
                </h1>

                <p className="truncate text-sm text-[#d4af37]">
                  Signature Gold
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-2 p-5">
            {navItems.map((item) => {
              const Icon = item.icon;

              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex h-14 min-w-0 items-center gap-4 rounded-2xl px-4 font-semibold transition-all duration-200 ${
                    active
                      ? "bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <Icon size={20} className="shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-3 p-5">
            {publicUsername && (
              <Link
                href={`/u/${publicUsername}`}
                target="_blank"
                className="flex min-w-0 items-center justify-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/10 px-4 py-3 font-semibold text-[#d4af37] transition hover:bg-[#d4af37]/15"
              >
                <ExternalLink size={17} className="shrink-0" />
                <span className="truncate">Profil public</span>
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="flex w-full min-w-0 items-center justify-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 font-semibold text-red-300 transition hover:bg-red-500/20"
            >
              <LogOut size={17} className="shrink-0" />
              <span className="truncate">Déconnexion</span>
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
          <header className="sticky top-0 z-40 flex h-20 w-full shrink-0 items-center justify-between border-b border-[#d4af37]/10 bg-black/40 px-4 backdrop-blur-2xl sm:px-5 lg:hidden">
            <div className="flex min-w-0 items-center gap-3">
              <Image
                src="/logo.png"
                alt="Influence Signature"
                width={48}
                height={48}
                className="shrink-0 rounded-xl object-contain"
              />

              <div className="min-w-0">
                <p className="truncate font-black leading-tight">
                  Influence Signature
                </p>

                <p className="truncate text-xs text-[#d4af37]">
                  Dashboard Gold
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              aria-label="Ouvrir le menu mobile"
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]"
            >
              {mobileOpen ? (
                <X className="text-[#d4af37]" size={20} />
              ) : (
                <Menu className="text-[#d4af37]" size={20} />
              )}
            </button>
          </header>

          {mobileOpen && (
            <div className="border-b border-white/5 bg-black/85 px-4 py-4 backdrop-blur-2xl lg:hidden">
              <div className="space-y-2">
                {publicUsername && (
                  <Link
                    href={`/u/${publicUsername}`}
                    target="_blank"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/10 px-4 py-3 font-semibold text-[#d4af37]"
                  >
                    <ExternalLink size={17} className="shrink-0" />
                    <span className="truncate">Profil public</span>
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="flex w-full min-w-0 items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 font-semibold text-red-300"
                >
                  <LogOut size={17} className="shrink-0" />
                  <span className="truncate">Déconnexion</span>
                </button>
              </div>
            </div>
          )}

          <div className="no-scrollbar grid grid-cols-2 gap-2 border-b border-white/5 bg-black/20 px-4 py-3 sm:flex sm:overflow-x-auto lg:hidden">
            {navItems.map((item) => {
              const Icon = item.icon;

              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-w-0 items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition sm:shrink-0 sm:text-sm ${
                    active
                      ? "bg-[#d4af37] text-black"
                      : "bg-white/[0.04] text-zinc-400"
                  }`}
                >
                  <Icon size={16} className="shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="w-full max-w-full overflow-x-hidden">
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}