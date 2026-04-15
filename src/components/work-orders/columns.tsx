"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { updateOrderStatus, pauseOrder, resumeOrder, closeOrder } from "@/app/actions/work-orders";
import { useTransition, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Extraído parcialmente do Database type para o row
export type WorkOrderRow = {
  id: string;
  title: string;
  type: string;
  status: string;
  created_at: string;
  machines: { name: string } | null;
  profiles: { full_name: string } | null;
};

// Funções utilitárias para mapear cores e labels
const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; className?: string }> = {
  open: { label: "Aberta", variant: "default" },
  in_progress: { label: "Em Andamento", variant: "default", className: "bg-yellow-500 hover:bg-yellow-600 text-white border-transparent" },
  paused: { label: "Pausada", variant: "outline", className: "bg-orange-100 text-orange-800 border-orange-300" },
  waiting_approval: { label: "Aguardando", variant: "outline" },
  closed: { label: "Encerrada", variant: "outline" },
};

const typeMap: Record<string, string> = {
  improvement: "Melhoria",
  preventive: "Preventiva",
  predictive: "Preditiva",
  corrective: "Corretiva",
  setup: "Setup",
};

const RowActions = ({ row }: { row: { original: WorkOrderRow } }) => {
  const { id, status } = row.original;
  const [isPending, startTransition] = useTransition();
  const [isPauseModalOpen, setIsPauseModalOpen] = useState(false);
  const [pauseReason, setPauseReason] = useState("");
  const [isCloseModalOpen, setIsCloseModalOpen] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState("");

  if (status === "open") {
    return (
      <Button 
        variant="outline"
        size="sm"
        disabled={isPending}
        className="border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
        onClick={() => {
          startTransition(async () => {
            await updateOrderStatus(id, "in_progress");
          });
        }}
      >
        {isPending ? "Iniciando..." : "Iniciar Atendimento"}
      </Button>
    );
  }

  if (status === "in_progress") {
    return (
      <div className="flex gap-2">
        <Dialog open={isCloseModalOpen} onOpenChange={setIsCloseModalOpen}>
          <DialogTrigger asChild>
            <Button 
                variant="outline"
                size="sm"
                disabled={isPending}
                className="border-blue-500 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
              >
                Finalizar OS
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Finalizar Ordem de Serviço</DialogTitle>
              <DialogDescription>
                Por favor, descreva a resolução do problema antes de encerrar.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Textarea 
                placeholder="Ex: Trocado o rolamento principal e ajustados os sensores." 
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCloseModalOpen(false)}>Cancelar</Button>
              <Button 
                disabled={isPending || resolutionNotes.trim() === ""}
                onClick={() => {
                  startTransition(async () => {
                    await closeOrder(id, resolutionNotes);
                    setIsCloseModalOpen(false);
                    setResolutionNotes("");
                  });
                }}
              >
                {isPending ? "Processando..." : "Confirmar Encerramento"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog open={isPauseModalOpen} onOpenChange={setIsPauseModalOpen}>
          <DialogTrigger asChild>
            <Button 
              variant="outline"
              size="sm"
              disabled={isPending}
              className="border-orange-500 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
            >
              Pausar OS
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Pausar Atendimento</DialogTitle>
              <DialogDescription>
                Informe a justificativa para a pausa desta Ordem de Serviço.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Input 
                placeholder="Ex: Aguardando teste de solda" 
                value={pauseReason}
                onChange={(e) => setPauseReason(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsPauseModalOpen(false)}>Cancelar</Button>
              <Button 
                disabled={isPending || pauseReason.trim() === ""}
                onClick={() => {
                  startTransition(async () => {
                    await pauseOrder(id, pauseReason);
                    setIsPauseModalOpen(false);
                    setPauseReason("");
                  });
                }}
              >
                {isPending ? "Salvando..." : "Confirmar Pausa"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  if (status === "paused") {
    return (
      <Button 
        variant="outline"
        size="sm"
        disabled={isPending}
        className="border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
        onClick={() => {
          startTransition(async () => {
             await resumeOrder(id);
          });
        }}
      >
        {isPending ? "Retomando..." : "Retomar Atendimento"}
      </Button>
    );
  }

  return null;
};

export const columns: ColumnDef<WorkOrderRow>[] = [
  {
    accessorKey: "title",
    header: "Título",
  },
  {
    accessorKey: "machines.name",
    header: "Máquina",
    cell: ({ row }) => {
      const machine = row.original.machines;
      return machine?.name || "N/A";
    },
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => {
      const t = row.getValue("type") as string;
      return typeMap[t] || t;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const s = row.getValue("status") as string;
      const mapped = statusMap[s] || { label: s, variant: "outline" };
      return <Badge variant={mapped.variant} className={mapped.className}>{mapped.label}</Badge>;
    },
  },
  {
    accessorKey: "profiles.full_name",
    header: "Solicitante",
    cell: ({ row }) => {
      const p = row.original.profiles;
      return p?.full_name || "Sistema";
    },
  },
  {
    accessorKey: "created_at",
    header: "Data de Abertura",
    cell: ({ row }) => {
      const d = row.getValue("created_at") as string;
      return format(new Date(d), "dd/MM/yyyy HH:mm");
    },
  },
  {
    id: "actions",
    header: "Ações",
    cell: ({ row }) => {
      return <RowActions row={row} />;
    },
  },
];
