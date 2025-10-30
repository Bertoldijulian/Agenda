import { Router } from "express";
import db from "../db.js";

const router = Router();

/* This code snippet defines a GET route using Express Router. When a GET request is made to the
"/tareas" endpoint, it queries the database to select all records from the "tareas" table. If there
is an error during the database query, it logs the error and returns a 500 status with a JSON
response indicating an error occurred while fetching tasks. If the query is successful, it logs the
retrieved rows and sends them back as a JSON response. */
router.get("/tareas", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM tareas");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener las tareas" });
  }
});

export default router;


