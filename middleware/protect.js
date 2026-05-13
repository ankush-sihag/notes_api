const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer')) {
            return res.status(401).json({ msg: 'no token access denied'});

        }

        const token = authHeader.split(' ')[1];

        // console.log('VERIFY SECRET:', process.env.JWT_SECRET);
        // console.log('RECEIVED TOKEN:', token);

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decoded.id).select('-password');

        next();

    } catch (error) {
        console.log(error);

        res.status(401).json({ msg: 'token invalid or expired'});
    }
}

module.exports = protect;