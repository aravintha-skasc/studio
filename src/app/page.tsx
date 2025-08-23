'use client';

import { useState, useEffect } from "react";
import { Header } from "@/components/dashboard/header"
import { DashboardTab } from "@/components/dashboard/dashboard-tab"
import { AlertsTab } from "@/components/dashboard/alerts-tab"
import { SettingsTab } from "@/components/dashboard/settings-tab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutDashboard, Bell, Settings as SettingsIcon } from 'lucide-react'
import { locations, LocationData, mockThresholds } from "@/lib/data";
import { Sensor } from "@/lib/types";
import { analyzeSensorData } from "@/ai/flows/analyze-sensor-data";

export default function DashboardPage() {
  const [activeLocation, setActiveLocation] = useState<LocationData>(locations[0]);
  const [sensorData, setSensorData] = useState<Sensor[]>(activeLocation.sensors);
  const [locationDetails, setLocationDetails] = useState(activeLocation.details);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSensorData(activeLocation.sensors);
    setLocationDetails(activeLocation.details);
  }, [activeLocation]);

  useEffect(() => {
    const analyzeData = async (data: Sensor[]) => {
      const analysisPromises = data.map(async (sensor) => {
        // Skip analysis for water flow as it doesn't have thresholds in this system
        if (sensor.type === 'water_flow') {
          return sensor;
        }
        try {
          const result = await analyzeSensorData({
            sensorType: sensor.type,
            currentValue: sensor.value,
            thresholds: mockThresholds,
          });
          return { ...sensor, status: result.status, reason: result.reason };
        } catch (error) {
          console.error(`Failed to analyze ${sensor.type}`, error);
          // Return original sensor data on error
          return { ...sensor, status: 'unknown', reason: 'Analysis failed' };
        }
      });
      return Promise.all(analysisPromises);
    };

    const interval = setInterval(() => {
      const newSensorData = sensorData.map(sensor => {
        let newValue = sensor.value;
        const change = (Math.random() - 0.5) * (sensor.value * 0.05); // 5% random change

        switch (sensor.type) {
          case 'ph':
            newValue = Math.max(0, Math.min(14, sensor.value + change));
            break;
          case 'turbidity':
            newValue = Math.max(0, sensor.value + change * 2); // Turbidity can fluctuate more
            break;
          case 'tds':
            newValue = Math.max(0, sensor.value + change);
            break;
          case 'water_flow':
            newValue = Math.max(0, sensor.value + change * 0.5);
            break;
        }
        return { ...sensor, value: parseFloat(newValue.toFixed(2)) };
      });
      
      analyzeData(newSensorData).then(analyzedData => {
         setSensorData(analyzedData as Sensor[]);
      });

    }, 15000); // Update and analyze every 15 seconds

    // Initial analysis
     analyzeData(sensorData).then(analyzedData => {
        setSensorData(analyzedData as Sensor[]);
        setLoading(false);
     });


    return () => clearInterval(interval);
  }, [activeLocation, sensorData]);


  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <div className="flex flex-1 flex-col">
        <Header 
          locations={locations}
          activeLocation={activeLocation}
          onLocationChange={setActiveLocation}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Tabs defaultValue="dashboard">
            <TabsList className="grid w-full grid-cols-3 md:w-auto md:inline-flex mb-6">
              <TabsTrigger value="dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="alerts">
                <Bell className="mr-2 h-4 w-4" />
                Alerts
              </TabsTrigger>
              <TabsTrigger value="settings">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>
            <TabsContent value="dashboard" className="mt-4">
              <DashboardTab sensors={sensorData} locationDetails={locationDetails} loading={loading}/>
            </TabsContent>
            <TabsContent value="alerts" className="mt-4">
              <AlertsTab />
            </TabsContent>
            <TabsContent value="settings" className="mt-4">
              <SettingsTab />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
