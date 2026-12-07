
const express = require('express');
const aiRouter = express.Router();

const { askOpenRouter } = require('../controllers/aiController');
const limiter = require('../middleware/rateLimiter');

aiRouter.post('/openrouter', limiter, askOpenRouter);

module.exports = aiRouter;
