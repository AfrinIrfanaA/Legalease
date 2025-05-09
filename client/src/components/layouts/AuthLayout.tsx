import { useTheme } from "@/components/ThemeProvider";
import { Sun, Moon, BarChart2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-slate-600 dark:text-slate-300"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>
      
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="flex items-center">
            <div className="p-2 bg-primary-600 rounded-lg">
              <BarChart2 className="h-8 w-8 text-white" />
            </div>
            <h1 className="ml-2 text-2xl font-bold text-slate-800 dark:text-white">LawMate</h1>
          </div>
        </div>
        
        {children}
      </div>
    </div>
  );
}
