import React, { useState } from "react";
import { KeyRound, Lock, Mail, ShieldCheck, User } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import ConfirmModal from "../components/modals/ConfirmModal";
import { isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";

import { useUser } from "../hooks/useUser";
import { updateUser, updateUserPassword } from "../api/auth.api";

const ProfilePage = () => {
  const { data } = useUser();
  const user = data?.data;

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isNewInfo, setIsNewInfo] = useState(false)

  const { mutate: mutateProfile, isPending: isUpdatingProfile } = useMutation({
    mutationFn: updateUser,
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.invalidateQueries({ queryKey: ["user"] });
      setIsNewInfo(false);
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Error al actualizar el perfil");
      } else {
        toast.error("Error al actualizar el perfil");
      }
    },
  })

  const { mutate: mutatePassoword, isPending: isUpdatingPassword } = useMutation({
    mutationFn: updateUserPassword,
    onSuccess: (res) => {
      toast.success(res.message);
      localStorage.removeItem("token");
      queryClient.clear();
      navigate("/login", { replace: true });
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Error al actualizar la constraseña");
      } else {
        toast.error("Error al actualizar la constraseña");
      }
    },
  })

  const handleUpdateProfile = () => {
    mutateProfile({
      name,
      email
    })
  }

  const handleUpdatePassword = (e: React.SubmitEvent) => {
    e.preventDefault();

    if (currentPassword.length === 0) {
      toast.error('La contraseña actual es obligatoria');
      return;
    }

    if (newPassword.length < 9) {
      toast.error('La nueva contraseña debe teber mínimo 9 caracteres');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('La nueva contraseña NO coinciden');
      return;
    }

    mutatePassoword({
      currentPassword,
      newPassword
    })

  }

  return (
    <section className="max-w-4xl w-full mx-auto min-h-[calc(100vh-9rem)] flex flex-col justify-center space-y-6">
      <div
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 text-white shadow-[0_16px_40px_-12px_rgba(46,167,162,0.35)]"
        style={{
          background: "linear-gradient(135deg, #2ea7a2 0%, #48b8b7 50%, #779ee5 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-24 -bottom-14 h-36 w-36 rounded-full bg-white/10"
        />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-2xl font-bold uppercase shadow-sm">
            {user?.name?.charAt(0) ?? "U"}
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                {user?.name}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/25 px-2.5 py-0.5 text-[11px] font-semibold">
                <ShieldCheck className="h-3.5 w-3.5" />
                {user?.is_admin ? "Admin" : "Empleado"}
              </span>
            </div>
            <p className="text-sm text-white/85 truncate">
              {user?.email}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 shadow-[0_10px_30px_-10px_rgba(23,23,23,0.06)] p-6 flex flex-col">
          <div className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
              Información personal
            </h2>
            <p className="text-xs text-foreground/50 mt-0.5">
              Modifica tu nombre o correo electrónico y guarda los cambios.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim() === user?.name && email.trim() === user.email) {
                toast.success('Perfil Actualizado Correctamente')
                return;
              }
              setIsNewInfo(true);
            }}
            className="flex flex-1 flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-name"
                  className="block text-xs font-medium text-foreground/65"
                >
                  Nombre
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                  <input
                    id="profile-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-black/10 bg-white pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="profile-email"
                  className="block text-xs font-medium text-foreground/65"
                >
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                  <input
                    id="profile-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="correo@margo.com"
                    className="w-full rounded-xl border border-black/10 bg-white pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl py-2.5 px-4 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(46,167,162,0.42)]"
              style={{
                background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
              }}
            >
              Actualizar perfil
            </button>
          </form>
        </div>

        <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 shadow-[0_10px_30px_-10px_rgba(23,23,23,0.06)] p-6 flex flex-col">
          <div className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
              Cambiar contraseña
            </h2>
            <p className="text-xs text-foreground/50 mt-0.5">
              Usa una contraseña segura de al menos 9 caracteres.
            </p>
          </div>

          <form onSubmit={handleUpdatePassword} className="flex flex-1 flex-col justify-between space-y-5">
            <div className="space-y-4">
              {/* Contraseña actual */}
              <div className="space-y-1.5">
                <label
                  htmlFor="current-password"
                  className="block text-xs font-medium text-foreground/65"
                >
                  Contraseña actual
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                  <input
                    id="current-password"
                    name="currentPassword"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-black/10 bg-white pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="new-password"
                  className="block text-xs font-medium text-foreground/65"
                >
                  Nueva contraseña
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                  <input
                    id="new-password"
                    name="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Mínimo 9 caracteres"
                    className="w-full rounded-xl border border-black/10 bg-white pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="confirm-password"
                  className="block text-xs font-medium text-foreground/65"
                >
                  Confirmar nueva contraseña
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                  <input
                    id="confirm-password"
                    name="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repite tu nueva contraseña"
                    className="w-full rounded-xl border border-black/10 bg-white pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isUpdatingPassword}
              className="w-full rounded-xl py-2.5 px-4 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(119,158,229,0.45)] disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: "linear-gradient(135deg, #779ee5, #94b6f2)",
              }}
            >
              {isUpdatingPassword ? "Actualizando..." : "Actualizar contraseña"}
            </button>
          </form>
        </div>
      </div>

      {isNewInfo && (
        <ConfirmModal
          title={`Actualizar Perfil`}
          description="Se actualizará la información de este usuario."
          confirmText="Actualizar"
          pendingText="Actualizando..."
          variant="primary"
          isPending={isUpdatingProfile}
          onConfirm={handleUpdateProfile}
          onClose={() => setIsNewInfo(false)}
        />
      )}
    </section>
  );
};

export default ProfilePage;
