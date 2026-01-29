require('dotenv').config();
const mysql = require('mysql2/promise');

async function test() {
    console.log('Testing connection with:');
    console.log('  Host:', process.env.DB_HOST);
    console.log('  Port:', process.env.DB_PORT || 3306);
    console.log('  User:', process.env.DB_USER);
    console.log('');

    try {
        const conn = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        });

        console.log('✓ SUCCESS: Connected to MySQL!');

        await conn.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`✓ SUCCESS: Database '${process.env.DB_NAME}' created!`);

        const [dbs] = await conn.query('SHOW DATABASES');
        console.log('\nAvailable databases:');
        dbs.forEach(db => console.log('  -', Object.values(db)[0]));

        await conn.end();
        console.log('\n✓ All tests passed! You can now run: npm start');

    } catch (err) {
        console.log('\n✗ ERROR:', err.code);
        console.log('Message:', err.message);
        console.log('\nTroubleshooting:');
        console.log('1. Check if MySQL is running: Get-Service MySQL80');
        console.log('2. Try different host: localhost or 127.0.0.1');
        console.log('3. Check MySQL port (default: 3306)');
        console.log('4. Verify username/password');
    }
}

test();
