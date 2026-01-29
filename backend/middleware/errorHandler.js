/**
 * Global Error Handler Middleware
 * Handles all errors and returns appropriate responses
 */

const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);

    // Sequelize Validation Error
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({
            message: err.errors[0].message || 'Validation error'
        });
    }

    // Sequelize Unique Constraint Error
    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({
            message: 'Data already exists'
        });
    }

    // Sequelize Foreign Key Constraint Error
    if (err.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(400).json({
            message: 'Invalid reference to related data'
        });
    }

    // Sequelize Database Error
    if (err.name === 'SequelizeDatabaseError') {
        return res.status(500).json({
            message: 'Internal Server Error'
        });
    }

    // Default error (500)
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error'
    });
};

module.exports = errorHandler;
