const Note = require('../models/Note');
const crypto = require('crypto');

exports.createNote = async (req, res, next) => {
  try {
    const { title, content, tags } = req.body;
    const tagsArr = Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : []);
    const note = await Note.create({ title, content, tags: tagsArr, owner: req.user._id });
    res.status(201).json({ note });
  } catch (err) { next(err); }
};

exports.getNotes = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, tag, q, archived } = req.query;
    const query = { owner: req.user._id };
    if (tag) query.tags = tag;
    if (archived === 'true') query.archived = true;
    if (q) query.$text = { $search: q };

    const notes = await Note.find(query)
      .sort({ pinned: -1, updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const count = await Note.countDocuments(query);
    res.json({ notes, total: count, page: Number(page) });
  } catch (err) { next(err); }
};

exports.getNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (!note.owner.equals(req.user._id) && !note.collaborators?.includes?.(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    res.json({ note });
  } catch (err) { next(err); }
};

exports.updateNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (!note.owner.equals(req.user._id) && !note.collaborators?.includes?.(req.user._id)) return res.status(403).json({ message: 'Forbidden' });

    note.versions.push({ title: note.title, content: note.content });

    const { title, content, tags, pinned, archived, color } = req.body;
    note.title = title ?? note.title;
    note.content = content ?? note.content;
    note.tags = tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t=>t.trim()).filter(Boolean)) : note.tags;
    note.pinned = pinned ?? note.pinned;
    note.archived = archived ?? note.archived;
    note.color = color ?? note.color;
    note.updatedAt = Date.now();

    await note.save();
    res.json({ note });
  } catch (err) { next(err); }
};

exports.deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (!note.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    await note.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

exports.shareNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Not found' });
    if (!note.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });

    note.sharedToken = crypto.randomBytes(16).toString('hex');
    await note.save();
    res.json({ shareUrl: `${process.env.CLIENT_URL}/share/${note.sharedToken}` });
  } catch (err) { next(err); }
};

exports.getSharedNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({ sharedToken: req.params.token });
    if (!note) return res.status(404).json({ message: 'Not found' });
    res.json({ note });
  } catch (err) { next(err); }
};
