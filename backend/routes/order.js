const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");
const Plant = require("../models/plant");
const Order = require("../models/order");

router.post("/place-order",authenticateToken,async(req,res)=>{
    try{
        const {id} = req.headers;
        const {order} = req.body;
        for (const orderData of order){
            const newOrder = new Order({user:id,plant:orderData._id});
            const orderDataFromDb = await newOrder.save();
            await User.findByIdAndUpdate(id,{$push:{orders: orderDataFromDb._id}});

            await User.findByIdAndUpdate(id,{$pull:{cart:orderData._id}});
            return res.json({
                status: "Success",
                message:"Order Placed Successfully",
            });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Some error has occured"});
    }
});

router.get("/get-order-history",authenticateToken,async(req,res)=>{
    try{
        const {id} = req.headers;
        const userData = await User.findById(id).populate({
            path:"orders",
            populate: {path: "plant"},
        });
        const ordersData = userData.orders.reverse();
        return res.json({
            status:"Success",
            data: ordersData,
        });
    } catch(error) {
        console.log(error);
        return res.status(500).json({message: "Some error has occurred"});
    }
});

router.get("/get-all-orders",authenticateToken,async(req,res)=>{
    try{
        const userData = await Order.find().populate({
            path:"plant",
        }).populate({
            path:"user",
        }).sort({createdAt: -1});
        return res.json({
            status: "Success",
            data: userData,
        });
    } catch(error){
        console.log(error);
        return res.status(500).json({message: "Some error has occurred"});
    }
});

router.put("/update-status/:id",authenticateToken,async(req,res)=>{
    try{
        const {id} = req.params;
        await Order.findByIdAndUpdate(id,{status:req.body.status});
        return res.json({
            status: "Success",
            message: "Status Updated Successfully",
        });
    } catch(error){
        console.log(error);
        return res.status(500).json({message: "Some error has occurred"});
    }
});
module.exports = router;