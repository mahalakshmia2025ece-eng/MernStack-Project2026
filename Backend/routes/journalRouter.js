
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
    getJournals,
    createJournal,
    updateJournal,
    deleteJournal
} = require('../controllers/journalController');

router.get('/', authMiddleware, getJournals);
router.post('/', authMiddleware, createJournal);
router.put('/:id', authMiddleware, updateJournal);
router.delete('/:id', authMiddleware, deleteJournal);

module.exports = router;
