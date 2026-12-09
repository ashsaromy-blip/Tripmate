const express = require('express');
const favouriteRouter = express.Router();

const favouriteController = require('../controllers/favouriteControllers');
const authMiddleware = require('../middleware/authMiddleware');

favouriteRouter.post('/', authMiddleware, favouriteController.addFavourite);

favouriteRouter.get('/', authMiddleware, favouriteController.getFavourites);

favouriteRouter.delete('/:id', authMiddleware, favouriteController.deleteFavourite);

module.exports = favouriteRouter;