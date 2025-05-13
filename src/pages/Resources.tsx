import React, { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building, Search, MapPin, Phone, Clock, ExternalLink, ChevronDown, Heart } from "lucide-react";

// Sample resource data
const resourcesData = [
  {
    id: 1,
    name: "Community Emergency Shelter",
    category: "shelter",
    address: "123 Safety Street, Downtown",
    phone: "(555) 123-4567",
    hours: "24/7 during emergencies",
    status: "open",
    description: "Emergency shelter with capacity for 200 people. Provides beds, food, and basic medical aid.",
    capacity: "Currently at 45% capacity",
    distance: "1.2 miles away"
  },
  {
    id: 2,
    name: "City Food Bank",
    category: "food",
    address: "450 Helping Ave, Westside",
    phone: "(555) 987-6543",
    hours: "9AM - 7PM",
    status: "open",
    description: "Distributing emergency food packages, bottled water, and baby formula.",
    capacity: "High availability",
    distance: "2.8 miles away"
  },
  {
    id: 3,
    name: "Medical Supply Distribution",
    category: "medical",
    address: "78 Health Road, Northside",
    phone: "(555) 321-7890",
    hours: "8AM - 6PM",
    status: "limited",
    description: "Providing emergency medical supplies, first aid kits, and prescription medications.",
    capacity: "Limited supplies remaining",
    distance: "3.5 miles away"
  },
  {
    id: 4,
    name: "Community Charging Station",
    category: "utilities",
    address: "25 Power Lane, Eastside",
    phone: "(555) 456-7890",
    hours: "24/7",
    status: "open",
    description: "Free charging stations for phones and medical devices. WiFi access available.",
    capacity: "Moderate wait times",
    distance: "0.7 miles away"
  },
  {
    id: 5,
    name: "Central High School Shelter",
    category: "shelter",
    address: "100 Education Blvd, Southside",
    phone: "(555) 234-5678",
    hours: "24/7 during emergencies",
    status: "open",
    description: "Secondary shelter location with shower facilities, meals, and sleeping areas.",
    capacity: "Currently at 30% capacity",
    distance: "4.1 miles away"
  },
  {
    id: 6,
    name: "Pet-Friendly Evacuation Center",
    category: "shelter",
    address: "55 Animal Way, Westside",
    phone: "(555) 876-5432",
    hours: "24/7 during emergencies",
    status: "open",
    description: "Shelter that accepts families with pets. Pet supplies and veterinary care available.",
    capacity: "Currently at 65% capacity",
    distance: "3.3 miles away"
  }
];

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedResource, setExpandedResource] = useState<number | null>(null);
  
  const filterResources = (category: string | "all") => {
    const filtered = resourcesData.filter(resource => 
      (category === "all" || resource.category === category) &&
      (resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       resource.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    return filtered;
  };
  
  const handleResourceClick = (id: number) => {
    setExpandedResource(expandedResource === id ? null : id);
  };
  
  const ResourceCard = ({ resource }: { resource: typeof resourcesData[0] }) => {
    const isExpanded = expandedResource === resource.id;
    
    return (
      <Card className={`card-hover ${
        resource.status === "limited" ? "border-alert/40" : ""
      }`}>
        <CardHeader className="pb-2">
          <div className="flex justify-between">
            <CardTitle className="text-lg">{resource.name}</CardTitle>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              resource.status === "open" 
                ? "bg-green-100 text-green-800" 
                : "bg-amber-100 text-amber-800"
            }`}>
              {resource.status === "open" ? "Open" : "Limited"}
            </span>
          </div>
          <CardDescription className="flex items-center">
            <MapPin className="h-3.5 w-3.5 mr-1" />
            {resource.address} ({resource.distance})
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm space-y-2">
            <p className="line-clamp-2">{resource.description}</p>
            
            {isExpanded && (
              <div className="pt-2 space-y-2 animate-accordion-down">
                <div className="grid grid-cols-1 gap-2">
                  <div className="flex items-center text-muted-foreground">
                    <Phone className="h-3.5 w-3.5 mr-2" />
                    <span>{resource.phone}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 mr-2" />
                    <span>{resource.hours}</span>
                  </div>
                  <div className="mt-2 bg-muted p-2 rounded-md">
                    <p className="text-sm font-medium">Status: {resource.capacity}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="pt-0">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full flex items-center justify-center"
            onClick={() => handleResourceClick(resource.id)}
          >
            {isExpanded ? "Show Less" : "Show More"}
            <ChevronDown className={`h-4 w-4 ml-1 transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`} />
          </Button>
        </CardFooter>
      </Card>
    );
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 bg-muted/30">
        <div className="page-container py-8">
          <h1 className="section-title">Find Emergency Resources</h1>
          
          {/* Search Bar */}
          <div className="relative mb-6">
            <Input
              type="text"
              placeholder="Search for resources, supplies, or services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <Tabs defaultValue="all">
              <TabsList className="grid grid-cols-2 md:grid-cols-5 mb-6">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="shelter">Shelter</TabsTrigger>
                <TabsTrigger value="food">Food & Water</TabsTrigger>
                <TabsTrigger value="medical">Medical</TabsTrigger>
                <TabsTrigger value="utilities">Utilities</TabsTrigger>
              </TabsList>
              
              {["all", "shelter", "food", "medical", "utilities"].map((category) => (
                <TabsContent key={category} value={category} className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filterResources(category).map(resource => (
                      <ResourceCard key={resource.id} resource={resource} />
                    ))}
                    
                    {filterResources(category).length === 0 && (
                      <div className="col-span-full text-center py-12">
                        <Building className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium">No resources found</h3>
                        <p className="text-muted-foreground">Try adjusting your search or filters</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
          
          <div className="mt-8 bg-primary/5 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Additional Resource Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-2">Need Immediate Help?</h3>
                <p className="text-muted-foreground mb-3">
                  For emergencies requiring immediate assistance, please call our hotline:
                </p>
                <div className="bg-white p-4 rounded-md shadow-sm text-center">
                  <p className="text-2xl font-bold text-primary mb-1">1-800-DISASTER</p>
                  <p className="text-sm text-muted-foreground">Available 24/7</p>
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-2">Community Volunteers</h3>
                <p className="text-muted-foreground mb-4">
                  Want to help distribute resources or provide assistance? Register as a volunteer today.
                </p>
                <Button asChild>
                  <a href="/volunteer/register" className="flex items-center">
                    <Heart className="mr-2 h-4 w-4" />
                    Become a Volunteer
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="bg-gray-900 text-white py-8">
        <div className="page-container">
          <div className="text-center text-gray-500">
            <p>&copy; 2025 DisasterAid. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Resources;
