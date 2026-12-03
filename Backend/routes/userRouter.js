const express = require('express');

const {
    userLogin,
    userSignup,
    deleteAccountById
} = require('../controllers/userController');

const authMiddleware = require('../middleware/authMiddleware');

const userRouter = express.Router();

userRouter.post('/login', userLogin);
userRouter.post('/signup', userSignup);

userRouter.delete('/account/:id', deleteAccountById);
module.exports = userRouter;