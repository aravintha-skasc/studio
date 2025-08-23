export type SensorType = 'ph' | 'turbidity' | 'tds' | 'water_flow';
export type SensorStatus = 'normal' | 'warning' | 'danger' | 'unknown';

export interface Sensor {
  id: string;
  name: string;
  type: SensorType;
  value: number;
  unit: string;
  timestamp: number;
  status: SensorStatus;
  reason?: string;
}

export interface Alert {
  id: string;
  sensorType: SensorType;
  value: number;
  message: string;
  timestamp: number;
  locationName: string;
  status: 'active' | 'resolved';
}

export interface Thresholds {
  ph_min: number;
  ph_max: number;
  turbidity_max: number;
  tds_max: number;
}

export interface LocationDetails {
  capacity: number;
  currentStorage: number;
  unit: string;
}
