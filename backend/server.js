const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

const userRoutes = require('./routes/user.routes');
const { seed } = require('./models/user.model');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/zaposleniApp';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    return seed();
  })
  .catch(err => console.error('MongoDB error:', err));

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));
app.use('/api/users', userRoutes);
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
