const express = require('express');
require('dotenv').config();
const cors = require('cors');

const connectDB = require('./config/db');

const authRouter = require('./routes/authRoutes');
const tripRouter = require('./routes/tripRoutes');
const itineraryRouter = require('./routes/itineraryRoutes');
const expenseRouter = require('./routes/expenseRoutes');
const favouriteRouter = require('./routes/favouriteRoutes');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/auth', authRouter);
app.use('/api/trips', tripRouter);

app.use('/api', itineraryRouter);
app.use('/api', expenseRouter);

app.use('/api/favourites', favouriteRouter);

app.get('/', (req, res) => {
  res.send('TripMate Backend is Running!');
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(5000, () => {
      console.log('Server running on http://localhost:5000');
    });
  } catch (error) {
    console.log('Server failed to start');
  }
};
console.log('App.js reached the end');

startServer();