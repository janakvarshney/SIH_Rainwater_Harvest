import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Home, Users, Maximize, Building2 } from "lucide-react";

export default function AssessmentForm({ formData, onFormChange }) {
  const handleInputChange = (field, value) => {
    onFormChange({
      ...formData,
      [field]: parseFloat(value) || 0
    });
  };
  
  const handleSliderChange = (value) => {
     onFormChange({
      ...formData,
      dwellers_count: value[0]
    });
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-700">
            <Building2 className="w-5 h-5 text-blue-500" />
            Property Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="roof_area">Roof Area (m²)</Label>
            <div className="relative">
              <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="roof_area"
                type="number"
                placeholder="e.g., 150"
                value={formData.roof_area || ''}
                onChange={(e) => handleInputChange('roof_area', e.target.value)}
                className="pl-10"
              />
            </div>
            <p className="text-xs text-gray-500">
              Enter the total catchment area of your roof.
            </p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="open_space">Available Open Space (m²)</Label>
            <div className="relative">
              <Maximize className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="open_space"
                type="number"
                placeholder="e.g., 50"
                value={formData.open_space || ''}
                onChange={(e) => handleInputChange('open_space', e.target.value)}
                className="pl-10"
              />
            </div>
            <p className="text-xs text-gray-500">
              Ground space available for water storage structures.
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-700">
            <Users className="w-5 h-5 text-green-500" />
            Household Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="dwellers_count">Number of Residents</Label>
              <span className="px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
                {formData.dwellers_count || 1}
              </span>
            </div>
            <Slider
              id="dwellers_count"
              min={1}
              max={20}
              step={1}
              value={[formData.dwellers_count || 1]}
              onValueChange={handleSliderChange}
            />
            <p className="text-xs text-gray-500">
              Total number of people living in the household.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}