const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

router.put("/add-plant-to-fav",authenticateToken,async(req,res)=>{
    try{
        const { plantid, id} = req.headers;
        const userData = await User.findById(id);
        const isPlantFavorite = userData.favourites.includes(plantid);
        if (isPlantFavorite){
            return res.status(200).json({message: "Plant is already in favorites"});
        }
        await User.findByIdAndUpdate(id,{ $push: {favourites: plantid} });
        return res.status(200).json({message: "Plant added into favorites"});
    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
});

router.put("/remove-from-fav",authenticateToken,async(req,res)=>{
    try{
        const { plantid, id } = req.headers;
        const userData = await User.findById(id);
        const isPlantFavorite = userData.favourites.includes(plantid);
        if (isPlantFavorite){
            await User.findByIdAndUpdate(id,{ $pull: {favourites: plantid} });
        }
        return res.status(200).json({message: "Plant removed from favorites"});
        
    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
});

router.get("/get-fav-plants",authenticateToken,async(req,res)=>{
    try{
        const {id} = req.headers;
        const userData = await User.findById(id).populate("favourites");
        const favouritePlants = userData.favourites;
        return res.json({
            status: "Success",
            data: favouritePlants,
        });
    } catch(error){
        console.log(error);
        return res.status(500).json({message: "Some error has occured"});
    }
});

module.exports = router;