const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(express.json());
app.use(cors());

// LOG DE REQUISIÇÕES (IMPORTANTE PRA DEBUG)
app.use((req, res, next) => {
    console.log(`➡️ ${req.method} ${req.url}`);
    next();
});

// BANCO
const dbGremio = new sqlite3.Database('./cadastroGremio.db', (err) => {
    if (err) {
        console.error('❌ Erro ao conectar ao banco:', err.message);
        return;
    }

    console.log('✅ Banco conectado');

    dbGremio.run(`
        CREATE TABLE IF NOT EXISTS alunos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            email TEXT UNIQUE,
            senha TEXT,
            matricula TEXT,
            curso TEXT,
            ano TEXT
        )
    `);

    dbGremio.run(`
        CREATE TABLE IF NOT EXISTS gremio (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            email TEXT UNIQUE,
            senha TEXT,
            curso TEXT,
            cargo TEXT
        )
    `);
});

// =====================
// CADASTRO ALUNO
// =====================
app.post('/api/cadastro-aluno', (req, res) => {
    const { nome, email, senha, matricula, curso, ano } = req.body;

    const sql = `
        INSERT INTO alunos (nome, email, senha, matricula, curso, ano)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    dbGremio.run(sql, [nome, email, senha, matricula, curso, ano], function (err) {
        if (err) {
            console.log('❌ Erro aluno:', err.message);
            return res.status(400).json({ erro: 'Email já cadastrado ou erro.' });
        }

        res.json({ mensagem: 'Aluno cadastrado com sucesso!' });
    });
});

// =====================
// LOGIN ALUNO
// =====================
app.post('/api/login-aluno', (req, res) => {
    const { email, senha } = req.body;

    const sql = 'SELECT * FROM alunos WHERE email = ? AND senha = ?';

    dbGremio.get(sql, [email, senha], (err, row) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro no servidor' });
        }

        if (!row) {
            return res.status(401).json({ erro: 'Login inválido' });
        }

        res.json({
            mensagem: 'Sucesso',
            usuario: row.nome
        });
    });
});

// =====================
// CADASTRO GRÊMIO
// =====================
app.post('/api/cadastro-gremio', (req, res) => {
    const { nome, email, senha, curso, cargo } = req.body;

    const sql = `
        INSERT INTO gremio (nome, email, senha, curso, cargo)
        VALUES (?, ?, ?, ?, ?)
    `;

    dbGremio.run(sql, [nome, email, senha, curso, cargo], function (err) {
        if (err) {
            return res.status(400).json({ erro: 'Email já cadastrado ou erro.' });
        }

        res.json({ mensagem: 'Membro do grêmio cadastrado!' });
    });
});

// =====================
// LOGIN GRÊMIO
// =====================
app.post('/api/login-gremio', (req, res) => {
    const { email, senha } = req.body;

    const sql = 'SELECT * FROM gremio WHERE email = ? AND senha = ?';

    dbGremio.get(sql, [email, senha], (err, row) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro no servidor' });
        }

        if (!row) {
            return res.status(401).json({ erro: 'Login inválido' });
        }

        res.json({
            mensagem: 'Sucesso',
            usuario: row.nome
        });
    });
});

// =====================
// SERVER
// =====================
const port = 3001;

app.listen(port, () => {
    console.log(`🚀 http://localhost:${port}`);
});