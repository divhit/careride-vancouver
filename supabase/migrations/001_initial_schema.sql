-- CareRide Vancouver Database Schema
-- Run this migration in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Patients table (extends Supabase auth.users)
CREATE TABLE patients (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  special_needs TEXT,
  wheelchair_required BOOLEAN DEFAULT FALSE,
  treatment_center TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Drivers table
CREATE TABLE drivers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  license_number TEXT NOT NULL,
  license_expiry DATE NOT NULL,
  vehicle_make TEXT,
  vehicle_model TEXT,
  vehicle_year INTEGER,
  vehicle_plate TEXT,
  wheelchair_accessible BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'on_leave')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bookings table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
  pickup_address TEXT NOT NULL,
  pickup_city TEXT NOT NULL,
  destination TEXT NOT NULL,
  appointment_date DATE NOT NULL,
  pickup_time TIME NOT NULL,
  estimated_return_time TIME,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled')),
  zone INTEGER NOT NULL CHECK (zone IN (1, 2, 3)),
  price DECIMAL(10,2) NOT NULL,
  payment_status TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid', 'refunded')),
  stripe_payment_id TEXT,
  special_instructions TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Packages table (for recurring patients)
CREATE TABLE packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  package_type TEXT NOT NULL CHECK (package_type IN ('weekly', 'monthly')),
  trips_remaining INTEGER NOT NULL,
  price_paid DECIMAL(10,2) NOT NULL,
  stripe_subscription_id TEXT,
  expires_at DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trip logs table (for completed trips)
CREATE TABLE trip_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  actual_pickup_time TIMESTAMPTZ,
  actual_dropoff_time TIMESTAMPTZ,
  actual_return_time TIMESTAMPTZ,
  mileage DECIMAL(10,2),
  driver_notes TEXT,
  patient_feedback TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5)
);

-- Admin users table (for role-based access)
CREATE TABLE admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_bookings_patient_id ON bookings(patient_id);
CREATE INDEX idx_bookings_driver_id ON bookings(driver_id);
CREATE INDEX idx_bookings_appointment_date ON bookings(appointment_date);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_packages_patient_id ON packages(patient_id);
CREATE INDEX idx_trip_logs_booking_id ON trip_logs(booking_id);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE trip_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Patients policies
CREATE POLICY "Patients can view own profile" ON patients
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Patients can update own profile" ON patients
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Patients can insert own profile" ON patients
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all patients" ON patients
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update all patients" ON patients
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Bookings policies
CREATE POLICY "Patients can view own bookings" ON bookings
  FOR SELECT USING (patient_id = auth.uid());

CREATE POLICY "Patients can insert own bookings" ON bookings
  FOR INSERT WITH CHECK (patient_id = auth.uid());

CREATE POLICY "Admins can view all bookings" ON bookings
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Packages policies
CREATE POLICY "Patients can view own packages" ON packages
  FOR SELECT USING (patient_id = auth.uid());

CREATE POLICY "Admins can manage all packages" ON packages
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Drivers policies (admin only)
CREATE POLICY "Admins can manage drivers" ON drivers
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Trip logs policies
CREATE POLICY "Patients can view own trip logs" ON trip_logs
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM bookings WHERE bookings.id = trip_logs.booking_id AND bookings.patient_id = auth.uid())
  );

CREATE POLICY "Admins can manage trip logs" ON trip_logs
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Admin users policies
CREATE POLICY "Admins can view admin users" ON admin_users
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Function to create patient profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO patients (id, full_name, phone, address, city, postal_code)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    '',
    '',
    ''
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create patient profile
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
