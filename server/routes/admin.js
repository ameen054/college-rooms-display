const express = require("express");
const router = express.Router();
const db = require("../db");

//////////////////////////////////////////////////
// إدارة المواد
//////////////////////////////////////////////////

router.get("/courses", (req, res) => {
  db.all("SELECT * FROM courses ORDER BY name", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/courses", (req, res) => {
  const { code, name } = req.body;

  db.run(
    "INSERT INTO courses(code, name) VALUES(?, ?)",
    [code, name],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    }
  );
});

router.delete("/courses/:id", (req, res) => {
  db.run("DELETE FROM courses WHERE id = ?", [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

//////////////////////////////////////////////////
// إدارة الدكاترة
//////////////////////////////////////////////////

router.get("/instructors", (req, res) => {
  db.all("SELECT * FROM instructors ORDER BY name", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/instructors", (req, res) => {
  const { name } = req.body;

  db.run(
    "INSERT INTO instructors(name) VALUES(?)",
    [name],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    }
  );
});

router.delete("/instructors/:id", (req, res) => {
  db.run("DELETE FROM instructors WHERE id = ?", [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

//////////////////////////////////////////////////
// إدارة المحاضرات
//////////////////////////////////////////////////

router.post("/add", (req, res) => {
  const { room_id, course_id, instructor_id, day_of_week, start_time, end_time } = req.body;

  const sql = `
    INSERT INTO schedule(room_id, course_id, instructor_id, day_of_week, start_time, end_time)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.run(sql, [room_id, course_id, instructor_id, day_of_week, start_time, end_time], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

router.get("/list", (req, res) => {
  const sql = `
    SELECT 
      schedule.id,
      schedule.day_of_week,
      schedule.start_time,
      schedule.end_time,
      rooms.code AS room_code,
      courses.name AS course_name,
      instructors.name AS instructor_name
    FROM schedule
    JOIN rooms ON rooms.id = schedule.room_id
    JOIN courses ON courses.id = schedule.course_id
    JOIN instructors ON instructors.id = schedule.instructor_id
    ORDER BY schedule.day_of_week, schedule.start_time
  `;

  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.delete("/delete/:id", (req, res) => {
  db.run("DELETE FROM schedule WHERE id = ?", [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

module.exports = router;