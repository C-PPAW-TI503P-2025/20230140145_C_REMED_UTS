/**
 * Simple Database Connection Test
 */

require('dotenv').config();
const mysql = require('mysql2/promise');

async function testConnection() {
    console.log('=== Testing MySQL Connection ===\n');
    console.log('Configuration:');
    console.log(`  Host: ${process.env.DB_HOST}`);
    console.log(`  User: ${process.env.DB_USER}`);
    console.log(`  Database: ${process.env.DB_NAME}`);
    console.log(`  Password: ${process.env.DB_PASSWORD ? '***' : '(empty)'}\n`);

    try {
        console.log('Attempting to connect to MySQL server...');

        // First, connect without database to create it
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        });

        console.log('✓ Connected to MySQL server successfully!\n');

        // Create database
        console.log(`Creating database '${process.env.DB_NAME}' if not exists...`);
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log('✓ Database created/verified successfully!\n');

        // Show databases
        const [databases] = await connection.query('SHOW DATABASES');
        console.log('Available databases:');
        databases.forEach(db => {
            const dbName = Object.values(db)[0];
            if (dbName === process.env.DB_NAME) {
                console.log(`  ✓ ${dbName} (target database)`);
            } else {
                console.log(`    ${dbName}`);
            }
        });

        await connection.end();

        console.log('\n✓ Connection test successful!');
        console.log('\nNext step: Run "npm start" to start the server');

    } catch (error) {
        console.error('\n✗ Connection failed!');
        console.error('Error:', error.message);
        console.error('\nPossible solutions:');
        console.error('1. Check if MySQL service is running');
        console.error('2. Verify username and password in .env file');
        console.error('3. Make sure MySQL is listening on localhost:3306');
        console.error('4. Check if user has proper permissions');
        process.exit(1);
    }
}

testConnection();
