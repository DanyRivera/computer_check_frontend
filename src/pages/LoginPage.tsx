import { Monitor } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { isAxiosError } from "axios";
import { useNavigate, Navigate } from "react-router-dom";

import { login } from "../api/auth.api";
import { useUser } from "../hooks/useUser";

const LoginPage = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const { data: user, isLoading } = useUser();

  const { mutate, isPending } = useMutation({
    mutationFn: login,
    onSuccess: (res) => {
      localStorage.setItem('token', res.data.jwt);
      toast.success(res.message)
      navigate("/computers", { replace: true });
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Error al iniciar sesión");
      } else {
        toast.error("Error al iniciar sesión");
      }
    }
  })

  if (token && isLoading) return <p>Cargando...</p>;
  if (user?.data) return <Navigate to="/computers" replace />;

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    mutate({
      email,
      password
    })
  }

  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-4 sm:p-6 md:p-10">
      <div className="w-full max-w-4xl bg-surface rounded-2xl shadow-[0_20px_50px_-15px_rgba(23,23,23,0.08)] border border-black/5 overflow-hidden grid grid-cols-1 md:grid-cols-2">

        <div
          className="relative overflow-hidden flex flex-col justify-between p-8 sm:p-10 md:p-12 min-h-55 sm:min-h-65 md:min-h-135 text-white"
          style={{
            background: "linear-gradient(135deg, #2ea7a2 0%, #48b8b7 45%, #779ee5 100%)",
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 500 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="waveTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#94b6f2" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#35c4bd" stopOpacity="0.15" />
              </linearGradient>
              <linearGradient id="waveMid" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#779ee5" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#2ea7a2" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="waveBottom" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2ea7a2" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#94b6f2" stopOpacity="0.45" />
              </linearGradient>
            </defs>

            <path
              d="M260,-20 C190,110 380,170 310,300 C250,410 80,350 -20,460 L-20,-20 Z"
              fill="url(#waveTop)"
            />
            <path
              d="M-30,220 C90,260 220,170 330,270 C430,360 360,510 520,560 L520,620 L-30,620 Z"
              fill="url(#waveMid)"
            />
            <path
              d="M520,180 C390,250 430,400 280,470 C160,525 70,480 -20,580 L-20,620 L520,620 Z"
              fill="url(#waveBottom)"
            />
          </svg>

          <div className="relative z-10 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md border border-white/30 shadow-sm">
              <Monitor className="h-5 w-5 text-white" />
            </div>
            <span className="text-sm font-semibold tracking-wide text-white/95">
              Computer Check
            </span>
          </div>

          <div className="relative z-10 my-auto py-6 md:py-0">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight drop-shadow-xs">
              ¡Bienvenido
              <br />
              de nuevo!
            </h1>
            <p className="mt-3 max-w-xs text-sm sm:text-base text-white/85 font-normal">
              Control de sesiones y cobro de computadoras · Papelería MARGO.
            </p>
          </div>

          <p className="relative z-10 hidden md:block text-xs text-white/70">
            Sistema interno de gestión
          </p>
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-10 md:p-12 bg-surface">
          <div className="w-full max-w-sm mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                Iniciar sesión
              </h2>
              <p className="mt-2 text-sm text-foreground/55 leading-relaxed">
                ¡Hola de nuevo! Ingresa tu correo y contraseña para acceder a tu cuenta.
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-foreground/60"
                >
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  autoComplete="email"
                  placeholder="correo@margo.com"
                  className="w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="password"
                  className="block text-xs font-medium text-foreground/60"
                >
                  Contraseña
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="mt-2 w-full rounded-lg py-3 px-4 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.99] shadow-[0_10px_25px_-5px_rgba(46,167,162,0.38)] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
                }}
              >
                {isPending ? "Iniciando sesión..." : "Iniciar sesión"}
              </button>
            </form>

            <p className="mt-8 text-center text-xs text-foreground/40">
              Acceso exclusivo para personal de Papelería MARGO
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
