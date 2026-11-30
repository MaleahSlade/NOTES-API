import express from 'express';
import dotenv from 'dotenv';
import db from './config/connection.js';
import routes from './routes/index.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use('/api', routes);
db.once('open', () => {
app.listen(PORT, () => console.log(`Maleah\'s API is now running on http://localhost:${PORT}`));
});