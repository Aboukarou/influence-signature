"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Crown,
  ExternalLink,
  Loader2,
  MapPin,
  Package,
  Sparkles,
} from "lucide-react";

import { api } from "@/lib/api";

type PublicProfileData = {
  profile: {
    id: string;
    username: string;
    displayName: string;
    bio: string | null;
    slogan: string | null;
    avatarUrl: string | null;
    coverUrl: string | null;
    niche: string | null;
    location: string | null;
    whatsapp: string | null;
    email: string | null;
    theme: string;
  };
  subscriptionPlan: string;
  links: {
    id: string;
    title: string;
    url: string;
    icon: string | null;
    clicks: number;
    position: number;
    isActive: boolean;
  }[];
  offers: {
    id: string;
    title: string;
    description: string | null;
    price: string | null;
    ctaLabel: string | null;
    ctaUrl: string | null;
    isActive: boolean;
  }[];
};

export default function PublicProfileClient({
  username,
}: {
  username: string;
}) {
  const [data, setData] =
    useState<PublicProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, [username]);

  async function loadProfile() {
    try {
      setLoading(true);
      const res = await api.get(`/public/${username}`);
      setData(res.data.data);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleLinkClick(
    linkId: string,
    url: string,
  ) {
    try {
      await api.post(`/public/links/${linkId}/click`);
    } finally {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505]">
        <Loader2
          className="animate-spin text-[#d4af37]"
          size={42}
        />
      </main>
    );
  }

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-center text-white">
        <div>
          <h1 className="text-4xl font-black">
            Profil introuvable
          </h1>
          <p className="mt-3 text-zinc-400">
            Ce profil n’existe pas ou n’est plus disponible.
          </p>
        </div>
      </main>
    );
  }

  const { profile, links, offers } = data;

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050505] text-white">
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#d4af3720,transparent_30%),radial-gradient(circle_at_bottom_right,#8b6f2b20,transparent_35%)]" />
      </div>

      <section className="relative mx-auto w-full max-w-3xl overflow-hidden px-4 py-6 md:px-6 md:py-10">
        <div className="mb-8 flex justify-center">
          <Image
            src="/logo.png"
            alt="Influence Signature"
            width={220}
            height={220}
            priority
            className="h-auto w-36 object-contain sm:w-40 md:w-48"
          />
        </div>

        <div className="overflow-hidden rounded-[2.2rem] border border-[#d4af37]/15 bg-white/[0.04] shadow-2xl shadow-black/40 backdrop-blur-2xl">
          <div className="relative h-52 overflow-hidden bg-[radial-gradient(circle_at_top,#d4af3730,transparent_60%)]">
            {profile.coverUrl && (
              <Image
                src={profile.coverUrl}
                alt={profile.displayName}
                fill
                unoptimized
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#05050550] to-transparent" />
          </div>

          <div className="-mt-16 px-5 pb-8 text-center md:px-8">
            <div className="relative mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-[#d4af37]/40 bg-black shadow-2xl shadow-black/50">
              {profile.avatarUrl ? (
                <Image
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <Crown size={44} className="text-[#d4af37]" />
              )}
            </div>

            <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#d4af37]/20 bg-[#d4af37]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              <Sparkles size={14} className="shrink-0" />
              <span className="truncate">
                {profile.niche || "Influence Premium"}
              </span>
            </div>

            <h1 className="mt-5 break-words text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              {profile.displayName}
            </h1>

            <p className="mt-2 break-all text-sm text-zinc-500">
              @{profile.username}
            </p>

            {profile.slogan && (
              <p className="mx-auto mt-5 max-w-2xl break-words text-base font-bold leading-8 text-[#d4af37] sm:text-lg">
                {profile.slogan}
              </p>
            )}

            {profile.bio && (
              <p className="mx-auto mt-5 max-w-2xl break-words text-sm leading-8 text-zinc-300 md:text-base">
                {profile.bio}
              </p>
            )}

            {profile.location && (
              <div className="mt-6 flex justify-center">
                <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-zinc-400">
                  <MapPin size={16} className="shrink-0" />
                  <span className="truncate">
                    {profile.location}
                  </span>
                </span>
              </div>
            )}
          </div>
        </div>

        <section className="mt-8 space-y-4">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() =>
                handleLinkClick(link.id, link.url)
              }
              className="group flex w-full items-center justify-between rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 text-left shadow-xl backdrop-blur-2xl transition hover:-translate-y-1 hover:border-[#d4af37]/40 hover:bg-[#d4af37]/10"
            >
              <div className="min-w-0 flex-1">
                <p className="break-words text-lg font-black">
                  {link.title}
                </p>
                <p className="mt-2 break-all text-sm text-zinc-500">
                  {link.url}
                </p>
              </div>

              <div className="ml-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#d4af37] text-black transition group-hover:scale-110">
                <ArrowUpRight size={22} />
              </div>
            </button>
          ))}
        </section>

        {offers.length > 0 && (
          <section className="mt-12">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#d4af37]/10 text-[#d4af37]">
                <Package size={22} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37]">
                  Premium
                </p>
                <h2 className="text-3xl font-black">
                  Offres
                </h2>
              </div>
            </div>

            <div className="space-y-5">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className="overflow-hidden rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-2xl"
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 className="break-words text-2xl font-black">
                        {offer.title}
                      </h3>

                      {offer.description && (
                        <p className="mt-4 break-words text-sm leading-8 text-zinc-400">
                          {offer.description}
                        </p>
                      )}
                    </div>

                    {offer.price && (
                      <div className="w-full rounded-2xl border border-[#d4af37]/15 bg-[#d4af37]/10 px-5 py-4 text-center md:w-auto">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                          Prix
                        </p>
                        <p className="mt-1 break-words text-2xl font-black text-[#d4af37]">
                          {offer.price}
                        </p>
                      </div>
                    )}
                  </div>

                  {offer.ctaUrl && (
                    <a
                      href={offer.ctaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#d4af37] px-5 font-bold text-black transition hover:bg-[#e7c44c]"
                    >
                      {offer.ctaLabel || "Découvrir"}
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="mt-12 pb-8 text-center">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs text-zinc-500">
            Powered by
            <span className="font-bold text-[#d4af37]">
              Influence Signature
            </span>
          </div>
        </footer>
      </section>
    </main>
  );
}