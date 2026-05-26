"use client";

import { useEffect, useState } from "react";
import {
  ExternalLink,
  Loader2,
  Package,
  Plus,
  Power,
  Trash2,
} from "lucide-react";

import { api } from "@/lib/api";

type OfferItem = {
  id: string;
  title: string;
  description: string | null;
  price: string | null;
  ctaLabel: string | null;
  ctaUrl: string | null;
  isActive: boolean;
  createdAt: string;
};

export default function DashboardOffersPage() {
  const [offers, setOffers] = useState<OfferItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");
  const [price, setPrice] = useState("");
  const [ctaLabel, setCtaLabel] =
    useState("");
  const [ctaUrl, setCtaUrl] = useState("");

  useEffect(() => {
    loadOffers();
  }, []);

  async function loadOffers() {
    try {
      const res = await api.get("/offers/me");
      setOffers(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function createOffer(
    e: React.FormEvent<HTMLFormElement>,
  ) {
    e.preventDefault();

    setSaving(true);

    try {
      await api.post("/offers", {
        title,
        description,
        price,
        ctaLabel,
        ctaUrl,
      });

      setTitle("");
      setDescription("");
      setPrice("");
      setCtaLabel("");
      setCtaUrl("");

      await loadOffers();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  async function toggleOffer(
    offer: OfferItem,
  ) {
    try {
      await api.patch(`/offers/${offer.id}`, {
        isActive: !offer.isActive,
      });

      await loadOffers();
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteOffer(id: string) {
    try {
      await api.delete(`/offers/${id}`);
      await loadOffers();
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
              <Package size={28} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d4af37]">
                Manager Premium
              </p>

              <h1 className="mt-2 break-words text-3xl font-black leading-tight md:text-5xl">
                Mes offres
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
                Créez et gérez vos offres premium,
                services VIP et produits digitaux.
              </p>
            </div>
          </div>

          <div className="w-full rounded-2xl border border-[#d4af37]/15 bg-[#d4af37]/10 px-5 py-4 md:w-auto">
            <p className="text-sm text-zinc-400">
              Total offres
            </p>

            <p className="mt-1 text-3xl font-black text-[#d4af37]">
              {offers.length}
            </p>
          </div>
        </div>
      </header>

      {/* FORM */}
      <form
        onSubmit={createOffer}
        className="mt-8 rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-7"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-black">
            Ajouter une offre
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Ajoutez vos prestations premium et
            services digitaux.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Input
            value={title}
            onChange={setTitle}
            placeholder="Titre de l’offre"
            required
          />

          <Input
            value={price}
            onChange={setPrice}
            placeholder="Prix ex : 49 000 FCFA"
          />
        </div>

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          placeholder="Description premium de votre offre..."
          rows={5}
          className="mt-4 w-full rounded-2xl border border-white/10 bg-black/40 p-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4af37]/40 focus:bg-black/60"
        />

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Input
            value={ctaLabel}
            onChange={setCtaLabel}
            placeholder="Bouton CTA ex : Réserver"
          />

          <Input
            value={ctaUrl}
            onChange={setCtaUrl}
            placeholder="Lien CTA ex : https://wa.me/..."
            type="url"
          />
        </div>

        <button
          disabled={saving}
          type="submit"
          className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#d4af37] px-6 font-bold text-black transition hover:scale-[1.02] hover:bg-[#e7c44c] disabled:opacity-60 md:w-auto"
        >
          {saving ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Plus />
          )}

          Ajouter l’offre
        </button>
      </form>

      {/* OFFERS */}
      <div className="mt-8 rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-7">
        {offers.length === 0 ? (
          <div className="py-20 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
              <Package size={34} />
            </div>

            <h3 className="mt-6 text-2xl font-black">
              Aucune offre
            </h3>

            <p className="mt-3 text-zinc-500">
              Ajoutez votre premier service
              premium.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 xl:grid-cols-2">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 p-5 transition hover:border-[#d4af37]/20 hover:bg-black/40 md:p-6"
              >
                {/* TOP */}
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="break-words text-2xl font-black">
                          {offer.title}
                        </h3>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            offer.isActive
                              ? "bg-emerald-500/10 text-emerald-300"
                              : "bg-zinc-500/10 text-zinc-400"
                          }`}
                        >
                          {offer.isActive
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </div>

                      {offer.description && (
                        <p className="mt-4 break-words text-sm leading-7 text-zinc-400">
                          {offer.description}
                        </p>
                      )}
                    </div>

                    {offer.price && (
                      <div className="w-full rounded-2xl border border-[#d4af37]/15 bg-[#d4af37]/10 px-5 py-4 text-center lg:w-auto">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                          Prix
                        </p>

                        <p className="mt-1 break-words text-2xl font-black text-[#d4af37]">
                          {offer.price}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  {offer.ctaUrl && (
                    <a
                      href={offer.ctaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/10 px-4 text-sm font-bold text-[#d4af37] transition hover:bg-[#d4af37]/20"
                    >
                      <ExternalLink size={16} />

                      {offer.ctaLabel ||
                        "Voir l’offre"}
                    </a>
                  )}

                  {/* ACTIONS */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        toggleOffer(offer)
                      }
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/10 px-5 text-sm font-bold text-[#d4af37] transition hover:bg-[#d4af37]/20"
                    >
                      <Power size={16} />

                      {offer.isActive
                        ? "Désactiver"
                        : "Activer"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        deleteOffer(offer.id)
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

function Input({
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <input
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      placeholder={placeholder}
      type={type}
      required={required}
      className="h-14 w-full min-w-0 rounded-2xl border border-white/10 bg-black/40 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4af37]/40 focus:bg-black/60"
    />
  );
}