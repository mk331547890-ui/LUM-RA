const mongoose = require("mongoose");

// Create a schema for product data
const productSchema = new mongoose.Schema({

    // Define the product name
    name: {
        type: String,
        required: true
    },

    // Define the product description
    description: {
        type: String,
        required: true
    },

    // Define the product price
    price: {
        type: Number,
        required: true
    },

    // Define the product image URL
    image: {
        type: String,
        required: true
    },

    // Define the product category
    category: {
        type: String,
        required: true
    }

}, {
    // Automatically add createdAt and updatedAt fields
    timestamps: true
});

// Create and export the Product model
module.exports = mongoose.model("Product", productSchema);
