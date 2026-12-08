export type Lawyer = {
  id: string;
  name: string;
  image: string;
  specialization: string;
  experience: number;
  rating: number;
  reviews: number;
  location: string;
  court: string;
  languages: string[];
  cases: number;
  expertise: string[];
  fee: number | null;
  cities: string[];
  availability?: string[];
  matchScore?: number;
  matchReasons?: string[];
};

export const lawyers: Lawyer[] = [
  {
    id: "1",
    name: "Adv. Vikram Bhalla",
    image: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=500",
    specialization: "Criminal Law Specialist",
    experience: 12,
    rating: 4.5,
    reviews: 126,
    location: "Delhi",
    court: "Delhi High Court",
    languages: ["English", "Hindi"],
    cases: 200,
    expertise: ["Criminal Law", "NDPS Cases", "Trial Expert"],
    fee: 2500,
    cities: ["Delhi", "Gurgaon", "Noida"]
  },
  {
    id: "2",
    name: "Adv. Priya Sharma",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=500",
    specialization: "Family Law Expert",
    experience: 8,
    rating: 5.0,
    reviews: 89,
    location: "Mumbai",
    court: "Mumbai Family Court",
    languages: ["English", "Hindi", "Marathi"],
    cases: 150,
    expertise: ["Family Law", "Divorce", "Child Custody"],
    fee: 3000,
    cities: ["Mumbai", "Thane", "Navi Mumbai"]
  },
  {
    id: "3",
    name: "Adv. Rajesh Kumar",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=500",
    specialization: "Property Law Specialist",
    experience: 15,
    rating: 4.0,
    reviews: 102,
    location: "Bangalore",
    court: "Karnataka High Court",
    languages: ["English", "Kannada"],
    cases: 230,
    expertise: ["Property Law", "Real Estate", "Land Disputes"],
    fee: 3500,
    cities: ["Bangalore", "Mysore", "Hubli"]
  },
  {
    id: "4",
    name: "Adv. Anjali Desai",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=500",
    specialization: "Corporate Law Expert",
    experience: 10,
    rating: 4.7,
    reviews: 78,
    location: "Chennai",
    court: "Madras High Court",
    languages: ["English", "Tamil", "Hindi"],
    cases: 180,
    expertise: ["Corporate Law", "Intellectual Property", "Contracts"],
    fee: 4000,
    cities: ["Chennai", "Coimbatore", "Madurai"]
  },
  {
    id: "5",
    name: "Adv. Sunil Mehta",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=500",
    specialization: "Civil Litigation Expert",
    experience: 18,
    rating: 4.8,
    reviews: 143,
    location: "Delhi",
    court: "Supreme Court",
    languages: ["English", "Hindi", "Punjabi"],
    cases: 300,
    expertise: ["Civil Law", "Constitutional Law", "Public Interest Litigation"],
    fee: 5000,
    cities: ["Delhi", "Chandigarh", "Lucknow"]
  },
  {
    id: "6",
    name: "Adv. Meera Gupta",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=500",
    specialization: "Labor Law Specialist",
    experience: 9,
    rating: 4.3,
    reviews: 67,
    location: "Hyderabad",
    court: "Telangana Labor Court",
    languages: ["English", "Hindi", "Telugu"],
    cases: 140,
    expertise: ["Labor Law", "Employment Disputes", "Industrial Relations"],
    fee: 2800,
    cities: ["Hyderabad", "Secunderabad", "Warangal"]
  }
];

export const cities = [
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Chennai",
  "Hyderabad",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow"
];

export const specializations = [
  "All Specializations",
  "Criminal Law",
  "Civil Law",
  "Family Law",
  "Corporate Law",
  "Property Law",
  "Constitutional Law",
  "Labor Law",
  "Tax Law",
  "Intellectual Property"
];

export const experienceLevels = [
  { value: "0", label: "Any Experience" },
  { value: "5", label: "5+ Years" },
  { value: "10", label: "10+ Years" },
  { value: "15", label: "15+ Years" },
  { value: "20", label: "20+ Years" }
];
