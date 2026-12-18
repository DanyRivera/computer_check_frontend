import { Monitor } from "lucide-react";
import type { StatsByComputer } from "../types/stats";

type ComputerStatsTableProps = {
  data?: StatsByComputer[];
  isLoading?: boolean;
};

const formatMinutes = (totalMinutes: number) => {
  if (totalMinutes <= 0) return "0 min";
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
};

const ComputerStatsTable = ({
  data = [],
  isLoading = false,
}: ComputerStatsTableProps) => {
  const maxRevenue = Math.max(...data.map((item) => item.total_revenue), 0);

  return (
    <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 shadow-[0_8px_24px_-8px_rgba(23,23,23,0.05)] p-5">
      {/* Encabezado */}
      <div className="mb-4">
        <h2 className="text-sm sm:text-base font-bold text-foreground tracking-tight">
          Rendimiento por computadora
        </h2>
        <p className="text-xs text-foreground/50 mt-0.5">
          Sesiones, tiempo acumulado e ingresos generados por cada equipo
        </p>
      </div>

      {isLoading ? (
        <div className="flex h-44 items-center justify-center rounded-xl bg-background/70 text-xs text-foreground/45 animate-pulse">
          Cargando estadísticas por computadora...
        </div>
      ) : data.length === 0 ? (
        <div className="flex h-44 items-center justify-center rounded-xl bg-background/70 text-xs text-foreground/45">
          No hay computadoras registradas
        </div>
      ) : (
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full min-w-160 border-collapse text-left">
            <thead>
              <tr className="border-b border-black/5 text-[11px] font-semibold uppercase tracking-wider text-foreground/45">
                <th className="py-2.5 pr-4">Computadora</th>
                <th className="py-2.5 px-3 text-right">Sesiones</th>
                <th className="py-2.5 px-3 text-right">Tiempo total</th>
                <th className="py-2.5 px-3 text-right">Internet</th>
                <th className="py-2.5 px-3 text-right">Extras</th>
                <th className="py-2.5 px-3 text-right">Total</th>
                <th className="py-2.5 pl-4 w-40">Rendimiento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 text-xs sm:text-sm">
              {data.map((pc) => {
                const isUnused = pc.sessions === 0;
                const widthPercent =
                  maxRevenue > 0
                    ? Math.round((pc.total_revenue / maxRevenue) * 100)
                    : 0;

                return (
                  <tr
                    key={pc.computer_id}
                    className={`transition-colors hover:bg-background/70 ${
                      isUnused ? "opacity-55" : ""
                    }`}
                  >
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                            isUnused
                              ? "bg-black/5 text-foreground/40"
                              : "bg-primary/10 text-primary"
                          }`}
                        >
                          <Monitor className="h-4 w-4" />
                        </span>
                        <span className="font-semibold text-foreground">
                          PC #{pc.computer_number}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-3 text-right font-medium text-foreground/80">
                      {pc.sessions}
                    </td>

                    <td className="py-3 px-3 text-right text-foreground/70">
                      {formatMinutes(pc.total_minutes)}
                    </td>

                    <td className="py-3 px-3 text-right text-foreground/70">
                      ${pc.internet_revenue.toFixed(2)}
                    </td>

                    <td className="py-3 px-3 text-right text-foreground/70">
                      ${pc.extra_revenue.toFixed(2)}
                    </td>

                    <td
                      className={`py-3 px-3 text-right font-bold ${
                        isUnused ? "text-foreground/50" : "text-primary"
                      }`}
                    >
                      ${pc.total_revenue.toFixed(2)}
                    </td>

                    <td className="py-3 pl-4">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-black/5">
                        <div
                          className="h-full rounded-full bg-linear-to-r from-primary to-secondary transition-all duration-300"
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ComputerStatsTable;
