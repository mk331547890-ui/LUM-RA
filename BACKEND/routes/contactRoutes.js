const express = require("express");

// Create an Express Router
const router = express.Router();

// Import Contact Controller Functions
const {
    submitContact,
    getContacts
} = require("../controllers/contactController");


// Define route to submit contact form
router.post("/", submitContact);

// Define route to get all contact messages
router.get("/", getContacts);


// Export Router to use in server.js
module.exports = router;
