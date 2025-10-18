const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to enable CORS (optional, but good practice)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

app.get('/me', async (req, res) => {
    try {
        // Fetch cat fact from external API
        const catFactResponse = await axios.get('https://catfact.ninja/fact', {
            timeout: 5000 // 5 second timeout
        });
        const fact = catFactResponse.data.fact;

        // Get current UTC timestamp in ISO 8601 format
        const timestamp = new Date().toISOString();

        // User information (replace with your actual details)
        const user = {
            email: "macruben03@gmail.com", // Replace with your email
            name: "Michael Akinwumi", // Replace with Michael Akinwumi
            stack: "Node.js/Express" // Replace with your backend stack
        };

        // Send response
        res.json({
            status: "success",
            user,
            timestamp,
            fact
        });
    } catch (error) {
        console.error('Error fetching cat fact:', error.message);

        // Fallback response if API fails
        const timestamp = new Date().toISOString();
        const user = {
            email: "macruben03@gmail.com",
            name: "Michael Akinwumi",
            stack: "Node.js/Express"
        };

        res.json({
            status: "success",
            user,
            timestamp,
            fact: "Unable to fetch cat fact at this time. Please try again later."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});