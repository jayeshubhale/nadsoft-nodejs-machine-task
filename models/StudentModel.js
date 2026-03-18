const pool = require("../config/db");

// Create Students Table
const createStudentsTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS students (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        age INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✅ Students table created successfully");
  } catch (err) {
    console.error("❌ Error creating students table:", err);
  }
};

// Insert Student
const createStudent = async (name, email, age) => {
  try {
    // Ensure table exists before insert ✅
    await createStudentsTable();

    const result = await pool.query(
      "INSERT INTO students (name, email, age) VALUES ($1, $2, $3) RETURNING *",
      [name, email, age],
    );

    return result.rows[0];
  } catch (error) {
    throw error; // send error to controller
  }
};

const getAllStudents = async (limit, offset) => {
  const result = await pool.query(
    "SELECT * FROM students ORDER BY id DESC LIMIT $1 OFFSET $2",
    [limit, offset],
  );
  return result.rows;
};
const getStudentsCount = async () => {
  const result = await pool.query("SELECT COUNT(*) FROM students");
  return result.rows[0];
};

const getStudentById = async (id) => {
  const result = await pool.query("SELECT * FROM students WHERE id = $1", [id]);
  return result.rows[0];
};
const updateStudent = async (id, data) => {
  const fields = [];
  const values = [];
  let index = 1;

  // Build dynamic query
  for (let key in data) {
    fields.push(`${key} = $${index}`);
    values.push(data[key]);
    index++;
  }

  // If no fields provided
  if (fields.length === 0) {
    throw new Error("No fields to update");
  }

  // Final query
  const query = `
    UPDATE students 
    SET ${fields.join(", ")} 
    WHERE id = $${index} 
    RETURNING *
  `;

  values.push(id);

  const result = await pool.query(query, values);

  return result.rows[0];
};
const deleteStudent = async (id) => {
  await pool.query("DELETE FROM students WHERE id=$1", [id]);
};
module.exports = {
  createStudentsTable,
  createStudent,
  getStudentsCount,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
