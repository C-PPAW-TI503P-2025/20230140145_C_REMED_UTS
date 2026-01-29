const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const { sequelize, testConnection } = require('./config/database');
const bookRoutes = require('./routes/bookRoutes');
const borrowRoutes = require('./routes/borrowRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// CORS headers
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, x-user-role, x-user-id');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// Welcome route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Library System API with Geolocation',
        endpoints: {
            public: [
                'GET /api/books - Get all books',
                'GET /api/books/:id - Get book by ID'
            ],
            admin: [
                'POST /api/books - Create new book',
                'PUT /api/books/:id - Update book',
                'DELETE /api/books/:id - Delete book',
                'GET /api/borrow/admin/all - View all borrow logs'
            ],
            user: [
                'POST /api/borrow - Borrow book',
                'GET /api/borrow/history - View user borrow history'
            ]
        }
    });
});

// API Routes
console.log('Registering book routes...');
app.use('/api/books', bookRoutes);
console.log('Registering borrow routes...');
app.use('/api/borrow', borrowRoutes);
console.log('Routes registered!');

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        requestedUrl: req.originalUrl,
        method: req.method
    });
});

// Error handler (must be last)
app.use(errorHandler);

// Initialize database and start server
const startServer = async () => {
    try {
        // Test database connection
        await testConnection();

        // Sync database models
        await sequelize.sync({ alter: true });
        console.log('✓ Database synchronized successfully.');

        // Start server
        app.listen(PORT, () => {
            console.log(`✓ Server is running on http://localhost:${PORT}`);
            console.log('✓ API is ready to accept requests');
            console.log('\nRegistered routes:');
            console.log('  - GET  /api/books');
            console.log('  - GET  /api/books/:id');
            console.log('  - POST /api/books');
            console.log('  - PUT  /api/books/:id');
            console.log('  - DELETE /api/books/:id');
            console.log('  - POST /api/borrow');
            console.log('  - GET  /api/borrow/history');
            console.log('  - GET  /api/borrow/admin/all');
        });
    } catch (error) {
        console.error('✗ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app;
