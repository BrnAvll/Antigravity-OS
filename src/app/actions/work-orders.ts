"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { Database } from "@/types/database";

type WorkOrderInsert = Database["public"]["Tables"]["work_orders"]["Insert"];

export async function createWorkOrderAction(data: {
  title: string;
  machine_id: string;
  type: string;
  description: string;
}) {
  const supabase = createClient();

  const { data: user } = await supabase.auth.getUser();

  const newWo: WorkOrderInsert = {
    title: data.title,
    machine_id: data.machine_id,
    type: data.type as any,
    description: data.description,
    status: "open",
    requester_id: user?.user?.id || null, // Vínculo com usuário logado
  };

  const { error } = await supabase.from("work_orders").insert(newWo);

  if (!error) {
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/ordens-servico");
  }

  return { error };
}
