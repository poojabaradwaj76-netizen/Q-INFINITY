-- Q-INFINITY Quantum Learning Platform - MySQL Schema
CREATE DATABASE IF NOT EXISTS q_infinity CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE q_infinity;

-- 1. Users (synced with Firebase Authentication UID)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firebase_uid VARCHAR(128) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  display_name VARCHAR(120) NOT NULL DEFAULT 'Curious learner',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. User Profiles & Preferences
CREATE TABLE IF NOT EXISTS user_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  learning_level VARCHAR(64) NOT NULL DEFAULT 'Beginner explorer',
  reduce_motion BOOLEAN NOT NULL DEFAULT FALSE,
  learning_reminders BOOLEAN NOT NULL DEFAULT FALSE,
  study_minutes INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. Learning Modules
CREATE TABLE IF NOT EXISTS learning_modules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  title VARCHAR(160) NOT NULL,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 1
);

-- 4. Courses
CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  module_id INT NOT NULL,
  slug VARCHAR(80) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  level ENUM('beginner', 'intermediate', 'advanced') NOT NULL DEFAULT 'beginner',
  description TEXT NOT NULL,
  FOREIGN KEY (module_id) REFERENCES learning_modules(id) ON DELETE CASCADE
);

-- 5. Lessons
CREATE TABLE IF NOT EXISTS lessons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  lesson_order INT NOT NULL,
  category VARCHAR(80) NOT NULL,
  duration_min INT NOT NULL DEFAULT 6,
  title VARCHAR(200) NOT NULL,
  short_title VARCHAR(120) NOT NULL,
  summary TEXT NOT NULL,
  takeaway TEXT NOT NULL,
  youtube_id VARCHAR(32) NULL,
  youtube_title VARCHAR(200) NULL,
  youtube_channel VARCHAR(120) NULL,
  audio_script TEXT NULL,
  sections_json JSON NOT NULL,
  diagram_json JSON NULL,
  flowchart_json JSON NULL,
  circuit_json JSON NULL,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- 6. Quiz Questions
CREATE TABLE IF NOT EXISTS quiz_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  level ENUM('beginner', 'moderate', 'advanced') NOT NULL DEFAULT 'beginner',
  topic VARCHAR(80) NOT NULL,
  question TEXT NOT NULL,
  options_json JSON NOT NULL,
  correct_index INT NOT NULL,
  hint TEXT NULL,
  explanation TEXT NOT NULL
);

-- 7. Quiz Results
CREATE TABLE IF NOT EXISTS quiz_results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  level ENUM('beginner', 'moderate', 'advanced') NOT NULL,
  score INT NOT NULL,
  total INT NOT NULL,
  percentage INT NOT NULL,
  corrected_mistakes INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 8. Learning Progress
CREATE TABLE IF NOT EXISTS learning_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  lesson_slug VARCHAR(100) NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT TRUE,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_user_lesson (user_id, lesson_slug),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 9. Field Notes
CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  topic VARCHAR(80) NOT NULL DEFAULT 'Foundations',
  source_url VARCHAR(500) NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 10. Simulator Activities
CREATE TABLE IF NOT EXISTS simulator_activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  qubits INT NOT NULL,
  shots INT NOT NULL,
  gates_json JSON NOT NULL,
  probabilities_json JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 11. Mentor Conversations
CREATE TABLE IF NOT EXISTS mentor_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  mode ENUM('beginner', 'advanced') NOT NULL DEFAULT 'beginner',
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

