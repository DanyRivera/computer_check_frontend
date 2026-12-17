import { useState } from "react";
import { Monitor, Plus } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { isAxiosError } from "axios";

import ComputerModal from "../components/modals/ComputerModal";
import ConfirmModal from "../components/modals/ConfirmModal";
import CloseTicketModal from "../components/modals/CloseTicketModal";
import ComputerCard from "../components/ComputerCard";
import { getComputers, deleteComputer } from "../api/computers.api";
import { openTicket } from "../api/tickets.api";
import { useUser } from "../hooks/useUser";
import type { Computer } from "../types/computers";

const ComputersPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingComputer, setEditingComputer] = useState<Computer | null>(null)
  const [deletingComputer, setDeletingComputer] = useState<Computer | null>(null)
  const [openingComputer, setOpeningComputer] = useState<Computer | null>(null)
  const [closingComputer, setClosingComputer] = useState<Computer | null>(null)

  const { data: userResponse } = useUser();
  const isAdmin = userResponse?.data.is_admin ?? false;
  
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["computers"],
    queryFn: getComputers,
  });
  const computers = data?.data ?? [];

  const { mutate: mutateDelete, isPending: isDeleting } = useMutation({
    mutationFn: deleteComputer,
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.invalidateQueries({ queryKey: ["computers"] });
      setDeletingComputer(null);
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Error al eliminar la computadora");
      } else {
        toast.error("Error al eliminar la computadora");
      }
    },
  });

  const { mutate: mutateOpen, isPending: isOpening } = useMutation({
    mutationFn: openTicket,
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.invalidateQueries({ queryKey: ["computers"] });
      setOpeningComputer(null);
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Error al abrir el ticket");
      } else {
        toast.error("Error al abrir el ticket");
      }
    },
  })

  const handleOpenCreate = () => {
    setEditingComputer(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (computer: Computer) => {
    setEditingComputer(computer);
    setIsModalOpen(true);
  }

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingComputer(null);
  };

  const handleClickComputer = (computer: Computer) => {
    if (computer.status === "free") {
      setOpeningComputer(computer);
      return;
    }

    if (computer.status === "in_use") {
      setClosingComputer(computer);
      return;
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        {isAdmin && (
          <button
            type="button"
            onClick={handleOpenCreate}
            aria-label="Nueva computadora"
            className="ml-auto inline-flex items-center justify-center gap-2 h-10 w-10 rounded-full md:h-auto md:w-auto md:rounded-xl md:px-4 md:py-2.5 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(46,167,162,0.42)] shrink-0"
            style={{
              background: "linear-gradient(135deg, #2ea7a2, #35c4bd)",
            }}
          >
            <Plus className="h-5 w-5 md:h-4 md:w-4 stroke-[2.5]" />
            <span className="hidden md:inline">Nueva</span>
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-56 rounded-2xl bg-surface/70 border border-black/5 animate-pulse"
            />
          ))}
        </div>
      ) : computers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-surface/80 border border-dashed border-black/10 py-14 px-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-3">
            <Monitor className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-foreground">
            Aún no hay computadoras registradas
          </p>
          <p className="text-xs text-foreground/50 mt-1">
            Agrega tu primer equipo con el botón "Nueva".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-10 md:gap-4 md:mt-24">
          {computers.map((computer) => (
            <ComputerCard
              key={computer.id}
              onEdit={() => handleOpenEdit(computer)}
              onDelete={() => setDeletingComputer(computer)}
              onClick={() => handleClickComputer(computer)}
              computer={computer}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      )}

      {isModalOpen && (
        <ComputerModal onClose={handleCloseModal} computer={editingComputer} />
      )}

      {deletingComputer && (
        <ConfirmModal
          title={`¿Eliminar PC #${deletingComputer.number}?`}
          description="Esta acción no se puede deshacer."
          isPending={isDeleting}
          onConfirm={() => mutateDelete(deletingComputer.id)}
          onClose={() => setDeletingComputer(null)}
        />
      )}

      {openingComputer && (
        <ConfirmModal
          title={`¿Iniciar sesión en PC #${openingComputer.number}?`}
          description="Se comenzará a contar el tiempo de uso de esta computadora."
          confirmText="Iniciar sesión"
          pendingText="Iniciando..."
          variant="primary"
          isPending={isOpening}
          onConfirm={() => mutateOpen(openingComputer.id)}
          onClose={() => setOpeningComputer(null)}
        />
      )}

      {closingComputer && (
        <CloseTicketModal 
          computer={closingComputer}
          onClose={() => setClosingComputer(null)}
        />
      )}
    </section>
  );
};

export default ComputersPage;
