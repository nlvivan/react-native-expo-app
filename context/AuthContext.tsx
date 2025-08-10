import axiosInstance from "@/config/axiosConfig";
import { useStorageState } from "@/hooks/useStorageState";
import axios from "axios";
import { router } from "expo-router";
import { createContext, PropsWithChildren, useContext, useEffect } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  creadits: number | null;
}

interface AuthContextType {
  signIn: (token: string, user: User) => void;
  Signout: () => void;
  session?: string | null;
  user?: User | null;
  isLoading: boolean;
  updateUser: (userData: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  signIn: () => null,
  Signout: () => null,
  session: null,
  user: null,
  isLoading: false,
  updateUser: async () => {},
});

export function useSession() {
  const value = useContext(AuthContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useSession must be used within a <SessionProvider>");
    }
  }

  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState("session");
  const [[, user], setUser] = useStorageState("user");

  const updateUser = async (userData: any) => {
    await setUser(userData);
  };

  const handleSignOut = async () => {
    try {
      if (session) {
        await axiosInstance.post("/api/logout", null, {
          headers: {
            Authorization: `Bearer ${session}`,
          },
        });

        await setSession(null);
        await setUser(null);
        router.replace("/SignIn");
      }
    } catch (error) {}
  };

  const loadUserInfo = async (token: string) => {
    try {
      const response = await axiosInstance.get("/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(JSON.stringify(response.data));
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setSession(null);
        setUser(null);
        router.replace("/SignIn");
      } else {
        console.log(error);
      }
    }
  };

  useEffect(() => {
    if (session) {
      loadUserInfo(session);
    }
  }, [session]);

  const parseduser = user
    ? (() => {
        try {
          return JSON.parse(user);
        } catch (error) {
          console.log(error);
          return null;
        }
      })()
    : null;

  const handleUpdateUser = async (userData: any) => {
    try {
      const userString = JSON.stringify(userData);
      await setUser(userString);
    } catch (error) {
      console.log(error);
      return null;
    }
  };

  const handleSignIn = async (token: string, user: User) => {
    try {
      await setSession(token);
      await setUser(JSON.stringify(user));
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        signIn: handleSignIn,
        Signout: handleSignOut,
        session,
        user: parseduser,
        isLoading,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
