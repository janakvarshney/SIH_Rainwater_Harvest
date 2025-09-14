
import React, { useState } from "react";
import { Assessment } from "@/entities/Assessment";
import { Button } from "@/components/ui/button";
import { Calculator, ArrowRight, Save, Repeat } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { calculateWaterHarvesting } from "../components/utils/CalculationEngine";
import { motion, AnimatePresence } from "framer-motion";

import LocationPicker from "../components/assessment/LocationPicker";
import AssessmentForm from "../components/assessment/AssessmentForm";
import FeasibilityScore from "../components/results/FeasibilityScore";
import StructureRecommendation from "../components/results/StructureRecommendation";
import CostBreakdown from "../components/results/CostBreakdown";

const stepVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
};

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [results, setResults] = useState(null);
  
  const [formData, setFormData] = useState({
    roof_area: '',
    location_lat: null,
    location_lng: null,
    location_name: '',
    dwellers_count: 4,
    open_space: ''
  });

  const handleLocationChange = (location) => {
    setFormData(prev => ({
      ...prev,
      location_lat: location.lat,
      location_lng: location.lng
    }));
  };
  
  const handleLocationNameChange = (name) => {
    setFormData(prev => ({
      ...prev,
      location_name: name
    }));
  };

  const canProceedToStep2 = () => {
    return formData.location_lat && formData.location_lng && formData.location_name;
  };

  const canCalculate = () => {
    return formData.roof_area && formData.dwellers_count && formData.open_space;
  };


  const handleCalculate = async () => {
    if (!canCalculate()) return;
    
    setIsCalculating(true);
    
    setTimeout(() => {
      const calculationResults = calculateWaterHarvesting(formData);
      setResults(calculationResults);
      setIsCalculating(false);
      setStep(3);
    }, 1500);
  };

  const handleSaveAssessment = async () => {
    setIsSaving(true);
    
    try {
      await Assessment.create({
        ...formData,
        ...results,
        roof_area: parseFloat(formData.roof_area),
        dwellers_count: parseInt(formData.dwellers_count),
        open_space: parseFloat(formData.open_space)
      });
      
      navigate(createPageUrl("History"));
    } catch (error) {
      console.error("Error saving assessment:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const renderStepContent = () => {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={stepVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.3, type: "tween" }}
        >
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-extrabold text-gray-800 mb-3 tracking-tight">
                  Unlock Your Water Potential
                </h1>
                <p className="text-lg text-gray-500 max-w-3xl mx-auto">
                  Our tool analyzes your property and location to provide a scientific feasibility score for rainwater harvesting, complete with cost and structure recommendations.
                </p>
              </div>
              
              <LocationPicker
                location={formData.location_lat && { lat: formData.location_lat, lng: formData.location_lng }}
                onLocationChange={handleLocationChange}
                locationName={formData.location_name}
                onLocationNameChange={handleLocationNameChange}
              />
              
              <div className="flex justify-end">
                <Button
                  size="lg"
                  onClick={() => setStep(2)}
                  disabled={!canProceedToStep2()}
                  className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 transform hover:scale-105 transition-transform"
                >
                  Next: Property Details
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          )}
          
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Just a Few More Details
                </h2>
                <p className="text-gray-500">
                  This information helps us create an accurate assessment for you.
                </p>
              </div>
              
              <div className="max-w-2xl mx-auto">
                <AssessmentForm
                  formData={formData}
                  onFormChange={setFormData}
                />
              </div>
              
              <div className="flex justify-between max-w-2xl mx-auto">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                >
                  Back to Location
                </Button>
                
                <Button
                  size="lg"
                  onClick={handleCalculate}
                  disabled={!canCalculate() || isCalculating}
                  className="bg-green-600 hover:bg-green-700 shadow-lg shadow-green-500/20 transform hover:scale-105 transition-transform"
                >
                  {isCalculating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Calculator className="w-5 h-5 mr-2" />
                      Calculate Feasibility
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
          
          {step === 3 && results && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Your Personalized Assessment Results
                </h2>
                <p className="text-gray-500">
                  Here's the rainwater harvesting potential for {formData.location_name}.
                </p>
              </div>
              
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
                 <FeasibilityScore
                    score={results.feasibility_score}
                    waterYield={results.water_yield}
                    details={results.feasibility_details}
                  />
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
                  <StructureRecommendation
                    structure={results.recommended_structure}
                    dimensions={results.dimensions}
                    cost={results.estimated_cost}
                    description={results.structure_description}
                  />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }}>
                  <CostBreakdown
                    totalCost={results.estimated_cost}
                    breakdown={results.cost_breakdown}
                  />
                </motion.div>
              </div>
              
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setStep(1);
                    setResults(null);
                    setFormData({
                      roof_area: '', location_lat: null, location_lng: null,
                      location_name: '', dwellers_count: 4, open_space: ''
                    });
                  }}
                >
                  <Repeat className="w-4 h-4 mr-2" />
                  Start New Assessment
                </Button>
                
                <Button
                  size="lg"
                  onClick={handleSaveAssessment}
                  disabled={isSaving}
                  className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20"
                >
                  {isSaving ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Save & View History
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-xl p-6 md:p-10 rounded-2xl shadow-2xl shadow-gray-300/20 border border-white/50">
        <div className="flex items-center justify-center mb-10">
          {["Location", "Details", "Results"].map((label, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 border-2 ${
                  step > index + 1 ? 'bg-green-500 border-green-600 text-white' : 
                  step === index + 1 ? 'bg-blue-500 border-blue-600 text-white shadow-lg shadow-blue-500/30' : 
                  'bg-gray-100 border-gray-200 text-gray-500'
                }`}>
                  {step > index + 1 ? '✓' : index + 1}
                </div>
                <span className={`mt-2 text-xs font-semibold ${step >= index + 1 ? 'text-gray-700' : 'text-gray-500'}`}>{label}</span>
              </div>
              {index < 2 && (
                <div className={`flex-1 h-1 mx-2 transition-all duration-300 rounded-full ${
                  step > index + 1 ? 'bg-blue-500' : 'bg-gray-200'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
        
        {renderStepContent()}
      </div>
    </div>
  );
}
