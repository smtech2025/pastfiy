const express = require('express');
const router = express.Router();
const Paper = require('../models/paperModel');
const { upload } = require('../middleware/uploadMiddleware');

// --- Route to upload a new paper ---
// POST /api/papers/upload
router.post('/upload', upload.single('paperFile'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file was uploaded.' });
        }
        const newPaper = new Paper({
            title: req.body.title,
            grade: req.body.grade,
            subject: req.body.subject,
            fileUrl: req.file.path,
            status: 'pending'
        });
        const savedPaper = await newPaper.save();
        res.status(201).json({ message: 'File uploaded successfully and is pending review.', paper: savedPaper });
    } catch (error) {
        res.status(500).json({ message: 'Server error during file upload.', error: error.message });
    }
});

// --- Route to get all APPROVED papers with optional filters ---
// GET /api/papers
router.get('/', async (req, res) => {
    try {
        const { search, grade, subject } = req.query;
        
        // Base query always filters for approved papers
        let query = { status: 'approved' };

        // If a search term is provided, add a case-insensitive regex search on the title
        if (search) {
            // Using trim() to remove any accidental whitespace from user input
            query.title = { $regex: search.trim(), $options: 'i' };
        }

        // If a grade is provided and is not an empty string, add it to the query
        if (grade) {
            query.grade = grade;
        }

        // If a subject is provided and is not an empty string, add it to the query
        if (subject) {
            query.subject = subject;
        }

        const papers = await Paper.find(query);
        res.status(200).json(papers);

    } catch (error) { // CORRECTED: Added opening curly brace for the catch block
        res.status(500).json({ message: 'Server error while fetching papers.', error: error.message });
    }
});

// --- ADMIN Route: Get all PENDING papers ---
// GET /api/papers/pending
router.get('/pending', async (req, res) => {
    try {
        const pendingPapers = await Paper.find({ status: 'pending' });
        res.status(200).json(pendingPapers);
    } catch (error) {
        res.status(500).json({ message: 'Server error while fetching pending papers.', error: error.message });
    }
});

// --- ADMIN Route: Update a paper's status (approve/reject) ---
// PATCH /api/papers/update-status/:id
router.patch('/update-status/:id', async (req, res) => {
    try {
        const { status } = req.body;
        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status provided.' });
        }
        const updatedPaper = await Paper.findByIdAndUpdate(
            req.params.id,
            { status: status },
            { new: true } // Returns the updated document
        );
        if (!updatedPaper) {
            return res.status(404).json({ message: 'Paper not found.' });
        }
        res.status(200).json({ message: `Paper status updated to ${status}.`, paper: updatedPaper });
    } catch (error) {
        res.status(500).json({ message: 'Server error while updating status.', error: error.message });
    }
});

module.exports = router;
