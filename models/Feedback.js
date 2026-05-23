const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true 
    },

    message: {
        type: String,
        required: true 
    },

    rating: {
        type: Number,
        required: true 
    },

    category: {
        type: String
    }
});

module.exports = mongoose.model("Feedback", feedbackSchema);