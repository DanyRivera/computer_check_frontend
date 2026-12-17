import React, { useState } from "react";
import { CheckCircle2, Clock, DollarSign, Plus, Receipt, Square, X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { isAxiosError } from "axios";

import { closeTicket, updateTicket } from "../../api/tickets.api";
import type { Computer } from "../../types/computers";
import type { ClosedTicketResponse } from "../../types/tickets";

type CloseTicketModalProps = {
    computer: Computer;
    onClose: () => void;
};

const CloseTicketModal = ({ computer, onClose }: CloseTicketModalProps) => {

    const [extraCost, setExtraCost] = useState('0');
    const [summary, setSummary] = useState<ClosedTicketResponse | null>(null);
    const [accumulatedExtra, setAccumulatedExtra] = useState(
        Number(computer.active_ticket_extra_cost ?? 0)
    );

    const queryClient = useQueryClient();

    const { mutate: mutateClose, isPending: isClosing } = useMutation({
        mutationFn: closeTicket,
        onSuccess: (res) => {
            toast.success(res.message);
            queryClient.invalidateQueries({ queryKey: ["computers"] });
            setSummary(res.data);
        },
        onError: (error) => {
            if (isAxiosError(error)) {
                toast.error(error.response?.data?.message ?? "Error al cerrar el ticket");
            } else {
                toast.error("Error al cerrar el ticket");
            }
        },
    })

    const { mutate: mutateAddExtraCost, isPending: isUpdating } = useMutation({
        mutationFn: updateTicket,
        onSuccess: (res) => {
            toast.success(res.message);
            setExtraCost('0');
            setAccumulatedExtra(Number(res.data.extra_cost));
            queryClient.invalidateQueries({ queryKey: ["computers"] });
        },
        onError: (error) => {
            if (isAxiosError(error)) {
                toast.error(error.response?.data?.message ?? "Error al agregar costo extra");
            } else {
                toast.error("Error al agregar costo extra");
            }
        },
    })

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        if (!computer.active_ticket_id) {
            toast.error("No se encontró el ticket activo");
            return;
        }

        if (Number(extraCost) < 0) {
            toast.error("El costo extra debe ser mayor o igual a 0");
            return;
        }

        mutateClose({
            ticketId: computer.active_ticket_id,
            extra_cost: Number(extraCost)
        })
    }

    const handleExtraCost = () => {

        if (!computer.active_ticket_id) {
            toast.error("No se encontró el ticket activo");
            return;
        }

        if (Number(extraCost) <= 0) {
            toast.error("El costo extra debe ser mayor o igual a 0");
            return;
        }

        mutateAddExtraCost({
            ticketId: computer.active_ticket_id,
            extra_cost: Number((accumulatedExtra + Number(extraCost)).toFixed(2))
        })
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
                {!summary ? (
                    /* ================= VISTA 1: Confirmar cierre + Costo extra ================= */
                    <>
                        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-black/5">
                            <div className="flex items-center gap-3">
                                <div
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_6px_16px_rgba(212,67,88,0.3)]"
                                    style={{
                                        background: "linear-gradient(135deg, #d44358, #f06a7b)",
                                    }}
                                >
                                    <Square className="h-4 w-4 fill-current" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-foreground tracking-tight">
                                        Cerrar sesión · PC #{computer.number}
                                    </h2>
                                    <p className="text-xs text-foreground/50">
                                        Confirma el cierre y agrega un costo extra si aplica.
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

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            {/* Resumen visual de extras acumulados (solo diseño) */}
                            <div className="flex items-center justify-between rounded-xl bg-background border border-black/5 px-4 py-3">
                                <span className="text-xs font-medium text-foreground/60">
                                    Extras acumulados
                                </span>
                                <span className="text-sm font-bold text-foreground tabular-nums">
                                    ${accumulatedExtra.toFixed(2)}
                                </span>
                            </div>

                            <div className="space-y-1.5">
                                <label
                                    htmlFor="extra-cost"
                                    className="block text-xs font-medium text-foreground/65"
                                >
                                    Agregar costo extra (impresiones, copias, dulces, etc.)
                                </label>
                                <div className="relative">
                                    <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                                    <input
                                        id="extra-cost"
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
                                <p className="text-[11px] text-foreground/45">
                                    Puedes sumar extras sin cerrar la sesión, o cerrar y cobrar directamente.
                                </p>
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-2">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-foreground/65 hover:text-foreground hover:bg-black/5 transition-colors cursor-pointer"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    disabled={isUpdating || isClosing}
                                    className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(119,158,229,0.45)] disabled:opacity-60 disabled:cursor-not-allowed"
                                    onClick={handleExtraCost}
                                    style={{
                                        background: "linear-gradient(135deg, #779ee5, #94b6f2)",
                                    }}
                                >
                                    <Plus className="h-4 w-4 stroke-[2.5]" />
                                    <span>{isUpdating ? "Agregando..." : "Agregar extra"}</span>
                                </button>
                                <button
                                    type="submit"
                                    disabled={isClosing || isUpdating}
                                    className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(212,67,88,0.45)] disabled:opacity-60 disabled:cursor-not-allowed"
                                    style={{
                                        background: "linear-gradient(135deg, #d44358, #f06a7b)",
                                    }}
                                >
                                    {isClosing ? "Cerrando..." : "Cerrar y cobrar"}
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    /* ================= VISTA 2: Resumen final de cobro ================= */
                    <div className="p-6 space-y-6">
                        <div className="text-center space-y-2">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-success-bg text-success ring-1 ring-emerald-600/15">
                                <CheckCircle2 className="h-6 w-6" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-foreground tracking-tight">
                                    Sesión cerrada · PC #{computer.number}
                                </h2>
                                <p className="text-xs text-foreground/50">
                                    La computadora ya se encuentra disponible.
                                </p>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-background border border-black/5 p-4 space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="inline-flex items-center gap-2 text-foreground/60">
                                    <Clock className="h-4 w-4 text-primary" />
                                    Tiempo cobrado
                                </span>
                                <span className="font-semibold text-foreground tabular-nums">
                                    {summary.minutes} min
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-base">
                                <span className="inline-flex items-center gap-2 font-bold text-secondary">
                                    <Receipt className="h-4 w-4 text-secondary" />
                                    Internet
                                </span>
                                <span className="font-bold text-secondary tabular-nums">
                                    ${Number(summary.internet_cost ?? 0).toFixed(2)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <span className="inline-flex items-center gap-2 text-foreground/60">
                                    <DollarSign className="h-4 w-4 text-foreground/45" />
                                    Costo extra
                                </span>
                                <span className="font-semibold text-foreground tabular-nums">
                                    ${Number(summary.extra_cost).toFixed(2)}
                                </span>
                            </div>

                            <div className="border-t border-dashed border-black/10 pt-3 flex items-center justify-between">
                                <span className="text-sm font-semibold text-foreground">
                                    Total a cobrar
                                </span>
                                <span className="text-2xl font-bold text-primary tabular-nums tracking-tight">
                                    ${summary.total_cost.toFixed(2)}
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full rounded-xl py-3 px-4 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(46,167,162,0.42)]"
                            style={{
                                background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
                            }}
                        >
                            Listo
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CloseTicketModal;
