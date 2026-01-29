const { Book } = require('../models');

/**
 * Get all books
 * Public endpoint - no authentication required
 */
const getAllBooks = async (req, res, next) => {
    try {
        const books = await Book.findAll({
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            message: 'Books retrieved successfully',
            data: books
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get book by ID
 * Public endpoint - no authentication required
 */
const getBookById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                message: 'Buku tidak ditemukan'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Book retrieved successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Create new book (Admin only)
 * Required header: x-user-role: admin
 */
const createBook = async (req, res, next) => {
    try {
        const { title, author, stock } = req.body;

        const book = await Book.create({
            title,
            author,
            stock
        });

        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update book (Admin only)
 * Required header: x-user-role: admin
 */
const updateBook = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, author, stock } = req.body;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                message: 'Buku tidak ditemukan'
            });
        }

        // Update fields
        await book.update({
            title: title !== undefined ? title : book.title,
            author: author !== undefined ? author : book.author,
            stock: stock !== undefined ? stock : book.stock
        });

        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete book (Admin only)
 * Required header: x-user-role: admin
 */
const deleteBook = async (req, res, next) => {
    try {
        const { id } = req.params;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                message: 'Buku tidak ditemukan'
            });
        }

        await book.destroy();

        res.status(200).json({
            message: 'Buku berhasil dihapus'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
