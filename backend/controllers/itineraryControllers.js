const Itinerary = require('../models/Itinerary');
const Trip = require('../models/Trip');

const addActivity = async (req, res) => {
  try {
    const { activity, date, time, description } = req.body;

    if (!activity) {
      return res.status(400).json({
        message: 'Activity name is required'
      });
    }

    const trip = await Trip.findOne({
      _id: req.params.tripId,
      user: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    const newActivity = await Itinerary.create({
      activity,
      date,
      time,
      description,
      trip: trip._id,
      user: req.user.id
    });

    res.status(201).json({
      message: 'Activity added successfully',
      activity: newActivity
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: 'Failed to add activity'
    });
  }
};


const getActivities = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.tripId,
      user: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    const activities = await Itinerary.find({
      trip: trip._id,
      user: req.user.id
    });

    res.status(200).json(activities);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to get activities'
    });
  }
};


const updateActivity = async (req, res) => {
  try {
    const { activity, date, time, description } = req.body;

    const updatedActivity = await Itinerary.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      {
        activity,
        date,
        time,
        description
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedActivity) {
      return res.status(404).json({
        message: 'Activity not found'
      });
    }

    res.status(200).json({
      message: 'Activity updated successfully',
      activity: updatedActivity
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update activity'
    });
  }
};


const deleteActivity = async (req, res) => {
  try {
    const activity = await Itinerary.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!activity) {
      return res.status(404).json({
        message: 'Activity not found'
      });
    }

    res.status(200).json({
      message: 'Activity deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete activity'
    });
  }
};


module.exports = {
  addActivity,
  getActivities,
  updateActivity,
  deleteActivity
};