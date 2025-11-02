CREATE DATABASE db_educourse;
USE db_educourse;

DROP TABLE IF EXISTS notes;

CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created TIMESTAMP NOT NULL DEFAULT NOW(),
  updated TIMESTAMP NOT NULL DEFAULT NOW() ON UPDATE NOW()
);

CREATE TABLE classes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created TIMESTAMP NOT NULL DEFAULT NOW(),
  updated TIMESTAMP NOT NULL DEFAULT NOW() ON UPDATE NOW(),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

INSERT INTO courses (title, description)
VALUES 
('Web Development Bootcamp', 'Learn modern web development from scratch'),
('Data Science Fundamentals', 'Introduction to data science and machine learning'),
('Mobile App Development', 'Build native mobile applications');

INSERT INTO classes (course_id, title, description)
VALUES 
(1, 'HTML & CSS Basics', 'Introduction to HTML and CSS'),
(1, 'JavaScript Fundamentals', 'Learn JavaScript programming'),
(2, 'Python for Data Science', 'Python basics for data analysis'),
(2, 'Machine Learning Intro', 'Introduction to ML concepts'),
(3, 'React Native Basics', 'Build cross-platform mobile apps');