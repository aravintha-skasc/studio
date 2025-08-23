import type { Sensor, Alert, Thresholds } from './types';

export const initialSensors: Sensor[] = [
  {
    id: 'ph-sensor-01',
    name: 'pH Level',
    type: 'ph',
    value: 0,
    unit: 'pH',
    timestamp: Date.now(),
    status: 'unknown',
  },
  {
    id: 'turbidity-sensor-01',
    name: 'Turbidity',
    type: 'turbidity',
    value: 0,
    unit: 'NTU',
    timestamp: Date.now(),
    status: 'unknown',
  },
  {
    id: 'tds-sensor-01',
    name: 'Total Dissolved Solids',
    type: 'tds',
    value: 0,
    unit: 'ppm',
    timestamp: Date.now(),
    status: 'unknown',
  },
  {
    id: 'flow-sensor-01',
    name: 'Water Flow',
    type: 'water_flow',
    value: 0,
    unit: 'L/min',
    timestamp: Date.now(),
    status: 'unknown',
  },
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
