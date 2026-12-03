
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');
const helmet = require('helmet');
const userRouter = require('./routes/userRouter');
const journalRouter = require('./routes/journalRouter');
const researchRouter = require('./routes/researchRouter');
const app = express();

dotenv.config();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use('/api', userRouter);
app.use('/api/journals', journalRouter);
app.use('/api/research', researchRouter);
app.get('/', (req, res) => {
    res.send('CosmoVerse Backend is Running 🚀');
});

const startServer = async () => {
    try {
        await connectDB();

        app.listen(process.env.PORT || 1100, () => {
            console.log(`CosmoVerse Server running at http://localhost:${process.env.PORT || 1100}`);
        });
    } catch (error) {
        console.log('Server Error:', error.message);
        process.exit(1);
    }
};

startServer();
