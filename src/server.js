import express from 'express';
import cors from 'cors';
import apiRouter from './routes/api.js';
import './config/database.js'; 

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api', apiRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});