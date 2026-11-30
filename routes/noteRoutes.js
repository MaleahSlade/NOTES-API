import { Router } from 'express';
import Note from '../models/Note.js';
import { authMiddleware } from '../utils/auth.js';

const router = Router();

router.use(authMiddleware);
// GET all notes
router.get('/', async (req, res) => {
try {
const notes = await Note.find({ user: req.user._id });
res.json(notes);
} catch (err) {
res.status(500).json({ message: err.message });
}
});

// GET one note
router.get('/:id', async (req, res) => {
try {
const note = await Note.findById(req.params.id);
if (!note) return res.status(404).json({ message: 'Note not found.' });
res.json(note);
} catch (err) {
res.status(500).json({ message: err.message });
}
});

// CREATE a note
router.post('/', async (req, res) => {
try {
const note = await Note.create({
title: req.body.title,
content: req.body.content,
user: req.user._id,
});
res.status(201).json(note);
} catch (err) {
res.status(400).json({ message: err.message });
}
});

// UPDATE a note
router.put('/:id', async (req, res) => {
try {
const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
if (!note) return res.status(404).json({ message: 'Note not found.' });
res.json(note);
} catch (err) {
res.status(500).json({ message: err.message });
}
});

// DELETE a note
router.delete('/:id', async (req, res) => {
try {
const note = await Note.findByIdAndDelete(req.params.id);
if (!note) return res.status(404).json({ message: 'Note not found.' });
res.json({ message: 'Note deleted.' });
} catch (err) {
res.status(500).json({ message: err.message });
}
});

export default router;