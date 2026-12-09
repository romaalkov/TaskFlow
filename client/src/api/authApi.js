import { request } from "./tasksApi.js";
export const register = (values) =>
  request("/auth/register", { method: "POST", body: JSON.stringify(values) });
export const login = (values) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(values) });
export const logout = () => request("/auth/logout", { method: "POST" });
export const getMe = () => request("/auth/me");
