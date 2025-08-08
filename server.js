const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Loads environment variables from a .env file

// --- Initialize App ---
const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors()); // Allows cross-origin requests
app.use(express.json()); // Parses incoming JSON requests

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- API Routes ---
app.use('/api/papers', require('./routes/paperRoutes'));
app.use('/api/quizzes', require('./routes/quizRoutes'));


// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🚀 Server is listening on port ${PORT}`);
});
