import { Wrench, AlertTriangle, CheckCircle, Clock } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Painel Geral</h1>
          <p className="text-muted-foreground mt-1">Bem-vindo(a) de volta! Aqui está o resumo do seu turno.</p>
        </div>
        <button className="h-14 sm:h-12 px-6 bg-primary text-primary-foreground font-bold rounded-md hover:bg-primary/90 flex items-center justify-center min-w-[200px] sm:min-w-0 transition-colors">
          <Wrench className="mr-2 h-5 w-5" />
          Nova Solicitação
        </button>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {/* Card 1 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Em Andamento</h3>
            <Wrench className="h-5 w-5 text-primary" />
          </div>
          <div className="text-3xl font-bold text-foreground">12</div>
          <p className="text-xs text-muted-foreground mt-1">Ordens ativas neste turno</p>
        </div>
        {/* Card 2 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Máquinas Paradas</h3>
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </div>
          <div className="text-3xl font-bold text-destructive">3</div>
          <p className="text-xs text-muted-foreground mt-1">-1 desde a última hora</p>
        </div>
        {/* Card 3 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Pendentes</h3>
            <Clock className="h-5 w-5 text-warning" />
          </div>
          <div className="text-3xl font-bold text-warning">8</div>
          <p className="text-xs text-muted-foreground mt-1">Aguardando técnicos</p>
        </div>
        {/* Card 4 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Encerradas</h3>
            <CheckCircle className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="text-3xl font-bold text-foreground">24</div>
          <p className="text-xs text-muted-foreground mt-1">Últimas 24 horas</p>
        </div>
      </div>
    </div>
  );
}
