const express=require("express");
const cors=require("cors");
const app=express();
const mongoose=require("mongoose");

mongoose.connect("mongodb://localhost:27017/ProductCatalog").then(()=>{console.log("connected")}).catch((err)=>console.log(err));

app.use(express.json());
app.use(cors());

app.use('/api/products', require('./routes/productRoutes'));


app.listen(5000,()=>{console.log("Server running in 5000 port")});