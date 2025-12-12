import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function createDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || ''
    });

    try {
        const dbName = process.env.DB_NAME || 'prompit'; // Ensure we use the one from env or fallback to prompit
        console.log(`Attempting to create database: ${dbName}`);
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
        console.log(`Database '${dbName}' created or already exists.`);
    } catch (error) {
        console.error('Error creating database:', error);
    } finally {
        await connection.end();
    }
}

createDatabase();
