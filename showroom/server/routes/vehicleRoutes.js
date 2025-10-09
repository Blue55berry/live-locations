const express = require('express');
const router = express.Router();
const { query } = require('express-validator');
const vehicleController = require('../controllers/vehicleController');
const auth = require('../middleware/auth');

// Get all vehicles
router.get('/', vehicleController.getAllVehicles);

// Search vehicles
router.get(
  '/search',
  [
    query('type').optional().isString(),
    query('brand').optional().isString(),
    query('model').optional().isString(),
    query('minPrice').optional().isNumeric(),
    query('maxPrice').optional().isNumeric(),
    query('lat').optional().isNumeric(),
    query('lng').optional().isNumeric(),
    query('distance').optional().isNumeric(),
    query('query').optional().isString(),
  ],
  vehicleController.searchVehicles
);

// Get unique brands for a vehicle type
router.get(
  '/brands',
  [query('type').optional().isString()],
  vehicleController.getBrands
);

// Get unique models for a brand
router.get(
  '/models',
  [query('type').optional().isString(), query('brand').optional().isString()],
  vehicleController.getModels
);

// Get vehicle by ID
router.get('/:id', vehicleController.getVehicleById);

// Create new vehicle (dealer only)
router.post('/', auth, vehicleController.createVehicle);

// Update vehicle (dealer only)
router.put('/:id', auth, vehicleController.updateVehicle);

// Delete vehicle (dealer only)
router.delete('/:id', auth, vehicleController.deleteVehicle);

module.exports = router;