const express = require('express');
const db = require('./db');
const recommender = require('./recommender');
const seeds = require('../data/seeds.json');

const router = express.Router();

router.get('/courses', async (req, res) => {
  try {
    const result = await db.query('SELECT id, title, difficulty, tags FROM courses ORDER BY id');
    return res.json(result.rows);
  } catch (err) {
    // fallback to seeded data when DB isn't available
    return res.json(seeds.courses);
  }
});

router.get('/recommendations/:studentId', async (req, res) => {
  const { studentId } = req.params;
  try {
    const recs = await recommender.recommend(studentId, db);
    return res.json({ studentId, recommendations: recs });
  } catch (err) {
    // Fallback: produce simple recommendations from seeded data
    const avg = seeds.progress.filter(p => p.student_id == studentId).reduce((acc, p, _, arr) => acc + p.score / arr.length, 0);
    let recs;
    if (!avg || avg < 60) {
      recs = seeds.courses.filter(c => c.difficulty === 'easy').slice(0,6);
    } else if (avg < 85) {
      recs = seeds.courses.filter(c => c.difficulty === 'medium').slice(0,6);
    } else {
      recs = seeds.courses.filter(c => c.difficulty === 'hard' || c.difficulty === 'medium').slice(0,6);
    }
    return res.json({ studentId, recommendations: recs });
  }
});

router.get('/students/:id/progress', async (req, res) => {
  const { id } = req.params;
  try {
    const r = await db.query('SELECT * FROM progress WHERE student_id = $1 ORDER BY id', [id]);
    return res.json(r.rows);
  } catch (err) {
    // fallback to seeded progress
    const r = seeds.progress.filter(p => String(p.student_id) === String(id));
    return res.json(r);
  }
});

module.exports = router;
