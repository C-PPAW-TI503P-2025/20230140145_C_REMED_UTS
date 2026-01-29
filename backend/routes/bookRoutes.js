const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { checkAdmin } = require('../middleware/roleCheck');
const { validateBook } = require('../middleware/validation');

// Public routes (no authentication required)
router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getBookById);

// Admin routes (require admin role)
router.post('/', checkAdmin, validateBook, bookController.createBook);
router.put('/:id', checkAdmin, validateBook, bookController.updateBook);
router.delete('/:id', checkAdmin, bookController.deleteBook);

module.exports = router;
