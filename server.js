const mongoose = require("mongoose");
const app = require("./app");

const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI;

if (mongoUri) {
  mongoose
    .connect(mongoUri)
    .then(() => console.log("MongoDB connected"))
    .catch((error) => console.error("MongoDB connection failed:", error.message));
}

app.listen(port, "0.0.0.0", () => {
  console.log(`Listening on ${port}`);
});
