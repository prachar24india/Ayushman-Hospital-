-- =========================================================================
-- DATABASE CONFIGURATION SCHEMA FOR AYUSHMAN HOSPITAL BEGUSARAI
-- Optimized for Google Cloud SQL (PostgreSQL & MySQL compliant)
-- =========================================================================

-- -------------------------------------------------------------------------
-- QUICK STEP GUIDE FOR GOOGLE CLOUD SQL DEPLOYMENT:
-- 1. Enable Cloud SQL API in your Google Cloud Console.
-- 2. Provision an Instance: Select "PostgreSQL" or "MySQL" based on your stack.
-- 3. Create a Database named 'ayushman_db'.
-- 4. Set secure Master Password and save the connection string (Connection Name).
-- 5. Open Cloud Shell / SQL Client, import this file (`\i schema.sql` or run statements).
-- 6. Grant read/write privileges to your application backend service account.
-- -------------------------------------------------------------------------

-- -------------------------------------------------------------------------
-- TABLE: DEPARTMENTS
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS departments (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50) NOT NULL,
    short_description TEXT NOT NULL,
    long_description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed departments matching /src/data.ts
INSERT INTO departments (id, name, icon, short_description, long_description, image_url) VALUES
('surgery', 'Laparoscopic Surgery', 'Scissors', 'Advanced minimally invasive keyhole surgeries for rapid healing.', 'Our surgical department executes high-precision minimal access (laparoscopic) as well as direct open procedures. These cut down post-operative discomfort, reduce days of hospitalization, and ensure aesthetic scar healing.', '/src/assets/images/regenerated_image_1779356192168.webp')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

INSERT INTO departments (id, name, icon, short_description, long_description, image_url) VALUES
('gynecology', 'Gynecology & Obstetrics', 'Baby', 'Expert care for women of all ages, maternity phases, and child birth.', 'Ayushman Hospital Begusarai is the region’s trusted motherhood haven. We offer meticulous pre-natal care, high-risk pregnancy management, painless deliveries, laparoscopy, and comprehensive adolescent/menopausal wellness counseling.', '/src/assets/images/regenerated_image_1779356196797.jpg')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

INSERT INTO departments (id, name, icon, short_description, long_description, image_url) VALUES
('emergency-treatment', 'Emergency Treatment', 'Flame', '24/7 high-priority trauma care, resuscitation bays, and life-support stabilization.', 'Ayushman Hospital Begusarai operates a continuous 24-hour certified emergency and trauma recovery department. Equipped with advanced monitoring, resuscitation configurations, and ventilator systems, our specialist critical care panels optimize every second during a health crisis.', '/src/assets/images/regenerated_image_1779357766116.png')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

INSERT INTO departments (id, name, icon, short_description, long_description, image_url) VALUES
('delivery-pregnancy-care', 'Delivery & Pregnancy Care', 'Baby', 'Complete maternal healthcare ecosystem covering normal & cesarean clinical birthing modes.', 'Ayushman Hospital Begusarai provides a comprehensive, high-standard birthing and postpartum rehabilitation framework. Modeled after modern mother-and-child wards, it supports mothers throughout all pregnancy trimesters and delivery configurations.', '/src/assets/images/regenerated_image_1779356195206.webp')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

INSERT INTO departments (id, name, icon, short_description, long_description, image_url) VALUES
('medicine', 'General Medicine', 'Stethoscope', 'Comprehensive consulting, diagnosis, and treatment for adult health conditions.', 'The Department of General Medicine at Ayushman Hospital Begusarai manages a wide spectrum of lifestyle diseases, infectious conditions, chronic syndromes, and multi-system medical disorders. Supported by premium level diagnostic services, we offer personalized treatment programs.', '/src/assets/images/regenerated_image_1779356193198.webp')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

INSERT INTO departments (id, name, icon, short_description, long_description, image_url) VALUES
('ayushman-bharat-card', 'Ayushman Bharat Card Facility', 'Stethoscope', 'Supporting free cashless healthcare treatments up to ₹5 Lakhs per year under PM-JAY.', 'Ayushman Hospital Begusarai proudly supports the central Government’s PM-JAY Ayushman Bharat cashless treatment scheme. Eligible families can secure high-grade clinical consultations, laparoscopic, orthopedic, or maternal surgeries entirely cashless under the official government provisions.', '/src/assets/images/regenerated_image_1779356194181.webp')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;


