const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Task = require("./models/Task");

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("API is working");
});

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/taskdb")
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));

// Create task
app.post("/api/tasks", async (req, res) => {
    const task = new Task({
        title: req.body.title,
        completed: false
    });

    await task.save();
    res.json(task);
});

// Get all tasks
app.get("/api/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Delete task
app.delete("/api/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
});
app.put("/api/tasks/:id", async (req, res) => {
    const { title, completed } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
        req.params.id,
        {
            ...(title !== undefined && { title }),
            ...(completed !== undefined && { completed })
        },
        { new: true }
    );

    res.json(updatedTask);
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});