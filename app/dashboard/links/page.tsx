"use client";

import { useEffect, useState } from "react";
import {
  ExternalLink,
  Link2,
  Loader2,
  Plus,
  Power,
  Trash2,
} from "lucide-react";

import { api } from "@/lib/api";

type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon: string | null;
  clicks: number;
  position: number;
  isActive: boolean;
};

export default function DashboardLinksPage() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    loadLinks();
  }, []);

  async function loadLinks() {
    try {
      const res = await api.get("/links/me");
      setLinks(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function createLink(
    e: React.FormEvent<HTMLFormElement>,
  ) {
    e.preventDefault();

    setSaving(true);

    try {
      await api.post("/links", {
        title,
        url,
        icon: "link",
      });

      setTitle("");
      setUrl("");

      await loadLinks();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  async function toggleLink(link: LinkItem) {
    try {
      await api.patch(`/links/${link.id}`, {
        isActive: !link.isActive,
      });

      await loadLinks();
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteLink(id: string) {
    try {
      await api.delete(`/links/${id}`);
      await loadLinks();
    } catch (error) {
      console.error(error);
    }
  }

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

        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20">
              <Link2 size={28} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d4af37]">
                Manager Premium
              </p>

              <h1 className="mt-2 break-words text-3xl font-black leading-tight md:text-5xl">
                Mes liens
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
                Gérez vos liens premium, vos redirections
                et vos performances digitales.
              </p>
            </div>
          </div>

          <div className="w-full rounded-2xl border border-[#d4af37]/15 bg-[#d4af37]/10 px-5 py-4 md:w-auto">
            <p className="text-sm text-zinc-400">
              Total des liens
            </p>

            <p className="mt-1 text-3xl font-black text-[#d4af37]">
              {links.length}
            </p>
          </div>
        </div>
      </header>

      {/* FORM */}
      <form
        onSubmit={createLink}
        className="mt-8 rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-7"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-black">
            Ajouter un lien
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Ajoutez vos liens stratégiques premium.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto]">
          <input
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            placeholder="Titre du lien"
            required
            className="h-14 w-full min-w-0 rounded-2xl border border-white/10 bg-black/40 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4af37]/40 focus:bg-black/60"
          />

          <input
            value={url}
            onChange={(e) =>
              setUrl(e.target.value)
            }
            placeholder="https://..."
            required
            type="url"
            className="h-14 w-full min-w-0 rounded-2xl border border-white/10 bg-black/40 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4af37]/40 focus:bg-black/60"
          />

          <button
            disabled={saving}
            type="submit"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#d4af37] px-6 font-bold text-black transition hover:scale-[1.02] hover:bg-[#e7c44c] disabled:opacity-60 lg:w-auto"
          >
            {saving ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Plus />
            )}

            Ajouter
          </button>
        </div>
      </form>

      {/* LINKS */}
      <div className="mt-8 rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-7">
        {links.length === 0 ? (
          <div className="py-20 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
              <Link2 size={34} />
            </div>

            <h3 className="mt-6 text-2xl font-black">
              Aucun lien
            </h3>

            <p className="mt-3 text-zinc-500">
              Ajoutez votre premier lien premium.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {links.map((link) => (
              <div
                key={link.id}
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 p-5 transition hover:border-[#d4af37]/20 hover:bg-black/40"
              >
                <div className="flex flex-col gap-5">
                  {/* TOP */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="break-words text-xl font-black">
                        {link.title}
                      </h3>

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

                    <p className="mt-3 break-all text-sm text-zinc-500">
                      {link.url}
                    </p>

                    <div className="mt-4 inline-flex items-center rounded-full border border-[#d4af37]/20 bg-[#d4af37]/10 px-4 py-2 text-sm font-bold text-[#d4af37]">
                      {link.clicks} clics
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="grid gap-3 sm:grid-cols-3">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-5 text-sm font-medium text-zinc-300 transition hover:border-white/20 hover:text-white"
                    >
                      <ExternalLink size={16} />
                      Ouvrir
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        toggleLink(link)
                      }
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/10 px-5 text-sm font-bold text-[#d4af37] transition hover:bg-[#d4af37]/20"
                    >
                      <Power size={16} />

                      {link.isActive
                        ? "Désactiver"
                        : "Activer"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        deleteLink(link.id)
                      }
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 text-sm font-bold text-red-300 transition hover:bg-red-500/20"
                    >
                      <Trash2 size={16} />
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}