
import express from 'express';
import Property from '../models/Property.js';

const router = express.Router();

// Get all properties with search and filters
router.get('/', async (req, res) => {
  try {
    const { search, location, maxRent, bedrooms, sort } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    if (maxRent) {
      filter.rent = { $lte: Number(maxRent) };
    }

    if (bedrooms) {
      filter.bedrooms = Number(bedrooms);
    }

    let query = Property.find(filter);

    if (sort === 'low') {
      query = query.sort({ rent: 1 });
    } else if (sort === 'high') {
      query = query.sort({ rent: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const properties = await query;
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch properties' });
  }
});

// Get property by ID
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);
  } catch (error) {
    res.status(400).json({ message: 'Invalid property ID' });
  }
});

// Add a new property
router.post('/', async (req, res) => {
  try {
    const property = await Property.create(req.body);
    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
    
