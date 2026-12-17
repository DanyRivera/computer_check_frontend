import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Calendar, Monitor, Receipt, RotateCcw, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { isAxiosError } from "axios";

import { getTickets, deleteTicket } from "../api/tickets.api";
import { getComputers } from "../api/computers.api";
import TicketCard from "../components/TicketCard";
import { useUser } from "../hooks/useUser";
import ConfirmModal from "../components/modals/ConfirmModal";
import UpdateTicketModal from "../components/modals/UpdateTicketModal";

import type { Ticket, TicketFilters } from "../types/tickets";

const HistoryPage = () => {

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [status, setStatus] = useState('');
  const [computerNumber, setComputerNumber] = useState('');
  const [appliedFilters, setAppliedFilters] = useState<TicketFilters>({});
  const [deletingTicket, setDeletingTicket] = useState<Ticket | null>(null)
  const [updatetingTicket, setUpdatetingTicket] = useState<Ticket | null>(null)

  const queryClient = useQueryClient();

  const { data: userResponse } = useUser();
  const isAdmin = userResponse?.data.is_admin ?? false;

  const { data: ticketsData, isLoading } = useQuery({
    queryKey: ["tickets", appliedFilters],
    queryFn: () => getTickets(appliedFilters),
  });

  const { data: computersData } = useQuery({
    queryKey: ["computers"],
    queryFn: getComputers,
  });

  const { mutate: mutateDeleteTicket, isPending: isDeleting } = useMutation({
    mutationFn: deleteTicket,
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      queryClient.invalidateQueries({ queryKey: ["computers"] });
      setDeletingTicket(null);
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Error al eliminar el ticket");
      } else {
        toast.error("Error al eliminar el ticket");
      }
    },
  })

  const tickets = ticketsData?.data ?? [];
  const computers = computersData?.data ?? [];

  const handleFilter = () => {

    if (from && to && to < from) {
      toast.error("La fecha final no puede ser anterior a la inicial");
      return;
    }

    const nextFilters: TicketFilters = {};

    if (from) nextFilters.from = new Date(`${from}T00:00:00`).toISOString();
    if (to) nextFilters.to = new Date(`${to}T23:59:59.999`).toISOString();
    if (status) nextFilters.status = status as "open" | "closed";
    if (computerNumber) nextFilters.computer_id = Number(computerNumber);

    setAppliedFilters(nextFilters);
  }

  const handleClear = () => {
    setFrom("");
    setTo("");
    setStatus("");
    setComputerNumber("");
    setAppliedFilters({});
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          Historial de tickets
        </h1>
        <p className="text-xs sm:text-sm text-foreground/55">
          Consulta y administra los registros de sesiones.
        </p>
      </div>

      <div className="rounded-2xl bg-surface/90 backdrop-blur-sm border border-black/5 shadow-[0_8px_24px_-8px_rgba(23,23,23,0.05)] p-4">
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${isAdmin ? "lg:grid-cols-5" : "lg:grid-cols-3"} gap-3 items-end`}>

          {isAdmin && (
            <>
              {/* Desde */}
              <div className="space-y-1.5">
                <label
                  htmlFor="filter-from"
                  className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/50"
                >
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  Desde
                </label>
                <input
                  id="filter-from"
                  type="date"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs sm:text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>

              {/* Hasta */}
              <div className="space-y-1.5">
                <label
                  htmlFor="filter-to"
                  className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/50"
                >
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  Hasta
                </label>
                <input
                  id="filter-to"
                  type="date"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs sm:text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>
            </>
          )}

          {/* Estado */}
          <div className="space-y-1.5">
            <label
              htmlFor="filter-status"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/50"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-secondary" />
              Estado
            </label>
            <select
              id="filter-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs sm:text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 cursor-pointer"
            >
              <option value="">Todos</option>
              <option value="open">En uso</option>
              <option value="closed">Cerrados</option>
            </select>
          </div>

          {/* Computadora */}
          <div className="space-y-1.5">
            <label
              htmlFor="filter-computer"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/50"
            >
              <Monitor className="h-3.5 w-3.5 text-secondary" />
              Computadora
            </label>
            <select
              id="filter-computer"
              value={computerNumber}
              onChange={(e) => setComputerNumber(e.target.value)}
              className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs sm:text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 cursor-pointer"
            >
              <option value="">Todas</option>
              {computers.map((computer) => (
                <option key={computer.id} value={computer.id}>
                  PC #{computer.number}
                </option>
              ))}
            </select>
          </div>

          {/* Botones */}
          <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-1">
            <button
              type="button"
              aria-label="Limpiar filtros"
              onClick={handleClear}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-foreground/60 bg-black/5 hover:bg-black/10 hover:text-foreground transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="lg:hidden">Limpiar</span>
            </button>
            <button
              type="button"
              onClick={handleFilter}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_8px_20px_-6px_rgba(46,167,162,0.42)]"
              style={{
                background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
              }}
            >
              <span>Filtrar</span>
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-64 rounded-2xl bg-surface/70 border border-black/5 animate-pulse"
            />
          ))}
        </div>
      ) : tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-surface/80 border border-dashed border-black/10 py-14 px-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-3">
            <Receipt className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-foreground">
            No hay tickets registrados
          </p>
          <p className="text-xs text-foreground/50 mt-1">
            Cuando se inicien sesiones en las computadoras aparecerán aquí.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              isAdmin={isAdmin}
              onDelete={() => setDeletingTicket(ticket)}
              onUpdate={() => setUpdatetingTicket(ticket)}
            />
          ))}
        </div>
      )}

      {deletingTicket && (
        <ConfirmModal
          title={`¿Eliminar Ticket #${deletingTicket.id}?`}
          description="Esta acción no se puede deshacer."
          isPending={isDeleting}
          onConfirm={() => mutateDeleteTicket(deletingTicket.id)}
          onClose={() => setDeletingTicket(null)}
        />
      )}

      {updatetingTicket && (
        <UpdateTicketModal
          ticket={updatetingTicket}
          onClose={() => setUpdatetingTicket(null)}
        />
      )}
    </section>
  );
};

export default HistoryPage;
