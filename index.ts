import 'dotenv/config';
import express from 'express';
import tokenInsightRouter from './controller/controller';

const PORT = process.env.PORT;
const app = express();
app.use(express.json());

app.use('/api', tokenInsightRouter);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
