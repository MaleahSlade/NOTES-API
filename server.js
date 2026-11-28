import express from 'express';
import dotenv from 'dotenv';
import db from './config/connection.js';
import routes from './routes/index.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(routes);
db.once('open', () => {
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
});