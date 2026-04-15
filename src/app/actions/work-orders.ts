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

export async function updateOrderStatus(id: string, newStatus: string) {
  const supabase = createClient();

  const { error } = await supabase
    .from("work_orders")
    .update({ status: newStatus })
    .eq("id", id);

  if (!error) {
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/ordens-servico");
  }

  return { error: error?.message || null };
}
export async function pauseOrder(id: string, reason: string) {
  const supabase = createClient();

  const { error } = await supabase
    .from("work_orders")
    .update({ status: "paused", pause_reason: reason })
    .eq("id", id);

  if (!error) {
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/ordens-servico");
  }

  return { error: error?.message || null };
}

export async function resumeOrder(id: string) {
  const supabase = createClient();

  const { error } = await supabase
    .from("work_orders")
    .update({ status: "in_progress", pause_reason: null })
    .eq("id", id);

  if (!error) {
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/ordens-servico");
  }

  return { error: error?.message || null };
}

export async function closeOrder(id: string, notes: string) {
  const supabase = createClient();

  const { error } = await supabase
    .from("work_orders")
    .update({ status: "closed", resolution_notes: notes })
    .eq("id", id);

  if (!error) {
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/ordens-servico");
  }

  return { error: error?.message || null };
}
