const express = require("express");
const compression = require("compression");
const path = require("path");
const app = express();
app.use(compression());
app.use(express.static(path.join(__dirname, "public"), {
  maxAge: "1d", etag: true, lastModified: true
}));
app.get("/health", (req, res) => res.json({ status: "ok" }));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Optimized site running on port ${PORT}`));