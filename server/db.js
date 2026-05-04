const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// مسار قاعدة البيانات
const dbPath = path.join(__dirname, "database.sqlite");

// إنشاء الاتصال
const db = new sqlite3.Database(dbPath);

// تصدير الاتصال
module.exports = db;