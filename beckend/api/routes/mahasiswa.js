import express from "express";
import pool from "../db.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();


// GET ALL MAHASISWA
router.get("/", verifyToken, async (req, res) => {

    const result = await pool.query("SELECT * FROM mhs_tb ORDER BY id DESC");

    res.json(result.rows);

});


// TAMBAH MAHASISWA
router.post("/", verifyToken, async (req, res) => {

    const { name, nim, jurusan, ipk, isActive } = req.body;

    const result = await pool.query(
        "INSERT INTO mhs_tb (name,nim,jurusan,ipk,isactive) VALUES ($1,$2,$3,$4,$5) RETURNING *",
        [name, nim, jurusan, ipk, isActive]
    );
    res.json(result.rows[0]);

});


router.put("/:id", verifyToken, async (req, res) => {

    const { name, nim, jurusan, ipk, isActive } = req.body;

    await pool.query(
        `UPDATE mhs_tb
     SET
     name = COALESCE($1, name),
     nim = COALESCE($2, nim),
     jurusan = COALESCE($3, jurusan),
     ipk = COALESCE($4, ipk),
     isactive = COALESCE($5, isactive)
     WHERE id = $6`,
        [name, nim, jurusan, ipk, isActive, req.params.id]
    );

    res.json({ message: "Mahasiswa berhasil diupdate" });

});

// DELETE MAHASISWA
router.delete("/:id", verifyToken, async (req, res) => {

    const { id } = req.params;

    await pool.query(
        "DELETE FROM mhs_tb WHERE id=$1",
        [id]
    );

    res.json({
        message: "Mahasiswa berhasil dihapus"
    });

});

export default router;