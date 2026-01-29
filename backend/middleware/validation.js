/**
 * Validation Middleware
 * Validates request data before processing
 */

/**
 * Validate book data for create/update operations
 * Required fields: title, author, stock
 */
const validateBook = (req, res, next) => {
    const { title, author, stock } = req.body;

    // Validate title and author (wajib, tidak boleh kosong)
    if (!title || title.trim() === '' || !author || author.trim() === '') {
        return res.status(400).json({
            message: 'Title dan author tidak boleh kosong'
        });
    }

    // Validate stock (wajib, angka >= 0)
    if (stock === undefined || stock === null) {
        return res.status(400).json({
            message: 'Stock harus berupa angka dan minimal 0'
        });
    }

    if (typeof stock !== 'number' || stock < 0) {
        return res.status(400).json({
            message: 'Stock harus berupa angka dan minimal 0'
        });
    }

    next();
};

/**
 * Validate borrow request
 * Required fields: bookId, latitude, longitude
 */
const validateBorrow = (req, res, next) => {
    const { bookId, latitude, longitude } = req.body;

    // Validate required fields
    if (!bookId || latitude === undefined || longitude === undefined) {
        return res.status(400).json({
            message: 'BookId, latitude, dan longitude wajib diisi'
        });
    }

    // Validate bookId is integer
    if (!Number.isInteger(bookId) || bookId <= 0) {
        return res.status(400).json({
            message: 'BookId harus berupa angka'
        });
    }

    // Validate latitude and longitude are numbers
    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
        return res.status(400).json({
            message: 'Latitude dan longitude harus berupa angka'
        });
    }

    // Soft validation for location coordinates
    // Latitude: -90 to 90
    // Longitude: -180 to 180
    if (latitude < -90 || latitude > 90) {
        return res.status(400).json({
            message: 'Koordinat lokasi tidak valid'
        });
    }

    if (longitude < -180 || longitude > 180) {
        return res.status(400).json({
            message: 'Koordinat lokasi tidak valid'
        });
    }

    next();
};

module.exports = {
    validateBook,
    validateBorrow
};
