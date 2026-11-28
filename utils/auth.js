import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const expiration = '2h';
export function signToken({ username, email, _id }) {
const payload = { username, email, _id };
return jwt.sign({ data: payload }, process.env.JWT_SECRET, { expiresIn: expiration });
}

export function authMiddleware(req, res, next) {
let token = req.headers.authorization || '';
if (token.startsWith('Bearer ')) token = token.slice(7).trim();
if (!token) {
return res.status(401).json({ message: 'You must be logged in.' });
}
try {
const { data } = jwt.verify(token, process.env.JWT_SECRET);
req.user = data;
next();
} catch (err) {
return res.status(401).json({ message: 'Invalid or expired token.' });
}
}