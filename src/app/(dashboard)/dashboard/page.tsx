import { Wrench, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import { CreateOsButton } from "@/components/work-orders/create-os-button";

export default async function DashboardPage() {
  const supabase = createClient();

  // Buscar Status de OS
  const { data: activeWos, count: activeCount } = await supabase
    .from("work_orders")
    .select("id", { count: "exact", head: true })
    .eq("status", "in_progress");

  const { data: pausedWos, count: pausedCount } = await supabase
    .from("work_orders")
    .select("id", { count: "exact", head: true })
    .eq("status", "paused");

  const { data: pendingWos, count: pendingCount } = await supabase
    .from("work_orders")
    .select("id", { count: "exact", head: true })
    .in("status", ["open", "waiting_approval"]);

  const { data: closedWos, count: closedCount } = await supabase
    .from("work_orders")
    .select("id", { count: "exact", head: true })
    .eq("status", "closed");

  // Buscar Máquinas Paradas
  const { data: stoppedMachines, count: stoppedCount } = await supabase
    .from("machines")
    .select("id", { count: "exact", head: true })
    .eq("status", "stopped");

  // Buscar Todas as Máquinas para o seletor
  const { data: allMachines, error: machinesError } = await supabase
    .from("machines")
    .select("id, name, asset_tag")
    .order("name", { ascending: true });

  console.log("=== DEBUG MACHINES ===");
  console.log("Error:", machinesError);
  console.log("Data:", allMachines);
  console.log("======================");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Painel Geral</h1>
          <p className="text-muted-foreground mt-1">Bem-vindo(a) de volta! Aqui está o resumo do seu turno.</p>
        </div>
        <CreateOsButton machines={allMachines || []} />
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {/* Card 1 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Em Andamento</h3>
            <Wrench className="h-5 w-5 text-primary" />
          </div>
          <div className="text-3xl font-bold text-foreground">{activeCount ?? 0}</div>
          <p className="text-xs text-muted-foreground mt-1">{pausedCount ?? 0} ordem(s) pausada(s)</p>
        </div>
        {/* Card 2 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Máquinas Paradas</h3>
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </div>
          <div className="text-3xl font-bold text-destructive">{stoppedCount ?? 0}</div>
          <p className="text-xs text-muted-foreground mt-1">Requer atenção imediata</p>
        </div>
        {/* Card 3 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Pendentes</h3>
            <Clock className="h-5 w-5 text-warning" />
          </div>
          <div className="text-3xl font-bold text-warning">{pendingCount ?? 0}</div>
          <p className="text-xs text-muted-foreground mt-1">Aguardando técnicos/aceite</p>
        </div>
        {/* Card 4 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Encerradas</h3>
            <CheckCircle className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="text-3xl font-bold text-foreground">{closedCount ?? 0}</div>
          <p className="text-xs text-muted-foreground mt-1">Total acumulado</p>
        </div>
      </div>
    </div>
  );
}
