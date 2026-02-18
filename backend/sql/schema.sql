-- Schema for MVP personalized learning platform

CREATE TABLE IF NOT EXISTS students (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  difficulty TEXT CHECK (difficulty IN ('easy','medium','hard')) DEFAULT 'medium',
  tags TEXT[] DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS progress (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  score INTEGER,
  last_accessed TIMESTAMP DEFAULT now()
);

-- Seed some courses and a student
INSERT INTO courses (title, description, difficulty, tags) VALUES
('Intro to Algebra','Basic algebra concepts','easy', ARRAY['math','algebra']),
('Fractions and Ratios','Understanding fractions','easy', ARRAY['math','fractions']),
('Intermediate Algebra','Polynomials and equations','medium', ARRAY['math','algebra','polynomials']),
('Intro to Biology','Cells and organisms','easy', ARRAY['biology']),
('Advanced Physics','Mechanics and thermodynamics','hard', ARRAY['physics']),
('Data Structures','Arrays, lists, trees','medium', ARRAY['computer-science','data-structures'])
ON CONFLICT DO NOTHING;

INSERT INTO students (name, email) VALUES ('Alice Student','alice@example.com') ON CONFLICT DO NOTHING;

-- Add a progress record for Alice
INSERT INTO progress (student_id, course_id, score) VALUES (1, 1, 55) ON CONFLICT DO NOTHING;
