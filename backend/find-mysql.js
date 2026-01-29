require('dotenv').config();
const mysql = require('mysql2/promise');

async function testMultiplePorts() {
    const ports = [3306, 3307, 33060];
    const hosts = ['127.0.0.1', 'localhost', '::1'];

    console.log('Scanning for MySQL connection...\n');

    for (const host of hosts) {
        for (const port of ports) {
            try {
                console.log(`Trying ${host}:${port}...`);
                const conn = await mysql.createConnection({
                    host: host,
                    port: port,
                    user: process.env.DB_USER,
                    password: process.env.DB_PASSWORD,
                    connectTimeout: 2000
                });

                console.log(`\n✓✓✓ SUCCESS! MySQL found at ${host}:${port} ✓✓✓\n`);

                await conn.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
                console.log(`✓ Database '${process.env.DB_NAME}' created!`);

                const [dbs] = await conn.query('SHOW DATABASES');
                console.log('\nDatabases:');
                dbs.forEach(db => console.log('  -', Object.values(db)[0]));

                await conn.end();

                console.log(`\n>>> Update your .env file:`);
                console.log(`DB_HOST=${host}`);
                console.log(`DB_PORT=${port}`);

                return;

            } catch (err) {
                console.log(`  ✗ ${err.code || err.message}`);
            }
        }
    }

    console.log('\n✗ Could not connect to MySQL on any common port.');
    console.log('\nPlease check:');
    console.log('1. Is MySQL service running? (Get-Service MySQL80)');
    console.log('2. Check MySQL configuration file (my.ini) for port and bind-address');
    console.log('3. Try connecting with MySQL Workbench to verify credentials');
}

testMultiplePorts();
