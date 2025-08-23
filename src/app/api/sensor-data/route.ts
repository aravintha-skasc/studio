import { NextResponse } from 'next/server';
import { Sensor } from '@/lib/types';

// In-memory store for the latest sensor data.
// In a production app, you would use a database like Firestore.
let latestSensorData: Record<string, Sensor> = {};

export async function POST(request: Request) {
  try {
    const data: Partial<Sensor> = await request.json();
    console.log('Received sensor data:', data);

    if (!data.type || !data.id) {
        return NextResponse.json({ message: 'Invalid sensor data format' }, { status: 400 });
    }

    // Update the in-memory store with the latest data for the given sensor
    latestSensorData[data.type] = {
        ...latestSensorData[data.type],
        ...data,
        timestamp: Date.now(),
    };

    return NextResponse.json({ message: 'Data received successfully', data }, { status: 200 });
  } catch (error) {
    console.error('Failed to process sensor data:', error);
    return NextResponse.json({ message: 'Error processing request' }, { status: 500 });
  }
}

export function getLatestSensorData() {
    return latestSensorData;
}
