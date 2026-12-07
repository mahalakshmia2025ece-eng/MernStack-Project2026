
const Journal = require('../models/Journal');

exports.getJournals = async (req, res) => {
    try {
        const journals = await Journal.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(journals);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.createJournal = async (req, res) => {
    try {
        const { title, content, category } = req.body;

        const journal = await Journal.create({
            title,
            content,
            category,
            status: 'In Progress',
            user: req.user.id
        });

        const io = req.app.get('io');
        const room = `user:${String(req.user.id)}`;

        io.to(room).emit('journal:changed', {
            action: 'created'
        });

        console.log('Journal Created - Event Sent To:', room);

        res.status(201).json(journal);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.updateJournal = async (req, res) => {
    try {
        const { title, content, category, status } = req.body;

        const updates = {};

        if (title !== undefined) updates.title = title;
        if (content !== undefined) updates.content = content;
        if (category !== undefined) updates.category = category;
        if (status !== undefined) updates.status = status;

        const journal = await Journal.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!journal) {
            return res.status(404).json({
                message: 'Journal not found'
            });
        }

        const io = req.app.get('io');
        const room = `user:${String(req.user.id)}`;

        io.to(room).emit('journal:changed', {
            action: 'updated'
        });

        console.log('Journal Updated - Event Sent To:', room);

        res.status(200).json(journal);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteJournal = async (req, res) => {
    try {
        const journal = await Journal.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!journal) {
            return res.status(404).json({
                message: 'Journal not found'
            });
        }

        const io = req.app.get('io');
        const room = `user:${String(req.user.id)}`;

        io.to(room).emit('journal:changed', {
            action: 'deleted'
        });

        console.log('Journal Deleted - Event Sent To:', room);

        res.status(200).json({
            message: 'Journal deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
