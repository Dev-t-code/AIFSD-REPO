const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lostfound');
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    // process.exit(1); // Don't exit, let it run so we can at least see the UI
  }
};

connectDB();

// Routes
app.use('/api/register', require('./routes/auth')); // The prompt specifically asks for /api/register and /api/login as direct routes or part of auth? 
// Looking at prompt: Auth APIs: POST /api/register, POST /api/login.
// I'll adjust the routes to match exactly.
app.use('/api', require('./routes/auth')); 
app.use('/api/items', require('./routes/items'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
