
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello from my first DevOps application!");
});

app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        message: "Application is running"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
