// src/app/api/sensor-data/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log('Received sensor data:', data);

    // Here you would typically save the data to a database
    // and implement device authentication.

    return NextResponse.json({ message: 'Data received successfully', data }, { status: 200 });
  } catch (error) {
    console.error('Failed to process sensor data:', error);
    return NextResponse.json({ message: 'Error processing request' }, { status: 500 });
  }
}
