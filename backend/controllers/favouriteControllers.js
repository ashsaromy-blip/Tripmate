const Favourite = require('../models/Favourite');

const addFavourite = async (req, res) => {
  try {
    const { destination, image } = req.body;

    if (!destination) {
      return res.status(400).json({
        message: 'Destination is required'
      });
    }

    const existingFavourite = await Favourite.findOne({
      destination,
      user: req.user.id
    });

    if (existingFavourite) {
      return res.status(409).json({
        message: 'Already added to favourites'
      });
    }

    const favourite = await Favourite.create({
      destination,
      image,
      user: req.user.id
    });

    res.status(201).json({
      message: 'Added to favourites',
      favourite
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to add favourite'
    });
  }
};


const getFavourites = async (req, res) => {
  try {
    const favourites = await Favourite.find({
      user: req.user.id
    });

    res.status(200).json(favourites);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to get favourites'
    });
  }
};


const deleteFavourite = async (req, res) => {
  try {
    const favourite = await Favourite.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!favourite) {
      return res.status(404).json({
        message: 'Favourite not found'
      });
    }

    res.status(200).json({
      message: 'Favourite removed successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to remove favourite'
    });
  }
};


module.exports = {
  addFavourite,
  getFavourites,
  deleteFavourite
};