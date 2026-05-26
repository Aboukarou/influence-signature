"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  ExternalLink,
  Eye,
  Link2,
  Loader2,
  MousePointerClick,
  Package,
  Sparkles,
  User,
} from "lucide-react";

import { api } from "@/lib/api";

type Overview = {
  kpis: {
    profileViews: number;
    linkClicks: number;
    totalLinks: number;
    totalOffers: number;
    totalContacts: number;
  };

  topLinks: {
    id: string;
    title: string;
    url: string;
    clicks: number;
    isActive: boolean;
  }[];

  recentEvents: {
    id: string;
    type: string;
    target: string | null;
    createdAt: string;
  }[];
};

export default function DashboardPage() {
  const [overview, setOverview] =
    useState<Overview | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadOverview();
  }, []);

  async function loadOverview() {
    try {
      const res = await api.get(
        "/analytics/overview",
      );

      setOverview(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const kpis = overview?.kpis;

  if (loading) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center">
        <Loader2
          size={40}
          className="animate-spin text-[#d4af37]"
        />
      </section>
    );
  }

  return (
    <section className="w-full overflow-x-hidden p-4 md:p-8">
      {/* HERO */}
      <header className="relative overflow-hidden rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#d4af3720,transparent_60%)]" />

        <div className="relative flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/20 bg-[#d4af37]/10 px-4 py-2 text-sm font-semibold text-[#d4af37]">
              <Sparkles size={15} />
              Dashboard Premium
            </div>

            <h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">
              Vue globale
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-zinc-400 md:text-base">
              Analysez vos performances,
              gérez vos liens premium,
              suivez vos clics et développez
              votre présence digitale.
            </p>
          </div>

          {/* RIGHT */}
          <a
            href="/u/promptmaster-31722"
            target="_blank"
            rel="noreferrer"
            className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-[#d4af37] px-6 font-bold text-black transition hover:scale-[1.02] hover:bg-[#e7c44c]"
          >
            Voir le profil public
            <ExternalLink size={18} />
          </a>
        </div>
      </header>

      {/* KPI */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard
          title="Vues Profil"
          value={kpis?.profileViews ?? 0}
          icon={<Eye size={24} />}
        />

        <KpiCard
          title="Clics Liens"
          value={kpis?.linkClicks ?? 0}
          icon={<MousePointerClick size={24} />}
        />

        <KpiCard
          title="Liens"
          value={kpis?.totalLinks ?? 0}
          icon={<Link2 size={24} />}
        />

        <KpiCard
          title="Offres"
          value={kpis?.totalOffers ?? 0}
          icon={<Package size={24} />}
        />

        <KpiCard
          title="Contacts"
          value={kpis?.totalContacts ?? 0}
          icon={<User size={24} />}
        />
      </div>

      {/* CONTENT */}
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {/* TOP LINKS */}
        <Card
          title="Top liens"
          subtitle="Liens les plus performants"
          icon={<BarChart3 size={22} />}
        >
          <div className="space-y-4">
            {overview?.topLinks?.length ? (
              overview.topLinks.map((link) => (
                <div
                  key={link.id}
                  className="group flex flex-col gap-4 rounded-[1.7rem] border border-white/10 bg-black/30 p-5 transition hover:border-[#d4af37]/20 hover:bg-black/40 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="truncate text-lg font-black">
                        {link.title}
                      </p>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          link.isActive
                            ? "bg-emerald-500/10 text-emerald-300"
                            : "bg-zinc-500/10 text-zinc-400"
                        }`}
                      >
                        {link.isActive
                          ? "Actif"
                          : "Inactif"}
                      </span>
                    </div>

                    <p className="mt-2 truncate text-sm text-zinc-500">
                      {link.url}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl border border-[#d4af37]/15 bg-[#d4af37]/10 px-4 py-3 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                        Clics
                      </p>

                      <p className="mt-1 text-xl font-black text-[#d4af37]">
                        {link.clicks}
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d4af37] text-black transition group-hover:scale-110">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState text="Aucun lien suivi pour le moment." />
            )}
          </div>
        </Card>

        {/* ACTIVITY */}
        <Card
          title="Activité récente"
          subtitle="Dernières interactions"
          icon={<Sparkles size={22} />}
        >
          <div className="space-y-4">
            {overview?.recentEvents?.length ? (
              overview.recentEvents.map((event) => (
                <div
                  key={event.id}
                  className="rounded-[1.7rem] border border-white/10 bg-black/30 p-5 transition hover:border-[#d4af37]/20 hover:bg-black/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-lg font-black text-[#d4af37]">
                        {event.type}
                      </p>

                      {event.target && (
                        <p className="mt-2 text-sm text-zinc-500">
                          {event.target}
                        </p>
                      )}
                    </div>

                    <div className="rounded-full border border-[#d4af37]/15 bg-[#d4af37]/10 px-3 py-2 text-xs font-bold text-[#d4af37]">
                      LIVE
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-zinc-500">
                    {new Date(
                      event.createdAt,
                    ).toLocaleString()}
                  </p>
                </div>
              ))
            ) : (
              <EmptyState text="Aucune activité récente." />
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}

function KpiCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="group rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-xl backdrop-blur-2xl transition hover:-translate-y-1 hover:border-[#d4af37]/30 hover:bg-white/[0.05]">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d4af37]/10 text-[#d4af37] transition group-hover:scale-110">
        {icon}
      </div>

      <p className="mt-6 text-sm text-zinc-400">
        {title}
      </p>

      <h3 className="mt-2 text-4xl font-black tracking-tight">
        {value}
      </h3>
    </div>
  );
}

function Card({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-7">
      <div className="mb-7 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black">
            {title}
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            {subtitle}
          </p>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d4af37]/10 text-[#d4af37]">
          {icon}
        </div>
      </div>

      {children}
    </div>
  );
}

function EmptyState({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-[1.7rem] border border-dashed border-white/10 bg-black/20 p-10 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
        <Sparkles size={26} />
      </div>

      <p className="mt-5 text-sm text-zinc-500">
        {text}
      </p>
    </div>
  );
}