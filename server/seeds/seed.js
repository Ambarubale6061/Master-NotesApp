require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Note = require('../models/Note');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/notes_app';

mongoose.connect(MONGO).then(async () => {
  console.log('Connected to DB for seeding');
  await User.deleteMany({});
  await Note.deleteMany({});

  const user = await User.create({ name: 'Test User', email: 'test@example.com', password: 'password123' });
  console.log('Created user:', user.email);

  const notes = [
    { title: 'Welcome', content: '<p>This is your first note. Edit or delete it.</p>', owner: user._id, tags: ['welcome','intro'] },
    { title: 'Shopping list', content: '<ul><li>Milk</li><li>Bread</li></ul>', owner: user._id, tags: ['personal'] }
  ];
  await Note.insertMany(notes);
  console.log('Seeded notes');

  process.exit(0);
}).catch(err => { console.error(err); process.exit(1); });
