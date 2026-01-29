/**
 * Database Connection Test Script
 * Run this to test MySQL connection and create database if needed
 */

require('dotenv').config();
const mysql = require('mysql2/promise');
const { sequelize, testConnection } = require('./config/database');

async function setupDatabase() {
    console.log('=== Database Setup Script ===\n');

    // Step 1: Create database if not exists
    console.log('Step 1: Creating database if not exists...');
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`✓ Database '${process.env.DB_NAME}' created/verified successfully.\n`);
        await connection.end();
    } catch (error) {
        console.error('✗ Error creating database:', error.message);
        console.error('\nPlease check your MySQL credentials in .env file:');
        console.error(`  DB_HOST: ${process.env.DB_HOST}`);
        console.error(`  DB_USER: ${process.env.DB_USER}`);
        console.error(`  DB_NAME: ${process.env.DB_NAME}`);
        process.exit(1);
    }

    // Step 2: Test connection to database
    console.log('Step 2: Testing connection to database...');
    await testConnection();

    // Step 3: Sync models (create tables)
    console.log('\nStep 3: Creating/updating tables...');
    try {
        await sequelize.sync({ alter: true });
        console.log('✓ All tables created/updated successfully.\n');

        // Show created tables
        const [tables] = await sequelize.query(`SHOW TABLES`);
        console.log('Created tables:');
        tables.forEach(table => {
            const tableName = Object.values(table)[0];
            console.log(`  - ${tableName}`);
        });

        console.log('\n=== Database setup completed successfully! ===');
        console.log('You can now run: npm start');

    } catch (error) {
        console.error('✗ Error syncing models:', error.message);
        process.exit(1);
    }

    process.exit(0);
}

setupDatabase();
