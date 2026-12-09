const mongoose = require('mongoose');

const itinerarySchema = new mongoose.Schema({
  activity: {
    type: String,
    required: true
  },

  date: {
    type: Date
  },

  time: {
    type: String
  },

  description: {
    type: String
  },

  trip: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip',
    required: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Itinerary', itinerarySchema);