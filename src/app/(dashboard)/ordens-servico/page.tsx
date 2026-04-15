import { createClient } from "@/utils/supabase/server";
import { DataTable } from "@/components/work-orders/data-table";
import { columns } from "@/components/work-orders/columns";

export default async function OrdensServicoPage() {
  const supabase = createClient();

  const { data: workOrders, error } = await supabase
    .from("work_orders")
    .select(`
      *,
      machines ( name ),
      profiles:requester_id ( full_name )
    `)
    .neq("status", "closed")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching work orders:", error);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Ordens de Serviço</h1>
        <p className="text-muted-foreground mt-1">
          Relação completa de manutenções registradas no sistema.
        </p>
      </div>

      <div className="py-4">
        <DataTable columns={columns} data={workOrders || []} />
      </div>
    </div>
  );
}
