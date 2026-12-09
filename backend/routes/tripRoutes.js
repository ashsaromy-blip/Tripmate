const express = require('express');
const tripRouter = express.Router();

const tripController = require('../controllers/tripControllers');
const authMiddleware = require('../middleware/authMiddleware');

tripRouter.post('/', authMiddleware, tripController.postCreateTrip);

tripRouter.get('/', authMiddleware, tripController.getTrips);

tripRouter.get('/:id', authMiddleware, tripController.getTripById);

tripRouter.put('/:id', authMiddleware, tripController.updateTrip);

tripRouter.delete('/:id', authMiddleware, tripController.deleteTrip);

module.exports = tripRouter;