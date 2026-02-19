const express = require("express");
const mongoose = require('mongoose');
const { Cat } = require("./schema");

const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
    const cats = await Cat.find({});
    res.json(cats);
});

app.post("/", async (req, res) => {
    const { name, age } = req.body;
    const cat = await Cat.create({
        name,
        age,
    });
    res.json(cat);
});

app.delete("/:id", async (req, res) => {
    const { id } = req.params;
    await Cat.deleteOne({
        _id: id
    });
    res.json({ deleted: true });
});

main().catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/cat');
    console.log("Connected to database");

    app.listen(3000, () => {
        console.log("Server started on port 3000");
    });
}