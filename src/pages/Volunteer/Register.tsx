
import React, { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Heart, Clock, Users, Badge, AlertTriangle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";

const Register = () => {
  const { toast } = useToast();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Volunteer Application Received!",
      description: "We'll review your application and contact you soon.",
    });
    
    setIsSubmitting(false);
    setFormSubmitted(true);
  };
  
  const volunteerGroups = [
    {
      name: "First Responders Team",
      description: "Assist in immediate emergency response, search and rescue operations.",
      requirements: "Medical training, physical fitness, availability for rapid deployment",
      icon: <Clock className="h-10 w-10 text-primary" />
    },
    {
      name: "Resource Distribution",
      description: "Help organize and distribute essential supplies to affected areas.",
      requirements: "Organizational skills, ability to lift 25+ pounds, reliable transportation",
      icon: <Users className="h-10 w-10 text-primary" />
    },
    {
      name: "Community Support",
      description: "Provide emotional and logistical support to affected community members.",
      requirements: "Good communication skills, empathy, basic training in crisis counseling",
      icon: <Heart className="h-10 w-10 text-primary" />
    },
    {
      name: "Technical Support",
      description: "Assist with communication systems, IT infrastructure, and data management.",
      requirements: "Technical knowledge, experience with emergency systems or IT infrastructure",
      icon: <Badge className="h-10 w-10 text-primary" />
    }
  ];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 bg-muted/30">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-12 text-white">
          <div className="page-container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">Volunteer Registration</h1>
              <p className="text-xl">Join our teams and make a difference in disaster relief efforts</p>
            </div>
          </div>
        </section>
        
        <div className="page-container py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Volunteer Groups Information */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold mb-6">Volunteer Teams</h2>
              
              <div className="space-y-6">
                {volunteerGroups.map((group, index) => (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-start space-x-4 pb-2">
                      <div className="bg-primary/10 p-2 rounded-lg">{group.icon}</div>
                      <div className="space-y-1">
                        <CardTitle>{group.name}</CardTitle>
                        <CardDescription>{group.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-muted p-3 rounded-md text-sm">
                        <strong className="text-primary font-medium">Requirements:</strong>
                        <p className="mt-1 text-muted-foreground">{group.requirements}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex">
                  <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2 flex-shrink-0" />
                  <div>
                    <h3 className="text-sm font-medium text-yellow-800">Important Note</h3>
                    <p className="mt-1 text-sm text-yellow-700">
                      All volunteers must complete required training before being deployed to disaster areas. 
                      Safety is our top priority.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Registration Form */}
            <div className="lg:col-span-2">
              {formSubmitted ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <div className="flex flex-col items-center justify-center">
                      <div className="bg-green-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-6">
                        <CheckCircle className="h-10 w-10 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
                      <p className="text-muted-foreground max-w-md mx-auto mb-6">
                        Thank you for volunteering to help with disaster relief efforts. 
                        We'll review your application and contact you shortly with next steps.
                      </p>
                      <Button onClick={() => setFormSubmitted(false)}>Register Another Volunteer</Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Volunteer Registration Form</CardTitle>
                    <CardDescription>
                      Please fill out the form below to register as a volunteer
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Personal Information */}
                      <div>
                        <h3 className="text-lg font-medium mb-4">Personal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="firstName">First Name *</Label>
                            <Input id="firstName" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name *</Label>
                            <Input id="lastName" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input id="email" type="email" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input id="phone" type="tel" required />
                          </div>
                          <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="address">Address *</Label>
                            <Input id="address" required />
                          </div>
                        </div>
                      </div>
                      
                      {/* Volunteer Preferences */}
                      <div>
                        <h3 className="text-lg font-medium mb-4">Volunteer Preferences</h3>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="team">Preferred Team *</Label>
                            <Select required>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a team" />
                              </SelectTrigger>
                              <SelectContent>
                                {volunteerGroups.map((group, index) => (
                                  <SelectItem key={index} value={group.name.toLowerCase().replace(/\s+/g, '-')}>
                                    {group.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Availability *</Label>
                            <RadioGroup defaultValue="weekdays" className="flex flex-col space-y-1">
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="weekdays" id="weekdays" />
                                <Label htmlFor="weekdays" className="cursor-pointer">Weekdays</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="weekends" id="weekends" />
                                <Label htmlFor="weekends" className="cursor-pointer">Weekends</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="both" id="both" />
                                <Label htmlFor="both" className="cursor-pointer">Both</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="emergency" id="emergency" />
                                <Label htmlFor="emergency" className="cursor-pointer">Emergency call-out only</Label>
                              </div>
                            </RadioGroup>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="skills">Relevant Skills & Experience</Label>
                            <Textarea 
                              id="skills" 
                              placeholder="Please describe any relevant skills, certifications, or experience you have that may be helpful."
                              className="min-h-[120px]"
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* Emergency Contact */}
                      <div>
                        <h3 className="text-lg font-medium mb-4">Emergency Contact</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="emergencyName">Contact Name *</Label>
                            <Input id="emergencyName" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="emergencyPhone">Contact Phone *</Label>
                            <Input id="emergencyPhone" type="tel" required />
                          </div>
                          <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="emergencyRelation">Relationship *</Label>
                            <Input id="emergencyRelation" required />
                          </div>
                        </div>
                      </div>
                      
                      <div className="pt-4">
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                          {isSubmitting ? (
                            <span className="flex items-center">
                              <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Submitting...
                            </span>
                          ) : (
                            <span className="flex items-center">
                              <Heart className="mr-2 h-4 w-4" />
                              Register as Volunteer
                            </span>
                          )}
                        </Button>
                        <p className="text-sm text-muted-foreground text-center mt-4">
                          By submitting this form, you agree to our volunteer terms and conditions
                        </p>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}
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

export default Register;
