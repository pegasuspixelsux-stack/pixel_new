"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import * as m from "motion/react-m";
import { ArrowLeft, Eye, EyeOff, KeyRound } from "lucide-react";
import { DEMO_EMAIL, DEMO_LOGIN_ENABLED, DEMO_PASSWORD } from "@/config/auth";
import { ctaButton, eyebrow } from "@/components/landing-styles";

// Same fields and labels as the home page contact form, and the same cyan pill button as its CTAs.
const inputClass =
  "t-small w-full rounded-xl border border-fg/25 bg-fg/5 px-4 py-3 text-fg placeholder:text-fg/50 transition-[border-color,background-color] duration-200 focus:border-fg focus:bg-fg/10 focus:outline-none";
const labelClass = "t-small mb-1.5 block text-fg/70";
const submitClass = `${ctaButton} w-full justify-center disabled:opacity-60`;
const wordmark = (
  <span className="flex items-baseline gap-1.5">
    <span className="font-inter-display text-[1.0625rem] font-semibold tracking-[-0.01em]">Pegasus</span>
    <span className="t-caption font-medium tracking-[0.2em] uppercase">Pixels</span>
  </span>
);

export default function LoginPage() {
  const router = useRouter();
  const [view, setView] = useState<"login" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? "No se pudo iniciar sesión. Intenta de nuevo.");
        setSubmitting(false);
        return;
      }

      const next = new URLSearchParams(window.location.search).get("next");
      const destination = next && next.startsWith("/") ? next : "/dashboard";
      router.push(destination);
      router.refresh();
    } catch {
      setError("No se pudo conectar. Revisa tu conexión e intenta de nuevo.");
      setSubmitting(false);
    }
  }

  // No backend yet: password recovery arrives with Firebase Auth. This only confirms the request on screen.
  function handleForgot(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResetSent(true);
  }

  function goTo(next: "login" | "forgot") {
    setView(next);
    setError(null);
    setResetSent(false);
  }

  return (
    // Same look as the public site: the shared dark gradient (indigo and orchid glows), Inter wordmark and type roles.
    <main className="body_gradient relative min-h-svh w-full font-sans">
      <div className="mx-auto grid min-h-svh w-full max-w-[1440px] grid-cols-1 gap-10 px-6 py-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
        <div className="flex flex-col justify-between gap-10 lg:py-8">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Pegasus Pixels, volver al sitio">
              {wordmark}
            </Link>
            <Link href="/" className="t-small inline-flex items-center gap-2 font-medium text-fg/70 transition-colors duration-200 hover:text-fg">
              <ArrowLeft size={16} aria-hidden />
              Volver al sitio
            </Link>
          </div>
          <div className="hidden flex-col gap-5 lg:flex">
            <span className={eyebrow}>Panel de gestión</span>
            <p className="t-h1 max-w-lg">Sus plataformas, consultas y seguimiento en un solo lugar.</p>
            <p className="t-body text-fg/70">Acceso para el equipo de Pegasus Pixels y sus clientes.</p>
          </div>
          <p className="t-caption hidden text-fg/50 lg:block">
            &copy; {new Date().getFullYear()} Pegasus Pixels. Todos los derechos reservados.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center lg:py-8">
          <m.div
            key={view}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-2xl border border-fg/10 bg-surface/70 p-8 backdrop-blur-md sm:p-10"
          >
            {view === "login" ? (
              <>
                <div className="mb-8">
                  <h1 className="t-h2 mb-3">Iniciar sesión</h1>
                  <p className="t-small text-fg/70">Ingresa tus credenciales para acceder al panel.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Correo electrónico
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@ejemplo.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="password" className="t-small block text-fg/70">
                        Contraseña
                      </label>
                      <button
                        type="button"
                        onClick={() => goTo("forgot")}
                        className="t-caption text-fg/70 underline-offset-4 transition-colors duration-200 hover:text-fg hover:underline"
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className={`${inputClass} pr-12`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                        aria-pressed={showPassword}
                        className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-fg/60 transition-colors duration-200 hover:text-fg"
                      >
                        {showPassword ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="t-small text-red-400">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={submitClass}
                  >
                    {submitting ? "Ingresando…" : "Iniciar sesión"}
                  </button>
                </form>

                {/* Temporary open access: the demo credentials are shown here until Firebase Auth is connected */}
                {DEMO_LOGIN_ENABLED && (
                  <div className="t-small mt-8 rounded-xl border border-fg/15 bg-fg/5 p-4">
                    <p className="t-caption flex items-center gap-2 font-medium tracking-wider text-fg/80 uppercase">
                      <KeyRound size={14} aria-hidden />
                      Acceso de demostración
                    </p>
                    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                      <dt className="text-fg/70">Correo</dt>
                      <dd className="font-mono break-all text-fg">{DEMO_EMAIL}</dd>
                      <dt className="text-fg/70">Contraseña</dt>
                      <dd className="font-mono break-all text-fg">{DEMO_PASSWORD}</dd>
                    </dl>
                    <button
                      type="button"
                      onClick={() => {
                        setEmail(DEMO_EMAIL);
                        setPassword(DEMO_PASSWORD);
                        setError(null);
                      }}
                      className="t-caption mt-4 font-medium text-accent underline underline-offset-4 transition-colors duration-200 hover:text-fg"
                    >
                      Usar estas credenciales
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="mb-8">
                  <h1 className="t-h2 mb-3">Recuperar contraseña</h1>
                  <p className="t-small text-fg/70">Ingresa tu correo y te enviaremos un enlace para restablecerla.</p>
                </div>

                {resetSent ? (
                  <p role="status" className="t-small rounded-xl border border-fg/15 bg-fg/5 p-4 text-fg/90">
                    La recuperación de contraseña se activará cuando se conecte el inicio de sesión definitivo. Por ahora
                    puedes entrar con las credenciales de demostración.
                  </p>
                ) : (
                  <form onSubmit={handleForgot} className="space-y-5">
                    <div>
                      <label htmlFor="reset-email" className={labelClass}>
                        Correo electrónico
                      </label>
                      <input
                        id="reset-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="tu@ejemplo.com"
                        className={inputClass}
                      />
                    </div>
                    <button
                      type="submit"
                      className={submitClass}
                    >
                      Enviar enlace
                    </button>
                  </form>
                )}

                <button
                  type="button"
                  onClick={() => goTo("login")}
                  className="t-small mt-8 inline-flex items-center gap-2 text-fg/70 underline-offset-4 transition-colors duration-200 hover:text-fg hover:underline"
                >
                  <ArrowLeft size={14} aria-hidden />
                  Volver a iniciar sesión
                </button>
              </>
            )}
          </m.div>
        </div>
      </div>
    </main>
  );
}
