-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: student_registration_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `student_registration_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `student_registration_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `student_registration_db`;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `admin_id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `username` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('Super Admin','Exam Controller') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Exam Controller',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`admin_id`),
  UNIQUE KEY `uq_admins_email` (`email`),
  UNIQUE KEY `uq_admins_username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'Dr. Ananthamurthy V','admin@college.edu','admin','$2b$10$3Ptlt67Qc55CBz0asuqoze/wCTD49m9pNwiY0Fz6kodpnU5BljtFO','Super Admin','2026-12-13 04:00:19'),(2,'Prof. Deepa Menon','controller@college.edu','controller','$2b$10$3Ptlt67Qc55CBz0asuqoze/wCTD49m9pNwiY0Fz6kodpnU5BljtFO','Exam Controller','2026-12-13 04:00:19');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `departments`
--

DROP TABLE IF EXISTS `departments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `departments` (
  `department_id` int NOT NULL AUTO_INCREMENT,
  `department_code` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `department_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `hod_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`department_id`),
  UNIQUE KEY `uq_departments_code` (`department_code`),
  UNIQUE KEY `uq_departments_name` (`department_name`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `departments`
--

LOCK TABLES `departments` WRITE;
/*!40000 ALTER TABLE `departments` DISABLE KEYS */;
INSERT INTO `departments` VALUES (1,'CSE','Computer Science & Engineering','Dr. Kavitha Rao','2026-12-13 04:00:19'),(2,'ISE','Information Science & Engineering','Dr. Rajeshwari Nair','2026-12-13 04:00:19'),(3,'ECE','Electronics & Communication Engineering','Dr. Suresh Kulkarni','2026-12-13 04:00:19'),(4,'ME','Mechanical Engineering','Dr.Prakash Gowda','2026-12-13 04:00:19'),(5,'CE','Civil Engineering','Dr. Meenakshi Iyer','2026-12-13 04:00:19');
/*!40000 ALTER TABLE `departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exam_subjects`
--

DROP TABLE IF EXISTS `exam_subjects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_subjects` (
  `exam_subject_id` int NOT NULL AUTO_INCREMENT,
  `exam_id` int NOT NULL,
  `subject_id` int NOT NULL,
  `exam_date` date DEFAULT NULL,
  `session_time` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '10:00 AM - 01:00 PM',
  `max_marks` smallint unsigned NOT NULL DEFAULT '100',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`exam_subject_id`),
  UNIQUE KEY `uq_exam_subject` (`exam_id`,`subject_id`),
  KEY `fk_exam_subjects_subject` (`subject_id`),
  CONSTRAINT `fk_exam_subjects_exam` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`exam_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_exam_subjects_subject` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`subject_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_subjects`
--

LOCK TABLES `exam_subjects` WRITE;
/*!40000 ALTER TABLE `exam_subjects` DISABLE KEYS */;
INSERT INTO `exam_subjects` VALUES (1,1,1,'2027-01-12','09:30 AM - 12:30 PM',100,'2026-12-13 04:00:19'),(2,1,2,'2027-01-14','09:30 AM - 12:30 PM',100,'2026-12-13 04:00:19'),(3,1,3,'2027-01-16','09:30 AM - 12:30 PM',100,'2026-12-13 04:00:19'),(4,1,4,'2027-01-18','09:30 AM - 12:30 PM',100,'2026-12-13 04:00:19'),(5,2,12,'2027-01-20','10:00 AM - 01:00 PM',50,'2026-12-13 04:00:19'),(6,3,5,'2027-01-14','09:30 AM - 12:30 PM',100,'2026-12-13 04:00:19'),(7,3,6,'2027-01-16','09:30 AM - 12:30 PM',100,'2026-12-13 04:00:19'),(8,4,7,'2027-01-16','02:00 PM - 05:00 PM',100,'2026-12-13 04:00:19'),(9,4,8,'2027-01-18','02:00 PM - 05:00 PM',100,'2026-12-13 04:00:19'),(10,5,1,'2027-02-10','09:30 AM - 12:30 PM',100,'2026-12-13 04:00:19'),(11,5,9,'2027-02-11','09:30 AM - 12:30 PM',100,'2026-12-13 04:00:19'),(12,6,9,'2026-10-15','10:00 AM - 11:30 AM',50,'2026-12-13 04:00:19'),(13,6,10,'2026-10-16','10:00 AM - 11:30 AM',50,'2026-12-13 04:00:19'),(14,6,11,'2026-10-17','10:00 AM - 11:30 AM',50,'2026-12-13 04:00:19');
/*!40000 ALTER TABLE `exam_subjects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exams`
--

DROP TABLE IF EXISTS `exams`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exams` (
  `exam_id` int NOT NULL AUTO_INCREMENT,
  `exam_code` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `exam_title` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `exam_type` enum('Regular','Supplementary','Mid-Term','Practical') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Regular',
  `department_id` int DEFAULT NULL,
  `semester` tinyint unsigned DEFAULT NULL,
  `academic_year` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `exam_date` date NOT NULL,
  `registration_deadline` date NOT NULL,
  `exam_fee` decimal(10,2) NOT NULL DEFAULT '0.00',
  `venue` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Main Examination Block',
  `description` text COLLATE utf8mb4_unicode_ci,
  `status` enum('Open','Upcoming','Closed','Completed') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Open',
  `created_by` int DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`exam_id`),
  UNIQUE KEY `uq_exams_code` (`exam_code`),
  KEY `fk_exams_admin` (`created_by`),
  KEY `idx_exams_status_date` (`status`,`exam_date`),
  KEY `idx_exams_department` (`department_id`),
  CONSTRAINT `fk_exams_admin` FOREIGN KEY (`created_by`) REFERENCES `admins` (`admin_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_exams_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`department_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `chk_exams_fee` CHECK ((`exam_fee` >= 0)),
  CONSTRAINT `chk_exams_semester` CHECK (((`semester` is null) or (`semester` between 1 and 8)))
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exams`
--

LOCK TABLES `exams` WRITE;
/*!40000 ALTER TABLE `exams` DISABLE KEYS */;
INSERT INTO `exams` VALUES (1,'EXM-2027-CSE5','B.E. Semester V Regular Examination - CSE','Regular',1,5,'2026-27','2027-01-12','2027-01-05',1500.00,'Block A - Hall 101 & 102','End-semester theory examination for 5th Semester Computer Science students.','Open',1,'2026-12-13 04:00:19','2026-12-13 04:00:19'),(2,'EXM-2027-DBMSL','B.E. DBMS Practical & Viva Examination','Practical',1,5,'2026-27','2027-01-20','2027-01-15',600.00,'CSE Database Lab 2','Hands-on SQL schema design, normalization, and transaction practical evaluation.','Open',1,'2026-12-13 04:00:19','2026-12-13 04:00:19'),(3,'EXM-2027-ISE5','B.E. Semester V Regular Examination - ISE','Regular',2,5,'2026-27','2027-01-14','2027-01-06',1500.00,'Block B - Hall 204','End-semester regular examination for 5th Semester Information Science students.','Open',2,'2026-12-13 04:00:19','2026-12-13 04:00:19'),(4,'EXM-2027-ECE5','B.E. Semester V Regular Examination - ECE','Regular',3,5,'2026-27','2027-01-16','2027-01-08',1450.00,'ECE Seminar Block','End-semester theory examination for 5th Semester Electronics & Communication.','Open',1,'2026-12-13 04:00:19','2026-12-13 04:00:19'),(5,'EXM-2027-SUPP','Odd Semester Supplementary Examination (All Depts)','Supplementary',NULL,NULL,'2026-27','2027-02-10','2027-02-01',900.00,'Main Examination Center','Common supplementary exam for eligible students across all departments.','Upcoming',1,'2026-12-13 04:00:19','2026-12-13 04:00:19'),(6,'EXM-2026-MID','Odd Semester Mid-Term Assessment','Mid-Term',NULL,3,'2026-27','2026-10-15','2026-10-10',300.00,'Department Classrooms','Completed mid-term internal evaluation for 3rd semester students.','Completed',2,'2026-12-13 04:00:19','2026-12-13 04:00:19');
/*!40000 ALTER TABLE `exams` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `payment_id` int NOT NULL AUTO_INCREMENT,
  `registration_id` int NOT NULL,
  `transaction_ref` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` enum('UPI','Net Banking','Debit/Credit Card','Challan / Cash') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'UPI',
  `payment_status` enum('Pending','Paid','Refunded','Failed') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Paid',
  `paid_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`payment_id`),
  UNIQUE KEY `uq_payments_registration` (`registration_id`),
  UNIQUE KEY `uq_payments_txn_ref` (`transaction_ref`),
  KEY `idx_payments_status` (`payment_status`),
  CONSTRAINT `fk_payments_registration` FOREIGN KEY (`registration_id`) REFERENCES `registrations` (`registration_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `chk_payments_amount` CHECK ((`amount` >= 0))
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` VALUES (1,1,'TXN-20261209-4102',1500.00,'UPI','Paid','2026-12-09 04:45:00'),(2,2,'TXN-20261211-5120',1500.00,'Net Banking','Paid','2026-12-11 08:50:00'),(3,3,'TXN-20261210-6230',1500.00,'UPI','Paid','2026-12-10 04:10:00'),(4,4,'TXN-20261212-7341',1450.00,'Debit/Credit Card','Paid','2026-12-12 05:35:00'),(5,5,'TXN-20261005-8452',300.00,'Challan / Cash','Paid','2026-10-05 10:00:00'),(6,6,'TXN-20261008-9510',300.00,'UPI','Refunded','2026-10-08 12:15:00'),(7,7,'TXN-20261213102049-4477',1500.00,'UPI','Paid','2026-12-13 04:50:49');
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `registrations`
--

DROP TABLE IF EXISTS `registrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `registrations` (
  `registration_id` int NOT NULL AUTO_INCREMENT,
  `registration_number` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `student_id` int NOT NULL,
  `exam_id` int NOT NULL,
  `status` enum('Pending','Approved','Rejected') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pending',
  `student_remarks` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `admin_remarks` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reviewed_by` int DEFAULT NULL,
  `reviewed_at` datetime DEFAULT NULL,
  `registration_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`registration_id`),
  UNIQUE KEY `uq_registrations_number` (`registration_number`),
  UNIQUE KEY `uq_student_exam` (`student_id`,`exam_id`),
  KEY `fk_registrations_admin` (`reviewed_by`),
  KEY `idx_registrations_status` (`status`),
  KEY `idx_registrations_exam` (`exam_id`),
  KEY `idx_registrations_date` (`registration_date`),
  CONSTRAINT `fk_registrations_admin` FOREIGN KEY (`reviewed_by`) REFERENCES `admins` (`admin_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_registrations_exam` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`exam_id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_registrations_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `registrations`
--

LOCK TABLES `registrations` WRITE;
/*!40000 ALTER TABLE `registrations` DISABLE KEYS */;
INSERT INTO `registrations` VALUES (1,'REG-2026-E1S1-4102',1,1,'Approved','All attendance criteria satisfied.','Verified attendance & fee receipt.',1,'2026-12-10 11:30:00','2026-12-09 04:45:00'),(2,'REG-2026-E1S2-5120',2,1,'Pending','Regular 5th sem student.',NULL,NULL,NULL,'2026-12-11 08:50:00'),(3,'REG-2026-E3S3-6230',3,3,'Approved','Opting for morning slot.','Approved by Exam Controller.',2,'2026-12-11 16:00:00','2026-12-10 04:10:00'),(4,'REG-2026-E4S4-7341',4,4,'Pending',NULL,NULL,NULL,NULL,'2026-12-12 05:35:00'),(5,'REG-2026-E6S5-8452',5,6,'Approved','Mid-term registration.','Approved.',2,'2026-10-08 10:00:00','2026-10-05 10:00:00'),(6,'REG-2026-E6S6-9510',6,6,'Rejected','Late submission request.','Attendance shortage below 75% requirement.',1,'2026-10-09 12:15:00','2026-10-08 12:15:00'),(7,'REG-2026-E1S7-5244',7,1,'Pending','asf',NULL,NULL,NULL,'2026-12-13 04:50:49');
/*!40000 ALTER TABLE `registrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `students`
--

DROP TABLE IF EXISTS `students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `students` (
  `student_id` int NOT NULL AUTO_INCREMENT,
  `roll_number` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `department_id` int NOT NULL,
  `semester` tinyint unsigned NOT NULL,
  `admission_year` year NOT NULL,
  `date_of_birth` date DEFAULT NULL,
  `address` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`student_id`),
  UNIQUE KEY `uq_students_roll` (`roll_number`),
  UNIQUE KEY `uq_students_email` (`email`),
  KEY `idx_students_department` (`department_id`),
  KEY `idx_students_semester` (`semester`),
  CONSTRAINT `fk_students_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`department_id`) ON UPDATE CASCADE,
  CONSTRAINT `chk_students_semester` CHECK ((`semester` between 1 and 8))
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `students`
--

LOCK TABLES `students` WRITE;
/*!40000 ALTER TABLE `students` DISABLE KEYS */;
INSERT INTO `students` VALUES (1,'1CR23CS001','Aarav Sharma','aarav.sharma@college.edu','9876543210','$2b$10$UIefMAvRUKh40ep3dFBv0OWOfN2qDBKYk5WPrpl0WLBe/JfD.qr5K',1,5,2023,'2005-04-14','Indiranagar, Bengaluru','2026-12-13 04:00:19','2026-12-13 04:00:19'),(2,'1CR23CS002','Diya Nair','diya.nair@college.edu','9876543211','$2b$10$UIefMAvRUKh40ep3dFBv0OWOfN2qDBKYk5WPrpl0WLBe/JfD.qr5K',1,5,2023,'2005-07-22','Koramangala, Bengaluru','2026-12-13 04:00:19','2026-12-13 04:00:19'),(3,'1CR23IS010','Rohan Deshmukh','rohan.d@college.edu','9876543212','$2b$10$UIefMAvRUKh40ep3dFBv0OWOfN2qDBKYk5WPrpl0WLBe/JfD.qr5K',2,5,2023,'2005-01-19','Jayanagar, Bengaluru','2026-12-13 04:00:19','2026-12-13 04:00:19'),(4,'1CR23EC015','Sneha Reddy','sneha.reddy@college.edu','9876543213','$2b$10$UIefMAvRUKh40ep3dFBv0OWOfN2qDBKYk5WPrpl0WLBe/JfD.qr5K',3,5,2023,'2005-09-05','Whitefield, Bengaluru','2026-12-13 04:00:19','2026-12-13 04:00:19'),(5,'1CR24ME008','Vikram Patel','vikram.patel@college.edu','9876543214','$2b$10$UIefMAvRUKh40ep3dFBv0OWOfN2qDBKYk5WPrpl0WLBe/JfD.qr5K',4,3,2024,'2006-03-11','Yelahanka, Bengaluru','2026-12-13 04:00:19','2026-12-13 04:00:19'),(6,'1CR24CE004','Ananya Verma','ananya.verma@college.edu','9876543215','$2b$10$UIefMAvRUKh40ep3dFBv0OWOfN2qDBKYk5WPrpl0WLBe/JfD.qr5K',5,3,2024,'2006-06-28','Malleshwaram, Bengaluru','2026-12-13 04:00:19','2026-12-13 04:00:19'),(7,'1','ddd','abhishekgp95@gmail.com','1111111111','$2b$10$6hDsEyWNGfQkA4o2HPBWFeCPq2sV9XcAPvRM/RkbLvcDErCFvJb5.',1,5,2024,'0002-02-02','asdf','2026-12-13 04:02:38','2026-12-13 04:02:38');
/*!40000 ALTER TABLE `students` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subjects`
--

DROP TABLE IF EXISTS `subjects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subjects` (
  `subject_id` int NOT NULL AUTO_INCREMENT,
  `subject_code` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subject_name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `department_id` int NOT NULL,
  `semester` tinyint unsigned NOT NULL,
  `credits` tinyint unsigned NOT NULL DEFAULT '4',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`subject_id`),
  UNIQUE KEY `uq_subjects_code` (`subject_code`),
  KEY `idx_subjects_dept_sem` (`department_id`,`semester`),
  CONSTRAINT `fk_subjects_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`department_id`) ON UPDATE CASCADE,
  CONSTRAINT `chk_subjects_credits` CHECK ((`credits` between 1 and 10)),
  CONSTRAINT `chk_subjects_semester` CHECK ((`semester` between 1 and 8))
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subjects`
--

LOCK TABLES `subjects` WRITE;
/*!40000 ALTER TABLE `subjects` DISABLE KEYS */;
INSERT INTO `subjects` VALUES (1,'CS501','Database Management Systems',1,5,4,'2026-12-13 04:00:19'),(2,'CS502','Operating Systems',1,5,4,'2026-12-13 04:00:19'),(3,'CS503','Computer Networks',1,5,4,'2026-12-13 04:00:19'),(4,'CS504','Theory of Computation',1,5,3,'2026-12-13 04:00:19'),(5,'IS501','Software Engineering & Testing',2,5,4,'2026-12-13 04:00:19'),(6,'IS502','Web Technologies & APIs',2,5,4,'2026-12-13 04:00:19'),(7,'EC501','Digital Signal Processing',3,5,4,'2026-12-13 04:00:19'),(8,'EC502','Microcontrollers & Embedded Systems',3,5,4,'2026-12-13 04:00:19'),(9,'ME301','Thermodynamics',4,3,4,'2026-12-13 04:00:19'),(10,'ME302','Fluid Mechanics',4,3,4,'2026-12-13 04:00:19'),(11,'CE301','Strength of Materials',5,3,4,'2026-12-13 04:00:19'),(12,'CS505L','DBMS & SQL Practical Lab',1,5,2,'2026-12-13 04:00:19');
/*!40000 ALTER TABLE `subjects` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-13 10:32:00
