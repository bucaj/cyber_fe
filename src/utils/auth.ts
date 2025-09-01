import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  role: "admin" | "user";
}

export function getUserRole(): JwtPayload["role"] | null {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return decoded.role;
  } catch {
    return null;
  }
}

export const getToken = () => localStorage?.getItem("token") || undefined;