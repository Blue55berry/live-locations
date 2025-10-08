const express = require('express');
const router = express.Router();
const showroomController = require('../controllers/showroomController');
const auth = require('../middleware/auth');

// Get all showrooms
router.get('/', showroomController.getAllShowrooms);

// Get showroom by ID
router.get('/:id', showroomController.getShowroomById);

// Get nearby showrooms
router.get('/nearby', showroomController.getNearbyShowrooms);

// Create new showroom (dealer only)
router.post('/', auth, showroomController.createShowroom);

// Update showroom (dealer only)
router.put('/:id', auth, showroomController.updateShowroom);

// Delete showroom (dealer only)
router.delete('/:id', auth, showroomController.deleteShowroom);

module.exports = router;
