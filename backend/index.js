const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const bookingRoutes = require("./routes/booking");
const contactRoutes = require("./routes/contact");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/book", bookingRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.send("TripWise Backend is Running ✅");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
