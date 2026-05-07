const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const app = express();


app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Mongo DB Connected'))
    .catch((err) => console.log('Connection Failled', err))

app.get("/", (req, res) => {
    res.send("Notes api is running")
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> {
    console.log(`server is running on port ${PORT}`);

})