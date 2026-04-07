"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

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
const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  open: { label: "Aberta", variant: "default" },
  in_progress: { label: "Em Andamento", variant: "secondary" },
  paused: { label: "Pausada", variant: "outline" },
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
      return <Badge variant={mapped.variant}>{mapped.label}</Badge>;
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
];
