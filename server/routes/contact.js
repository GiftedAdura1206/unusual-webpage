const express = require('express');
const router = express.Router();

// In-memory storage for demo (use a database in production)
let contacts = [];

// Submit contact form
router.post('/contact', async (req, res) => {
  try {
    const { name, email, service, message, budget } = req.body;
    
    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    
    // Create contact entry
    const contact = {
      id: Date.now().toString(),
      name,
      email,
      service: service || 'Not specified',
      budget: budget || 'Not specified',
      message,
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    
    contacts.push(contact);
    
    // In a real application, you would:
    // 1. Save to database
    // 2. Send email notification
    // 3. Add to CRM system
    
    console.log('New contact submission:', contact);
    
    res.status(200).json({ 
      message: 'Contact form submitted successfully',
      id: contact.id
    });
    
  } catch (error) {
    console.error('Error processing contact form:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all contacts (for admin purposes)
router.get('/contacts', (req, res) => {
  try {
    res.status(200).json(contacts);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get specific contact
router.get('/contact/:id', (req, res) => {
  try {
    const contact = contacts.find(c => c.id === req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    res.status(200).json(contact);
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;