
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

// Demo data for affected areas
const demoAffectedAreas = [
  {
    id: 1,
    name: "Coastal Region",
    type: "Flooding",
    severity: "High",
    lat: 34.05,
    lng: -118.25,
    details: "Coastal flooding has affected residential areas. Evacuation orders in place."
  },
  {
    id: 2,
    name: "Downtown",
    type: "Infrastructure Damage",
    severity: "Medium",
    lat: 34.04,
    lng: -118.24,
    details: "Power outages and road closures. Emergency services are on site."
  },
  {
    id: 3,
    name: "Eastern Hills",
    type: "Landslide",
    severity: "High",
    lat: 34.06,
    lng: -118.22,
    details: "Major landslide has blocked main access roads. Rescue operations ongoing."
  }
];

const DisasterMap = () => {
  const [selectedArea, setSelectedArea] = useState<number | null>(null);
  
  const handleAreaClick = (id: number) => {
    setSelectedArea(id === selectedArea ? null : id);
  };
  
  return (
    <div className="w-full">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Disaster Impact Map</CardTitle>
              <CardDescription>Real-time visualization of affected areas</CardDescription>
            </div>
            <div className="bg-alert/10 text-alert px-3 py-1 rounded-full flex items-center text-sm font-medium">
              <AlertTriangle className="mr-1 h-4 w-4" />
              3 Active Incidents
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-video">
            {/* Map Placeholder - Would be replaced with a real map integration */}
            <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=34.05,-118.25&zoom=13&size=600x400&maptype=roadmap&key=YOUR_API_KEY')] bg-cover bg-center">
              <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
            </div>
            
            {/* Map overlay info */}
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {demoAffectedAreas.map((area) => (
                  <div 
                    key={area.id}
                    className={`bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-4 rounded-lg shadow-lg cursor-pointer transition-all duration-200 card-hover ${
                      selectedArea === area.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => handleAreaClick(area.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold">{area.name}</h3>
                      <span 
                        className={`px-2 py-0.5 rounded text-xs font-medium ${
                          area.severity === "High" 
                            ? "bg-emergency/10 text-emergency" 
                            : "bg-alert/10 text-alert"
                        }`}
                      >
                        {area.severity}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">{area.type}</p>
                    
                    {selectedArea === area.id && (
                      <div className="mt-2 text-sm text-gray-600 dark:text-gray-300 animate-accordion-down">
                        <p>{area.details}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="self-end mt-auto pt-4">
                <p className="text-white text-xs bg-black/50 px-3 py-1 rounded-full inline-block">
                  Map data shows approximate locations. For verified information, contact local authorities.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-muted-foreground">
            <p>This map displays current disaster-affected areas. Click on a location for more details.</p>
            <p className="mt-2">
              <span className="bg-emergency/10 text-emergency px-2 py-0.5 rounded mr-2">High</span>
              <span className="bg-alert/10 text-alert px-2 py-0.5 rounded">Medium</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DisasterMap;
