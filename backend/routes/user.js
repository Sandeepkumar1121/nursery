const router = require("express").Router();
const user = require("../models/user");
const bcrypt = require("bcryptjs");
const  jwt = require("jsonwebtoken");
const { authenticateToken } = require("./userAuth");
router.post("/sign-up", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (username.length < 4) {
      return res
        .status(400)
        .json({ message: "username length should be greater than 3" });
    }

    const existingUsername = await user.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: "username already exists" });
    }

    const existingEmail = await user.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "email already exists" });
    }

    if (password.length <= 5) {
      return res
        .status(400)
        .json({ message: "password length should be greater than 5" });
    }

    const hashpass = await bcrypt.hash(password, 10);

    const newUser = new user({
      username,
      email,
      password: hashpass,
    });

    await newUser.save();
    return res.status(200).json({ message: "signUp Successful" });

  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});


router.post("/sign-in",async (req,res)=>{
    try{
      const {username,password} = req.body;
      const existingUser = await user.findOne({username});
      if (!existingUser){
        res.status(400).json({messaage:"Invalid credentials"});
      }
      await bcrypt.compare(password,existingUser.password,(err,data)=>{
        if(data){
          const authClaims = [
            {name:existingUser.username},
            {role:existingUser.role},
          ];
          const token = jwt.sign({authClaims}, "nursery123",{
            expiresIn:"30d",
          });
          res.status(200).json({
            id: existingUser._id,
            role: existingUser.role,
            token: token,
          });
        }else{
          res.status(400).json({message:"Invalid credentials"});
        }
      });
    } catch (error){
      res.status(500).json({message:"Internal server error"});
    }
});

router.get("/get-user-information",authenticateToken , async(req,res)=>{
  try {
    const {id} = req.headers;
    const data = await user.findById(id).select('-password');
    return res.status(200).json({data})
  } catch(error){
    res.status(500).json({message:"Internal Server error"});
  }
});

router.put("/update-addr",authenticateToken , async(req,res)=>{
  try {
    const {id} = req.headers;
    const {address} = req.body;
    await user.findByIdAndUpdate(id,{address:address});
    return res.status(200).json({messaage:"Address updated successfully"});
  } catch(error){
    res.status(500).json({message:"Internal Server error"});
  }
});


module.exports = router;