-- -------------------------------------------------------------------------
-- TABLE: DOCTORS
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS doctors (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    specialization VARCHAR(150) NOT NULL,
    qualification TEXT NOT NULL,
    experience VARCHAR(50) NOT NULL,
    image_url TEXT NOT NULL,
    gender VARCHAR(10) NOT NULL,
    timing VARCHAR(100) NOT NULL,
    phone VARCHAR(30),
    email VARCHAR(100),
    about TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed doctors matching /src/data.ts
INSERT INTO doctors (id, name, role, specialization, qualification, experience, image_url, gender, timing, phone, email, about) VALUES
('doc-hira', 'Dr. Hira Kumar', 'Laparoscopic Surgeon', 'General & Orthopedic Surgery', 'M.B.B.S. (D.M.C.H.)\nM.S. (General Surgery)\nFMAS – Max Super Speciality Hospital, New Delhi', '18+ Years', '/src/assets/images/regenerated_image_1779359767789.jpg', 'Male', '10:00 AM - 04:00 PM', '+91 94734 89201', 'dr.hira@ayushmanbegusarai.com', 'Dr. Hira Kumar is a household name in Bihar for advanced diabetes care, geriatric management, and complex infectious syndromes. He has served as chief medical specialist in several prime institutions.')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

INSERT INTO doctors (id, name, role, specialization, qualification, experience, image_url, gender, timing, phone, email, about) VALUES
('doc-bharti', 'Dr. Bharti Sharma', 'Gynecology & Obstetrics Specialist', 'Women’s Health & Pregnancy Care Specialist', 'M.B.B.S. (D.M.C.H.)\nD.G.O. (PMCH)', '14 Years', '/src/assets/images/regenerated_image_1779359769625.jpg', 'Female', '11:00 AM - 05:00 PM', '+91 94734 89202', 'dr.bharti@ayushmanbegusarai.com', 'Dr. Bharti Sharma is an expert gynecologist and obstetrician, specializing in comprehensive pregnancy care, painless deliveries, high-risk birth management, and complete female wellness consultations in Begusarai.')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;


-- -------------------------------------------------------------------------
-- TABLE: APPOINTMENTS
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS appointments (
    id SERIAL PRIMARY KEY,
    patient_name VARCHAR(150) NOT NULL,
    patient_age INT NOT NULL,
    patient_gender VARCHAR(15) NOT NULL,
    patient_phone VARCHAR(30) NOT NULL,
    patient_email VARCHAR(100),
    department_id VARCHAR(50) REFERENCES departments(id),
    doctor_id VARCHAR(50) REFERENCES doctors(id),
    appointment_date DATE NOT NULL,
    appointment_time VARCHAR(20) NOT NULL,
    symptoms TEXT,
    consultation_fee NUMERIC(10, 2) NOT NULL DEFAULT 450.00,
    payment_status VARCHAR(30) NOT NULL DEFAULT 'PENDING_AT_COUNTER',
    payment_method VARCHAR(50) DEFAULT 'COUNTER',
    transaction_id VARCHAR(100) DEFAULT NULL,
    assigned_cabin VARCHAR(10) DEFAULT 'CABIN-A',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create highly performing indexes for searching bookings
CREATE INDEX IF NOT EXISTS idx_appointments_phone ON appointments(patient_phone);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);


-- -------------------------------------------------------------------------
-- TABLE: PHARMACY_ITEMS
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS pharmacy_items (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 5.0,
    image_url TEXT,
    stock INT NOT NULL DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed pharmacy items matching /src/components/Pharmacy.tsx
INSERT INTO pharmacy_items (id, name, category, price, rating, image_url, stock) VALUES
('m1', 'Paracetamol 500mg', 'Fever & Pain', 45.00, 4.8, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80', 250),
('m2', 'Cetirizine 10mg', 'Allergy', 30.00, 4.5, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80', 180),
('m3', 'Azithromycin 500mg', 'Antibiotic', 120.00, 4.9, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80', 100),
('m4', 'Pantoprazole 40mg', 'Acidity', 65.00, 4.7, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80', 400),
('s1', 'Multivitamin Complex', 'Vitamins', 350.00, 4.9, 'https://images.unsplash.com/photo-1550572017-edb799347c6e?w=400&q=80', 120),
('s2', 'Whey Protein 1kg', 'Sports Nutrition', 1800.00, 4.6, 'https://images.unsplash.com/photo-1550572017-edb799347c6e?w=400&q=80', 50)
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;


-- -------------------------------------------------------------------------
-- TABLE: GALLERY
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS gallery (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    image_url TEXT NOT NULL
);

-- Seed gallery matching /src/data.ts
INSERT INTO gallery (id, title, category, image_url) VALUES
('gal-building-1', 'Ayushman Hospital Facade', 'Building', '/src/assets/images/regenerated_image_1779356192168.webp'),
('gal-building-2', 'Premium Hospital Entrance', 'Building', '/src/assets/images/regenerated_image_1779356193198.webp'),
('gal-icu', 'Modern High-Dependency ICU Bed', 'ICU', '/src/assets/images/regenerated_image_1779356194181.webp'),
('gal-room-1', 'Premium Deluxe Private Room', 'Rooms', '/src/assets/images/regenerated_image_1779433082163.png'),
('gal-room-2', 'Twin Sharing Semi-Private Ward', 'Rooms', '/src/assets/images/regenerated_image_1779356195206.webp')
ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title;
