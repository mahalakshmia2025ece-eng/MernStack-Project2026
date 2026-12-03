const ResearchProject = require('../models/ResearchProject');

exports.getProjects = async (req, res) => {
    try {
        const projects = await ResearchProject.find({
            user: req.user.id
        });

        res.status(200).json(projects);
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

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProject = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        const project = await ResearchProject.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            { title, description, status },
            { new: true, runValidators: true }
        );

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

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
                message: 'Project not found'
            });
        }

        res.status(200).json({
            message: 'Project deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};