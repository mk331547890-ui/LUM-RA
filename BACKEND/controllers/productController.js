const Product = require("../models/Product");

// Function to get all products
const getProducts = async (req, res) => {
    try {

        // Retrieve all products from MongoDB
        const products = await Product.find();

        // Send all products as a response
        res.status(200).json(products);

    } catch (error) {

        // Send error response if something goes wrong
        res.status(500).json({ message: error.message });
    }
};


// Function to get a single product by ID
const getProductById = async (req, res) => {
    try {

        // Find a product using its ID
        const product = await Product.findById(req.params.id);

        // Check if the product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send the found product as a response
        res.status(200).json(product);

    } catch (error) {

        // Send error response if something goes wrong
        res.status(500).json({ message: error.message });
    }
};


// Function to add a new product
const addProduct = async (req, res) => {
    try {

        // Create a new product using request body data
        const product = await Product.create(req.body);

        // Send success response with the created product
        res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {

        // Send error response if product creation fails
        res.status(400).json({ message: error.message });
    }
};


// Function to update an existing product
const updateProduct = async (req, res) => {
    try {

        // Find and update a product using its ID
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        // Check if the product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send success response with updated product
        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {

        // Send error response if update fails
        res.status(400).json({ message: error.message });
    }
};


// Function to delete a product
const deleteProduct = async (req, res) => {
    try {

        // Find and delete a product using its ID
        const product = await Product.findByIdAndDelete(req.params.id);

        // Check if the product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send success response after deletion
        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {

        // Send error response if deletion fails
        res.status(500).json({ message: error.message });
    }
};


// Export all controller functions
module.exports = {
    getProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
};
