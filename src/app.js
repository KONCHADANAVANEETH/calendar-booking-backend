const express = require("express");

const app = express();

const userRoutes = require("./modules/user/routes/user.routes");
const meetingRoutes = require("./modules/meeting/routes/meeting.routes");

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "Server is running" });
});

app.use("/users", userRoutes);
app.use("/meetings", meetingRoutes);

module.exports = app;
