import express from 'express';
import bootstrap from './src/app.controller.js';

import dbconnect from './src/DB/DB.connect.js';
import mongoose from 'mongoose';
const app = express();
const PORT = 4000;
app.use(express.json());
dbconnect();
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
bootstrap(app, express)
