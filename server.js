const express = require("express");
const app = express();
app.use(express.json());

let notes = [
    { id: 1, text: "This is my first note" }
];

// GET all notes
app.get("/notes", (req, res) => {
    res.json(notes);
});

// ADD a note
app.post("/notes", (req, res) => {
    const newNote = {
        id: notes.length + 1,
        text: req.body.text
    };
    notes.push(newNote);
    res.json(newNote);
});

// UPDATE a note
app.put("/notes/:id", (req, res) => {
    const note = notes.find(n => n.id == req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    note.text = req.body.text;
    res.json(note);
});

// DELETE a note
app.delete("/notes/:id", (req, res) => {
    notes = notes.filter(n => n.id != req.params.id);
    res.json({ message: "Note deleted" });
});

app.listen(3000, () => {
    console.log("Notes API running on port 3000");
});
