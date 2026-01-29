/**
 * Role Check Middleware
 * Validates user role from x-user-role header
 */

/**
 * Check if user has admin role
 * Required header: x-user-role: admin
 */
const checkAdmin = (req, res, next) => {
    const userRole = req.headers['x-user-role'];

    if (!userRole || userRole !== 'admin') {
        return res.status(403).json({
            message: 'Unauthorized: role tidak valid'
        });
    }

    next();
};

/**
 * Check if user has user role and valid user ID
 * Required headers: 
 * - x-user-role: user
 * - x-user-id: [integer]
 */
const checkUser = (req, res, next) => {
    const userRole = req.headers['x-user-role'];
    const userId = req.headers['x-user-id'];

    // Validate role
    if (!userRole || userRole !== 'user') {
        return res.status(403).json({
            message: 'Unauthorized: role tidak valid'
        });
    }

    // Validate user ID
    if (!userId) {
        return res.status(400).json({
            message: 'User ID wajib dikirim dan harus berupa angka'
        });
    }

    // Check if userId is a valid number
    const userIdNum = parseInt(userId);
    if (isNaN(userIdNum) || userIdNum <= 0) {
        return res.status(400).json({
            message: 'User ID wajib dikirim dan harus berupa angka'
        });
    }

    // Attach userId to request for use in controller
    req.userId = userIdNum;
    next();
};

module.exports = { checkAdmin, checkUser };
