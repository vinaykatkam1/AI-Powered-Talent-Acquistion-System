-- Create database
CREATE DATABASE IF NOT EXISTS ai_talent_acquisition;
USE ai_talent_acquisition;

-- Note: Tables will be automatically created by Hibernate based on JPA entities
-- This file is for reference and optional sample data insertion

-- Sample Data (optional)
-- Uncomment if you want to insert sample data after tables are created by Hibernate

-- Insert sample admin user (password: admin123, encrypted using BCrypt)
-- INSERT INTO users (email, password, role) VALUES ('admin@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6zXaW', 'ADMIN');
-- INSERT INTO recruiters (user_id, full_name) VALUES (1, 'Admin User');

-- Insert sample candidate user (password: candidate123)
-- INSERT INTO users (email, password, role) VALUES ('candidate@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6zXaW', 'CANDIDATE');
-- INSERT INTO candidates (user_id, full_name, education, years_of_experience, skills) VALUES (2, 'John Doe', 'Bachelor of Computer Science', 3, 'Java, Spring Boot, MySQL');

-- Insert sample job
-- INSERT INTO jobs (title, description, required_skills, min_experience, posted_date, is_active) VALUES ('Senior Java Developer', 'We are looking for an experienced Java developer', 'Java, Spring Boot, Hibernate, MySQL', 3, NOW(), true);
