// Mock rainfall data for different regions
const RAINFALL_DATA = {
  'New Delhi, India': { annual: 650, coefficient: 0.8, region: 'Semi-arid' },
  'Mumbai, India': { annual: 2200, coefficient: 0.9, region: 'Coastal' },
  'Chennai, India': { annual: 1200, coefficient: 0.85, region: 'Coastal' },
  'Kolkata, India': { annual: 1600, coefficient: 0.85, region: 'Humid subtropical' },
  'Bangalore, India': { annual: 900, coefficient: 0.8, region: 'Tropical savanna' },
  'default': { annual: 1000, coefficient: 0.8, region: 'Moderate' }
};

// Structure recommendations based on space and water yield
const STRUCTURES = [
  {
    name: 'Underground Tank',
    minSpace: 20,
    maxSpace: 100,
    costPerLiter: 1.2,
    description: 'Concrete underground storage tank with pump system'
  },
  {
    name: 'Surface Tank',
    minSpace: 10,
    maxSpace: 50,
    costPerLiter: 0.8,
    description: 'Above-ground polyethylene tank with filtration'
  },
  {
    name: 'Infiltration Pit',
    minSpace: 15,
    maxSpace: 30,
    costPerLiter: 0.5,
    description: 'Percolation pit for groundwater recharge'
  },
  {
    name: 'Combined System',
    minSpace: 40,
    maxSpace: 200,
    costPerLiter: 1.0,
    description: 'Storage tank with overflow to infiltration system'
  }
];

export function calculateWaterHarvesting(data) {
  const { roof_area, location_name, dwellers_count, open_space } = data;
  
  // Get rainfall data for the location
  const rainfallData = RAINFALL_DATA[location_name] || RAINFALL_DATA.default;
  
  // Calculate annual water yield (in liters)
  // Formula: Roof Area (m²) × Annual Rainfall (mm) × Runoff Coefficient
  const waterYield = Math.round(roof_area * rainfallData.annual * rainfallData.coefficient);
  
  // Calculate water demand (150L per person per day)
  const annualDemand = dwellers_count * 150 * 365;
  
  // Determine feasibility
  let feasibilityScore;
  let feasibilityDetails;
  
  const demandRatio = waterYield / annualDemand;
  
  if (demandRatio >= 0.8) {
    feasibilityScore = 'high';
    feasibilityDetails = `Harvested water can meet ${Math.round(demandRatio * 100)}% of your annual water needs`;
  } else if (demandRatio >= 0.4) {
    feasibilityScore = 'medium';
    feasibilityDetails = `Harvested water can meet ${Math.round(demandRatio * 100)}% of your annual water needs`;
  } else {
    feasibilityScore = 'low';
    feasibilityDetails = `Harvested water can meet only ${Math.round(demandRatio * 100)}% of your annual water needs`;
  }
  
  // Recommend structure based on space and water yield
  const storageNeeded = Math.min(waterYield * 0.3, 50000); // 30% of annual yield or max 50,000L
  
  const suitableStructures = STRUCTURES.filter(s => 
    open_space >= s.minSpace && open_space <= s.maxSpace
  );
  
  const recommendedStructure = suitableStructures.length > 0 
    ? suitableStructures[0] 
    : STRUCTURES[1]; // Default to surface tank
  
  // Calculate dimensions (assume 2m depth for tanks)
  const tankVolume = storageNeeded; // in liters
  const tankArea = tankVolume / (2 * 1000); // convert to m², 2m depth
  const tankDiameter = Math.sqrt(tankArea / Math.PI) * 2; // assuming circular
  
  const dimensions = `${tankDiameter.toFixed(1)}m × 2m (${(tankVolume/1000).toFixed(0)}k L)`;
  
  // Calculate cost
  const baseCost = storageNeeded * recommendedStructure.costPerLiter;
  const materialsCost = baseCost * 0.6;
  const laborCost = baseCost * 0.25;
  const equipmentCost = baseCost * 0.15;
  
  return {
    feasibility_score: feasibilityScore,
    water_yield: waterYield,
    recommended_structure: recommendedStructure.name,
    structure_description: recommendedStructure.description,
    dimensions: dimensions,
    estimated_cost: Math.round(baseCost),
    feasibility_details: feasibilityDetails,
    cost_breakdown: {
      materials: Math.round(materialsCost),
      labor: Math.round(laborCost),
      equipment: Math.round(equipmentCost)
    },
    rainfall_info: rainfallData,
    demand_met_percentage: Math.round(demandRatio * 100)
  };
}