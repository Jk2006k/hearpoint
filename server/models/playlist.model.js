const mongoose = require('mongoose');

const playlistSchema = new mongoose.Schema({
  title: { 
    type: String,
     required: true
  },
  description: String,
  author: {
     type: String,
     required: true
  },
  coverimg: {
     type: String,
      required: true
  },
  songs: [{ 
    type: mongoose.Schema.Types.ObjectId,
     ref: 'Song' 
  }]
}, { timestamps: true });

module.exports = mongoose.model('Playlist', playlistSchema);
