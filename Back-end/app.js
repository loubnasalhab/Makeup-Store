import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from './routes/authRoutes.js'; 
import productRoutes from './routes/productRoutes.js'

import Product from "./models/Product.js";
import User from "./models/User.js"

const app = express();
const port = 3000;




//  الاتصال مع mongoosekm
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

















//  api
app.use(cors());
app.use(express.json()); //  لقراءة البيانات بصيغة JSON




// call router 
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes)

