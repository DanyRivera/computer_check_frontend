import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Clock, DollarSign, Filter, MonitorCheck, PencilLine, RotateCcw } from "lucide-react";

import { useUser } from "../hooks/useUser"
import { getStatsSummary, getStatsByDay, getStatsByHour, getStatsByComputer } from "../api/stats.api";
import BarChartStats from "../components/BarChartStats";
import ComputerStatsTable from "../components/ComputerStatsTable";

import type { StatsFilters } from "../types/stats";

type DatePreset = "today" | "7d" | "30d" | "all" | "custom";

const PRESETS: { id: Exclude<DatePreset, "custom">; label: string }[] = [
  { id: "today", label: "Hoy" },
  { id: "7d", label: "Últimos 7 días" },
  { id: "30d", label: "Últimos 30 días" },
  { id: "all", label: "Todo" },
];

const formatLocalDate = (date: Date) =>
  new Intl.DateTimeFormat("en-CA").format(date);

const DashboardPage = () => {

  const [preset, setPreset] = useState<DatePreset>("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [appliedFilters, setAppliedFilters] = useState<StatsFilters>({});

  const { data: user } = useUser();
  const isAdmin = user?.data.is_admin

  const { data: summaryResponse, isLoading: isLoadingSummary } = useQuery({
    queryKey: ["stats-summary", appliedFilters],
    queryFn: () => getStatsSummary(appliedFilters),
    enabled: Boolean(isAdmin)
  })

  const { data: byHourResponse, isLoading: isLoadingByHour } = useQuery({
    queryKey: ["stats-by-hour", appliedFilters],
    queryFn: () => getStatsByHour(appliedFilters),
    enabled: Boolean(isAdmin)
  })

  const { data: byDayResponse, isLoading: isLoadingByDay } = useQuery({
    queryKey: ["stats-by-day", appliedFilters],
    queryFn: () => getStatsByDay(appliedFilters),
    enabled: Boolean(isAdmin)
  })

  const { data: byComputerResponse, isLoading: isLoadingByComputer } = useQuery({
    queryKey: ["stats-by-computer", appliedFilters],
    queryFn: () => getStatsByComputer(appliedFilters),
    enabled: Boolean(isAdmin)
  })

  const summary = summaryResponse?.data;
  const byHour = byHourResponse?.data;
  const byDay = byDayResponse?.data;
  const byComputer = byComputerResponse?.data;

  const DAY_LABELS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

  const byDayChartData =
    !byDay || byDay.length === 0
      ? []
      : DAY_LABELS.map((label, index) => {
        const found = byDay.find((d) => d.day_of_week === index + 1);
        return {
          label,
          internet: found?.internet_revenue ?? 0,
          extras: found?.extra_revenue ?? 0,
        };
      });

  const byHourChartData = (() => {
    if (!byHour || byHour.length === 0) return [];

    const minHour = Math.min(9, ...byHour.map((h) => h.hour));
    const maxHour = Math.max(21, ...byHour.map((h) => h.hour));

    const result = [];
    for (let hour = minHour; hour <= maxHour; hour++) {
      const found = byHour.find((h) => h.hour === hour);
      result.push({
        label: `${hour}h`,
        sessions: found?.sessions ?? 0,
      });
    }
    return result;
  })();

  const handleFilter = () => {
    const filters: StatsFilters = {};

    if (from) {
      filters.from = new Date(`${from}T00:00:00`).toISOString();
    }
    if (to) {
      filters.to = new Date(`${to}T23:59:59.999`).toISOString();
    }

    setAppliedFilters(filters);
  }

  const handlePreset = (selected: Exclude<DatePreset, "custom">) => {
    setPreset(selected);

    if (selected === "all") {
      setFrom("");
      setTo("");
      setAppliedFilters({});
      return;
    }

    const end = new Date();
    const start = new Date();

    if (selected === "7d") {
      start.setDate(start.getDate() - 6);
    } else if (selected === "30d") {
      start.setDate(start.getDate() - 29);
    }

    const fromStr = formatLocalDate(start);
    const toStr = formatLocalDate(end);

    setFrom(fromStr);
    setTo(toStr);
    setAppliedFilters({
      from: new Date(`${fromStr}T00:00:00`).toISOString(),
      to: new Date(`${toStr}T23:59:59.999`).toISOString(),
    });
  };

  if (!isAdmin) return <Navigate to="/computers" replace />;

  return (
    <section className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-foreground/55">
          Resumen de ingresos, horarios pico y rendimiento por computadora.
        </p>
      </div>

      <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 shadow-[0_8px_24px_-8px_rgba(23,23,23,0.05)] p-4 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((item) => {
            const isActive = preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePreset(item.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${isActive
                  ? "bg-linear-to-r from-primary to-primary-light text-white shadow-[0_6px_16px_-6px_rgba(46,167,162,0.5)]"
                  : "bg-background text-foreground/65 border border-black/5 hover:text-foreground hover:bg-black/5"
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          {/* Desde */}
          <div className="space-y-1.5">
            <label
              htmlFor="stats-from"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/50"
            >
              <Calendar className="h-3.5 w-3.5 text-primary" />
              Desde
            </label>
            <input
              id="stats-from"
              type="date"
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setPreset("custom");
              }}
              className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs sm:text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
            />
          </div>

          {/* Hasta */}
          <div className="space-y-1.5">
            <label
              htmlFor="stats-to"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/50"
            >
              <Calendar className="h-3.5 w-3.5 text-primary" />
              Hasta
            </label>
            <input
              id="stats-to"
              type="date"
              value={to}
              onChange={(e) => {
                setTo(e.target.value);
                setPreset("custom");
              }}
              className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs sm:text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
            />
          </div>

          {/* Botones */}
          <div className="sm:col-span-2 flex items-center gap-2 sm:justify-end">
            <button
              type="button"
              onClick={() => handlePreset("all")}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-foreground/70 transition-all hover:bg-black/5 hover:text-foreground cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Limpiar
            </button>
            <button
              type="button"
              onClick={handleFilter}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl bg-linear-to-r from-primary to-primary-light px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(46,167,162,0.45)] transition-all hover:opacity-95 active:scale-[0.98] cursor-pointer"
            >
              <Filter className="h-3.5 w-3.5" />
              Filtrar
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-primary via-[#48b8b7] to-secondary p-5 text-white shadow-[0_12px_28px_-10px_rgba(46,167,162,0.45)]">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Ingresos totales
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
              <DollarSign className="h-4.5 w-4.5 text-white" />
            </span>
          </div>

          <p className="mt-3 text-3xl font-bold tracking-tight">
            {isLoadingSummary ? "—" : `$${(summary?.total_revenue ?? 0).toFixed(2)}`}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-medium text-white/90">
            <span className="rounded-lg bg-white/15 px-2 py-0.5">
              Internet: ${(summary?.internet_revenue ?? 0).toFixed(2)}
            </span>
            <span className="rounded-lg bg-white/15 px-2 py-0.5">
              Extras: ${(summary?.extra_revenue ?? 0).toFixed(2)}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 p-5 shadow-[0_8px_24px_-8px_rgba(23,23,23,0.05)]">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
              Sesiones cerradas
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <MonitorCheck className="h-4.5 w-4.5" />
            </span>
          </div>

          <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
            {isLoadingSummary ? "—" : summary?.total_sessions ?? 0}
          </p>
          <p className="mt-2 text-xs text-foreground/50">
            Tickets finalizados en el periodo
          </p>
        </div>

        <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 p-5 shadow-[0_8px_24px_-8px_rgba(23,23,23,0.05)]">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
              Duración promedio
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
              <Clock className="h-4.5 w-4.5" />
            </span>
          </div>

          <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
            {isLoadingSummary ? "—" : `${summary?.avg_duration_minutes ?? 0} min`}
          </p>
          <p className="mt-2 text-xs text-foreground/50">
            Tiempo promedio por sesión
          </p>
        </div>

        <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 p-5 shadow-[0_8px_24px_-8px_rgba(23,23,23,0.05)]">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
              Tickets editados
            </span>
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${(summary?.edited_tickets ?? 0) > 0
                ? "bg-danger/10 text-danger"
                : "bg-black/5 text-foreground/45"
                }`}
            >
              <PencilLine className="h-4.5 w-4.5" />
            </span>
          </div>

          <p
            className={`mt-3 text-3xl font-bold tracking-tight ${(summary?.edited_tickets ?? 0) > 0 ? "text-danger" : "text-foreground"
              }`}
          >
            {isLoadingSummary ? "—" : summary?.edited_tickets ?? 0}
          </p>
          <p className="mt-2 text-xs text-foreground/50">
            Ajustes manuales de horario
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BarChartStats
          title="Sesiones por hora"
          subtitle="Distribución de sesiones iniciadas durante el día"
          data={byHourChartData}
          xKey="label"
          isLoading={isLoadingByHour}
          bars={[
            { dataKey: "sessions", name: "Sesiones", color: "#2ea7a2" },
          ]}
        />

        <BarChartStats
          title="Ingresos por día de la semana"
          subtitle="Desglose de Internet y Extras de lunes a domingo"
          data={byDayChartData}
          xKey="label"
          valuePrefix="$"
          isLoading={isLoadingByDay}
          bars={[
            { dataKey: "internet", name: "Internet", color: "#2ea7a2", stackId: "revenue" },
            { dataKey: "extras", name: "Extras", color: "#779ee5", stackId: "revenue" },
          ]}
        />
      </div>

      <ComputerStatsTable
        data={byComputer}
        isLoading={isLoadingByComputer}
      />
    </section>
  )
}

export default DashboardPage
