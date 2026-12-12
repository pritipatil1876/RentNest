import express from 'express';
import Enquiry from '../models/Enquiry.js';

const router = express.Router();

// Submit a new enquiry
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message, property } = req.body;

    if (!name || !email || !message || !property) {
      return res.status(400).json({
        message: 'Name, email, message and property are required.'
      });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      message,
      property
    });

    res.status(201).json({
      message: 'Enquiry submitted successfully!',
      enquiry
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

export default router;
