const router = require("express").Router();
const user = require("../models/user");
const  jwt = require("jsonwebtoken");
const { authenticateToken } = require("./userAuth");
const Plant = require("../models/plant");

router.post("/add-plant",authenticateToken, async (req,res)=>{
    try {
        const {id} = req.headers;
        const User = await user.findById(id);
        if (User.role !== "admin"){
            return res.status(400).json({message: "You dont have access to add product"});
        } 
        const plant = new Plant({
            url: req.body.url,
            title: req.body.title,
            contact: req.body.contact,
            price: req.body.price,
            desc: req.body.desc,
        });
        await plant.save();
        res.status(200).json({message: "Product added Successfully"});
    } catch (error){
        res.status(500).json({message: "Internal server errror"});
    }
});

router.put("/update-book", authenticateToken, async(req,res)=>{
    try{
        const { plantid } = req.headers;
        await Plant.findByIdAndUpdate(plantid,{
            url: req.body.url,
            title: req.body.title,
            contact: req.body.contact,
            price: req.body.price,
            desc: req.body.desc,
        });
        return res.status(200).json({message:"Product details updated successfully"});
    }catch(error) {
        return res.status(500).json({message: "Some error occured"});
    }
});

router.delete("/delete-plant",authenticateToken,async(req,res)=>{
    try{
        const {plantid} = req.headers;
        await Plant.findByIdAndDelete(plantid);
        return res.status(200).json({message: "product deleted successfully"});
    } catch(error) {
        return res.status(500).json({message:"Some error has occured"});
    }
});

router.get("/get-all-plants",async(req,res)=>{
    try{
        const plants = await Plant.find().sort({createdAt:-1});
        return res.json({
            status:"Success",
            data: plants,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Some error has occured"});
    }
});

router.get("/get-recent-plants",async(req,res)=>{
    try{
        const plants = await Plant.find().sort({createdAt:-1}).limit(4);
        return res.json({
            status:"Success",
            data: plants,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Some error has occured"});
    }
});

router.get("/get-plant-by-id/:id", async(req,res)=>{
    try{
        const {id} = req.params;
        const plant = await Plant.findById(id);
        return res.json({
            status: "Success",
            data: plant,
        });
    } catch (error) {
        return res.status(500).json({message: "Some error has occured"});
    }
});
module.exports = router;