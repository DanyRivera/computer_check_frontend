import { Monitor, Pencil, Trash2 } from "lucide-react";
import type { Ticket } from "../types/tickets";

type TicketCardProps = {
  ticket: Ticket;
  isAdmin: boolean;
  onDelete: () => void;
  onUpdate: () => void;
};

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));

const formatTime = (iso: string) =>
  new Intl.DateTimeFormat("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(iso));

const TicketCard = ({ ticket, isAdmin, onDelete, onUpdate }: TicketCardProps) => {
  const isOpen = ticket.ended_at === null;
  const internetCost = ticket.internet_cost !== null ? Number(ticket.internet_cost) : null;
  const extraCost = Number(ticket.extra_cost ?? 0);
  const totalCost = internetCost !== null ? internetCost + extraCost : null;

  return (
    <article className="relative flex flex-col bg-surface rounded-2xl shadow-[0_10px_30px_-10px_rgba(23,23,23,0.08)] border border-black/5 overflow-visible transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-10px_rgba(46,167,162,0.16)]">
      <div className="px-5 pt-5 pb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
            style={{
              background: isOpen
                ? "linear-gradient(135deg, #d44358, #f06a7b)"
                : "linear-gradient(135deg, #2ea7a2, #35c4bd)",
            }}
          >
            <Monitor className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-foreground tracking-tight">
                PC #{ticket.computer_number}
              </h2>
              {ticket.edited && (
                <span className="inline-flex items-center rounded-full bg-secondary/15 px-2 py-0.5 text-[10px] font-semibold text-secondary">
                  Editado
                </span>
              )}
            </div>
            <p className="text-xs text-foreground/45">
              Ticket #{String(ticket.id).padStart(4, "0")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onUpdate}
            aria-label={`Editar ticket #${ticket.id}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/5 text-foreground/45 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Eliminar ticket #${ticket.id}`}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/5 text-foreground/45 hover:bg-danger/10 hover:text-danger transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="relative flex items-center px-4">
        <span
          aria-hidden="true"
          className="absolute -left-2.5 h-5 w-5 rounded-full bg-background border-r border-black/5"
        />
        <div className="w-full border-t-2 border-dashed border-black/8" />
        <span
          aria-hidden="true"
          className="absolute -right-2.5 h-5 w-5 rounded-full bg-background border-l border-black/5"
        />
      </div>

      <div className="px-5 py-4 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground/40">
              Estado
            </p>
            <p
              className={`mt-1 text-sm font-bold ${isOpen ? "text-danger" : "text-secondary"
                }`}
            >
              {isOpen ? "En uso" : "Cerrado"}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground/40">
              Total
            </p>
            <p className="mt-0.5 text-xl font-bold text-foreground tabular-nums tracking-tight">
              {totalCost !== null ? `$${totalCost.toFixed(2)}` : "—"}
            </p>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground/40">
            Fecha y horario
          </p>
          <p className="mt-0.5 text-xs sm:text-sm font-semibold text-foreground">
            {formatDate(ticket.started_at)} · {formatTime(ticket.started_at)}
            {" – "}
            {ticket.ended_at ? (
              formatTime(ticket.ended_at)
            ) : (
              <span className="text-danger">En curso</span>
            )}
          </p>
        </div>

        <div className="rounded-xl bg-background px-3.5 py-2.5 flex items-center justify-between gap-4 text-xs">
          <div>
            <span className="text-foreground/45">Internet: </span>
            <span className="font-bold text-secondary tabular-nums">
              {internetCost !== null ? `$${internetCost.toFixed(2)}` : "Pendiente"}
            </span>
          </div>
          <div className="h-3.5 w-px bg-black/10" />
          <div>
            <span className="text-foreground/45">Extra: </span>
            <span className="font-semibold text-foreground tabular-nums">
              ${extraCost.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-auto px-5 pt-2 pb-4 border-t border-dashed border-black/8 flex items-center justify-between text-[11px] text-foreground/35">
        <span>Papelería MARGO</span>
        <span className="font-mono tracking-wider">
          #{String(ticket.id).padStart(6, "0")}
        </span>
      </div>
    </article>
  );
};

export default TicketCard;
