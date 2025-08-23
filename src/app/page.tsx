'use client';

import { useState, useEffect } from "react";
import { Header } from "@/components/dashboard/header"
import { DashboardTab } from "@/components/dashboard/dashboard-tab"
import { AlertsTab } from "@/components/dashboard/alerts-tab"
import { SettingsTab } from "@/components/dashboard/settings-tab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutDashboard, Bell, Settings as SettingsIcon } from 'lucide-react'
import { locations, LocationData } from "@/lib/data";
import { Sensor } from "@/lib/types";

export default function DashboardPage() {
  const [activeLocation, setActiveLocation] = useState<LocationData>(locations[0]);
  const [sensorData, setSensorData] = useState<Sensor[]>(activeLocation.sensors);
  const [locationDetails, setLocationDetails] = useState(activeLocation.details);

  useEffect(() => {
    setSensorData(activeLocation.sensors);
    setLocationDetails(activeLocation.details);
  }, [activeLocation]);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prevData =>
        prevData.map(sensor => {
          let newValue = sensor.value;
          const change = (Math.random() - 0.5) * (sensor.value * 0.05); // 5% random change
          
          switch(sensor.type) {
            case 'ph':
              newValue = Math.max(0, Math.min(14, sensor.value + change));
              break;
            case 'turbidity':
              newValue = Math.max(0, sensor.value + change);
              break;
            case 'tds':
               newValue = Math.max(0, sensor.value + change);
              break;
            case 'water_flow':
               newValue = Math.max(0, sensor.value + change);
              break;
          }

          return { ...sensor, value: parseFloat(newValue.toFixed(2)) };
        })
      );
      
      // Also simulate storage changes
      setLocationDetails(prevDetails => {
          const storageChange = (Math.random() - 0.4) * (prevDetails.capacity * 0.01);
          const newStorage = Math.max(0, Math.min(prevDetails.capacity, prevDetails.currentStorage + storageChange));
          return {...prevDetails, currentStorage: newStorage };
      });

    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [activeLocation]);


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
              <DashboardTab sensors={sensorData} locationDetails={locationDetails} />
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
