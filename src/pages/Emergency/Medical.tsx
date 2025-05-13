
import React, { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, Phone, MapPin, Clock, CheckCircle, ArrowUpRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Medical = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRequestSubmitted, setIsRequestSubmitted] = useState(false);
  
  // Emergency medical facilities data
  const medicalFacilities = [
    {
      name: "Main Hospital",
      address: "1200 Hospital Ave, Downtown",
      phone: "(555) 123-4567",
      status: "Fully operational",
      waitTime: "~25 minutes",
      specialties: ["Emergency Surgery", "Trauma Care", "General Medicine"],
      isOpen24Hours: true,
      distanceAway: "1.4 miles"
    },
    {
      name: "Community Medical Center",
      address: "450 Health Blvd, Westside",
      phone: "(555) 987-6543",
      status: "Limited services",
      waitTime: "~15 minutes",
      specialties: ["General Medicine", "Minor Emergencies", "Basic Diagnostics"],
      isOpen24Hours: false,
      hours: "7AM - 11PM",
      distanceAway: "2.2 miles"
    },
    {
      name: "Children's Emergency Hospital",
      address: "78 Care Lane, Northside",
      phone: "(555) 321-7890",
      status: "Fully operational",
      waitTime: "~40 minutes",
      specialties: ["Pediatric Care", "Child Emergency Services"],
      isOpen24Hours: true,
      distanceAway: "3.7 miles"
    }
  ];
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Medical assistance request submitted",
      description: "Emergency responders have been notified and will contact you shortly.",
      variant: "destructive"
    });
    
    setIsSubmitting(false);
    setIsRequestSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Emergency Banner */}
        <div className="bg-emergency text-white py-4">
          <div className="page-container">
            <div className="flex flex-col sm:flex-row items-center justify-between">
              <div className="flex items-center mb-3 sm:mb-0">
                <AlertCircle className="h-6 w-6 mr-2" />
                <div>
                  <h2 className="font-bold">Emergency Response Active</h2>
                  <p className="text-sm">Medical teams are responding to the current disaster situation</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-bold">Emergency Hotline: 1-800-DISASTER</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="page-container py-8">
          <h1 className="section-title text-emergency">Medical Emergency Assistance</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Medical Help Request Form */}
            <div className="lg:col-span-2">
              {isRequestSubmitted ? (
                <Card className="border-emergency">
                  <CardContent className="pt-6 pb-8">
                    <div className="text-center">
                      <div className="mx-auto bg-green-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-4">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-bold mb-4">Help Is On The Way</h2>
                      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                        Your emergency medical request has been received and responders have been notified. 
                        Please keep your phone nearby.
                      </p>
                      <div className="bg-muted p-4 rounded-md max-w-md mx-auto mb-6">
                        <p className="text-sm font-medium">Request ID: <span className="font-mono">EM-25531</span></p>
                        <p className="text-sm text-muted-foreground">Save this ID for reference when help arrives.</p>
                      </div>
                      <Button 
                        variant="destructive" 
                        className="mb-2"
                        onClick={() => window.location.href = "tel:911"}
                      >
                        <Phone className="mr-2 h-4 w-4" />
                        Call 911 Directly
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        If this is a life-threatening emergency, call 911 immediately
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-emergency">
                  <CardHeader className="pb-2">
                    <CardTitle>Request Medical Assistance</CardTitle>
                    <CardDescription>
                      Complete this form to request medical help for yourself or others
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="bg-emergency/10 text-emergency rounded-md p-3 flex items-start mb-4">
                        <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium">For life-threatening emergencies, call 911 immediately</p>
                          <p className="text-sm mt-1">This form is for non-critical medical assistance during the current disaster situation</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="natureOfEmergency" className="text-base font-medium">Nature of Medical Need *</Label>
                          <RadioGroup defaultValue="medical" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 cursor-pointer">
                              <RadioGroupItem value="medical" id="medical" />
                              <Label htmlFor="medical" className="cursor-pointer w-full">Medical emergency</Label>
                            </div>
                            <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 cursor-pointer">
                              <RadioGroupItem value="injury" id="injury" />
                              <Label htmlFor="injury" className="cursor-pointer w-full">Injury</Label>
                            </div>
                            <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 cursor-pointer">
                              <RadioGroupItem value="medication" id="medication" />
                              <Label htmlFor="medication" className="cursor-pointer w-full">Need medication</Label>
                            </div>
                            <div className="flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 cursor-pointer">
                              <RadioGroupItem value="other" id="other" />
                              <Label htmlFor="other" className="cursor-pointer w-full">Other assistance</Label>
                            </div>
                          </RadioGroup>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name *</Label>
                            <Input id="name" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input id="phone" type="tel" required />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="location">Current Location *</Label>
                          <Input id="location" placeholder="Street address or landmark" required />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="details">Details of Medical Need *</Label>
                          <Textarea 
                            id="details" 
                            placeholder="Please describe the medical situation in detail including symptoms, severity, and any relevant medical history..."
                            className="min-h-[120px]"
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="text-base font-medium">Number of People Needing Assistance *</Label>
                          <RadioGroup defaultValue="1" className="flex flex-row space-x-4">
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="1" id="one" />
                              <Label htmlFor="one">1</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="2" id="two" />
                              <Label htmlFor="two">2</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="3" id="three" />
                              <Label htmlFor="three">3</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="4+" id="fourPlus" />
                              <Label htmlFor="fourPlus">4+</Label>
                            </div>
                          </RadioGroup>
                        </div>
                      </div>
                      
                      <Button 
                        type="submit" 
                        variant="destructive" 
                        className="w-full" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Submitting Request...
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <AlertCircle className="mr-2 h-4 w-4" />
                            Request Medical Help
                          </span>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
            
            {/* Medical Facilities Information */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Nearby Medical Facilities</CardTitle>
                  <CardDescription>
                    Emergency medical facilities in your area
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {medicalFacilities.map((facility, index) => (
                    <div 
                      key={index}
                      className="border rounded-md p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold">{facility.name}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          facility.status === "Fully operational" 
                            ? "bg-green-100 text-green-800" 
                            : "bg-amber-100 text-amber-800"
                        }`}>
                          {facility.status}
                        </span>
                      </div>
                      
                      <div className="text-sm space-y-1 mb-3">
                        <div className="flex items-start text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5 mr-2 mt-0.5" />
                          <span>{facility.address} ({facility.distanceAway})</span>
                        </div>
                        <div className="flex items-start text-muted-foreground">
                          <Phone className="h-3.5 w-3.5 mr-2 mt-0.5" />
                          <span>{facility.phone}</span>
                        </div>
                        <div className="flex items-start text-muted-foreground">
                          <Clock className="h-3.5 w-3.5 mr-2 mt-0.5" />
                          <span>
                            {facility.isOpen24Hours ? "Open 24 hours" : facility.hours}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">
                          Current wait: {facility.waitTime}
                        </span>
                        <Button size="sm" variant="ghost" asChild>
                          <a href={`tel:${facility.phone.replace(/\D/g, '')}`}>
                            Call
                            <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="border-t pt-4">
                  <Button variant="destructive" className="w-full" onClick={() => window.location.href = "tel:911"}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call 911 - Emergency Services
                  </Button>
                </CardFooter>
              </Card>
              
              <div className="mt-6 bg-muted p-4 rounded-lg">
                <h3 className="font-medium mb-2">Medical Tips During Disasters</h3>
                <ul className="text-sm space-y-2 text-muted-foreground list-disc pl-4">
                  <li>Stay calm and assess the situation before acting</li>
                  <li>For severe bleeding, apply direct pressure to the wound</li>
                  <li>Keep injured persons warm and comfortable</li>
                  <li>Do not move seriously injured persons unless necessary</li>
                  <li>Stay hydrated and take medications as prescribed</li>
                </ul>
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

export default Medical;
