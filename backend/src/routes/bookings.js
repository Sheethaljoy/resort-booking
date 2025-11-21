import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { createBooking, getAllBookings, deleteBooking } from '../db.js';

const router = Router();

router.post(
  '/',
  [
    body('fullName').trim().notEmpty().withMessage('Full name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('phone').trim().notEmpty().withMessage('Phone number is required'),
    body('checkInDate').isISO8601().withMessage('Valid check-in date is required'),
    body('checkOutDate').isISO8601().withMessage('Valid check-out date is required'),
    body('guests').isInt({ min: 1 }).withMessage('At least 1 guest is required'),
    body('roomType').trim().notEmpty().withMessage('Room type is required'),
    body('specialRequests').optional().trim(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { fullName, email, phone, checkInDate, checkOutDate, guests, roomType, specialRequests } = req.body;

    try {
      const booking = createBooking({
        fullName,
        email,
        phone,
        checkInDate,
        checkOutDate,
        guests,
        roomType,
        specialRequests
      });

      res.status(201).json({ success: true, booking });
    } catch (error) {
      console.error('Error creating booking:', error);
      res.status(500).json({ error: 'Failed to create booking' });
    }
  }
);

router.get('/', async (req, res) => {
  try {
    const bookings = getAllBookings();
    res.json({ success: true, bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = deleteBooking(id);
    
    if (deleted) {
      res.json({ success: true, message: 'Booking cancelled successfully' });
    } else {
      res.status(404).json({ error: 'Booking not found' });
    }
  } catch (error) {
    console.error('Error deleting booking:', error);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
});

export default router;
