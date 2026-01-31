const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

router.put("/add-to-cart", authenticateToken, async (req, res) => {
  try {
    const { plantid, id } = req.headers;
    const userData = await User.findById(id);
    const isPlantInCart = userData.cart.some(
      (item) => item.toString() === plantid
    );
    if (isPlantInCart) {
      return res.status(200).json({ message: "Plant is already in cart" });
    }
    await User.findByIdAndUpdate(id, { $push: { cart: plantid } });
    return res.status(200).json({ message: "Plant added into cart" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put(
  "/remove-from-cart/:plantid",
  authenticateToken,
  async (req, res) => {
    try {
      const { plantid } = req.params;
      const { id } = req.headers;

      await User.findByIdAndUpdate(id, { $pull: { favourites: plantid } });
      return res.status(200).json({ message: "Plant removed from cart" });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }
);

router.get("/get-user-cart", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;
    const userData = await User.findById(id).populate("cart");
    const cart = userData.cart.reverse();
    return res.json({
      status: "Success",
      data: cart,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Some error has occured" });
  }
});

module.exports = router;
