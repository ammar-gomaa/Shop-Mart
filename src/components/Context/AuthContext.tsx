"use client";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import toast from "react-hot-toast";

interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  signup: (
    name: string,
    email: string,
    password: string,
    rePassword: string
  ) => Promise<boolean>;
  signin: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  isLoading: true,
  signup: async () => false,
  signin: async () => false,
  logout: () => {},
  isAuthenticated: false,
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default function AuthContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Check for existing token on mount
  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        console.log("Checking stored auth data:");
        console.log("Stored token:", storedToken);
        console.log("Stored user:", storedUser);

        if (storedToken && storedUser) {
          const parsedUser = JSON.parse(storedUser);
          console.log("Parsed user data:", parsedUser);
          console.log("User ID:", parsedUser?.id);
          console.log("User _id:", parsedUser?._id);

          setToken(storedToken);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error("Error checking auth:", error);
        // Clear invalid data
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const signup = async (
    name: string,
    email: string,
    password: string,
    rePassword: string
  ): Promise<boolean> => {
    try {
      if (password !== rePassword) {
        toast.error("Passwords do not match");
        return false;
      }

      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
            rePassword,
          }),
        }
      );

      const data = await response.json();

      console.log("Signup response:", data);

      if (data.message === "success" || data.status === "success") {
        toast.success("Account created successfully! Please sign in.");
        return true;
      } else {
        toast.error(data.message || "Failed to create account");
        return false;
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("Something went wrong. Please try again.");
      return false;
    }
  };

  const signin = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (data.message === "success") {
        const { token: authToken, user: userData } = data;

        console.log("Login successful:", { authToken, userData });
        console.log("User data structure:", userData);
        console.log("User ID field:", userData?.id);
        console.log("User _id field:", userData?._id);

        // Store token and user data
        localStorage.setItem("token", authToken);
        localStorage.setItem("user", JSON.stringify(userData));

        setToken(authToken);
        setUser(userData);

        // Force a small delay to ensure state updates
        setTimeout(() => {
          toast.success("Welcome back!");
        }, 100);

        return true;
      } else {
        // console.log("Login failed:", data);
        toast.error(data.message || "Invalid credentials");
        return false;
      }
    } catch (error) {
      console.error("Signin error:", error);
      toast.error("Something went wrong. Please try again.");
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    toast.success("Logged out successfully");
  };

  const isAuthenticated = !!token && !!user;

  // Debug log (remove in production)
  if (process.env.NODE_ENV === "development") {
    console.log("Auth state:", { user, token, isAuthenticated, isLoading });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        signup,
        signin,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
