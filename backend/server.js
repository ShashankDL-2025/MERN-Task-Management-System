const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(
    "mongodb+srv://dlshashank0_db_user:JAR7w9ajZWAwXxDA@cluster0.u7f6bkn.mongodb.net/?appName=Cluster0"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Task Schema
const Task = mongoose.model("Task", {
  title: String
});

// Routes
app.get("/", (req, res) => {
  res.send("Server Running");
});

app.post("/add", async (req, res) => {
  const task = new Task({ title: req.body.title });
  await task.save();
  res.send(task);
});

app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.send(tasks);
});

app.delete("/delete/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server started on port " + PORT);
});
