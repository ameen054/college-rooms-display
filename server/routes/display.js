const express = require("express");
const router = express.Router();
const db = require("../db");

function getCurrentTime() {
  const now = new Date();
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");
  return `${hour}:${minute}`;
}

function getCurrentDay() {
  return new Date().getDay();
}

router.get("/now", (req, res) => {
  const day = getCurrentDay();
  const time = getCurrentTime();

  const sqlRooms = `SELECT id, code FROM rooms ORDER BY code`;

  db.all(sqlRooms, [], (err, rooms) => {
    if (err) return res.status(500).json({ error: err.message });

    const results = [];

    let pending = rooms.length;

    rooms.forEach(room => {

      // المحاضرة الحالية
      const currentSql = `
        SELECT c.name AS course, i.name AS instructor, s.start_time, s.end_time
        FROM schedule s
        JOIN courses c ON c.id = s.course_id
        JOIN instructors i ON i.id = s.instructor_id
        WHERE s.room_id = ?
        AND s.day_of_week = ?
        AND s.start_time <= ?
        AND s.end_time > ?
        LIMIT 1
      `;

      // المحاضرة القادمة
      const nextSql = `
  SELECT c.name AS course, i.name AS instructor, s.start_time, s.end_time, s.day_of_week
  FROM schedule s
  JOIN courses c ON c.id = s.course_id
  JOIN instructors i ON i.id = s.instructor_id
  WHERE s.room_id = ?
  AND (
    (s.day_of_week = ? AND s.start_time > ?)
    OR
    (s.day_of_week > ?)
  )
  ORDER BY s.day_of_week ASC, s.start_time ASC
  LIMIT 1
`;

      db.get(currentSql, [room.id, day, time, time], (err, current) => {
        if (err) return res.status(500).json({ error: err.message });

        db.get(nextSql, [room.id, day, time, day], (err, next) => {
          if (err) return res.status(500).json({ error: err.message });

          results.push({
            room: room.code,
            status: current ? "busy" : "free",
            current: current || null,
            next: next || null
          });

          pending--;

          if (pending === 0) {
            res.json(results);
          }
        });
      });
    });
  });
});

module.exports = router;