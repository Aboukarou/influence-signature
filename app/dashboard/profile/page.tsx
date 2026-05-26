"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ExternalLink,
  Loader2,
  MapPin,
  Save,
  Sparkles,
  User,
} from "lucide-react";

import { api } from "@/lib/api";

type Profile = {
  username: string;
  displayName: string;
  bio: string;
  slogan: string;
  avatarUrl: string;
  coverUrl: string;
  niche: string;
  location: string;
  whatsapp: string;
  email: string;
};

export default function DashboardProfilePage() {
  const [profile, setProfile] = useState<Profile>({
    username: "",
    displayName: "",
    bio: "",
    slogan: "",
    avatarUrl: "",
    coverUrl: "",
    niche: "",
    location: "",
    whatsapp: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const res = await api.get("/users/me");
      const p = res.data.data.profile ?? {};

      setProfile({
        username: p.username ?? "",
        displayName: p.displayName ?? "",
        bio: p.bio ?? "",
        slogan: p.slogan ?? "",
        avatarUrl: p.avatarUrl ?? "",
        coverUrl: p.coverUrl ?? "",
        niche: p.niche ?? "",
        location: p.location ?? "",
        whatsapp: p.whatsapp ?? "",
        email: p.email ?? "",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function saveProfile(
    e: React.FormEvent<HTMLFormElement>,
  ) {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        username: profile.username,
        displayName: profile.displayName,
        bio: profile.bio || null,
        slogan: profile.slogan || null,
        avatarUrl: profile.avatarUrl || null,
        coverUrl: profile.coverUrl || null,
        niche: profile.niche || null,
        location: profile.location || null,
        whatsapp: profile.whatsapp || null,
        email: profile.email || null,
      };

      await api.patch("/users/profile", payload);
      await loadProfile();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  function updateField(key: keyof Profile, value: string) {
    setProfile((current) => ({
      ...current,
      [key]: value,
    }));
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
    <section className="w-full max-w-full overflow-x-hidden p-4 md:p-8">
      <header className="relative overflow-hidden rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#d4af3720,transparent_60%)]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20">
              <User size={28} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d4af37]">
                Profil Premium
              </p>

              <h1 className="mt-2 break-words text-3xl font-black md:text-5xl">
                Éditeur de profil
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
                Configurez votre image publique premium,
                votre branding et votre présence digitale.
              </p>
            </div>
          </div>

          {profile.username && (
            <a
              href={`/u/${profile.username}`}
              target="_blank"
              rel="noreferrer"
              className="flex h-14 w-full min-w-0 items-center justify-center gap-2 rounded-2xl bg-[#d4af37] px-4 text-center text-sm font-bold text-black transition hover:scale-[1.02] hover:bg-[#e7c44c] sm:w-fit sm:px-6 sm:text-base"
            >
              Voir le profil
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </header>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <form
          onSubmit={saveProfile}
          className="min-w-0 overflow-hidden rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-7"
        >
          <div className="mb-6">
            <h2 className="break-words text-2xl font-black">
              Informations du profil
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Modifiez votre identité publique premium.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Nom affiché"
              value={profile.displayName}
              onChange={(v) => updateField("displayName", v)}
            />

            <Input
              label="Username"
              value={profile.username}
              onChange={(v) => updateField("username", v)}
            />

            <Input
              label="Niche"
              value={profile.niche}
              onChange={(v) => updateField("niche", v)}
            />

            <Input
              label="Localisation"
              value={profile.location}
              onChange={(v) => updateField("location", v)}
            />

            <Input
              label="WhatsApp"
              value={profile.whatsapp}
              onChange={(v) => updateField("whatsapp", v)}
            />

            <Input
              label="Email public"
              type="email"
              value={profile.email}
              onChange={(v) => updateField("email", v)}
            />

            <Input
              label="Avatar URL"
              value={profile.avatarUrl}
              onChange={(v) => updateField("avatarUrl", v)}
            />

            <Input
              label="Cover URL"
              value={profile.coverUrl}
              onChange={(v) => updateField("coverUrl", v)}
            />
          </div>

          <div className="mt-5 space-y-5">
            <Textarea
              label="Slogan"
              value={profile.slogan}
              onChange={(v) => updateField("slogan", v)}
            />

            <Textarea
              label="Bio"
              value={profile.bio}
              onChange={(v) => updateField("bio", v)}
            />
          </div>

          <button
            disabled={saving}
            type="submit"
            className="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#d4af37] px-6 text-center font-bold text-black transition hover:scale-[1.01] hover:bg-[#e7c44c] disabled:opacity-60 md:w-fit"
          >
            {saving ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Save />
            )}

            Enregistrer les modifications
          </button>
        </form>

        <aside className="min-w-0 overflow-hidden rounded-[2rem] border border-[#d4af37]/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-2xl md:p-7">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d4af37]">
              Aperçu public
            </p>

            <h2 className="mt-2 break-words text-2xl font-black">
              Profil premium
            </h2>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-[#d4af37]/15 bg-black/50">
            <div className="relative h-40 overflow-hidden bg-[radial-gradient(circle_at_top,#d4af3730,transparent_60%)]">
              {profile.coverUrl && (
                <Image
                  src={profile.coverUrl}
                  alt="Cover"
                  fill
                  unoptimized
                  className="object-cover"
                />
              )}
            </div>

            <div className="-mt-14 px-5 pb-7 text-center">
              <div className="relative mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#d4af37]/40 bg-black shadow-2xl">
                {profile.avatarUrl ? (
                  <Image
                    src={profile.avatarUrl}
                    alt="Avatar"
                    fill
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <User
                    size={42}
                    className="text-[#d4af37]"
                  />
                )}
              </div>

              <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#d4af37]/20 bg-[#d4af37]/10 px-4 py-2 text-xs font-bold text-[#d4af37]">
                <Sparkles size={13} className="shrink-0" />

                <span className="truncate">
                  {profile.niche ||
                    "Influence Signature Premium"}
                </span>
              </div>

              <h2 className="mt-5 break-words text-2xl font-black sm:text-3xl">
                {profile.displayName || "Nom public"}
              </h2>

              <p className="mt-2 break-all text-sm text-zinc-500">
                @{profile.username || "username"}
              </p>

              <p className="mt-5 break-words text-base font-bold text-[#d4af37] sm:text-lg">
                {profile.slogan ||
                  "Transforme ton influence en signature digitale premium."}
              </p>

              <p className="mt-5 break-words text-sm leading-7 text-zinc-400">
                {profile.bio ||
                  "Votre biographie professionnelle apparaîtra ici."}
              </p>

              {profile.location && (
                <div className="mt-5 flex justify-center">
                  <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/[0.05] px-4 py-2 text-sm text-zinc-400">
                    <MapPin size={15} className="shrink-0" />

                    <span className="truncate">
                      {profile.location}
                    </span>
                  </span>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </span>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
        className="h-14 w-full min-w-0 break-all rounded-2xl border border-white/10 bg-black/40 px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4af37]/40 focus:bg-black/60"
      />
    </label>
  );
}

function Textarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </span>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        className="w-full min-w-0 rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4af37]/40 focus:bg-black/60"
      />
    </label>
  );
}