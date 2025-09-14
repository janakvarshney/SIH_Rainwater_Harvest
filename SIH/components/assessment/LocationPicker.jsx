import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Search } from "lucide-react";
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      onLocationSelect({ lat, lng });
    },
  });
  return null;
}

export default function LocationPicker({ location, onLocationChange, locationName, onLocationNameChange }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleLocationSelect = ({ lat, lng }) => {
    onLocationChange({ lat, lng });
    
    // Simple reverse geocoding simulation
    const locations = [
      { lat: 28.6139, lng: 77.2090, name: "New Delhi, India" },
      { lat: 19.0760, lng: 72.8777, name: "Mumbai, India" },
      { lat: 13.0827, lng: 80.2707, name: "Chennai, India" },
      { lat: 22.5726, lng: 88.3639, name: "Kolkata, India" },
      { lat: 12.9716, lng: 77.5946, name: "Bangalore, India" },
    ];
    
    // Find closest location
    const closest = locations.reduce((prev, curr) => {
      const prevDist = Math.abs(prev.lat - lat) + Math.abs(prev.lng - lng);
      const currDist = Math.abs(curr.lat - lat) + Math.abs(curr.lng - lng);
      return currDist < prevDist ? curr : prev;
    });
    
    onLocationNameChange(closest.name);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    
    // Mock search results
    const mockLocations = {
      'delhi': { lat: 28.6139, lng: 77.2090, name: "New Delhi, India" },
      'mumbai': { lat: 19.0760, lng: 72.8777, name: "Mumbai, India" },
      'chennai': { lat: 13.0827, lng: 80.2707, name: "Chennai, India" },
      'kolkata': { lat: 22.5726, lng: 88.3639, name: "Kolkata, India" },
      'bangalore': { lat: 12.9716, lng: 77.5946, name: "Bangalore, India" },
    };
    
    setTimeout(() => {
      const key = Object.keys(mockLocations).find(k => 
        searchQuery.toLowerCase().includes(k)
      );
      
      if (key) {
        const loc = mockLocations[key];
        handleLocationSelect(loc);
      }
      
      setIsSearching(false);
    }, 1000);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-blue-500" />
          Select Location
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search Location</Label>
          <div className="flex gap-2">
            <Input
              id="search"
              placeholder="Enter city name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              {isSearching ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>
        
        {locationName && (
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">Selected: {locationName}</p>
          </div>
        )}
        
        <div className="h-64 rounded-lg overflow-hidden border">
          <MapContainer
            center={location ? [location.lat, location.lng] : [20.5937, 78.9629]}
            zoom={location ? 12 : 5}
            className="h-full w-full"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <MapClickHandler onLocationSelect={handleLocationSelect} />
            {location && (
              <Marker position={[location.lat, location.lng]} />
            )}
          </MapContainer>
        </div>
        
        <p className="text-xs text-gray-500">
          Click on the map or search to select your location
        </p>
      </CardContent>
    </Card>
  );
}