-- Lakeview College: original fictional teaching data.
-- For the dedicated local lakeview practice database only.
-- STEP 1: Recreates the schema; removes existing practice data.
CREATE DATABASE IF NOT EXISTS lakeview;
USE lakeview;
DROP VIEW IF EXISTS student_schedule;
DROP PROCEDURE IF EXISTS get_student_schedule;
DROP FUNCTION IF EXISTS grade_status;
DROP TABLE IF EXISTS academic_advisors;
DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS sections;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS instructors;
DROP TABLE IF EXISTS departments;
DROP TABLE IF EXISTS students;
CREATE TABLE departments (
 department_id CHAR(2) PRIMARY KEY,
 department_name VARCHAR(60) NOT NULL
) ENGINE=InnoDB;
CREATE TABLE students (
 student_id INT PRIMARY KEY,
 student_name VARCHAR(80) NOT NULL,
 email VARCHAR(100)
) ENGINE=InnoDB;
CREATE TABLE instructors (
 instructor_id CHAR(2) PRIMARY KEY,
 instructor_name VARCHAR(80) NOT NULL
) ENGINE=InnoDB;
CREATE TABLE courses (
 course_id CHAR(3) PRIMARY KEY,
 course_title VARCHAR(80) NOT NULL,
 credits INT NOT NULL,
 department_id CHAR(2) NOT NULL,
 CONSTRAINT chk_course_credits CHECK (credits BETWEEN 1 AND 6),
 FOREIGN KEY (department_id) REFERENCES departments(department_id)
) ENGINE=InnoDB;
CREATE TABLE sections (
 crn CHAR(5) PRIMARY KEY,
 course_id CHAR(3) NOT NULL,
 term VARCHAR(20) NOT NULL,
 section_number CHAR(2) NOT NULL,
 instructor_id CHAR(2) NOT NULL,
 UNIQUE (course_id, term, section_number),
 FOREIGN KEY (course_id) REFERENCES courses(course_id),
 FOREIGN KEY (instructor_id) REFERENCES instructors(instructor_id)
) ENGINE=InnoDB;
CREATE TABLE enrollments (
 student_id INT NOT NULL,
 crn CHAR(5) NOT NULL,
 grade CHAR(1),
 PRIMARY KEY (student_id, crn),
 FOREIGN KEY (student_id) REFERENCES students(student_id),
 FOREIGN KEY (crn) REFERENCES sections(crn),
 CONSTRAINT chk_enrollment_grade CHECK (grade IN ('A','B','C','D','F'))
) ENGINE=InnoDB;
