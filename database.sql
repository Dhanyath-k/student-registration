-- ============================================================================
-- Local College Student Registration Management System
-- Database: student_registration_db
-- Compatible with Standalone MySQL Server 8.0+
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `student_registration_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `student_registration_db`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `students`;
DROP TABLE IF EXISTS `departments`;
SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- 1. departments (Lookup table for Department dropdown & referential integrity)
-- ----------------------------------------------------------------------------
CREATE TABLE `departments` (
  `department_id` INT NOT NULL AUTO_INCREMENT,
  `department_code` VARCHAR(15) NOT NULL,
  `department_name` VARCHAR(100) NOT NULL,
  `hod_name` VARCHAR(100) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`department_id`),
  UNIQUE KEY `uq_departments_code` (`department_code`),
  UNIQUE KEY `uq_departments_name` (`department_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. students (Simplified 7-column core table)
-- ----------------------------------------------------------------------------
CREATE TABLE `students` (
  `student_id` INT NOT NULL AUTO_INCREMENT,
  `roll_number` VARCHAR(30) NOT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `department` VARCHAR(100) NOT NULL,
  `semester` INT NOT NULL,
  PRIMARY KEY (`student_id`),
  UNIQUE KEY `uq_students_roll` (`roll_number`),
  UNIQUE KEY `uq_students_email` (`email`),
  CONSTRAINT `chk_students_sem_range` CHECK (`semester` BETWEEN 1 AND 8),
  CONSTRAINT `fk_students_department_name`
    FOREIGN KEY (`department`) REFERENCES `departments` (`department_name`)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX `idx_students_department` ON `students` (`department`);
CREATE INDEX `idx_students_semester` ON `students` (`semester`);

-- ----------------------------------------------------------------------------
-- SAMPLE DATA
-- ----------------------------------------------------------------------------
INSERT INTO `departments` (`department_id`, `department_code`, `department_name`, `hod_name`) VALUES
  (1, 'CSE', 'Computer Science & Engineering', 'Dr. Kavitha Rao'),
  (2, 'ISE', 'Information Science & Engineering', 'Dr. Rajeshwari Nair'),
  (3, 'ECE', 'Electronics & Communication Engineering', 'Dr. Suresh Kulkarni'),
  (4, 'ME', 'Mechanical Engineering', 'Dr. Prakash Gowda'),
  (5, 'CE', 'Civil Engineering', 'Dr. Meenakshi Iyer');

INSERT INTO `students` (`student_id`, `roll_number`, `full_name`, `email`, `phone`, `department`, `semester`) VALUES
  (1, '1CR23CS001', 'Aarav Sharma', 'aarav.sharma@college.edu', '9876543210', 'Computer Science & Engineering', 5),
  (2, '1CR23CS002', 'Diya Nair', 'diya.nair@college.edu', '9876543211', 'Computer Science & Engineering', 5),
  (3, '1CR23IS010', 'Rohan Deshmukh', 'rohan.d@college.edu', '9876543212', 'Information Science & Engineering', 5),
  (4, '1CR23EC015', 'Sneha Reddy', 'sneha.reddy@college.edu', '9876543213', 'Electronics & Communication Engineering', 5),
  (5, '1CR24ME008', 'Vikram Patel', 'vikram.patel@college.edu', '9876543214', 'Mechanical Engineering', 3),
  (6, '1CR24CE004', 'Ananya Verma', 'ananya.verma@college.edu', '9876543215', 'Civil Engineering', 3);
