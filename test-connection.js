import mysql from "mysql2";

const pool = mysql
  .createPool({
    host: "localhost",
    user: "root",
    password: "root",
    database: "db_educourse",
    port: 8889,
  })
  .promise();

async function testConnection() {
  try {
    console.log("Testing database connection...");

    const [rows] = await pool.query("SELECT 1 as test");
    console.log("✅ Connection successful:", rows);

    const [coursesTable] = await pool.query("SHOW TABLES LIKE 'courses'");
    if (coursesTable.length > 0) {
      console.log("✅ Courses table exists");

      const [courses] = await pool.query("SELECT * FROM courses");
      console.log("✅ Courses data:", courses);
    } else {
      console.log("❌ Courses table not found. Please run schema.sql first");
    }

    const [classesTable] = await pool.query("SHOW TABLES LIKE 'classes'");
    if (classesTable.length > 0) {
      console.log("✅ Classes table exists");

      const [classes] = await pool.query("SELECT * FROM classes");
      console.log("✅ Classes data:", classes);
    } else {
      console.log("❌ Classes table not found. Please run schema.sql first");
    }
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
  } finally {
    await pool.end();
  }
}

testConnection();
