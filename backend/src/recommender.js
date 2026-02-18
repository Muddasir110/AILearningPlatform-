// Simple rule-based recommender stub.
// Replace with TensorFlow/ML model integration later.

async function recommend(studentId, db) {
  // Get average score for student
  const res = await db.query('SELECT AVG(score) as avg FROM progress WHERE student_id = $1', [studentId]);
  const avg = res.rows[0] && res.rows[0].avg ? Number(res.rows[0].avg) : null;

  // If no progress, give beginner courses
  if (avg === null) {
    const r = await db.query('SELECT id, title, difficulty, tags FROM courses WHERE difficulty = $1 ORDER BY id LIMIT 6', ['easy']);
    return r.rows;
  }

  if (avg < 60) {
    const r = await db.query('SELECT id, title, difficulty, tags FROM courses WHERE difficulty IN ($1, $2) ORDER BY id LIMIT 6', ['easy','medium']);
    return r.rows;
  }

  // For higher-performing students, recommend medium/hard
  const r = await db.query('SELECT id, title, difficulty, tags FROM courses WHERE difficulty IN ($1, $2) ORDER BY id LIMIT 6', ['medium','hard']);
  return r.rows;
}

module.exports = { recommend };
