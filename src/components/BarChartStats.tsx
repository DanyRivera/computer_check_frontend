import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export type BarConfig = {
  dataKey: string;
  name: string;
  color: string;
  stackId?: string;
};

type BarChartStatsProps = {
  title: string;
  subtitle?: string;
  data: Record<string, string | number>[];
  xKey: string;
  bars: BarConfig[];
  isLoading?: boolean;
  valuePrefix?: string;
  emptyMessage?: string;
};

const BarChartStats = ({
  title,
  subtitle,
  data,
  xKey,
  bars,
  isLoading = false,
  valuePrefix = "",
  emptyMessage = "Sin datos en este periodo",
}: BarChartStatsProps) => {
  return (
    <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 shadow-[0_8px_24px_-8px_rgba(23,23,23,0.05)] p-5">
      {/* Encabezado */}
      <div className="mb-4">
        <h2 className="text-sm sm:text-base font-bold text-foreground tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs text-foreground/50 mt-0.5">{subtitle}</p>
        )}
      </div>

      {/* Cuerpo de la gráfica */}
      {isLoading ? (
        <div className="flex h-64 items-center justify-center rounded-xl bg-background/70 text-xs text-foreground/45 animate-pulse">
          Cargando gráfica...
        </div>
      ) : data.length === 0 ? (
        <div className="flex h-64 items-center justify-center rounded-xl bg-background/70 text-xs text-foreground/45">
          {emptyMessage}
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="rgba(23, 23, 23, 0.06)"
              />
              <XAxis
                dataKey={xKey}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "rgba(23, 23, 23, 0.55)", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
                tick={{ fill: "rgba(23, 23, 23, 0.45)", fontSize: 12 }}
                tickFormatter={(value) => `${valuePrefix}${value}`}
              />
              <Tooltip
                cursor={{ fill: "rgba(46, 167, 162, 0.08)" }}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid rgba(0, 0, 0, 0.06)",
                  boxShadow: "0 8px 24px -8px rgba(23, 23, 23, 0.12)",
                  fontSize: "12px",
                }}
                formatter={(value) => {
                  const num = Number(value ?? 0);
                  return valuePrefix === "$"
                    ? `$${num.toFixed(2)}`
                    : `${valuePrefix}${num}`;
                }}
              />
              {bars.length > 1 && (
                <Legend
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
              )}
              {bars.map((bar, index) => {
                const isLastBar = index === bars.length - 1;
                const radius: [number, number, number, number] =
                  !bar.stackId || isLastBar ? [6, 6, 0, 0] : [0, 0, 0, 0];

                return (
                  <Bar
                    key={bar.dataKey}
                    dataKey={bar.dataKey}
                    name={bar.name}
                    fill={bar.color}
                    stackId={bar.stackId}
                    radius={radius}
                    maxBarSize={36}
                  />
                );
              })}
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default BarChartStats;
