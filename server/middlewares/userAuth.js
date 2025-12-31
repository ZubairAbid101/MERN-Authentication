import jwt from 'jsonwebtoken';

const userAuth = (req, res, next) => {
    const {token} = req.cookies;

    if (!token) {
        return res.json({ success: false, message: 'Authentication token missing' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.id) {
            // Initialize req.body if it doesn't exist
            if (!req.body) {
                req.body = {};
            }

            req.body.userId = decoded.id;
        } else {
            return res.json({ success: false, message: 'Invalid authentication token' });
        }

        next(); 
    } catch (error) {
        return res.json({ success: false, message: 'Invalid authentication token', error: error.message });
    }
}

export default userAuth;