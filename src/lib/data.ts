import type { Sensor, Alert, Thresholds, LocationDetails } from './types';

export interface LocationData {
  id: string;
  name: string;
  sensors: Sensor[];
  details: LocationDetails;
}

function createDefaultSensors(locationId: string): Sensor[] {
  return [
    {
      id: `ph-sensor-${locationId}`,
      name: 'pH Level',
      type: 'ph',
      value: 7.0,
      unit: 'pH',
      timestamp: Date.now(),
      status: 'normal',
    },
    {
      id: `turbidity-sensor-${locationId}`,
      name: 'Turbidity',
      type: 'turbidity',
      value: 1.5,
      unit: 'NTU',
      timestamp: Date.now(),
      status: 'normal',
    },
    {
      id: `tds-sensor-${locationId}`,
      name: 'Total Dissolved Solids',
      type: 'tds',
      value: 250,
      unit: 'ppm',
      timestamp: Date.now(),
      status: 'normal',
    },
    {
      id: `flow-sensor-${locationId}`,
      name: 'Water Flow',
      type: 'water_flow',
      value: 20.0,
      unit: 'L/min',
      timestamp: Date.now(),
      status: 'normal',
    },
  ];
}


const locationsData: { name: string; details: LocationDetails }[] = [
    { name: "Manikarapalayam", details: { capacity: 1000000, currentStorage: 500000, unit: "gallons" } },
    { name: "Peelamedu", details: { capacity: 2000000, currentStorage: 1000000, unit: "gallons/day" } },
    { name: "Nallampalayam", details: { capacity: 500000, currentStorage: 200000, unit: "gallons/hour" } },
    { name: "Kovundampalayam", details: { capacity: 300000, currentStorage: 150000, unit: "gallons" } },
    { name: "Ganeshlayout", details: { capacity: 50, currentStorage: 20, unit: "gallons/minute" } },
    { name: "Raja street", details: { capacity: 1500000, currentStorage: 800000, unit: "gallons/day" } },
    { name: "Rangalayout 1", details: { capacity: 2000000, currentStorage: 1000000, unit: "gallons/hour" } },
    { name: "Rangalayout 2", details: { capacity: 800000, currentStorage: 400000, unit: "gallons/day" } },
    { name: "Manish nagar", details: { capacity: 1200000, currentStorage: 600000, unit: "gallons" } },
    { name: "R S Puram", details: { capacity: 2500000, currentStorage: 1200000, unit: "gallons/day" } },
    { name: "Saibaba colony", details: { capacity: 600000, currentStorage: 250000, unit: "gallons/hour" } },
    { name: "S P nagar", details: { capacity: 70, currentStorage: 30, unit: "gallons/minute" } },
    { name: "Water Storage Tank F", details: { capacity: 400000, currentStorage: 200000, unit: "gallons" } },
    { name: "Water Tower G", details: { capacity: 500000, currentStorage: 250000, unit: "gallons" } },
    { name: "Kovaipudhur", details: { capacity: 3000000, currentStorage: 1500000, unit: "gallons/hour" } },
    { name: "Race course", details: { capacity: 4000000, currentStorage: 2000000, unit: "gallons/day" } },
    { name: "Saravanampatti", details: { capacity: 800000, currentStorage: 400000, unit: "gallons" } },
    { name: "Gandhipuram", details: { capacity: 700000, currentStorage: 300000, unit: "gallons/hour" } },
    { name: "kuniamuthur", details: { capacity: 1800000, currentStorage: 900000, unit: "gallons" } },
    { name: "Perur", details: { capacity: 100, currentStorage: 40, unit: "gallons/minute" } },
    { name: "Singanallur", details: { capacity: 450000, currentStorage: 180000, unit: "gallons/hour" } },
    { name: "Karamadai", details: { capacity: 600000, currentStorage: 300000, unit: "gallons" } },
    { name: "Gandhipark", details: { capacity: 1200000, currentStorage: 600000, unit: "gallons/day" } },
    { name: "Annur", details: { capacity: 2500000, currentStorage: 1200000, unit: "gallons/hour" } },
    { name: "Cheran ma nagar", details: { capacity: 3000000, currentStorage: 1500000, unit: "gallons/day" } },
    { name: "Mageshwari nagar", details: { capacity: 400000, currentStorage: 200000, unit: "gallons" } },
    { name: "VIP colony", details: { capacity: 80, currentStorage: 35, unit: "gallons/minute" } },
    { name: "Nanjappa nagar", details: { capacity: 800000, currentStorage: 350000, unit: "gallons/hour" } },
    { name: "NSNpalayam", details: { capacity: 1000000, currentStorage: 500000, unit: "gallons/hour" } },
];


export const locations: LocationData[] = locationsData.map((loc, index) => ({
  id: `loc-${index + 1}`,
  name: loc.name,
  sensors: createDefaultSensors(`loc-${index + 1}`),
  details: loc.details,
}));


export const mockHistoricalData: Record<string, number[]> = {
  ph: [7.1, 7.2, 7.0, 7.3, 7.2, 6.9, 7.1, 8.5, 7.2, 7.4],
  turbidity: [4.5, 4.6, 4.4, 4.7, 4.5, 12.0, 4.6, 4.8, 4.5, 4.9],
  tds: [350, 355, 348, 360, 352, 345, 650, 358, 365, 351],
};

export const mockAlerts: Alert[] = [
  {
    id: 'alert-01',
    sensorType: 'tds',
    value: 650,
    message: 'TDS level is critically high!',
    timestamp: Date.now() - 3600000,
    locationName: 'Peelamedu',
    status: 'active',
  },
  {
    id: 'alert-02',
    sensorType: 'ph',
    value: 8.5,
    message: 'pH level is above the normal range.',
    timestamp: Date.now() - 7200000,
    locationName: 'Manikarapalayam',
    status: 'resolved',
  },
  {
    id: 'alert-03',
    sensorType: 'turbidity',
    value: 12.0,
    message: 'High turbidity detected, potential contamination.',
    timestamp: Date.now() - 10800000,
    locationName: 'R S Puram',
    status: 'active',
  },
    {
    id: 'alert-04',
    sensorType: 'tds',
    value: 620,
    message: 'TDS level is critically high!',
    timestamp: Date.now() - 86400000,
    locationName: 'Kovundampalayam',
    status: 'resolved',
  },
   {
    id: 'alert-05',
    sensorType: 'water_flow',
    value: 2.5,
    message: 'Unusually low water flow detected.',
    timestamp: Date.now() - 172800000,
    locationName: 'Ganeshlayout',
    status: 'active',
  },
];

export const mockThresholds: Thresholds = {
  ph_min: 6.5,
  ph_max: 8.5,
  turbidity_max: 5,
  tds_max: 500,
};
