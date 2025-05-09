import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { lawyers, cities, specializations, experienceLevels, type Lawyer } from "@/data/lawyerData";
import { Star, MapPin, Briefcase, Globe, Languages, Award, Mail, Phone, Calendar, Copy, CheckCheck } from "lucide-react";

export default function LawyerRecommendations() {
  const [filteredLawyers, setFilteredLawyers] = useState<Lawyer[]>(lawyers);
  const [selectedCity, setSelectedCity] = useState<string>("All Cities");
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>("All Specializations");
  const [selectedExperience, setSelectedExperience] = useState<string>("0");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Apply filters when any filter changes
  useEffect(() => {
    let results = [...lawyers];
    
    // Filter by city if not "All Cities"
    if (selectedCity !== "All Cities") {
      results = results.filter(lawyer => lawyer.cities.includes(selectedCity));
    }
    
    // Filter by specialization if not "All Specializations"
    if (selectedSpecialization !== "All Specializations") {
      results = results.filter(lawyer => 
        lawyer.expertise.some(exp => 
          exp.toLowerCase().includes(selectedSpecialization.toLowerCase())
        ) || 
        lawyer.specialization.toLowerCase().includes(selectedSpecialization.toLowerCase())
      );
    }
    
    // Filter by experience
    const minExperience = parseInt(selectedExperience, 10);
    if (minExperience > 0) {
      results = results.filter(lawyer => lawyer.experience >= minExperience);
    }
    
    // Filter by search query if not empty
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      results = results.filter(lawyer => 
        lawyer.name.toLowerCase().includes(query) ||
        lawyer.specialization.toLowerCase().includes(query) ||
        lawyer.location.toLowerCase().includes(query) ||
        lawyer.expertise.some(exp => exp.toLowerCase().includes(query))
      );
    }
    
    setFilteredLawyers(results);
  }, [selectedCity, selectedSpecialization, selectedExperience, searchQuery]);

  // Handle connect button click
  const handleConnect = (lawyer: Lawyer) => {
    setSelectedLawyer(lawyer);
    setContactModalOpen(true);
  };

  // Handle copy to clipboard
  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Reset filters
  const resetFilters = () => {
    setSelectedCity("All Cities");
    setSelectedSpecialization("All Specializations");
    setSelectedExperience("0");
    setSearchQuery("");
  };

  return (
    <DashboardLayout title="Lawyer Recommendations">
      <div className="space-y-6">
        <Card className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Find the Right Lawyer</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Connect with legal experts specialized in your type of case</p>
        </Card>
        
        {/* Search and Filters Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Search Lawyers</CardTitle>
            <CardDescription>Filter by location, specialization, and experience</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Search by name or expertise"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                />
              </div>
              
              <div>
                <Label htmlFor="city">Location</Label>
                <Select
                  value={selectedCity}
                  onValueChange={(value) => setSelectedCity(value)}
                >
                  <SelectTrigger id="city">
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Cities">All Cities</SelectItem>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="specialization">Specialization</Label>
                <Select
                  value={selectedSpecialization}
                  onValueChange={(value) => setSelectedSpecialization(value)}
                >
                  <SelectTrigger id="specialization">
                    <SelectValue placeholder="Select specialization" />
                  </SelectTrigger>
                  <SelectContent>
                    {specializations.map((spec) => (
                      <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="experience">Experience</Label>
                <Select
                  value={selectedExperience}
                  onValueChange={(value) => setSelectedExperience(value)}
                >
                  <SelectTrigger id="experience">
                    <SelectValue placeholder="Min experience" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceLevels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2">
              <Button variant="default" size="sm" onClick={() => setFilteredLawyers(lawyers)}>
                Search Lawyers
              </Button>
              <Button variant="outline" size="sm" onClick={resetFilters}>
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Lawyer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLawyers.length > 0 ? (
            filteredLawyers.map((lawyer) => (
              <Card key={lawyer.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex items-start">
                    <img 
                      src={lawyer.image} 
                      alt={lawyer.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700"
                    />
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-slate-800 dark:text-white">{lawyer.name}</h4>
                      <p className="text-sm text-primary-600 dark:text-primary-400">{lawyer.specialization}</p>
                      <div className="flex items-center mt-1">
                        <div className="flex">
                          {[...Array(Math.floor(lawyer.rating))].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current text-yellow-400" />
                          ))}
                          {lawyer.rating % 1 !== 0 && (
                            <Star className="h-3 w-3 fill-current text-yellow-400" strokeWidth={0} fill="url(#half-star)" />
                          )}
                          {[...Array(5 - Math.ceil(lawyer.rating))].map((_, i) => (
                            <Star key={i} className="h-3 w-3 text-slate-300 dark:text-slate-600" />
                          ))}
                        </div>
                        <span className="ml-1 text-xs text-slate-600 dark:text-slate-400">
                          {lawyer.rating} ({lawyer.reviews} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t dark:border-slate-700">
                    <div className="flex justify-between text-sm">
                      <div>
                        <div className="flex items-center text-slate-700 dark:text-slate-300">
                          <Briefcase className="h-4 w-4 mr-2 text-slate-400" />
                          <span>{lawyer.experience}+ years exp.</span>
                        </div>
                        <div className="flex items-center mt-1 text-slate-700 dark:text-slate-300">
                          <MapPin className="h-4 w-4 mr-2 text-slate-400" />
                          <span>{lawyer.court}</span>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center text-slate-700 dark:text-slate-300">
                          <Award className="h-4 w-4 mr-2 text-slate-400" />
                          <span>{lawyer.cases}+ cases</span>
                        </div>
                        <div className="flex items-center mt-1 text-slate-700 dark:text-slate-300">
                          <Languages className="h-4 w-4 mr-2 text-slate-400" />
                          <span>{lawyer.languages.join(", ")}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t dark:border-slate-700">
                    <div className="flex flex-wrap gap-2">
                      {lawyer.expertise.map((exp, i) => {
                        const bgColors = [
                          "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
                          "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
                          "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                        ];
                        return (
                          <span 
                            key={i} 
                            className={`px-2 py-1 text-xs font-medium rounded-full ${bgColors[i % bgColors.length]}`}
                          >
                            {exp}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
                
                <div className="px-5 py-3 bg-slate-50 dark:bg-slate-700/30 flex justify-between items-center">
                  <div>
                    <span className="text-sm font-medium text-slate-800 dark:text-white">₹{lawyer.fee}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">/consultation</span>
                  </div>
                  <Button 
                    onClick={() => handleConnect(lawyer)}
                    className="px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded"
                  >
                    Connect Now
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="mx-auto w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center mb-4">
                <Globe className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300">No lawyers found</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Try adjusting your filters or search for different keywords
              </p>
              <Button 
                variant="link" 
                onClick={resetFilters}
                className="mt-4"
              >
                Reset all filters
              </Button>
            </div>
          )}
        </div>
        
        {filteredLawyers.length > 0 && (
          <div className="flex justify-center mt-6">
            <Button variant="outline">Load More Lawyers</Button>
          </div>
        )}
      </div>
      
      {/* SVG definitions for half-filled star */}
      <svg width="0" height="0" className="hidden">
        <defs>
          <linearGradient id="half-star" x1="0" x2="100%" y1="0" y2="0">
            <stop offset="50%" stopColor="currentColor" />
            <stop offset="50%" stopColor="transparent" strokeWidth="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Contact Details Modal */}
      <Dialog open={contactModalOpen} onOpenChange={setContactModalOpen}>
        <DialogContent className="sm:max-w-md">
          {selectedLawyer && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedLawyer.image} 
                    alt={selectedLawyer.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700"
                  />
                  <div>
                    <DialogTitle className="text-xl">{selectedLawyer.name}</DialogTitle>
                    <DialogDescription className="text-primary-600 dark:text-primary-400">
                      {selectedLawyer.specialization}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="text-sm">
                  <p className="text-slate-500 dark:text-slate-400 mb-3">
                    Contact information for {selectedLawyer.name}
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Phone */}
                  <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary-100 dark:bg-primary-900/30 p-2 rounded-full">
                        <Phone className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Phone</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">+91 {Math.floor(9000000000 + Math.random() * 1000000000)}</div>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => copyToClipboard(`+91 ${Math.floor(9000000000 + Math.random() * 1000000000)}`, 'phone')}
                      className="h-8 w-8 p-0"
                    >
                      {copiedField === 'phone' ? (
                        <CheckCheck className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {/* Email */}
                  <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary-100 dark:bg-primary-900/30 p-2 rounded-full">
                        <Mail className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Email</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                          {selectedLawyer.name.toLowerCase().replace(/\s+/g, '.')}@lawfirm.com
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => copyToClipboard(`${selectedLawyer.name.toLowerCase().replace(/\s+/g, '.')}@lawfirm.com`, 'email')}
                      className="h-8 w-8 p-0"
                    >
                      {copiedField === 'email' ? (
                        <CheckCheck className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {/* Office */}
                  <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary-100 dark:bg-primary-900/30 p-2 rounded-full">
                        <MapPin className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Office</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                          {selectedLawyer.location}, {selectedLawyer.cities[0]}
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => copyToClipboard(`${selectedLawyer.location}, ${selectedLawyer.cities[0]}`, 'address')}
                      className="h-8 w-8 p-0"
                    >
                      {copiedField === 'address' ? (
                        <CheckCheck className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {/* Availability */}
                  <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary-100 dark:bg-primary-900/30 p-2 rounded-full">
                        <Calendar className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Availability</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                          Mon-Fri, 10:00 AM - 6:00 PM
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter className="sm:justify-start">
                <div className="flex flex-col w-full sm:flex-row gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setContactModalOpen(false)}
                    className="w-full sm:w-auto"
                  >
                    Close
                  </Button>
                  <Button 
                    className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700"
                    onClick={() => {
                      alert(`Request sent to ${selectedLawyer.name}. They will contact you shortly.`);
                      setContactModalOpen(false);
                    }}
                  >
                    Send Request
                  </Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
