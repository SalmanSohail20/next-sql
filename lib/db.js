// /lib/db.js
import mysql from "mysql2/promise";

export async function connectToDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,      // localhost
        user: process.env.DB_USER,      // your cpanel username
        password: process.env.DB_PASS,  // your db password
        database: process.env.DB_NAME,  // your database name
    });
    return connection;
}
