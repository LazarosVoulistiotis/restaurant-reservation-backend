const express = require("express");
const app = express();
const port = 3000;

const logger = require("./middleware/logger");
const userRoutes = require("./routes/users");

// middleware
app.use(logger);

// routes
app.use("/users", userRoutes);

// health/test route (προαιρετικό, αλλά χρήσιμο)
app.get("/", (req, res) => {
  res.send("Το backend τρέχει σωστά!");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});