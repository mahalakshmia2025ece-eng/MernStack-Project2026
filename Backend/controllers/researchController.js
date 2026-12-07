
const ResearchProject = require('../models/ResearchProject');

exports.getProjects = async (req, res) => {
    try {
        const projects = await ResearchProject.find()
            .sort({ createdAt: -1 });

        const result = projects.map((project) => {
            const data = project.toObject();

            return {
                ...data,
                isOwner: project.user.toString() === req.user.id
            };
        });

        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createProject = async (req, res) => {
    try {
        const { title, description } = req.body;

        const project = await ResearchProject.create({
            title,
            description,
            status: 'In Progress',
            user: req.user.id
        });

        req.app.get('io').emit('research:changed', {
            action: 'created',
            projectId: project._id
        });

        res.status(201).json(project);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProject = async (req, res) => {
    try {
        const updates = {};

        if (req.body.title !== undefined) {
            updates.title = req.body.title;
        }

        if (req.body.description !== undefined) {
            updates.description = req.body.description;
        }

        if (req.body.status !== undefined) {
            updates.status = req.body.status;
        }

        const project = await ResearchProject.findOneAndUpdate(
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

        if (!project) {
            return res.status(404).json({
                message: 'Project not found or you are not authorized'
            });
        }

        req.app.get('io').emit('research:changed', {
            action: 'updated',
            projectId: project._id
        });

        res.status(200).json(project);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProject = async (req, res) => {
    try {
        const project = await ResearchProject.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                message: 'Project not found or you are not authorized'
            });
        }

        req.app.get('io').emit('research:changed', {
            action: 'deleted',
            projectId: project._id
        });

        res.status(200).json({
            message: 'Project deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
