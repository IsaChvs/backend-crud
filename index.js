const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const itemRoutes = require('./routes/items');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexão com MongoDB Atlas
mongoose.connect('mongodb+srv://isabelach4ves_db_user:dvwGI6UuRxOicYEV@cluster.ebecjqq.mongodb.net/crud-app?retryWrites=true&w=majority')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Rotas
app.use('/items', itemRoutes);

// Inicia o servidor
app.listen(3000, () => console.log('Server running on port 3000'));

