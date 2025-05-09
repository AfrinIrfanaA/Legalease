import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { isValidID } from "@/lib/utils";

// User type definition
type User = {
  id: string;
  name: string;
  idType: "aadhar" | "voter";
};

// Authentication context type
type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (idType: string, id: string, password: string) => boolean;
  register: (name: string, idType: string, id: string, password: string) => void;
  logout: () => void;
};

// Create context with default values
const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: () => false,
  register: () => {},
  logout: () => {},
});

// Custom hook to use auth context
export const useAuth = () => useContext(AuthContext);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  // Store user data in localStorage
  const [storedUser, setStoredUser] = useLocalStorage<User | null>("lawmate_user", null);
  const [storedUsers, setStoredUsers] = useLocalStorage<Record<string, { name: string; password: string }>>("lawmate_users", {});
  
  // Local state to track authentication status
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!storedUser);
  
  // Set authentication status when storedUser changes
  useEffect(() => {
    setIsAuthenticated(!!storedUser);
  }, [storedUser]);

  // Login function
  const login = (idType: string, id: string, password: string): boolean => {
    if (!isValidID(idType, id)) {
      return false;
    }

    const userKey = `${idType}:${id}`;
    const userData = storedUsers[userKey];

    // Check if user exists and password matches
    if (userData && userData.password === password) {
      const user: User = {
        id,
        name: userData.name,
        idType: idType as "aadhar" | "voter",
      };
      
      setStoredUser(user);
      return true;
    }

    // If this is the first user or we're in demo mode, allow login with any password
    if (Object.keys(storedUsers).length === 0) {
      const defaultName = idType === "aadhar" ? "Aadhar User" : "Voter ID User";
      const user: User = {
        id,
        name: defaultName,
        idType: idType as "aadhar" | "voter",
      };
      
      // Also register this user
      const userKey = `${idType}:${id}`;
      setStoredUsers({
        ...storedUsers,
        [userKey]: { name: defaultName, password },
      });
      
      setStoredUser(user);
      return true;
    }

    return false;
  };

  // Register function
  const register = (name: string, idType: string, id: string, password: string): void => {
    if (!isValidID(idType, id)) {
      throw new Error(`Invalid ${idType === 'aadhar' ? 'Aadhar Card' : 'Voter ID'} format`);
    }

    const userKey = `${idType}:${id}`;
    
    // Check if user already exists
    if (storedUsers[userKey]) {
      throw new Error("User with this ID already exists");
    }

    // Register user
    setStoredUsers({
      ...storedUsers,
      [userKey]: { name, password },
    });

    // Automatically login after registration
    const user: User = {
      id,
      name,
      idType: idType as "aadhar" | "voter",
    };
    
    setStoredUser(user);
  };

  // Logout function
  const logout = () => {
    setStoredUser(null);
  };

  // Auth context value
  const value = {
    user: storedUser,
    isAuthenticated,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
