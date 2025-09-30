const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const notesController = require('../controllers/notesController');

router.post('/', protect, notesController.createNote);
router.get('/', protect, notesController.getNotes);
router.get('/shared/:token', notesController.getSharedNote);
router.get('/:id', protect, notesController.getNote);
router.put('/:id', protect, notesController.updateNote);
router.delete('/:id', protect, notesController.deleteNote);
router.post('/:id/share', protect, notesController.shareNote);

module.exports = router;
