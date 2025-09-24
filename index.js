const express = require('express')
const app = express()
const cors = require('cors');
const userRoutes = require('./routes/route');
const connectDB = require('./db/db');

require('dotenv').config()
const port = process.env.PORT || 3000
// database connection
connectDB();

// cors batata hai ki sirf is domain se service accept karna naaki sabko reject kar dena
app.use(cors());

app.use(express.json()); // ye middleware hai jo json data ko read karne me help karta hai
app.use(express.urlencoded({ extended: true })); // ye middleware form data ko read karne me help karta hai
app.use('/users', userRoutes);


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})