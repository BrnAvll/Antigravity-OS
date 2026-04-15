export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      departments: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      inventory_transactions: {
        Row: {
          created_at: string
          id: string
          machine_id: string | null
          operation_date: string
          quantity: number
          spare_part_id: string
          transaction_type: Database["public"]["Enums"]["inventory_transaction_type"]
          user_id: string | null
          work_order_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          machine_id?: string | null
          operation_date?: string
          quantity: number
          spare_part_id: string
          transaction_type: Database["public"]["Enums"]["inventory_transaction_type"]
          user_id?: string | null
          work_order_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          machine_id?: string | null
          operation_date?: string
          quantity?: number
          spare_part_id?: string
          transaction_type?: Database["public"]["Enums"]["inventory_transaction_type"]
          user_id?: string | null
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_transactions_machine_id_fkey"
            columns: ["machine_id"]
            isOneToOne: false
            referencedRelation: "machines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_transactions_spare_part_id_fkey"
            columns: ["spare_part_id"]
            isOneToOne: false
            referencedRelation: "spare_parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_transactions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      machines: {
        Row: {
          created_at: string
          department_id: string | null
          id: string
          manual_pdf_url: string | null
          name: string
          photo_url: string | null
          status: Database["public"]["Enums"]["operational_status"]
        }
        Insert: {
          created_at?: string
          department_id?: string | null
          id?: string
          manual_pdf_url?: string | null
          name: string
          photo_url?: string | null
          status?: Database["public"]["Enums"]["operational_status"]
        }
        Update: {
          created_at?: string
          department_id?: string | null
          id?: string
          manual_pdf_url?: string | null
          name?: string
          photo_url?: string | null
          status?: Database["public"]["Enums"]["operational_status"]
        }
        Relationships: [
          {
            foreignKeyName: "machines_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          deleted_at: string | null
          department_id: string | null
          email: string | null
          full_name: string
          id: string
          phone: string | null
          registration_number: string | null
          role: Database["public"]["Enums"]["user_role"]
          shift_id: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          deleted_at?: string | null
          department_id?: string | null
          email?: string | null
          full_name: string
          id: string
          phone?: string | null
          registration_number?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          shift_id?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          deleted_at?: string | null
          department_id?: string | null
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          registration_number?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          shift_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      shifts: {
        Row: {
          created_at: string
          crosses_midnight: boolean | null
          end_time: string
          id: string
          name: string
          start_time: string
        }
        Insert: {
          created_at?: string
          crosses_midnight?: boolean | null
          end_time: string
          id?: string
          name: string
          start_time: string
        }
        Update: {
          created_at?: string
          crosses_midnight?: boolean | null
          end_time?: string
          id?: string
          name?: string
          start_time?: string
        }
        Relationships: []
      }
      spare_parts: {
        Row: {
          category: string | null
          created_at: string
          current_quantity: number
          id: string
          location: string | null
          max_stock: number
          min_stock: number
          name: string
          part_number: string
          price: number
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          current_quantity?: number
          id?: string
          location?: string | null
          max_stock?: number
          min_stock?: number
          name: string
          part_number: string
          price?: number
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          current_quantity?: number
          id?: string
          location?: string | null
          max_stock?: number
          min_stock?: number
          name?: string
          part_number?: string
          price?: number
          updated_at?: string
        }
        Relationships: []
      }
      subcomponents: {
        Row: {
          created_at: string
          id: string
          machine_id: string | null
          name: string
          photo_url: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          machine_id?: string | null
          name: string
          photo_url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          machine_id?: string | null
          name?: string
          photo_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subcomponents_machine_id_fkey"
            columns: ["machine_id"]
            isOneToOne: false
            referencedRelation: "machines"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_events: {
        Row: {
          id: string
          justification: string | null
          new_status: Database["public"]["Enums"]["wo_status"]
          previous_status: Database["public"]["Enums"]["wo_status"] | null
          technician_id: string | null
          timestamp: string
          work_order_id: string | null
        }
        Insert: {
          id?: string
          justification?: string | null
          new_status: Database["public"]["Enums"]["wo_status"]
          previous_status?: Database["public"]["Enums"]["wo_status"] | null
          technician_id?: string | null
          timestamp?: string
          work_order_id?: string | null
        }
        Update: {
          id?: string
          justification?: string | null
          new_status?: Database["public"]["Enums"]["wo_status"]
          previous_status?: Database["public"]["Enums"]["wo_status"] | null
          technician_id?: string | null
          timestamp?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "work_order_events_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_events_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_technicians: {
        Row: {
          assigned_at: string
          technician_id: string
          work_order_id: string
        }
        Insert: {
          assigned_at?: string
          technician_id: string
          work_order_id: string
        }
        Update: {
          assigned_at?: string
          technician_id?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_technicians_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_technicians_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_orders: {
        Row: {
          created_at: string
          description: string | null
          execution_date: string | null
          id: string
          machine_id: string | null
          requester_id: string | null
          resolution_notes: string | null
          status: Database["public"]["Enums"]["wo_status"]
          title: string
          type: Database["public"]["Enums"]["wo_type"]
        }
        Insert: {
          created_at?: string
          description?: string | null
          execution_date?: string | null
          id?: string
          machine_id?: string | null
          requester_id?: string | null
          status?: Database["public"]["Enums"]["wo_status"]
          title: string
          type: Database["public"]["Enums"]["wo_type"]
        }
        Update: {
          created_at?: string
          description?: string | null
          execution_date?: string | null
          id?: string
          machine_id?: string | null
          requester_id?: string | null
          status?: Database["public"]["Enums"]["wo_status"]
          title?: string
          type?: Database["public"]["Enums"]["wo_type"]
        }
        Relationships: [
          {
            foreignKeyName: "work_orders_machine_id_fkey"
            columns: ["machine_id"]
            isOneToOne: false
            referencedRelation: "machines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_requester_id_fkey"
            columns: ["requester_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_my_role: {
        Args: never
        Returns: Database["public"]["Enums"]["user_role"]
      }
    }
    Enums: {
      inventory_transaction_type: "in" | "out"
      operational_status: "operational" | "maintenance" | "stopped"
      user_role: "requester" | "technician" | "leader" | "admin"
      wo_status:
        | "open"
        | "in_progress"
        | "paused"
        | "waiting_approval"
        | "closed"
      wo_type:
        | "improvement"
        | "preventive"
        | "predictive"
        | "corrective"
        | "setup"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      inventory_transaction_type: ["in", "out"],
      operational_status: ["operational", "maintenance", "stopped"],
      user_role: ["requester", "technician", "leader", "admin"],
      wo_status: [
        "open",
        "in_progress",
        "paused",
        "waiting_approval",
        "closed",
      ],
      wo_type: [
        "improvement",
        "preventive",
        "predictive",
        "corrective",
        "setup",
      ],
    },
  },
} as const

