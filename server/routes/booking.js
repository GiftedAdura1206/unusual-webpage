const express = require('express');
const router = express.Router();

// In-memory storage for demo (use a database in production)
let bookings = [];

// Create new booking
router.post('/booking', async (req, res) => {
  try {
    const { 
      name, 
      email, 
      phone, 
      service, 
      date, 
      time, 
      duration, 
      notes,
      budget
    } = req.body;
    
    // Validate required fields
    if (!name || !email || !service || !date || !time) {
      return res.status(400).json({ 
        error: 'Name, email, service, date, and time are required' 
      });
    }
    
    // Create booking entry
    const booking = {
      id: Date.now().toString(),
      name,
      email,
      phone: phone || '',
      service,
      date,
      time,
      duration: duration || '2 hours',
      notes: notes || '',
      budget: budget || 'Not specified',
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    
    bookings.push(booking);
    
    // In a real application, you would:
    // 1. Save to database
    // 2. Send confirmation emails
    // 3. Check availability
    // 4. Integrate with calendar system
    
    console.log('New booking:', booking);
    
    res.status(200).json({ 
      message: 'Booking request submitted successfully',
      booking: booking
    });
    
  } catch (error) {
    console.error('Error processing booking:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all bookings
router.get('/bookings', (req, res) => {
  try {
    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get specific booking
router.get('/booking/:id', (req, res) => {
  try {
    const booking = bookings.find(b => b.id === req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.status(200).json(booking);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update booking status
router.put('/booking/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const bookingIndex = bookings.findIndex(b => b.id === req.params.id);
    
    if (bookingIndex === -1) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    bookings[bookingIndex].status = status;
    bookings[bookingIndex].updatedAt = new Date().toISOString();
    
    res.status(200).json({ 
      message: 'Booking status updated successfully',
      booking: bookings[bookingIndex]
    });
    
  } catch (error) {
    console.error('Error updating booking status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;