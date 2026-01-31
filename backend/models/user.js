const mongoose = require("mongoose");

const user = new mongoose.Schema({
  username: {
    type: "String",
    required: true,
    unique: true,
  },
  email: {
    type: "String",
    required: true,
    unique: true,
  },
  password: {
    type: "String",
    required: true,
  },
  avatar: {
    type: "String",
    default: "http://localhost:1000/uploads/profileImg.png",
  },
  role: {
    type: "String",
    default: "user",
    enum: ["user","admin"],
  },
  favourites: [
    {
        type: mongoose.Types.ObjectId,
        ref: "plants",
    }
  ],
  cart: [
    {
        type: mongoose.Types.ObjectId,
        ref: "plants",
    }
  ],
  orders: [
    {
        type:mongoose.Types.ObjectId,
        ref:"order",
    }
  ],
},
{Timestamps: true}
);

module.exports = mongoose.model("user",user);