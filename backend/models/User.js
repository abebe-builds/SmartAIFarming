const { pool } = require("../config/db");

const findByEmail = async (email) => {
  const [rows] = await pool.execute(
    "SELECT id, name, email, password, resetPasswordToken, resetPasswordExpire, createdAt, updatedAt FROM users WHERE email = ? LIMIT 1",
    [email]
  );
  return rows[0] || null;
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    "SELECT id, name, email, createdAt, updatedAt FROM users WHERE id = ? LIMIT 1",
    [id]
  );
  return rows[0] || null;
};

const create = async ({ name, email, password }) => {
  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password]
  );
  return findById(result.insertId);
};

const saveResetToken = async (id, tokenHash, expireAt) => {
  await pool.execute(
    "UPDATE users SET resetPasswordToken = ?, resetPasswordExpire = ? WHERE id = ?",
    [tokenHash, expireAt, id]
  );
};

const clearResetToken = async (id) => {
  await pool.execute(
    "UPDATE users SET resetPasswordToken = NULL, resetPasswordExpire = NULL WHERE id = ?",
    [id]
  );
};

const findByValidResetToken = async (tokenHash, now) => {
  const [rows] = await pool.execute(
    "SELECT id, name, email, password, resetPasswordToken, resetPasswordExpire, createdAt, updatedAt FROM users WHERE resetPasswordToken = ? AND resetPasswordExpire > ? LIMIT 1",
    [tokenHash, now]
  );
  return rows[0] || null;
};

const updatePasswordAndClearReset = async (id, tokenHash, now, hashedPassword) => {
  const [result] = await pool.execute(
    "UPDATE users SET password = ?, resetPasswordToken = NULL, resetPasswordExpire = NULL WHERE id = ? AND resetPasswordToken = ? AND resetPasswordExpire > ?",
    [hashedPassword, id, tokenHash, now]
  );
  return result.affectedRows === 1;
};

module.exports = {
  findByEmail,
  findById,
  create,
  saveResetToken,
  clearResetToken,
  findByValidResetToken,
  updatePasswordAndClearReset,
};