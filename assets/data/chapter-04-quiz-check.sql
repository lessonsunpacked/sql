-- Chapter 4 Readiness Check: check your installed Lakeview database.
-- Use the same SQLTools connection. Run each statement separately, in order.
-- Read your results before checking each statement.

-- 1. Select the database and confirm its name.
USE lakeview;
SELECT DATABASE() AS active_database;

-- 2. Inspect the list of tables.
SHOW TABLES;

-- 3. Count students, then scheduled sections.
SELECT COUNT(*) AS student_count FROM students;
SELECT COUNT(*) AS section_count FROM sections;

-- 4. Count registrations.
SELECT COUNT(*) AS enrollment_count
FROM enrollments;

-- 5. Look up Maya's sections and grades in class-number order.
SELECT crn, grade
FROM enrollments
WHERE student_id = 101
ORDER BY crn;
