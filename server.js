const express = require('express');
const cors = require('cors');
const app = express();
const mongoose = require('mongoose');
const router = require('./routes/todoRoute');


const local_url = "mongodb://localhost:27017/AuthenticationDB";

mongoose.connect(local_url)
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error("Connection Error: ", err));


app.use(cors());
app.use(express.json());
app.use("/todos", router);


app.get('/', (req, res) => {
    res.send("Hi");
});


const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})