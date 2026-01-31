const express = require('express');
const app = express();
const cors = require("cors");
require('dotenv').config()
require("./conn/conn")
const user = require('./routes/user');
const Plant = require('./routes/plant');
const Favourite = require('./routes/favourite');
const Cart = require('./routes/cart');
const Order = require('./routes/order');

app.use(cors());
app.use(express.json());

app.use("/api/v1",user);
app.use("/api/v1",Plant);
app.use("/api/v1",Favourite);
app.use("/api/v1",Cart);
app.use("/api/v1",Order);
app.use('/uploads', express.static('assets'));

app.listen(process.env.PORT,()=>{
    console.log(`server running on PORT ${process.env.PORT}`)
})