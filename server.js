const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Pillar 2: The Bridge — MongoDB se connect karo
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully!'))
  .catch((err) => console.error('❌ DB Connection Error:', err.message));

// Routes
app.use('/api/students', studentRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'DecodeLabs Project 3 — Database Integration API',
    batch: '2026',
    routes: {
      'GET    /api/students':      'Sab students fetch karo',
      'GET    /api/students/:id':  'Ek student by ID',
      'POST   /api/students':      'Naya student add karo',
      'PUT    /api/students/:id':  'Student info update karo',
      'DELETE /api/students/:id':  'Student delete karo',
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
