const mongoose = require("mongoose");

// Create a schema for contact form data
const contactSchema = new mongoose.Schema({

    // Define the name field
    name: {
        type: String,
        required: true
    },

    // Define the email field
    email: {
        type: String,
        required: true
    },

    // Define the subject field
    subject: {
        type: String,
        required: true
    },

    // Define the message field
    message: {
        type: String,
        required: true
    }

}, {
    // Automatically add createdAt and updatedAt fields
    timestamps: true
});

// Create and export the Contact model
module.exports = mongoose.model("Contact", contactSchema);
