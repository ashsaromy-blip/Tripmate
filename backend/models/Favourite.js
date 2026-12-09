     const mongoose = require('mongoose');

const favouriteSchema = new mongoose.Schema({
  destination: {
    type: String,
    required: true
  },

  image: {
    type: String
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Favourite', favouriteSchema);