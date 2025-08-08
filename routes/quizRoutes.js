const express = require('express');
const router = express.Router();
const Quiz = require('../models/quizModel');

// GET /api/quizzes
router.get('/', async (req, res) => {
    try {
        const quizzes = await Quiz.find();
        res.status(200).json(quizzes);
    } catch (error) {
        res.status(500).json({ message: 'Server error while fetching quizzes.', error: error.message });
    }
});

// GET /api/quizzes/:id
router.get('/:id', async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found.' });
        }
        res.status(200).json(quiz);
    } catch (error) {
        res.status(500).json({ message: 'Server error while fetching quiz.', error: error.message });
    }
});

// POST /api/quizzes/create
router.post('/create', async (req, res) => {
    try {
        const { title, subject, grade, questions } = req.body;
        const newQuiz = new Quiz({ title, subject, grade, questions });
        const savedQuiz = await newQuiz.save();
        res.status(201).json({ message: 'Quiz created successfully.', quiz: savedQuiz });
    } catch (error) {
        res.status(500).json({ message: 'Server error while creating quiz.', error: error.message });
    }
});

module.exports = router;
