import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Wrench, Package, Users } from "lucide-react";

export default function CostBreakdown({ totalCost, breakdown }) {
  const categories = [
    {
      name: 'Materials',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      amount: breakdown.materials || 0
    },
    {
      name: 'Labor', 
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      amount: breakdown.labor || 0
    },
    {
      name: 'Equipment',
      icon: Wrench,
      color: 'text-orange-600', 
      bgColor: 'bg-orange-50',
      amount: breakdown.equipment || 0
    }
  ];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-green-500" />
          Cost Breakdown
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">
            ${totalCost.toLocaleString()}
          </div>
          <p className="text-sm text-gray-500">Total Estimated Cost</p>
        </div>
        
        <div className="space-y-3">
          {categories.map((category, index) => {
            const CategoryIcon = category.icon;
            const percentage = ((category.amount / totalCost) * 100).toFixed(0);
            
            return (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded ${category.bgColor}`}>
                      <CategoryIcon className={`w-3 h-3 ${category.color}`} />
                    </div>
                    <span className="text-sm font-medium">{category.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">
                      ${category.amount.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">{percentage}%</div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full ${category.color.replace('text-', 'bg-')}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="pt-3 border-t">
          <p className="text-xs text-gray-500">
            * Costs may vary based on local rates and specific requirements
          </p>
        </div>
      </CardContent>
    </Card>
  );
}