
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, DollarSign, AlertTriangle, Building, Users } from "lucide-react";
import DisasterMap from "@/components/Map/DisasterMap";
import Navbar from "@/components/Layout/Navbar";

const Index = () => {
  const emergencyStats = [
    { 
      label: "People Affected", 
      value: "1,243", 
      icon: <Users className="h-5 w-5 text-primary" />, 
      change: "+12% from last week" 
    },
    { 
      label: "Volunteers Active", 
      value: "357", 
      icon: <Heart className="h-5 w-5 text-primary" />, 
      change: "+25% from last week" 
    },
    { 
      label: "Resources Deployed", 
      value: "152", 
      icon: <Building className="h-5 w-5 text-primary" />, 
      change: "+8% from last week" 
    },
    { 
      label: "Funds Raised", 
      value: "$324,750", 
      icon: <DollarSign className="h-5 w-5 text-primary" />, 
      change: "+15% from last week" 
    },
  ];

  const quickActions = [
    { 
      title: "Find Resources", 
      description: "Locate essential supplies, shelter, and support services", 
      icon: <Building className="h-12 w-12 text-primary mb-4" />,
      link: "/resources",
      buttonText: "View Resources"
    },
    { 
      title: "Make a Donation", 
      description: "Support relief efforts with financial contributions", 
      icon: <DollarSign className="h-12 w-12 text-primary mb-4" />,
      link: "/funding",
      buttonText: "Donate Now"
    },
    { 
      title: "Medical Emergency", 
      description: "Request medical assistance or find medical resources", 
      icon: <AlertTriangle className="h-12 w-12 text-emergency mb-4" />,
      link: "/emergency/medical",
      buttonText: "Get Help",
      urgent: true
    },
    { 
      title: "Volunteer", 
      description: "Join volunteer groups to help those in need", 
      icon: <Heart className="h-12 w-12 text-primary mb-4" />,
      link: "/volunteer/register",
      buttonText: "Register"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-16 text-white">
          <div className="page-container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Community Disaster Response Platform</h1>
              <p className="text-xl mb-8">Connecting resources, volunteers, and those in need during emergency situations</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
                  <Link to="/resources">Find Resources</Link>
                </Button>
                <Button size="lg" asChild variant="outline" className="bg-transparent text-white border-white hover:bg-white/10">
                  <Link to="/volunteer/register">Volunteer</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Stats Overview */}
        <section className="py-8">
          <div className="page-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {emergencyStats.map((stat, index) => (
                <Card key={index} className="border-none shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-primary/10 p-2 rounded-full">{stat.icon}</span>
                      <span className="text-xs text-muted-foreground">{stat.change}</span>
                    </div>
                    <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Live Map Section */}
        <section className="py-8 bg-muted/50">
          <div className="page-container">
            <h2 className="section-title">Live Situation Map</h2>
            <DisasterMap />
          </div>
        </section>
        
        {/* Quick Actions Section */}
        <section className="py-12">
          <div className="page-container">
            <h2 className="section-title">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickActions.map((action, index) => (
                <Card 
                  key={index} 
                  className={`text-center card-hover ${
                    action.urgent ? 'border-emergency/50' : ''
                  }`}
                >
                  <CardHeader className="pb-2">
                    <div className="mx-auto">{action.icon}</div>
                    <CardTitle>{action.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">{action.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="justify-center pt-0">
                    <Button 
                      asChild 
                      variant={action.urgent ? "destructive" : "default"}
                      className={action.urgent ? 'animate-pulse-slow' : ''}
                    >
                      <Link to={action.link}>{action.buttonText}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">DisasterAid</h3>
              <p className="text-gray-300">
                Connecting communities during disasters and emergencies since 2023.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-300 hover:text-white">Home</Link></li>
                <li><Link to="/resources" className="text-gray-300 hover:text-white">Resources</Link></li>
                <li><Link to="/funding" className="text-gray-300 hover:text-white">Donate</Link></li>
                <li><Link to="/volunteer/register" className="text-gray-300 hover:text-white">Volunteer</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Emergency Contact</h3>
              <p className="text-gray-300">24/7 Emergency Hotline</p>
              <p className="text-white text-xl font-bold">1-800-DISASTER</p>
              <p className="text-gray-300 mt-2">For life-threatening emergencies, please call 911.</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500">
            <p>&copy; 2025 DisasterAid. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
