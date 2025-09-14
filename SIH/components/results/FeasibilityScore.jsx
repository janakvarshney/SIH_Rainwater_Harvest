import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Droplets } from "lucide-react";
import { ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis, Cell } from 'recharts';
import { motion } from 'framer-motion';

const scoreConfig = {
  high: {
    value: 90,
    color: "#22c55e",
    textColor: "text-green-800",
    bgColor: "bg-green-50",
    gradient: "from-green-500 to-emerald-500",
    title: "Excellent Potential"
  },
  medium: {
    value: 60,
    color: "#f59e0b",
    textColor: "text-yellow-800",
    bgColor: "bg-yellow-50",
    gradient: "from-amber-500 to-orange-500",
    title: "Good Potential"
  },
  low: {
    value: 25,
    color: "#ef4444",
    textColor: "text-red-800",
    bgColor: "bg-red-50",
    gradient: "from-red-500 to-rose-500",
    title: "Limited Potential"
  }
};

export default function FeasibilityScore({ score, waterYield, details }) {
  const config = scoreConfig[score];
  const data = [{ name: 'score', value: 100 }];

  return (
    <div className={`relative rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 overflow-hidden bg-gradient-to-r ${config.gradient}`}>
       <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full"></div>
       <div className="absolute -top-1/4 -left-1/4 w-80 h-80 bg-white/10 rounded-full"></div>
      
      <div className="relative w-48 h-48 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="80%"
              outerRadius="100%"
              data={data}
              startAngle={90}
              endAngle={450}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar background={{ fill: 'rgba(255,255,255,0.2)' }} dataKey="value" cornerRadius={10}>
                 <Cell fill="#ffffff" />
              </RadialBar>
            </RadialBarChart>
          </ResponsiveContainer>
           <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.5 }}
           >
            <span className="text-5xl font-bold text-white tracking-tighter">{config.value}</span>
            <span className="text-sm font-medium text-white/80">Score</span>
          </motion.div>
        </div>
      
      <div className="text-white text-center md:text-left">
        <Badge variant="outline" className="bg-white/20 text-white border-white/30 mb-2">{score.toUpperCase()} FEASIBILITY</Badge>
        <h2 className="text-3xl font-bold mb-2">{config.title}</h2>
        <p className="text-white/80 text-sm mb-4 max-w-md">{details}</p>
        <div className="inline-flex items-center gap-3 p-3 bg-white/20 rounded-lg">
            <Droplets className="w-5 h-5 text-white" />
            <span className="font-medium text-sm">Estimated Annual Yield:</span>
            <span className="font-bold text-lg">
              {waterYield.toLocaleString()} L
            </span>
        </div>
      </div>
    </div>
  );
}