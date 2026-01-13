const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// Root Route ✅
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚀 Swiggy API is running successfully",
        endpoints: {
            categories: "/categories",
            topRestaurants: "/top-restaurant-chains"
        }
    });
});

// Categories API
app.get('/categories', (req, res) => {
    const filePath = path.join(__dirname, 'data/category.json');

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Internal Server Error');
        }
        res.json(JSON.parse(data));
    });
});

// Restaurant Chains API
app.get('/top-restaurant-chains', (req, res) => {
    const filePath = path.join(__dirname, 'data/restaurantChains.json');

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Internal Server Error');
        }
        res.json(JSON.parse(data));
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
