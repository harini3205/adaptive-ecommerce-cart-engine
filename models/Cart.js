const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    productId:{
        type:String,
        required:true
    },

    productName:{
        type:String,
        required:true
    },

    price:{
        type:Number,
        required:true
    },

    quantity:{
        type:Number,
        required:true,
        min:1
    },

    category:{
        type:String,
        required:true
    }

});

const cartSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: [itemSchema],

    subtotal: {
        type: Number,
        default: 0
    },

    discount: {
        type: Number,
        default: 0
    },

    finalTotal: {
        type: Number,
        default: 0
    },

    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 24 * 60 * 60 * 1000),
        expires: 0
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Cart",cartSchema);