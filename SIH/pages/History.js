import React, { useState, useEffect } from "react";
import { Assessment } from "@/entities/Assessment";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { History, MapPin, Home, Users, Calendar, Trash2, Eye, Droplets, DollarSign, Building, Maximize } from "lucide-react";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from 'framer-motion';

export default function HistoryPage() {
  const [assessments, setAssessments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAssessments();
  }, []);

  const loadAssessments = async () => {
    try {
      const data = await Assessment.list("-created_date");
      setAssessments(data);
    } catch (error) {
      console.error("Error loading assessments:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this assessment?")) return;
    
    try {
      await Assessment.delete(id);
      setAssessments(prev => prev.filter(a => a.id !== id));
    } catch (error) {
      console.error("Error deleting assessment:", error);
    }
  };

  const getFeasibilityConfig = (score) => {
    const configs = {
      high: { color: "border-green-400", bg: "bg-green-50", text: "text-green-800" },
      medium: { color: "border-yellow-400", bg: "bg-yellow-50", text: "text-yellow-800" },
      low: { color: "border-red-400", bg: "bg-red-50", text: "text-red-800" }
    };
    return configs[score] || configs.medium;
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-28 bg-white/80 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center shadow-lg border border-gray-200">
                <History className="w-7 h-7 text-blue-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Assessment History</h1>
              <p className="text-gray-500 mt-1">Review your previous rainwater harvesting reports.</p>
            </div>
          </div>
          
          <Link to={createPageUrl("Assessment")}>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 transform hover:scale-105 transition-transform">
              New Assessment
            </Button>
          </Link>
        </div>

        {assessments.length === 0 ? (
          <div className="text-center py-20 bg-white/60 backdrop-blur-xl rounded-lg shadow-lg border border-white/50">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <History className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No History Found</h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              You haven't saved any assessments yet. Create one to see your history here.
            </p>
            <Link to={createPageUrl("Assessment")}>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-lg">
                Create First Assessment
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {assessments.map((assessment, index) => {
              const feasibility = getFeasibilityConfig(assessment.feasibility_score);
              return (
              <motion.div
                key={assessment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white/70 backdrop-blur-xl border-l-4 ${feasibility.color} rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300`}
              >
                <div className="p-4 flex flex-col md:flex-row items-start md:items-center gap-4">
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-gray-400" />
                                {assessment.location_name}
                            </h3>
                            <Badge className={`${feasibility.bg} ${feasibility.text} border-none`}>
                                {assessment.feasibility_score?.toUpperCase()}
                            </Badge>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 ml-7">
                            {format(new Date(assessment.created_date), "EEEE, MMM d, yyyy")}
                        </p>
                    </div>

                    <div className="w-full md:w-auto grid grid-cols-2 sm:grid-cols-4 md:flex gap-4 items-center">
                        <InfoItem icon={Droplets} label="Yield" value={`${assessment.water_yield?.toLocaleString()} L`} />
                        <InfoItem icon={DollarSign} label="Cost" value={`$${assessment.estimated_cost?.toLocaleString()}`} />
                        <InfoItem icon={Building} label="Structure" value={assessment.recommended_structure} />
                        <div className="flex gap-2 justify-self-end sm:col-start-4 md:col-auto">
                            <Button variant="ghost" size="icon" className="h-9 w-9 text-gray-500 hover:text-blue-600 hover:bg-blue-100/50">
                                <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDelete(assessment.id)} className="h-9 w-9 text-gray-500 hover:text-red-600 hover:bg-red-100/50">
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>
              </motion.div>
            )})}
          </div>
        )}
      </div>
    </div>
  );
}

const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-2 text-sm">
    <Icon className="w-4 h-4 text-gray-400" />
    <div>
        <p className="text-gray-500 text-xs">{label}</p>
        <p className="font-semibold text-gray-700">{value}</p>
    </div>
  </div>
);