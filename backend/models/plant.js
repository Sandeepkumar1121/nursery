const mongoose = require("mongoose");
const { title } = require("process");

const plant = new mongoose.Schema(
    {
        url: {
            type: String,
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        contact: {
            type: String,
            required: true,
        },
        price: {
            type: String,
            required: true,
        },
        desc: {
            type: String,
            required: true,
        },
    },
    {timestamps: true}
);

module.exports = mongoose.model("plants",plant);