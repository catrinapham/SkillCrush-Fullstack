const express = require('express');
const router = express.Router();

// Import controllers
const controllers = require('../controllers');

// Basic route for testing
router.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to SkillCrush API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      api: '/api'
    }
  });
});

// Health endpoint
router.get('/health', (req, res) => {
  res.json({ 
    message: 'Server is running',
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Example route structure - you can expand this
router.get('/test', (req, res) => {
  res.json({ 
    message: 'API is working correctly',
    timestamp: new Date().toISOString()
  });
});

// You can add more routes here as needed
// router.use('/users', controllers.users);
// router.use('/posts', controllers.posts);

module.exports = router; 