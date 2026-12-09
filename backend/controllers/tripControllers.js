
const Trip = require('../models/Trip');

const postCreateTrip = async (req, res) => {
  try {
    const {
      title,
      destination,
      startDate,
      endDate,
      budget,
      description,
      tripImage
    } = req.body;

    if (!title || !destination || !startDate || !endDate) {
      return res.status(400).json({
        message: 'Please fill all required fields'
      });
    }

    const trip = await Trip.create({
      title,
      destination,
      startDate,
      endDate,
      budget,
      description,
      tripImage,
      user: req.user.id
    });

    res.status(201).json({
      message: 'Trip created successfully',
      trip
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: 'Failed to create trip'
    });
  }
};


const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json(trips);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to get trips'
    });
  }
};


const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    res.status(200).json(trip);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to get trip'
    });
  }
};


const updateTrip = async (req, res) => {
  try {
    const {
      title,
      destination,
      startDate,
      endDate,
      budget,
      description,
      tripImage
    } = req.body;

    const trip = await Trip.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      {
        title,
        destination,
        startDate,
        endDate,
        budget,
        description,
        tripImage
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!trip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    res.status(200).json({
      message: 'Trip updated successfully',
      trip
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: 'Failed to update trip'
    });
  }
};


const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    res.status(200).json({
      message: 'Trip deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete trip'
    });
  }
};


module.exports = {
  postCreateTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteTrip
};
