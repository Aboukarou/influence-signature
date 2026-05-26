"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail } from "lucide-react";

import { api } from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState("prompt@test.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const token = res.data.data.token;
      const user = res.data.data.user;

      setAuth(token, user);
      router.push("/dashboard");
    } catch {
      setError("Email ou mot de passe incorrect.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#070707] text-white">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#d4af3730,transparent_35%),radial-gradient(circle_at_bottom_right,#8b6f2b25,transparent_35%)]" />

        <form
          onSubmit={handleLogin}
          className="relative w-full max-w-md rounded-[2rem] border border-[#d4af37]/20 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8"
        >
          <div className="mb-8 text-center">
            <div className="mb-5 flex justify-center">
              <Image
                src="/logo.png"
                alt="Influence Signature"
                width={150}
                height={150}
                priority
                className="h-auto w-28 object-contain sm:w-32"
              />
            </div>

            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              Influence Signature
            </h1>

            <p className="mt-2 text-sm text-zinc-400">
              Connexion à votre espace premium
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <Input
              icon={<Mail size={18} />}
              label="Email"
              value={email}
              onChange={setEmail}
              placeholder="email@exemple.com"
              type="email"
              autoComplete="email"
              required
            />

            <Input
              icon={<Lock size={18} />}
              label="Mot de passe"
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
              type="password"
              autoComplete="current-password"
              required
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="mt-7 flex h-14 w-full items-center justify-center rounded-2xl bg-[#d4af37] font-bold text-black transition hover:scale-[1.02] hover:bg-[#e6c64a] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              "Se connecter"
            )}
          </button>

          <p className="mt-6 text-center text-sm text-zinc-400">
            Pas encore de compte ?{" "}
            <Link href="/register" className="font-semibold text-[#d4af37]">
              Créer un compte
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  icon,
  autoComplete,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  icon: React.ReactNode;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-zinc-300">{label}</span>

      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 transition focus-within:border-[#d4af37]/50">
        <span className="shrink-0 text-[#d4af37]">{icon}</span>

        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-14 min-w-0 w-full bg-transparent text-white outline-none placeholder:text-zinc-600"
          placeholder={placeholder}
          type={type}
          autoComplete={autoComplete}
          required={required}
          suppressHydrationWarning
          data-lpignore="true"
          data-form-type="other"
        />
      </div>
    </label>
  );
}