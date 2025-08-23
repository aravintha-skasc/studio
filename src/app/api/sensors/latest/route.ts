import { NextResponse } from 'next/server';
import { getLatestSensorData } from '@/app/api/sensor-data/route';
import { initialSensors } from '@/lib/data';
import { Sensor } from '@/lib/types';


export async function GET() {
  try {
    const latestData = getLatestSensorData();
    
    // Merge latest data with initial structure to ensure all sensors are present
    const data: Sensor[] = initialSensors.map(sensor => {
      const liveData = latestData[sensor.type];
      return liveData ? { ...sensor, ...liveData } : sensor;
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error('Failed to retrieve sensor data:', error);
    return NextResponse.json({ message: 'Error retrieving sensor data' }, { status: 500 });
  }
}
