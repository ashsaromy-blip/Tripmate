const express = require('express');
const itineraryRouter = express.Router();

const itineraryController = require('../controllers/itineraryControllers');
const authMiddleware = require('../middleware/authMiddleware');

itineraryRouter.post(
  '/trips/:tripId/itinerary',
  authMiddleware,
  itineraryController.addActivity
);

itineraryRouter.get(
  '/trips/:tripId/itinerary',
  authMiddleware,
  itineraryController.getActivities
);

itineraryRouter.put(
  '/itinerary/:id',
  authMiddleware,
  itineraryController.updateActivity
);

itineraryRouter.delete(
  '/itinerary/:id',
  authMiddleware,
  itineraryController.deleteActivity
);

module.exports = itineraryRouter;