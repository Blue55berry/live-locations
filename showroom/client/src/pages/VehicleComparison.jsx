import React from 'react';
import { useComparison } from '../contexts/ComparisonContext';

const VehicleComparison = () => {
  const { selectedVehicles, clearComparison } = useComparison();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Vehicle Comparison</h1>
        {selectedVehicles.length > 0 && (
          <button
            onClick={clearComparison}
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            Clear Comparison
          </button>
        )}
      </div>
      {selectedVehicles.length === 2 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {selectedVehicles.map(vehicle => (
            <div key={vehicle._id} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-2">{vehicle.brand} {vehicle.model}</h2>
              <img src={vehicle.images?.[0] || '/images/placeholder-vehicle.jpg'} alt={`${vehicle.brand} ${vehicle.model}`} className="w-full h-48 object-cover rounded-md mb-4" />
              <div className="text-2xl font-bold text-blue-600 mb-4">₹{vehicle.price.toLocaleString()}</div>
              <div className="space-y-2">
                <div className="flex justify-between"><span className="font-semibold">Year:</span> {vehicle.year}</div>
                <div className="flex justify-between"><span className="font-semibold">Fuel Type:</span> {vehicle.specifications?.fuelType || (vehicle.type === 'car' ? 'Petrol' : 'Petrol')}</div>
                <div className="flex justify-between"><span className="font-semibold">Mileage:</span> {vehicle.specifications?.mileage || 'N/A'}</div>
                <div className="flex justify-between"><span className="font-semibold">Engine:</span> {vehicle.specifications?.engine || 'N/A'}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-gray-600">Select 2 vehicles to compare.</p>
        </div>
      )}
      {selectedVehicles.length === 2 && (
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4 text-center">Price Comparison</h2>
          <div className="flex justify-around items-center">
            <div className="text-center">
              <div className="text-lg font-semibold">{selectedVehicles[0].brand} {selectedVehicles[0].model}</div>
              <div className="text-2xl font-bold text-blue-600">₹{selectedVehicles[0].price.toLocaleString()}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold">VS</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold">{selectedVehicles[1].brand} {selectedVehicles[1].model}</div>
              <div className="text-2xl font-bold text-blue-600">₹{selectedVehicles[1].price.toLocaleString()}</div>
            </div>
          </div>
          <div className="text-center mt-6">
            <div className="text-lg font-semibold">Price Difference</div>
            <div className="text-3xl font-bold text-green-600">₹{Math.abs(selectedVehicles[0].price - selectedVehicles[1].price).toLocaleString()}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleComparison;
