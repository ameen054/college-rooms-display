const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use("/", express.static(path.join(__dirname, "..", "web")));

app.use("/api/display", require("./routes/display"));
app.use("/api/admin", require("./routes/admin"));

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});