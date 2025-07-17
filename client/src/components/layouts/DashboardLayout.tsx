import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/context/AuthContext";
import { generateInitials } from "@/lib/utils";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Moon, Sun, Home, MessageSquare, FileText, 
  BarChart2, Users, HelpCircle, Settings, 
  ChevronDown, Menu, X, LogOut, User, 
  Bell, Search, Shield 
} from "lucide-react";
import image from "./law.png";
interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

const NAVIGATION_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Legal Chatbot", href: "/chatbot", icon: MessageSquare },
  { name: "Document Generator", href: "/document-generator", icon: FileText },
  { name: "Success Predictor", href: "/success-predictor", icon: BarChart2 },
  { name: "Lawyer Recommendations", href: "/lawyer-recommendations", icon: Users },
  { name: "Legal Quiz", href: "/legal-quiz", icon: HelpCircle },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  
  // Close mobile menu on location change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Handle window resize to auto-close mobile menu on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Toggle theme function
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 flex flex-col md:flex-row">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-72 bg-white dark:bg-slate-800 shadow-xl border-r border-slate-200 dark:border-slate-700 relative z-10">
        <div className="p-5 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-primary-50 to-white dark:from-slate-800 dark:to-slate-800">
          <div className="flex items-center">
            <div className="h-10 w-10 relative mr-3">
              <img 
                src={image} 
                alt="LawMate Logo" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">LawMate</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Your personal legal assistant</p>
            </div>
          </div>
        </div>
        
        <div className="px-4 py-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-600 focus:border-transparent"
            />
          </div>
        </div>
        
        <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
          <div className="mb-3 px-3 py-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Main Menu</h3>
          </div>
          
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center p-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-900/10 text-primary-700 dark:text-primary-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50"
                }`}
              >
                <div className={`p-1.5 rounded-lg mr-3 ${
                  isActive 
                    ? "bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-sm" 
                    : "bg-slate-200 dark:bg-slate-700"
                }`}>
                  <Icon className="h-4 w-4" />
                </div>
                {item.name}
                
                {item.name === "Legal Chatbot" && (
                  <span className="ml-auto bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs px-2 py-0.5 rounded-full">New</span>
                )}
              </Link>
            );
          })}
          
          <div className="mt-8 mb-3 px-3 py-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Resources</h3>
          </div>
          
          <div className="p-4 mx-2 rounded-xl bg-gradient-to-br from-primary-50 to-white dark:from-primary-900/20 dark:to-slate-800 border border-primary-100 dark:border-primary-900/30 shadow-sm">
            <h4 className="font-medium text-slate-800 dark:text-white text-sm">Need expert help?</h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Connect with specialized lawyers in your area</p>
            <Button size="sm" variant="default" className="mt-3 w-full text-xs bg-primary-600 hover:bg-primary-700">
              Find a Lawyer
            </Button>
          </div>
        </nav>
        
        <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/90">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 cursor-pointer transition-colors">
                <Avatar className="h-10 w-10 border-2 border-white dark:border-slate-700 shadow-sm">
                  <AvatarFallback className="bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 text-primary-700 dark:text-primary-300 font-medium">
                    {generateInitials(user?.name || "")}
                  </AvatarFallback>
                </Avatar>
                <div className="ml-3 flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{user?.name || "User"}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">ID: {user?.id || "12345"}</p>
                </div>
                
                <ChevronDown className="h-4 w-4 text-slate-500 dark:text-slate-400 ml-2" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-1 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
              <Link href="/settings">
                <DropdownMenuItem className="cursor-pointer rounded-lg transition-colors hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white p-2.5">
                  <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/30 mr-2">
                    <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span>My Profile</span>
                </DropdownMenuItem>
              </Link>
              <Link href="/settings">
                <DropdownMenuItem className="cursor-pointer rounded-lg transition-colors hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white p-2.5">
                  <div className="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-900/30 mr-2">
                    <Settings className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span>Settings</span>
                </DropdownMenuItem>
              </Link>
              <DropdownMenuSeparator className="my-1 bg-slate-200 dark:bg-slate-700" />
              <DropdownMenuItem 
                className="cursor-pointer rounded-lg p-2.5 text-red-600 dark:text-red-400 transition-colors hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-700 dark:hover:text-red-300" 
                onClick={logout}
              >
                <div className="p-1.5 rounded-lg bg-red-100 dark:bg-red-900/30 mr-2">
                  <LogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
                </div>
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
      )}
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-y-0 left-0 z-50 w-80 bg-white dark:bg-slate-800 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out">
          <div className="p-5 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-primary-50 to-white dark:from-slate-800 dark:to-slate-800">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className="h-10 w-10 relative mr-3">
                  <img 
                    src="/law.png" 
                    alt="LawMate Logo" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800 dark:text-white">LawMate</h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Your personal legal assistant</p>
                </div>
              </div>
              
              <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          <div className="px-4 py-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-600 focus:border-transparent"
              />
            </div>
          </div>
          
          <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
            <div className="mb-3 px-3 py-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Main Menu</h3>
            </div>
            
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center p-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-900/10 text-primary-700 dark:text-primary-400 shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className={`p-1.5 rounded-lg mr-3 ${
                    isActive 
                      ? "bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-sm" 
                      : "bg-slate-200 dark:bg-slate-700"
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  {item.name}
                  
                  {item.name === "Legal Chatbot" && (
                    <span className="ml-auto bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs px-2 py-0.5 rounded-full">New</span>
                  )}
                </Link>
              );
            })}
            
            <div className="mt-8 mb-3 px-3 py-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Resources</h3>
            </div>
            
            <div className="p-4 mx-2 rounded-xl bg-gradient-to-br from-primary-50 to-white dark:from-primary-900/20 dark:to-slate-800 border border-primary-100 dark:border-primary-900/30 shadow-sm">
              <h4 className="font-medium text-slate-800 dark:text-white text-sm">Need expert help?</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Connect with specialized lawyers in your area</p>
              <Button size="sm" variant="default" className="mt-3 w-full text-xs bg-primary-600 hover:bg-primary-700">
                Find a Lawyer
              </Button>
            </div>
          </nav>
          
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/90">
            <div className="flex items-center p-2">
              <Avatar className="h-10 w-10 border-2 border-white dark:border-slate-700 shadow-sm">
                <AvatarFallback className="bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 text-primary-700 dark:text-primary-300 font-medium">
                  {generateInitials(user?.name || "")}
                </AvatarFallback>
              </Avatar>
              <div className="ml-3">
                <p className="text-sm font-medium text-slate-800 dark:text-white">{user?.name || "User"}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">ID: {user?.id || "12345"}</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={logout} className="text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/10">
                <LogOut className="h-4 w-4 mr-1.5" />
                Logout
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={toggleTheme}
                className="border-slate-200 dark:border-slate-700"
              >
                {theme === "dark" ? <Sun className="h-4 w-4 mr-1.5" /> : <Moon className="h-4 w-4 mr-1.5" />}
                {theme === "dark" ? "Light" : "Dark"}
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsMobileMenuOpen(true)} 
                className="mr-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <Menu className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </Button>
              
              <div className="flex items-center">
                <div className="h-8 w-8 relative mr-2">
                  <img 
                    src="/law.png" 
                    alt="LawMate Logo" 
                    width={32} 
                    height={32} 
                    className="object-contain"
                  />
                </div>
                <h1 className="text-lg font-bold text-slate-800 dark:text-white">LawMate</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <Bell className="h-5 w-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              
              <Avatar className="h-8 w-8 border-2 border-white dark:border-slate-700 shadow-sm">
                <AvatarFallback className="bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 text-primary-700 dark:text-primary-300 text-sm">
                  {generateInitials(user?.name || "")}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
          
          {/* Mobile Title Header */}
          <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-700/80">
            <h1 className="text-xl font-bold text-slate-800 dark:text-white">{title}</h1>
          </div>
        </header>
        
        {/* Desktop Header */}
        <header className="hidden md:block sticky top-0 z-30">
          <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between px-6 py-4">
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white">{title}</h1>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search..." 
                    className="w-64 pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-600 focus:border-transparent"
                  />
                </div>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 relative"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  className="text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </div>
        </header>
        
        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 py-4 px-6 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} LawMate. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}