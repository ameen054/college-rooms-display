const db = require("./db");

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS rooms(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    location TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS instructors(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS courses(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL,
    name TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS schedule(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    room_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    instructor_id INTEGER NOT NULL,
    day_of_week INTEGER NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL
  )`);

  const rooms = [
    "A101","A102","A103","A104","A105",
    "B201","B202","B203","B204","B205"
  ];

  rooms.forEach(room => {
    db.run("INSERT OR IGNORE INTO rooms(code, location) VALUES(?, ?)", 
    [room, "مبنى 1"]);
  });

  db.run("INSERT INTO instructors(name) VALUES('د. أحمد')");
  db.run("INSERT INTO courses(code, name) VALUES('CS101', 'برمجة 1')");
db.run(`
  INSERT INTO schedule(room_id, course_id, instructor_id, day_of_week, start_time, end_time)
  VALUES(1, 1, 1, 0, '09:00', '10:50')
`);

  console.log("Database created successfully");
});
db.run(`
  INSERT INTO schedule(room_id, course_id, instructor_id, day_of_week, start_time, end_time)
  VALUES(1, 1, 1, 3, '00:00', '23:59')
`);
db.close();