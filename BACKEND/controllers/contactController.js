const Contact = require("../models/Contact");

// Function to submit a contact form
const submitContact = async (req, res) => {
    try {

        // Get form data from the request body
        const { name, email, subject, message } = req.body;

        // Check if all required fields are provided
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        // Save contact message in MongoDB
        const contact = await Contact.create({
            name,
            email,
            subject,
            message
        });

        // Send success response to the client
        res.status(201).json({
            message: "Your message has been sent successfully!",
            contact
        });

    } catch (error) {

        // Send error response if something goes wrong
        res.status(500).json({
            message: error.message
        });

    }
};


// Function to get all contact messages
const getContacts = async (req, res) => {
    try {

        // Get all contact messages and sort them by newest first
        const contacts = await Contact.find().sort({
            createdAt: -1
        });

        // Send all contact messages as a response
        res.status(200).json(contacts);

    } catch (error) {

        // Send error response if something goes wrong
        res.status(500).json({
            message: error.message
        });

    }
};


// Export controller functions to use in other files
module.exports = {
    submitContact,
    getContacts
};
