// Convenient access to auth state.
import { useSelector } from "react-redux";

export const useAuth = () => {
  const { user, isLoading, isInitialized } = useSelector((s) => s.auth);
  return {
    user,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === "admin",
    isLoading,
    isInitialized,
  };
};
