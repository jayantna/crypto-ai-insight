import 'dotenv/config';
import express from 'express';
import tokenInsightRouter from './controller/controller';

const app = express();
app.use(express.json());

app.use('/api', tokenInsightRouter);

app.listen(3000, () => console.log('Server is running on port 3000'));
