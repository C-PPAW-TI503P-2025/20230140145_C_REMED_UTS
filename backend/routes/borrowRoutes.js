const express = require('express');
const router = express.Router();
const borrowController = require('../controllers/borrowController');
const { checkUser, checkAdmin } = require('../middleware/roleCheck');
const { validateBorrow } = require('../middleware/validation');

console.log('✓ Borrow routes module loaded');

// Admin endpoint for viewing all borrow logs
router.get('/admin-all', checkAdmin, borrowController.getAllBorrowLogs);

// User endpoints
router.post('/', checkUser, validateBorrow, borrowController.borrowBook);
router.get('/history', checkUser, borrowController.getBorrowHistory);

console.log('✓ Borrow routes defined');

module.exports = router;
