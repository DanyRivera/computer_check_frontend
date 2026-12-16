import { AlertTriangle, X } from "lucide-react";

type ConfirmModalProps = {
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
    isPending?: boolean;
    onConfirm: () => void;
    onClose: () => void;
};

const ConfirmModal = ({
    title,
    description,
    confirmText = "Eliminar",
    cancelText = "Cancelar",
    isPending = false,
    onConfirm,
    onClose,
}: ConfirmModalProps) => {

    

    return (
        <div
            onClick={() => !isPending && onClose()}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/35 backdrop-blur-xs p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-2xl bg-surface border border-black/5 shadow-[0_24px_60px_-15px_rgba(23,23,23,0.18)] overflow-hidden"
            >
                <div className="relative p-6">
                    {/* Botón cerrar */}
                    <button
                        type="button"
                        disabled={isPending}
                        onClick={onClose}
                        aria-label="Cerrar modal"
                        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-foreground/45 hover:text-foreground hover:bg-black/5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        <X className="h-4 w-4" />
                    </button>

                    {/* Ícono de advertencia */}
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-danger/10 text-danger">
                        <AlertTriangle className="h-6 w-6" />
                    </div>

                    {/* Textos */}
                    <div className="text-center space-y-1.5">
                        <h2 className="text-lg font-bold text-foreground tracking-tight">
                            {title}
                        </h2>
                        <p className="text-sm text-foreground/55 leading-relaxed">
                            {description}
                        </p>
                    </div>

                    {/* Acciones */}
                    <div className="mt-6 flex items-center justify-center gap-3">
                        <button
                            type="button"
                            disabled={isPending}
                            onClick={onClose}
                            className="flex-1 rounded-xl px-4 py-2.5 text-sm font-medium text-foreground/70 bg-black/5 hover:bg-black/10 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {cancelText}
                        </button>
                        <button
                            type="button"
                            disabled={isPending}
                            onClick={onConfirm}
                            className="flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-white cursor-pointer transition-all hover:opacity-95 active:scale-[0.98] shadow-[0_10px_24px_-6px_rgba(212,67,88,0.45)] disabled:opacity-60 disabled:cursor-not-allowed"
                            style={{
                                background: "linear-gradient(135deg, #d44358, #f06a7b)",
                            }}
                        >
                            {isPending ? "Eliminando..." : confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
