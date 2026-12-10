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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      admin_access_log: {
        Row: {
          actor_email: string | null
          actor_id: string | null
          created_at: string
          event: string
          id: string
          role: string | null
          target_email: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          event: string
          id?: string
          role?: string | null
          target_email?: string | null
          user_agent?: string | null
        }
        Update: {
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          event?: string
          id?: string
          role?: string | null
          target_email?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          id: string
          locale: string
          message: string
          name: string
          phone: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          locale?: string
          message: string
          name: string
          phone: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          locale?: string
          message?: string
          name?: string
          phone?: string
          status?: string
        }
        Relationships: []
      }
      quote_requests: {
        Row: {
          ai_error: string | null
          ai_reasons: string[] | null
          ai_score: number | null
          ai_summary: string | null
          area: string | null
          budget: string | null
          client_type: string
          company_name: string | null
          created_at: string
          description: string
          email: string | null
          full_name: string
          id: string
          locale: string
          location: string
          phone: string
          property_type: string
          service: string
          status: string
          worth_call: boolean | null
        }
        ComputedFields: never
        Insert: {
          ai_error?: string | null
          ai_reasons?: string[] | null
          ai_score?: number | null
          ai_summary?: string | null
          area?: string | null
          budget?: string | null
          client_type: string
          company_name?: string | null
          created_at?: string
          description: string
          email?: string | null
          full_name: string
          id?: string
          locale?: string
          location: string
          phone: string
          property_type: string
          service: string
          status?: string
          worth_call?: boolean | null
        }
        Update: {
          ai_error?: string | null
          ai_reasons?: string[] | null
          ai_score?: number | null
          ai_summary?: string | null
          area?: string | null
          budget?: string | null
          client_type?: string
          company_name?: string | null
          created_at?: string
          description?: string
          email?: string | null
          full_name?: string
          id?: string
          locale?: string
          location?: string
          phone?: string
          property_type?: string
          service?: string
          status?: string
          worth_call?: boolean | null
        }
        Relationships: []
      }
      site_content: {
        Row: {
          draft: NonNullable<Json>
          key: string
          published: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          draft?: NonNullable<Json>
          key: string
          published?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          draft?: NonNullable<Json>
          key?: string
          published?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      site_daily_views: {
        Row: {
          day: string
          device: string
          path: string
          views: number
        }
        ComputedFields: never
        Insert: {
          day?: string
          device: string
          path: string
          views?: number
        }
        Update: {
          day?: string
          device?: string
          path?: string
          views?: number
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          email: string | null
          facebook: string | null
          id: number
          instagram: string | null
          phone: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          facebook?: string | null
          id?: number
          instagram?: string | null
          phone?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          email?: string | null
          facebook?: string | null
          id?: number
          instagram?: string | null
          phone?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      site_social_clicks: {
        Row: {
          clicks: number
          day: string
          placement: string
          platform: string
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          day?: string
          placement: string
          platform: string
        }
        Update: {
          clicks?: number
          day?: string
          placement?: string
          platform?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      media_is_published: { Args: { media_path: string }; Returns: boolean }
      record_site_view: {
        Args: { view_device: string; view_path: string }
        Returns: undefined
      }
      record_social_click: {
        Args: { click_placement: string; click_platform: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "owner" | "admin"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["owner", "admin"],
    },
  },
} as const
