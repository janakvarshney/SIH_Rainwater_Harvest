import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Ruler, DollarSign, Hammer } from "lucide-react";

export default function StructureRecommendation({ structure, dimensions, cost, description }) {
  const structureTypes = {
    'Underground Tank': {
      icon: Building,
      color: 'bg-blue-500',
      description: 'Durable underground concrete storage',
      benefits: ['Space efficient', 'Long lasting', 'Cool temperature']
    },
    'Surface Tank': {
      icon: Building,
      color: 'bg-green-500',
      description: 'Above-ground plastic/concrete tank',
      benefits: ['Easy maintenance', 'Cost effective', 'Quick installation']
    },
    'Infiltration Pit': {
      icon: Building,
      color: 'bg-orange-500',
      description: 'Ground recharge system',
      benefits: ['Groundwater recharge', 'Low maintenance', 'Eco-friendly']
    },
    'Combined System': {
      icon: Building,
      color: 'bg-purple-500',
      description: 'Storage + infiltration setup',
      benefits: ['Maximum utilization', 'Flexible usage', 'High efficiency']
    }
  };

  const config = structureTypes[structure] || structureTypes['Surface Tank'];
  const StructureIcon = config.icon;

  return (
    <Card className="h-full">
      <CardHeader>
        <div className={`w-12 h-12 ${config.color} rounded-lg flex items-center justify-center mb-3`}>
          <StructureIcon className="w-6 h-6 text-white" />
        </div>
        <CardTitle className="text-lg">Recommended Structure</CardTitle>
        <Badge variant="outline" className="w-fit">
          {structure}
        </Badge>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">{description}</p>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Ruler className="w-4 h-4" />
              Dimensions
            </span>
            <span className="text-sm font-semibold">{dimensions}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Est. Cost
            </span>
            <span className="text-sm font-semibold text-green-600">
              ${cost.toLocaleString()}
            </span>
          </div>
        </div>
        
        <div className="pt-3 border-t">
          <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Hammer className="w-4 h-4" />
            Key Benefits
          </h4>
          <ul className="space-y-1">
            {config.benefits.map((benefit, index) => (
              <li key={index} className="text-xs text-gray-600 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}