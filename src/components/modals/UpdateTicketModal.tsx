import React, { useState } from "react";
import { Calendar, Clock, DollarSign, Info, Pencil, X } from "lucide-react";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { updateTicket } from "../../api/tickets.api";
import type { Ticket, UpdatedPropsTicket } from "../../types/tickets";

type UpdateTicketModalProps = {
    ticket: Ticket;
    onClose: () => void;
};

const formatDate = (iso: string) =>
    new Intl.DateTimeFormat("es-MX", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(iso));

// ISO -> "HH:MM" (para llenar el input)
const toTimeInput = (iso: string) => {
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

// "HH:MM" -> ISO conservando el mismo día del ticket (para enviar al backend)
const combineDateAndTime = (baseIso: string, time: string) => {
    const [hh, mm] = time.split(":").map(Number);
    const d = new Date(baseIso);
    d.setHours(hh, mm, 0, 0);
    return d.toISOString();
};


const UpdateTicketModal = ({ ticket, onClose }: UpdateTicketModalProps) => {

    const initialStarted = toTimeInput(ticket.started_at);
    const initialEnded = ticket.ended_at ? toTimeInput(ticket.ended_at) : "";

    const [startedAt, setStartedAt] = useState(initialStarted);
    const [endedAt, setEndedAt] = useState(initialEnded);
    const [extraCost, setExtraCost] = useState(ticket.extra_cost);

    const isOpen = ticket.ended_at === null;
    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: updateTicket,
        onSuccess: (res) => {
            toast.success(res.message);
            queryClient.invalidateQueries({ queryKey: ["tickets"] });
            queryClient.invalidateQueries({ queryKey: ["computers"] });
            onClose();
        },
        onError: (error) => {
            if (isAxiosError(error)) {
                toast.error(error.response?.data?.message ?? "Error al editar el ticket");
            } else {
                toast.error("Error al editar el ticket");
            }
        },
    })

    const handleUpdate = (e: React.SubmitEvent) => {
        e.preventDefault();

        const payload: UpdatedPropsTicket = { ticketId: ticket.id };

        if (startedAt !== initialStarted) {
            payload.started_at = combineDateAndTime(ticket.started_at, startedAt);
        }

        if (!isOpen && endedAt !== initialEnded) {
            payload.ended_at = combineDateAndTime(ticket.ended_at!, endedAt);
        }

        if (Number(extraCost) !== Number(ticket.extra_cost)) {
            if (Number(extraCost) < 0) {
                toast.error("El costo extra no puede ser negativo");
                return;
            }
            payload.extra_cost = Number(extraCost);
        }

        if (!payload.started_at && !payload.ended_at && payload.extra_cost === undefined) {
            onClose();
            return;
        }

        mutate(payload);
    }

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/35 backdrop-blur-xs p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-surface border border-black/5 shadow-[0_24px_60px_-15px_rgba(23,23,23,0.18)] overflow-hidden"
            >
                <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-black/5">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_6px_16px_rgba(46,167,162,0.28)]"
                            style={{
                                background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
                            }}
                        >
                            <Pencil className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-foreground tracking-tight">
                                Editar ticket #{String(ticket.id).padStart(4, "0")}
                            </h2>
                            <p className="text-xs text-foreground/50">
                                PC #{ticket.computer_number ?? ticket.computer_id} ·{" "}
                                {formatDate(ticket.started_at)}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar modal"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-foreground/45 hover:text-foreground hover:bg-black/5 transition-colors cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <form onSubmit={handleUpdate} className="p-6 space-y-5">
                    <div className="flex items-center justify-between rounded-xl bg-background border border-black/5 px-4 py-2.5">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground/60">
                            <Calendar className="h-3.5 w-3.5 text-primary" />
                            Fecha del ticket
                        </span>
                        <span className="text-xs font-semibold text-foreground">
                            {formatDate(ticket.started_at)}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label
                                htmlFor="edit-started-at"
                                className="flex items-center gap-1.5 text-xs font-medium text-foreground/65"
                            >
                                <Clock className="h-3.5 w-3.5 text-primary" />
                                Hora de entrada
                            </label>
                            <input
                                id="edit-started-at"
                                name="started_at"
                                type="time"
                                value={startedAt}
                                onChange={(e) => setStartedAt(e.target.value)}
                                className="w-full rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label
                                htmlFor="edit-ended-at"
                                className="flex items-center gap-1.5 text-xs font-medium text-foreground/65"
                            >
                                <Clock className="h-3.5 w-3.5 text-secondary" />
                                Hora de salida
                            </label>
                            <input
                                id="edit-ended-at"
                                name="ended_at"
                                type="time"
                                value={endedAt}
                                onChange={(e) => setEndedAt(e.target.value)}
                                disabled={isOpen}
                                className="w-full rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 disabled:bg-black/5 disabled:text-foreground/35 disabled:cursor-not-allowed"
                            />
                            {isOpen && (
                                <p className="text-[11px] text-foreground/45">
                                    Sesión aún en curso.
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label
                            htmlFor="edit-extra-cost"
                            className="block text-xs font-medium text-foreground/65"
                        >
                            Costo extra (impresiones, copias, dulces, etc.)
                        </label>
                        <div className="relative">
                            <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                            <input
                                id="edit-extra-cost"
                                name="extra_cost"
                                type="number"
                                value={extraCost}
                                onChange={(e) => setExtraCost(e.target.value)}
                                min={0}
                                step="0.50"
                                placeholder="0.00"
                                className="w-full rounded-xl border border-black/10 bg-white pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                            />
                        </div>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-xl bg-secondary/10 px-3.5 py-2.5 text-[11px] text-foreground/65 leading-relaxed">
                        <Info className="h-4 w-4 shrink-0 text-secondary mt-0.5" />
                        <p>
                            Si modificas las horas, el ticket quedará marcado como{" "}
                            <span className="font-semibold text-foreground">editado</span> y
                            se recalculará automáticamente el costo de internet.
                        </p>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-1">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl px-4 py-2.5 text-sm font-medium text-foreground/65 hover:text-foreground hover:bg-black/5 transition-colors cursor-pointer"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(46,167,162,0.42)] disabled:opacity-60 disabled:cursor-not-allowed"
                            style={{
                                background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
                            }}
                        >
                            {isPending ? "Guardando..." : "Guardar cambios"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateTicketModal;
