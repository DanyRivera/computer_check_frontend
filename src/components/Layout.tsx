import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  Monitor,
  History,
  LayoutDashboard,
  User as UserIcon,
  LogOut,
} from "lucide-react";
import { useUser } from "../hooks/useUser";

const Layout = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {data: user, isLoading, isError} = useUser();

  if (!token) return <Navigate to="/login" replace />;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 rounded-full border-3 border-primary/25 border-t-primary animate-spin" />
          <p className="text-sm text-foreground/55 font-medium">Cargando...</p>
        </div>
      </div>
    );
  }

  if (isError || !user) {
    localStorage.removeItem("token");
    return <Navigate to="/login" replace />;
  }


  const navItems = [
    { to: "/computers", label: "Computadoras", icon: Monitor, adminOnly: false },
    { to: "/history", label: "Historial", icon: History, adminOnly: false },
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, adminOnly: true },
    { to: "/profile", label: "Perfil", icon: UserIcon, adminOnly: false },
  ].filter((item) => !item.adminOnly || user.data.is_admin);

  const handleLogout = () => {
    localStorage.removeItem("token");
    queryClient.clear();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Rail lateral izquierdo (Escritorio) — inspirado en tu referencia */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 z-30 w-20 items-center pointer-events-none">
        <div className="relative pointer-events-auto flex flex-col items-center py-6 px-3 w-18">
          {/* Fondo curvo orgánico pegado al borde izquierdo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 72 420"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full drop-shadow-[0_12px_28px_rgba(46,167,162,0.28)]"
          >
            <defs>
              <linearGradient id="sidebarRailGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2ea7a2" />
                <stop offset="50%" stopColor="#48b8b7" />
                <stop offset="100%" stopColor="#779ee5" />
              </linearGradient>
            </defs>
            <path
              d="M0,0 C0,24 14,32 34,42 C56,52 72,62 72,88 L72,332 C72,358 56,368 34,378 C14,388 0,396 0,420 Z"
              fill="url(#sidebarRailGradient)"
            />
          </svg>

          {/* Íconos de navegación */}
          <nav
            aria-label="Menú principal"
            className="relative z-10 flex flex-col items-center gap-3 py-10"
          >
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `group relative flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-white text-primary shadow-[0_6px_16px_rgba(23,23,23,0.12)] scale-105"
                      : "text-white/80 hover:text-white hover:bg-white/15"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {/* Tooltip al pasar el cursor */}
                <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                  {label}
                </span>
              </NavLink>
            ))}

            {/* Separador sutil */}
            <div className="my-1 h-px w-7 bg-white/25" />

            {/* Botón cerrar sesión */}
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Cerrar sesión"
              className="group relative flex h-11 w-11 items-center justify-center rounded-xl text-white/80 transition-all duration-200 hover:bg-danger/90 hover:text-white cursor-pointer"
            >
              <LogOut className="h-5 w-5" />
              <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                Cerrar sesión
              </span>
            </button>
          </nav>
        </div>
      </aside>

      {/* Contenedor principal */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-20 pb-20 md:pb-0">
        {/* Header superior con marca (solo desktop) + info del usuario */}
        <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            {/* Marca (oculta en móvil) */}
            <div className="hidden md:flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-[0_6px_16px_rgba(46,167,162,0.28)]"
                style={{
                  background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
                }}
              >
                <Monitor className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold text-foreground tracking-tight">
                  Computer Check
                </p>
                <p className="text-[11px] text-foreground/45">
                  Papelería MARGO
                </p>
              </div>
            </div>

            {/* Info del usuario sin card (a la izquierda en móvil, a la derecha en desktop) */}
            <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white uppercase"
                  style={{
                    background: "linear-gradient(135deg, #2ea7a2, #779ee5)",
                  }}
                >
                  {user.data.name.charAt(0)}
                </div>
                <div className="text-left leading-tight min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground truncate max-w-44 sm:max-w-52">
                      {user.data.name}
                    </p>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        user.data.is_admin
                          ? "bg-primary/10 text-primary"
                          : "bg-secondary/15 text-secondary"
                      }`}
                    >
                      {user.data.is_admin ? "Admin" : "Empleado"}
                    </span>
                  </div>
                  <p className="text-xs text-foreground/50 truncate max-w-52 sm:max-w-60">
                    {user.data.email}
                  </p>
                </div>
              </div>

              {/* Botón cerrar sesión al extremo derecho en móvil */}
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Cerrar sesión"
                className="md:hidden shrink-0 flex h-9 w-9 items-center justify-center rounded-xl text-foreground/60 hover:text-danger hover:bg-danger/10 transition-colors cursor-pointer"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Contenido de la página hija */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </main>
      </div>

      {/* Barra de navegación inferior (Móvil) */}
      <nav
        aria-label="Menú móvil"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-surface/90 backdrop-blur-md border-t border-black/5 shadow-[0_-4px_24px_rgba(30,55,70,0.08)]"
      >
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-medium transition-all ${
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-foreground/50 hover:text-foreground"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
