import { Monitor, Pencil, Trash2 } from "lucide-react";

import type { Computer } from "../types/computers";

type ComputerCardProps = {
  computer: Computer,
  isAdmin: boolean,
  onEdit: () => void,
  onDelete: () => void
};

const ComputerCard = ({ computer, isAdmin, onEdit, onDelete }: ComputerCardProps) => {
  const isDisabled = computer.status === "disabled";
  const isInUse = computer.status === "in_use";

  const backgroundStyle = isDisabled
    ? { background: "linear-gradient(135deg, #d4d4d8, #e4e4e7)" }
    : isInUse
      ? { background: "linear-gradient(135deg, #d44358, #f06a7b)" }
      : { background: "linear-gradient(135deg, #2ea7a2, #35c4bd)" };

  const cardShadowClass = isDisabled
    ? "shadow-[0_8px_20px_-8px_rgba(23,23,23,0.12)]"
    : isInUse
      ? "shadow-[0_14px_30px_-8px_rgba(212,67,88,0.45)] hover:shadow-[0_18px_36px_-8px_rgba(212,67,88,0.55)]"
      : "shadow-[0_14px_30px_-8px_rgba(46,167,162,0.45)] hover:shadow-[0_18px_36px_-8px_rgba(46,167,162,0.55)]";


  return (
    <div
      role="button"
      tabIndex={isDisabled ? -1 : 0}
      aria-disabled={isDisabled}
      style={backgroundStyle}
      className={`group relative flex flex-col justify-between min-h-48 rounded-3xl p-5 overflow-hidden select-none transition-all duration-200 ${cardShadowClass} ${isDisabled
        ? "text-neutral-500 cursor-not-allowed"
        : "text-white cursor-pointer hover:-translate-y-1 active:scale-[0.98]"
        }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full ${isDisabled ? "bg-black/5" : "bg-white/10"
          }`}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="text-2xl font-bold tracking-tight">
          # {computer.number}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onEdit();
            }}
            aria-label={`Editar PC #${computer.number}`}
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors cursor-pointer ${isDisabled
              ? "bg-black/5 text-neutral-500 hover:bg-black/10 hover:text-neutral-700"
              : "bg-white/15 text-white/85 hover:bg-white/30 hover:text-white"
              }`}
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onDelete();
              }}
              aria-label={`Eliminar PC #${computer.number}`}
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors cursor-pointer ${isDisabled
                ? "bg-black/5 text-neutral-500 hover:bg-black/10 hover:text-neutral-700"
                : "bg-white/15 text-white/85 hover:bg-white/30 hover:text-white"
                }`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}

        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center py-4">
        <Monitor
          className={`h-24 w-24 stroke-[1.7] transition-transform duration-200 ${isDisabled ? "opacity-75" : "group-hover:scale-105"
            }`}
        />
      </div>

      <div className="relative z-10 text-center">
        {isInUse ? (
          <>
            <p className="text-xl font-bold tracking-tight tabular-nums leading-none">
              00:00:00
            </p>
            <p className="mt-1 text-xs font-semibold tracking-wide text-white/90">
              En Uso
            </p>
          </>
        ) : isDisabled ? (
          <p className="text-xs font-semibold tracking-wide text-neutral-500">
            Apagada
          </p>
        ) : (
          <p className="text-xs font-semibold tracking-wide text-white/95">
            Libre
          </p>
        )}
      </div>
    </div>
  );
};

export default ComputerCard;
