const mongoose = require('mongoose');

const VersionSchema = new mongoose.Schema({
  title: String,
  content: String,
  updatedAt: { type: Date, default: Date.now }
});

const NoteSchema = new mongoose.Schema({
  title: { type: String, default: '' },
  content: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: String }],
  pinned: { type: Boolean, default: false },
  archived: { type: Boolean, default: false },
  color: { type: String, default: '#fff' },
  attachments: [{ filename: String, url: String }],
  versions: [VersionSchema],
  sharedToken: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

NoteSchema.index({ title: 'text', content: 'text', tags: 'text' });

module.exports = mongoose.model('Note', NoteSchema);
