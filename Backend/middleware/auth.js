import jwt from 'jsonwebtoken'

const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization header missing or malformed' });
    }
    const token = authHeader.split(' ')[1];
    try {
        const secret = process.env.JWT_SECRET_KEY || process.env.JWT_SECRET;
        if (!secret) {
            return res.status(500).json({ message: 'Server authentication is not configured.' });
        }

        const decoded = jwt.verify(token, secret);
        req.user = {
            id: decoded.userId,
        };
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

export default auth; 