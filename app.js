import dotenv from "dotenv";
dotenv.config();

import express from "express";
import expressLayout from "express-ejs-layouts";
import mainRoutes from './server/routes/main.js';

import connectDB from "./server/config/db.js"

const app = express();
const PORT = 5000 || process.env.PORT;

//connect to database
connectDB();

app.use(express.static('public'));

//templating
app.use(expressLayout);
app.set('layout', './layouts/main');
app.set('view engine', 'ejs');

app.use('/', mainRoutes);

app.listen(PORT, ()=> {
    console.log(`App listening on port ${PORT}`);
})