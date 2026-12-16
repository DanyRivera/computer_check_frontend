import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Monitor, X } from "lucide-react";
import { toast } from "sonner";
import { isAxiosError } from "axios";

import { createComputer, updateComputer } from "../../api/computers.api";
import type { Computer, ComputerForm } from "../../types/computers";

type CreateComputerModalProps = {
  onClose: () => void;
  computer?: Computer | null
};

const CreateComputerModal = ({ onClose, computer }: CreateComputerModalProps) => {

  const [number, setNumber] = useState(computer ? String(computer.number) : "");
  const [status, setStatus] = useState<"free" | "disabled">(computer?.status === "disabled" ? "disabled" : "free");

  const queryClient = useQueryClient();
  const isEditing = Boolean(computer);

  const { mutate, isPending } = useMutation({
    mutationFn: (payload: ComputerForm) => {
      return computer ? updateComputer(computer.id, payload) : createComputer(payload)
    },
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.invalidateQueries({
        queryKey: ['computers']
      })
      onClose();
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Error al crear la computadora");
      } else {
        toast.error("Error al crear la computadora");
      }
    }
  })

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    if (Number(number) <= 0) {
      toast.error('El número debe ser mayor que 0');
      return;
    }

    mutate({
      number: Number(number),
      status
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
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-black/5">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_6px_16px_rgba(46,167,162,0.28)]"
              style={{
                background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
              }}
            >
              <Monitor className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground tracking-tight">
                {isEditing ? "Editar computadora" : "Nueva computadora"}
              </h2>
              <p className="text-xs text-foreground/50">
                {isEditing ? "Edita la información de la computadora" : "Registra un nuevo equipo en el checador."}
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

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-1.5">
            <label
              htmlFor="computer-number"
              className="block text-xs font-medium text-foreground/65"
            >
              Número de computadora
            </label>
            <input
              id="computer-number"
              name="number"
              type="number"
              value={number}
              onChange={e => setNumber(e.target.value)}
              min={1}
              placeholder="Ej. 6"
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/30 transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="computer-status"
              className="block text-xs font-medium text-foreground/65"
            >
              {isEditing ? "Estado" : "Estado inicial"}
            </label>
            <select
              id="computer-status"
              name="status"
              value={status}
              onChange={e => setStatus(e.target.value as "free" | "disabled")}
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-foreground transition-all outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 cursor-pointer"
            >
              <option value="free">Disponible</option>
              <option value="disabled">Deshabilitada</option>
            </select>
          </div>

          {/* Acciones */}
          <div className="flex items-center justify-end gap-3 pt-2">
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
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(46,167,162,0.42)]"
              style={{
                background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
              }}
            >
              {isPending
                ? isEditing ? "Guardando..." : "Creando..."
                : isEditing ? "Guardar cambios" : "Crear computadora"
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateComputerModal;
