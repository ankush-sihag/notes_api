const dotenv = require('dotenv');
const express = require('express');
const mongoose = require('mongoose');
const noteRoutes = require('./routes/noteRoutes');
const authRoutes = require('./routes/authRoutes');
const app = express();

app.use(express.json());
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Mongo DB Connected'))
    .catch((err) => console.log('Connection Failled', err))

app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> {
    console.log(`server is running on port ${PORT}`);

});