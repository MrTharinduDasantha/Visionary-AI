// Live credit balance subscription.
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBalance } from "../app/features/creditSlice";
import { useAuth } from "./useAuth";

export const useCredits = ({ autoFetch = true } = {}) => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  const { balance } = useSelector((s) => s.credit);

  useEffect(() => {
    if (autoFetch && isAuthenticated) {
      dispatch(fetchBalance());
    }
  }, [autoFetch, isAuthenticated, dispatch]);

  const refresh = () => dispatch(fetchBalance());

  return { balance, refresh };
};
