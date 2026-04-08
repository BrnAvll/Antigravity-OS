import { Settings } from "lucide-react";

export default async function MachinesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Equipamentos</h1>
          <p className="text-muted-foreground mt-1">Gerenciamento do catálogo de máquinas, manuais e histórico.</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-12 text-center shadow-sm flex flex-col items-center justify-center">
        <div className="bg-primary/10 p-3 rounded-full mb-4">
          <Settings className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-lg font-medium text-foreground">Módulo em Desenvolvimento</h3>
        <p className="text-muted-foreground mt-2 max-w-md">
          A interface para visualizar a hierarquia da fábrica, componentes, manuais em PDF e status de parada está em fase de construção.
        </p>
      </div>
    </div>
  );
}
