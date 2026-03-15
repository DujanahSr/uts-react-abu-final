import express from "express";
import pool from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();


// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { gmail, username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (gmail, username, password) VALUES ($1,$2,$3) RETURNING *",
      [gmail, username, hashedPassword]
    );

    res.json({
      message: "Register berhasil",
      user: result.rows[0]
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// LOGIN
router.post("/login", async (req, res) => {
  try {

    const { gmail, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE gmail = $1",
      [gmail]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "User tidak ditemukan" });
    }

    const user = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(400).json({ message: "Password salah" });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true
    });

    res.json({
      message: "Login berhasil",
      token
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/logout", (req, res) => {

  res.clearCookie("token");

  res.json({
    message: "Logout berhasil"
  });

});


export default router;