import { Package } from "lucide-react";

export default async function InventoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Peças & Estoque</h1>
          <p className="text-muted-foreground mt-1">Gerenciamento de reposição, entradas e saídas.</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-12 text-center shadow-sm flex flex-col items-center justify-center">
        <div className="bg-primary/10 p-3 rounded-full mb-4">
          <Package className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-lg font-medium text-foreground">Módulo em Desenvolvimento</h3>
        <p className="text-muted-foreground mt-2 max-w-md">
          A interface para o controle do inventário, baixas automatizadas por Ordens de Serviço e controle de estoque mínimo está sendo implementada e será disponibilizada em breve.
        </p>
      </div>
    </div>
  );
}
