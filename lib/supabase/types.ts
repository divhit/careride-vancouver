export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      patients: {
        Row: {
          id: string
          full_name: string
          phone: string
          address: string
          city: string
          postal_code: string
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          special_needs: string | null
          wheelchair_required: boolean
          treatment_center: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id: string
          full_name: string
          phone: string
          address: string
          city: string
          postal_code: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          special_needs?: string | null
          wheelchair_required?: boolean
          treatment_center?: string | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          phone?: string
          address?: string
          city?: string
          postal_code?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          special_needs?: string | null
          wheelchair_required?: boolean
          treatment_center?: string | null
          notes?: string | null
          created_at?: string
        }
      }
      drivers: {
        Row: {
          id: string
          full_name: string
          phone: string
          email: string
          license_number: string
          license_expiry: string
          vehicle_make: string | null
          vehicle_model: string | null
          vehicle_year: number | null
          vehicle_plate: string | null
          wheelchair_accessible: boolean
          status: 'active' | 'inactive' | 'on_leave'
          created_at: string
        }
        Insert: {
          id?: string
          full_name: string
          phone: string
          email: string
          license_number: string
          license_expiry: string
          vehicle_make?: string | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          vehicle_plate?: string | null
          wheelchair_accessible?: boolean
          status?: 'active' | 'inactive' | 'on_leave'
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          phone?: string
          email?: string
          license_number?: string
          license_expiry?: string
          vehicle_make?: string | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          vehicle_plate?: string | null
          wheelchair_accessible?: boolean
          status?: 'active' | 'inactive' | 'on_leave'
          created_at?: string
        }
      }
      bookings: {
        Row: {
          id: string
          patient_id: string
          driver_id: string | null
          pickup_address: string
          pickup_city: string
          destination: string
          appointment_date: string
          pickup_time: string
          estimated_return_time: string | null
          status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          zone: number
          price: number
          payment_status: 'unpaid' | 'paid' | 'refunded'
          stripe_payment_id: string | null
          special_instructions: string | null
          created_at: string
        }
        Insert: {
          id?: string
          patient_id: string
          driver_id?: string | null
          pickup_address: string
          pickup_city: string
          destination: string
          appointment_date: string
          pickup_time: string
          estimated_return_time?: string | null
          status?: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          zone: number
          price: number
          payment_status?: 'unpaid' | 'paid' | 'refunded'
          stripe_payment_id?: string | null
          special_instructions?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          patient_id?: string
          driver_id?: string | null
          pickup_address?: string
          pickup_city?: string
          destination?: string
          appointment_date?: string
          pickup_time?: string
          estimated_return_time?: string | null
          status?: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          zone?: number
          price?: number
          payment_status?: 'unpaid' | 'paid' | 'refunded'
          stripe_payment_id?: string | null
          special_instructions?: string | null
          created_at?: string
        }
      }
      packages: {
        Row: {
          id: string
          patient_id: string
          package_type: 'weekly' | 'monthly'
          trips_remaining: number
          price_paid: number
          stripe_subscription_id: string | null
          expires_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          patient_id: string
          package_type: 'weekly' | 'monthly'
          trips_remaining: number
          price_paid: number
          stripe_subscription_id?: string | null
          expires_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          patient_id?: string
          package_type?: 'weekly' | 'monthly'
          trips_remaining?: number
          price_paid?: number
          stripe_subscription_id?: string | null
          expires_at?: string | null
          created_at?: string
        }
      }
      trip_logs: {
        Row: {
          id: string
          booking_id: string
          actual_pickup_time: string | null
          actual_dropoff_time: string | null
          actual_return_time: string | null
          mileage: number | null
          driver_notes: string | null
          patient_feedback: string | null
          rating: number | null
        }
        Insert: {
          id?: string
          booking_id: string
          actual_pickup_time?: string | null
          actual_dropoff_time?: string | null
          actual_return_time?: string | null
          mileage?: number | null
          driver_notes?: string | null
          patient_feedback?: string | null
          rating?: number | null
        }
        Update: {
          id?: string
          booking_id?: string
          actual_pickup_time?: string | null
          actual_dropoff_time?: string | null
          actual_return_time?: string | null
          mileage?: number | null
          driver_notes?: string | null
          patient_feedback?: string | null
          rating?: number | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
