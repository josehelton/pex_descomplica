import { useContext } from "react";
import { AuthContext } from "./AuthContext"; // se o AuthContext for exportado

export function useAuth() {
  return useContext(AuthContext);
}