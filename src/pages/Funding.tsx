
import React, { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { DollarSign, Heart, Shield, Users, ArrowRight, CheckCircle } from "lucide-react";

const Funding = () => {
  const [donationAmount, setDonationAmount] = useState<number | ''>('');
  const [selectedFund, setSelectedFund] = useState<string | null>(null);
  const [isDonationSuccess, setIsDonationSuccess] = useState(false);
  
  const fundingCampaigns = [
    {
      id: "emergency-relief",
      title: "Emergency Relief Fund",
      description: "Provides immediate assistance for food, shelter, and medical supplies to affected communities.",
      raised: 175000,
      goal: 250000,
      donors: 1248,
      icon: <Shield className="h-8 w-8 text-primary" />
    },
    {
      id: "medical-support",
      title: "Medical Support Initiative",
      description: "Supplies critical medical equipment, medication, and support for emergency healthcare services.",
      raised: 82500,
      goal: 150000,
      donors: 573,
      icon: <Heart className="h-8 w-8 text-emergency" />
    },
    {
      id: "community-rebuild",
      title: "Community Rebuilding Project",
      description: "Focused on long-term recovery efforts to rebuild homes and restore community infrastructure.",
      raised: 67250,
      goal: 500000,
      donors: 419,
      icon: <Users className="h-8 w-8 text-primary" />
    }
  ];
  
  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (donationAmount && selectedFund) {
      // Handle donation submission
      console.log("Donation submitted:", { amount: donationAmount, fund: selectedFund });
      setIsDonationSuccess(true);
      
      // Reset after a while
      setTimeout(() => {
        setIsDonationSuccess(false);
        setDonationAmount('');
        setSelectedFund(null);
      }, 3000);
    }
  };
  
  const predefinedAmounts = [25, 50, 100, 250, 500];
  
  const calculateProgress = (raised: number, goal: number) => {
    return Math.min(Math.round((raised / goal) * 100), 100);
  };
  
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  const FundingCard = ({ campaign }: { campaign: typeof fundingCampaigns[0] }) => {
    const progress = calculateProgress(campaign.raised, campaign.goal);
    const isSelected = selectedFund === campaign.id;
    
    return (
      <Card 
        className={`card-hover transition-all ${
          isSelected ? 'ring-2 ring-primary' : ''
        }`}
        onClick={() => setSelectedFund(campaign.id)}
      >
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <div className="bg-primary/10 p-2 rounded-lg">
              {campaign.icon}
            </div>
            {isSelected && (
              <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full">
                Selected
              </span>
            )}
          </div>
          <CardTitle className="mt-2">{campaign.title}</CardTitle>
          <CardDescription>{campaign.description}</CardDescription>
        </CardHeader>
        <CardContent className="pb-2">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{formatAmount(campaign.raised)} raised</span>
              <span className="text-muted-foreground">Goal: {formatAmount(campaign.goal)}</span>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground">{campaign.donors} donors have contributed</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            variant={isSelected ? "default" : "outline"} 
            className="w-full" 
            onClick={() => setSelectedFund(campaign.id)}
          >
            {isSelected ? "Selected" : "Select This Fund"}
          </Button>
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-16 text-white">
          <div className="page-container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">Support Disaster Relief</h1>
              <p className="text-xl mb-2">Your donation can make a difference in people's lives</p>
              <p className="text-white/80">100% of your contribution goes directly to relief efforts</p>
            </div>
          </div>
        </section>
        
        {/* Donation Section */}
        <section className="py-12">
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Donation Options */}
              <div className="lg:col-span-2">
                <h2 className="section-title">Choose Where to Donate</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {fundingCampaigns.map(campaign => (
                    <FundingCard key={campaign.id} campaign={campaign} />
                  ))}
                </div>
                
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4">How Your Donation Helps</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-muted p-6 rounded-lg">
                      <DollarSign className="h-8 w-8 text-primary mb-2" />
                      <h4 className="text-lg font-medium mb-2">$25</h4>
                      <p className="text-muted-foreground text-sm">Provides emergency food and water for one person for a week</p>
                    </div>
                    <div className="bg-muted p-6 rounded-lg">
                      <DollarSign className="h-8 w-8 text-primary mb-2" />
                      <h4 className="text-lg font-medium mb-2">$100</h4>
                      <p className="text-muted-foreground text-sm">Supplies emergency shelter materials for a family</p>
                    </div>
                    <div className="bg-muted p-6 rounded-lg">
                      <DollarSign className="h-8 w-8 text-primary mb-2" />
                      <h4 className="text-lg font-medium mb-2">$500</h4>
                      <p className="text-muted-foreground text-sm">Funds critical medical supplies for community clinics</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Donation Form */}
              <div className="lg:col-span-1">
                <Card className="sticky top-6">
                  <CardHeader>
                    <CardTitle>Make a Donation</CardTitle>
                    <CardDescription>Your support helps communities recover</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {isDonationSuccess ? (
                      <div className="text-center py-6">
                        <div className="bg-green-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                          <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold text-green-600 mb-2">Thank You!</h3>
                        <p className="text-muted-foreground">Your donation has been processed successfully.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleDonationSubmit} className="space-y-4">
                        {/* Selected Fund */}
                        <div>
                          <label className="text-sm font-medium">Selected Fund</label>
                          {selectedFund ? (
                            <div className="mt-1 p-3 bg-primary/10 rounded-md">
                              <p className="font-medium">
                                {fundingCampaigns.find(c => c.id === selectedFund)?.title}
                              </p>
                            </div>
                          ) : (
                            <div className="mt-1 p-3 bg-muted rounded-md">
                              <p className="text-muted-foreground">Please select a fund above</p>
                            </div>
                          )}
                        </div>
                        
                        {/* Donation Amount */}
                        <div>
                          <label className="text-sm font-medium">Donation Amount</label>
                          <div className="mt-1 relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              type="number"
                              value={donationAmount}
                              onChange={(e) => setDonationAmount(e.target.value ? Number(e.target.value) : '')}
                              placeholder="Enter amount"
                              className="pl-10"
                              min={1}
                            />
                          </div>
                          
                          <div className="grid grid-cols-3 gap-2 mt-2">
                            {predefinedAmounts.map(amount => (
                              <button
                                key={amount}
                                type="button"
                                className={`py-2 px-3 text-sm rounded-md transition-colors ${
                                  donationAmount === amount 
                                    ? 'bg-primary text-white' 
                                    : 'bg-muted hover:bg-muted/80'
                                }`}
                                onClick={() => setDonationAmount(amount)}
                              >
                                ${amount}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        {/* Donate Button */}
                        <Button 
                          type="submit" 
                          className="w-full mt-4"
                          disabled={!donationAmount || !selectedFund}
                        >
                          Donate Now
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </form>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-center border-t pt-4">
                    <p className="text-xs text-muted-foreground text-center">
                      Donations are tax-deductible. You will receive a receipt via email.
                    </p>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </section>
        
        {/* Transparency Section */}
        <section className="py-12 bg-muted">
          <div className="page-container">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Donation Transparency</h2>
              <p className="mb-8">
                We are committed to full transparency in how funds are allocated and used. Regular reports
                are published showing the impact of your donations.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-bold mb-2">85%</h3>
                  <p className="text-muted-foreground">Direct Aid to Victims</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-bold mb-2">10%</h3>
                  <p className="text-muted-foreground">Logistics & Distribution</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-bold mb-2">5%</h3>
                  <p className="text-muted-foreground">Administration</p>
                </div>
              </div>
            </div>
          </div>
        </section>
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

export default Funding;
