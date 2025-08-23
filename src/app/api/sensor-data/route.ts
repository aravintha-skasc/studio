import { NextResponse } from 'next/server';
import { Sensor } from '@/lib/types';
import { initialSensors } from '@/lib/data';

// In-memory store for the latest sensor data.
// In a production app, you would use a database like Firestore.
let latestSensorData: Record<string, Sensor> = {};
initialSensors.forEach(sensor => {
    latestSensorData[sensor.type] = sensor;
});


export async function POST(request: Request) {
  try {
    const data: Partial<Sensor> = await request.json();
    console.log('Received sensor data:', data);

    if (!data.type || !data.id) {
        return NextResponse.json({ message: 'Invalid sensor data format' }, { status: 400 });
    }

    // Update the in-memory store with the latest data for the given sensor
    latestSensorData[data.type] = {
        ...(latestSensorData[data.type] || {}),
        ...data,
        timestamp: Date.now(),
    };

    // If water flow is 0, set other sensors to a normal state
    if (data.type === 'water_flow' && data.value === 0) {
        const now = Date.now();

        // pH
        if (latestSensorData.ph) {
            latestSensorData.ph.value = 7.0;
            latestSensorData.ph.status = 'normal';
            latestSensorData.ph.timestamp = now;
        }
        
        // Turbidity
        if (latestSensorData.turbidity) {
            latestSensorData.turbidity.value = 1.0;
            latestSensorData.turbidity.status = 'normal';
            latestSensorData.turbidity.timestamp = now;
        }

        // TDS
        if (latestSensorData.tds) {
            latestSensorData.tds.value = 250;
            latestSensorData.tds.status = 'normal';
            latestSensorData.tds.timestamp = now;
        }
    }


    return NextResponse.json({ message: 'Data received successfully', data }, { status: 200 });
  } catch (error) {
    console.error('Failed to process sensor data:', error);
    return NextResponse.json({ message: 'Error processing request' }, { status: 500 });
  }
}

export function getLatestSensorData() {
    return latestSensorData;
}
