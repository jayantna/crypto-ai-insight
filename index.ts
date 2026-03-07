import 'dotenv/config';
import express from 'express';
import tokenInsightRouter from './controller/controller';

const PORT = process.env.PORT;
const app = express();
app.use(express.json());

app.use('/api', tokenInsightRouter);

const server = app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

const gracefulShutdown = () => {
    console.log('Signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);
