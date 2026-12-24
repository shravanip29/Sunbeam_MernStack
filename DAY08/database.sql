-- CREATE DATABASE course_management_system;

-- USE course_management_system;


CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    total_planned_hours DECIMAL(8,2),
    status ENUM('planned', 'ongoing', 'completed', 'cancelled')
);


CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM('admin', 'staff', 'student'),
    status ENUM('active', 'inactive')
);


CREATE TABLE modules (
    module_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2),
    status ENUM('planned', 'ongoing', 'completed'),

    FOREIGN KEY (course_id)
    REFERENCES courses(course_id)
);


CREATE TABLE schedules (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_id INT NOT NULL,
    staff_id INT NOT NULL,
    schedule_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    session_type ENUM('lecture', 'practical', 'tutorial'),
    topic VARCHAR(255),
    status ENUM('scheduled', 'completed', 'cancelled'),
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (course_id)
    REFERENCES courses(course_id),

    FOREIGN KEY (module_id)
    REFERENCES modules(module_id),

    FOREIGN KEY (staff_id)
    REFERENCES users(user_id),

    FOREIGN KEY (created_by)
    REFERENCES users(user_id)
);


CREATE TABLE teaching_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    schedule_id INT NOT NULL,
    staff_id INT NOT NULL,
    topics_covered TEXT,
    actual_start_time TIME,
    actual_end_time TIME,
    hours_completed DECIMAL(5,2),
    remarks TEXT,
    status ENUM('pending', 'approved', 'rejected'),
    reviewed_by INT,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (schedule_id)
    REFERENCES schedules(schedule_id),

    FOREIGN KEY (staff_id)
    REFERENCES users(user_id),

    FOREIGN KEY (reviewed_by)
    REFERENCES users(user_id)
);



INSERT INTO courses
(course_id, course_name, description, start_date, end_date, total_planned_hours, status)
VALUES
(1, 'Java Programming', 'Core Java and Advanced Java', '2026-12-01', '2027-02-28', 200.00, 'ongoing'),
(2, 'Python Programming', 'Python programming fundamentals', '2026-12-10', '2027-03-10', 150.00, 'ongoing'),
(3, 'Data Science', 'Data Science and Machine Learning', '2027-01-01', '2027-04-30', 180.00, 'planned'),
(4, 'Web Development', 'HTML, CSS, JavaScript and React', '2027-01-05', '2027-03-30', 160.00, 'planned'),
(5, 'Database Management', 'SQL and MySQL fundamentals', '2026-11-01', '2027-01-30', 100.00, 'ongoing');


INSERT INTO users
(user_id, name, email, password, phone, designation, role, status)
VALUES
(1, 'Rahul Patil', 'rahul@gmail.com', 'hashed_password1', '9876543210', 'Java Trainer', 'staff', 'active'),
(2, 'Priya Sharma', 'priya@gmail.com', 'hashed_password2', '9876543211', 'Python Trainer', 'staff', 'active'),
(3, 'Amit Deshmukh', 'amit@gmail.com', 'hashed_password3', '9876543212', 'Administrator', 'admin', 'active'),
(4, 'Sneha Joshi', 'sneha@gmail.com', 'hashed_password4', '9876543213', 'Data Science Trainer', 'staff', 'active'),
(5, 'Rohan Shinde', 'rohan@gmail.com', 'hashed_password5', '9876543214', 'Web Developer', 'staff', 'active'),
(6, 'Neha Patil', 'neha@gmail.com', 'hashed_password6', '9876543215', 'Student', 'student', 'active');


INSERT INTO modules
(module_id, course_id, module_name, description, planned_hours, status)
VALUES
(1, 1, 'Core Java', 'Java basics and OOP concepts', 40.00, 'ongoing'),
(2, 1, 'Advanced Java', 'JDBC, Servlet and JSP', 60.00, 'planned'),
(3, 2, 'Python Basics', 'Variables, loops and functions', 30.00, 'ongoing'),
(4, 2, 'Python Advanced', 'OOP and file handling', 40.00, 'planned'),
(5, 3, 'Machine Learning', 'ML algorithms and models', 60.00, 'planned'),
(6, 4, 'Frontend Development', 'HTML, CSS and JavaScript', 50.00, 'planned'),
(7, 5, 'SQL Fundamentals', 'SQL queries and joins', 30.00, 'ongoing');


INSERT INTO schedules
(schedule_id, course_id, module_id, staff_id, schedule_date,
 start_time, end_time, session_type, topic, status, created_by)
VALUES
(1, 1, 1, 1, '2026-12-23', '09:00:00', '11:00:00',
 'lecture', 'Introduction to Java', 'completed', 3),

(2, 1, 1, 1, '2026-12-24', '11:00:00', '13:00:00',
 'practical', 'Java Classes and Objects', 'scheduled', 3),

(3, 2, 3, 2, '2026-12-23', '13:00:00', '15:00:00',
 'lecture', 'Python Variables and Data Types', 'completed', 3),

(4, 3, 5, 4, '2027-01-05', '09:00:00', '12:00:00',
 'lecture', 'Introduction to Machine Learning', 'scheduled', 3),

(5, 4, 6, 5, '2027-01-06', '10:00:00', '12:00:00',
 'practical', 'HTML and CSS Basics', 'scheduled', 3),

(6, 5, 7, 1, '2026-12-25', '09:00:00', '11:00:00',
 'tutorial', 'SQL SELECT and WHERE', 'scheduled', 3);



 INSERT INTO teaching_logs
(log_id, schedule_id, staff_id, topics_covered,
 actual_start_time, actual_end_time, hours_completed,
 remarks, status, reviewed_by, rejection_reason,
 reviewed_at)
VALUES
(1, 1, 1, 'Introduction to Java and Java features',
 '09:00:00', '11:00:00', 2.00,
 'Session completed successfully', 'approved', 3, NULL,
 CURRENT_TIMESTAMP),

(2, 3, 2, 'Python variables and data types',
 '13:00:00', '15:00:00', 2.00,
 'All topics covered', 'approved', 3, NULL,
 CURRENT_TIMESTAMP),

(3, 2, 1, 'Java classes and objects',
 '11:00:00', '13:00:00', 2.00,
 'Practical session completed', 'pending', NULL, NULL,
 NULL),

(4, 4, 4, 'Introduction to machine learning',
 '09:00:00', '12:00:00', 3.00,
 'Session submitted for review', 'pending', NULL, NULL,
 NULL);