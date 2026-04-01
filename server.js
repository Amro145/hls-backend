const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Frontend domain where the Vite app will be running (usually port 5173 by default)
const ALLOWED_DOMAIN = "https://hls-client-tan.vercel.app";
// const ALLOWED_DOMAIN = "http://localhost:5174";

// Set up CORS to allow requests ONLY from the frontend domain
app.use(cors({
    origin: function(origin, callback) {
        // allow requests with no origin (like mobile apps or curl requests) only if you want
        // for STRICT frontend checks, we reject empty origins
        if (!origin) return callback(null, false);
        
        if (origin.startsWith(ALLOWED_DOMAIN)) {
            return callback(null, true);
        } else {
            return callback(new Error('CORS policy violation! Request from unauthorized origin.'));
        }
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Additional custom middleware to verify the origin/referer as well
app.use((req, res, next) => {
    const origin = req.headers.origin || req.headers.referer;
    if (!origin || !origin.startsWith(ALLOWED_DOMAIN)) {
        return res.status(403).json({ error: "Access Denied: Invalid request origin" });
    }
    next();
});

// Endpoint: GET /api/video-data
app.get('/api/video-data', (req, res) => {
    // Requested Hardcoded Response Data
    const responseData = {
        libraryId: "629034",
        videoId: "78bf7019-ac8b-40b9-bdde-108741efd96c",
        userData: {
            name: "Amro Altayeb",
            ip: "192.168.1.1"
        }
    };

    res.status(200).json(responseData);
});

// Health check endpoint
app.get('/', (req, res) => {
    res.send("Secure Minimalist Video Platform Backend API Running");
});

app.listen(PORT, () => {
    console.log(`Backend server running accurately on port ${PORT}`);
    console.log(`Strict CORS setup enforcing origin: ${ALLOWED_DOMAIN}`);
});

module.exports = app;
