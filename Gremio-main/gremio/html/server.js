const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const db = new sqlite3.Database("./cadastroLogin.db");

app.use(cors());
app.use(bodyParser.json());

db.run(`
CREATE TABLE IF NOT EXISTS alunos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    matricula TEXT UNIQUE,
    curso TEXT,
    serie TEXT
)
`);

app.post("/cadastroAluno", (req, res) => {
    const { nome, matricula, curso, serie } = req.body;

    db.run(
        "INSERT INTO alunos (nome, matricula, curso, serie) VALUES (?, ?, ?, ?)",
        [nome, matricula, curso, serie],
        (err) => {
            if (err) return res.json({ ok: false });
            res.json({ ok: true });
        }
    );
});

app.post("/loginAluno", (req, res) => {
    const { matricula } = req.body;

    db.get(
        "SELECT * FROM alunos WHERE matricula = ?",
        [matricula],
        (err, user) => {
            if (user) return res.json({ ok: true, user });
            res.json({ ok: false });
        }
    );
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});