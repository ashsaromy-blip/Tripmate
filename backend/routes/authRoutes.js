const express = require('express');
const authRouter = express.Router();

const authController = require('../controllers/authControllers');
const authMiddleware = require('../middleware/authMiddleware');

authRouter.post('/register', authController.postRegister);
authRouter.post('/login', authController.postLogin);

authRouter.get('/profile', authMiddleware, (req, res) => {
  res.status(200).json({
    user: req.user
  });
});

module.exports = authRouter;