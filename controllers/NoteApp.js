const Note = require("../models/Note");
const User = require("../models/Usermodel");

const createNote = async (req, res) => {
    try {
        const note = await Note.create({
            ...req.body,
            user: req.user.id,
        });

        res.status(201).json(note);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getNote = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id });

        res.status(200).json(notes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getSingleNote = async (req, res) => {
    try {
        const { id } = req.params;

        const note = await Note.findOne({
            _id: id,
            user: req.user.id,
        });

        if (!note) {
            return res.status(404).json({ message: "No note found" });
        }

        res.status(200).json(note);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateNote = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedNote = await Note.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id,
            },
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedNote) {
            return res.status(404).json({ message: "No note found to update" });
        }

        res.status(200).json(updatedNote);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedNote = await Note.findOneAndDelete({
            _id: id,
            user: req.user.id,
        });

        if (!deletedNote) {
            return res.status(404).json({ message: "No note found to delete" });
        }

        res.status(200).json({
            message: "Note deleted successfully",
            deletedNote,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    createNote,
    getNote,
    getSingleNote,
    updateNote,
    deleteNote,
};