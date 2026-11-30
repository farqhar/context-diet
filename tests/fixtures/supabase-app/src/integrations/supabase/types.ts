export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      // venues Row
      venues_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // venues Insert
      venues_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // venues Update
      venues_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // customers Row
      customers_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // customers Insert
      customers_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // customers Update
      customers_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // bookings Row
      bookings_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // bookings Insert
      bookings_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // bookings Update
      bookings_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // reminders Row
      reminders_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // reminders Insert
      reminders_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // reminders Update
      reminders_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_0 Row
      audit_log_0_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_0 Insert
      audit_log_0_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_0 Update
      audit_log_0_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_1 Row
      audit_log_1_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_1 Insert
      audit_log_1_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_1 Update
      audit_log_1_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_2 Row
      audit_log_2_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_2 Insert
      audit_log_2_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_2 Update
      audit_log_2_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_3 Row
      audit_log_3_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_3 Insert
      audit_log_3_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_3 Update
      audit_log_3_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_4 Row
      audit_log_4_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_4 Insert
      audit_log_4_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_4 Update
      audit_log_4_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_5 Row
      audit_log_5_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_5 Insert
      audit_log_5_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_5 Update
      audit_log_5_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_6 Row
      audit_log_6_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_6 Insert
      audit_log_6_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_6 Update
      audit_log_6_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_7 Row
      audit_log_7_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_7 Insert
      audit_log_7_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_7 Update
      audit_log_7_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_8 Row
      audit_log_8_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_8 Insert
      audit_log_8_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_8 Update
      audit_log_8_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_9 Row
      audit_log_9_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_9 Insert
      audit_log_9_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_9 Update
      audit_log_9_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_10 Row
      audit_log_10_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_10 Insert
      audit_log_10_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_10 Update
      audit_log_10_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_11 Row
      audit_log_11_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_11 Insert
      audit_log_11_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_11 Update
      audit_log_11_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_12 Row
      audit_log_12_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_12 Insert
      audit_log_12_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_12 Update
      audit_log_12_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_13 Row
      audit_log_13_Row: {
        id: string | null
        created_at: string | null
        owner_id: string | null
        name: string | null
        status: string | null
        notes: string | null
        starts_at: string | null
        party_size: string | null
        venue_id: string | null
        customer_id: string | null
      }
      // audit_log_13 Insert
      audit_log_13_Insert: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
      // audit_log_13 Update
      audit_log_13_Update: {
        id?: string | null
        created_at?: string | null
        owner_id?: string | null
        name?: string | null
        status?: string | null
        notes?: string | null
        starts_at?: string | null
        party_size?: string | null
        venue_id?: string | null
        customer_id?: string | null
      }
    }
  }
}
