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

// GET one note (owner only)
router.get('/:id', async (req, res) => {
try {
const note = await Note.findById(req.params.id);
if (!note) return res.status(404).json({ message: 'Note not found.' });
if (note.user.toString() !== req.user._id.toString()) {
return res.status(403).json({ message: 'User is not authorized to view this note.' });
}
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


// UPDATE a note (owner only)
router.put('/:id', async (req, res) => {
try {
const note = await Note.findById(req.params.id);
if (!note) return res.status(404).json({ message: 'Note not found.' });
if (note.user.toString() !== req.user._id.toString()) {
return res.status(403).json({ message: 'User is not authorized to update this note.' });
}
if (req.body.title !== undefined) note.title = req.body.title;
if (req.body.content !== undefined) note.content = req.body.content;
await note.save();
res.json(note);
} catch (err) {
res.status(500).json({ message: err.message });
}
});

// DELETE a note (owner only)
router.delete('/:id', async (req, res) => {
try {
const note = await Note.findById(req.params.id);
if (!note) return res.status(404).json({ message: 'Note not found.' });
if (note.user.toString() !== req.user._id.toString()) {
return res.status(403).json({ message: 'User is not authorized to delete this note.' });
}
await note.deleteOne();
res.json({ message: 'Note deleted.' });
} catch (err) {
res.status(500).json({ message: err.message });
}
});

export default router;