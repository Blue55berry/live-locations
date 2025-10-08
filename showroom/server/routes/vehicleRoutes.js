const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');
const auth = require('../middleware/auth');

// Get all vehicles
router.get('/', vehicleController.getAllVehicles);

// Search vehicles
router.get('/search', vehicleController.searchVehicles);

// Get unique brands for a vehicle type
router.get('/brands', vehicleController.getBrands);

// Get unique models for a brand
router.get('/models', vehicleController.getModels);

// Get vehicle by ID
router.get('/:id', vehicleController.getVehicleById);

// Create new vehicle (dealer only)
router.post('/', auth, vehicleController.createVehicle);

// Update vehicle (dealer only)
router.put('/:id', auth, vehicleController.updateVehicle);

// Delete vehicle (dealer only)
router.delete('/:id', auth, vehicleController.deleteVehicle);

module.exports = router;