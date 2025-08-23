import type { Sensor, Alert, Thresholds } from './types';

export interface LocationData {
  id: string;
  name: string;
  sensors: Sensor[];
}

const mainReservoirSensors: Sensor[] = [
  {
    id: 'ph-sensor-01',
    name: 'pH Level',
    type: 'ph',
    value: 7.2,
    unit: 'pH',
    timestamp: Date.now(),
    status: 'normal',
  },
  {
    id: 'turbidity-sensor-01',
    name: 'Turbidity',
    type: 'turbidity',
    value: 4.5,
    unit: 'NTU',
    timestamp: Date.now(),
    status: 'normal',
  },
  {
    id: 'tds-sensor-01',
    name: 'Total Dissolved Solids',
    type: 'tds',
    value: 350,
    unit: 'ppm',
    timestamp: Date.now(),
    status: 'normal',
  },
  {
    id: 'flow-sensor-01',
    name: 'Water Flow',
    type: 'water_flow',
    value: 15.2,
    unit: 'L/min',
    timestamp: Date.now(),
    status: 'normal',
  },
];

const pumpStationASensors: Sensor[] = [
  {
    id: 'ph-sensor-02',
    name: 'pH Level',
    type: 'ph',
    value: 6.8,
    unit: 'pH',
    timestamp: Date.now(),
    status: 'warning',
  },
  {
    id: 'turbidity-sensor-02',
    name: 'Turbidity',
    type: 'turbidity',
    value: 5.1,
    unit: 'NTU',
    timestamp: Date.now(),
    status: 'warning',
  },
  {
    id: 'tds-sensor-02',
    name: 'Total Dissolved Solids',
    type: 'tds',
    value: 480,
    unit: 'ppm',
    timestamp: Date.now(),
    status: 'normal',
  },
  {
    id: 'flow-sensor-02',
    name: 'Water Flow',
    type: 'water_flow',
    value: 25.0,
    unit: 'L/min',
    timestamp: Date.now(),
    status: 'normal',
  },
];

const filtrationPlantSensors: Sensor[] = [
  {
    id: 'ph-sensor-03',
    name: 'pH Level',
    type: 'ph',
    value: 7.0,
    unit: 'pH',
    timestamp: Date.now(),
    status: 'normal',
  },
  {
    id: 'turbidity-sensor-03',
    name: 'Turbidity',
    type: 'turbidity',
    value: 1.2,
    unit: 'NTU',
    timestamp: Date.now(),
    status: 'normal',
  },
  {
    id: 'tds-sensor-03',
    name: 'Total Dissolved Solids',
    type: 'tds',
    value: 210,
    unit: 'ppm',
    timestamp: Date.now(),
    status: 'normal',
  },
  {
    id: 'flow-sensor-03',
    name: 'Water Flow',
    type: 'water_flow',
    value: 12.5,
    unit: 'L/min',
    timestamp: Date.now(),
    status: 'normal',
  },
];

export const locations: LocationData[] = [
  { id: 'loc-1', name: 'Main Reservoir', sensors: mainReservoirSensors },
  { id: 'loc-2', name: 'Pump Station A', sensors: pumpStationASensors },
  { id: 'loc-3', name: 'Filtration Plant', sensors: filtrationPlantSensors },
];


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
  },
  {
    id: 'alert-02',
    sensorType: 'ph',
    value: 8.5,
    message: 'pH level is above the normal range.',
    timestamp: Date.now() - 7200000,
  },
  {
    id: 'alert-03',
    sensorType: 'turbidity',
    value: 12.0,
    message: 'High turbidity detected, potential contamination.',
    timestamp: Date.now() - 10800000,
  },
    {
    id: 'alert-04',
    sensorType: 'tds',
    value: 620,
    message: 'TDS level is critically high!',
    timestamp: Date.now() - 86400000,
  },
];

export const mockThresholds: Thresholds = {
  ph_min: 6.5,
  ph_max: 8.5,
  turbidity_max: 5,
  tds_max: 500,
};
