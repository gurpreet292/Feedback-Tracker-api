const Feedback =require("../models/Feedback");
const { create } = require("../models/User");

const createFeedback = async (req, res) => {
    try {

        const feedback = await Feedback.create(req.body);
        res.status(201).json(feedback);
    } 
    catch (error) {
        res.status(500).json({
            message: error.message
        });

    }
};
const getFeedbacks = async (req, res) => {
    try {

        const feedbacks = await Feedback.find();

        res.status(200).json(feedbacks);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });

    }
};

const updateFeedback = async (req, res) => {
    try {

        const feedback = await Feedback.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(feedback);
    } 
    catch (error) {
        res.status(500).json({
            message: error.message
        });
        
    }
};

const deleteFeedback = async (req, res) => {
    try {
        
        await Feedback.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Feedback Deleted"
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    createFeedback,
    getFeedbacks,
    updateFeedback,
    deleteFeedback
};