const { Book, BorrowLog } = require('../models');
const { sequelize } = require('../config/database');

/**
 * Borrow book (User only)
 * Required headers: x-user-role: user, x-user-id: [integer]
 * Body: { bookId, latitude, longitude }
 */
const borrowBook = async (req, res, next) => {
    const transaction = await sequelize.transaction();

    try {
        const { bookId, latitude, longitude } = req.body;
        const userId = req.userId; // From middleware

        // Find book
        const book = await Book.findByPk(bookId, { transaction });

        if (!book) {
            await transaction.rollback();
            return res.status(404).json({
                message: 'Buku tidak ditemukan'
            });
        }

        // Check stock
        if (book.stock <= 0) {
            await transaction.rollback();
            return res.status(400).json({
                message: 'Stok buku habis'
            });
        }

        // Decrease stock
        await book.update(
            { stock: book.stock - 1 },
            { transaction }
        );

        // Create borrow log with geolocation
        const borrowLog = await BorrowLog.create({
            userId,
            bookId,
            borrowDate: new Date(),
            latitude,
            longitude
        }, { transaction });

        await transaction.commit();

        res.status(201).json({
            message: 'Buku berhasil dipinjam',
            data: {
                userId: borrowLog.userId,
                bookId: borrowLog.bookId,
                latitude: borrowLog.latitude,
                longitude: borrowLog.longitude
            }
        });
    } catch (error) {
        await transaction.rollback();
        next(error);
    }
};

/**
 * Get borrow history for specific user (User only)
 * Optional feature - GET /api/borrow/history
 * Required headers: x-user-role: user, x-user-id: [integer]
 */
const getBorrowHistory = async (req, res, next) => {
    try {
        const userId = req.userId; // From middleware

        const history = await BorrowLog.findAll({
            where: { userId },
            order: [['borrowDate', 'DESC']]
        });

        // Manually fetch book details for each log
        const formattedHistory = await Promise.all(history.map(async (log) => {
            const book = await Book.findByPk(log.bookId);
            return {
                bookId: log.bookId,
                bookTitle: book ? book.title : 'N/A',
                borrowDate: log.borrowDate,
                latitude: log.latitude,
                longitude: log.longitude
            };
        }));

        res.status(200).json({
            success: true,
            message: 'Borrow history retrieved successfully',
            data: formattedHistory
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get all borrow logs (Admin only)
 * Optional feature - GET /api/admin/borrow
 * Required header: x-user-role: admin
 */
const getAllBorrowLogs = async (req, res, next) => {
    try {
        const logs = await BorrowLog.findAll({
            order: [['borrowDate', 'DESC']]
        });

        // Manually fetch book details for each log
        const formattedLogs = await Promise.all(logs.map(async (log) => {
            const book = await Book.findByPk(log.bookId);
            return {
                id: log.id,
                userId: log.userId,
                bookId: log.bookId,
                bookTitle: book ? book.title : 'N/A',
                borrowDate: log.borrowDate,
                latitude: log.latitude,
                longitude: log.longitude
            };
        }));

        res.status(200).json({
            success: true,
            message: 'All borrow logs retrieved successfully',
            data: formattedLogs
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    borrowBook,
    getBorrowHistory,
    getAllBorrowLogs
};
