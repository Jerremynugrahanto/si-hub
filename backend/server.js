const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

/*
=================================
TEST API
=================================
*/
app.get('/', (req, res) => {
    res.send('API Running');
});

/*
=================================
GET ALL USERS
=================================
*/
app.get('/api/users', (req, res) => {

    const sql = `
        SELECT
            id,
            nama,
            username,
            email,
            role,
            status,
            created_at
        FROM users
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.json(result);
    });

});

/*
=================================
CREATE USER
=================================
*/
app.post('/api/users', async (req, res) => {

    try {

        const {
            nama,
            username,
            email,
            password,
            role,
            status
        } = req.body;

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users
            (
                nama,
                username,
                email,
                password,
                role,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                nama,
                username,
                email,
                hashedPassword,
                role,
                status
            ],
            (err, result) => {

                if (err) {
                    console.log(err);
                    return res.status(500).json(err);
                }

                res.json({
                    success: true,
                    message: 'User berhasil dibuat'
                });

            }
        );

    } catch (error) {

        console.log(error);
        res.status(500).json(error);

    }

});

/*
=================================
UPDATE USER
=================================
*/
app.put('/api/users/:id', (req, res) => {

    const { id } = req.params;

    const {
        nama,
        username,
        email,
        role,
        status
    } = req.body;

    const sql = `
        UPDATE users
        SET
            nama=?,
            username=?,
            email=?,
            role=?,
            status=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            nama,
            username,
            email,
            role,
            status,
            id
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: 'User berhasil diupdate'
            });

        }
    );

});

/*
=================================
DELETE USER
=================================
*/
app.delete('/api/users/:id', (req, res) => {

    const { id } = req.params;

    db.query(
        'DELETE FROM users WHERE id=?',
        [id],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: 'User berhasil dihapus'
            });

        }
    );

});

/*
=================================
RESET PASSWORD
=================================
*/
app.put('/api/users/reset-password/:id', async (req, res) => {

    try {

        const { id } = req.params;
        const { password } = req.body;

        const hashedPassword =
            await bcrypt.hash(password, 10);

        db.query(
            `
            UPDATE users
            SET password=?
            WHERE id=?
            `,
            [
                hashedPassword,
                id
            ],
            (err, result) => {

                if (err) {
                    console.log(err);
                    return res.status(500).json(err);
                }

                res.json({
                    success: true,
                    message: 'Password berhasil direset'
                });

            }
        );

    } catch (error) {

        console.log(error);
        res.status(500).json(error);

    }

});

/*
/*
=================================
LOGIN
=================================
*/
app.post('/api/login', (req, res) => {

    console.log(req.body);

    const {
        email,
        password
    } = req.body;

    db.query(
        `
        SELECT *
        FROM users
        WHERE email=?
        `,
        [email],
        async (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(401).json({
                    message: 'Email tidak ditemukan'
                });
            }

            const user = result[0];

            if (user.status === 'inactive') {
                return res.status(401).json({
                    message: 'Akun tidak aktif'
                });
            }

            const match = await bcrypt.compare(
                password,
                user.password
            );

            console.log("INPUT:", password);
            console.log("HASHED:", user.password);
            console.log("MATCH:", match); 

            if (!match) {
                return res.status(401).json({
                    message: 'Password salah'
                });
            }

            res.json({
                success: true,
                user: {
                    id: user.id,
                    nama: user.nama,
                    email: user.email,
                    role: user.role
                }
            });

        }
    );

});

/*
=================================
GET ALL PORTFOLIOS
=================================
*/
console.log("ROUTE PORTFOLIO LOADED");

app.get('/api/portfolios', (req, res) => {

    const sql = `
        SELECT *
        FROM portfolios
        ORDER BY created_at DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

/*
=================================
START SERVER
=================================
*/
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});