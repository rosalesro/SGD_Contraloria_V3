import api from "./api";

export async function login(username, password) {
  const response = await api.post("/auth/login", {
    username,
    password,
  });

  return response.data;
}

export function saveAuthSession(authData) {
  localStorage.setItem("access_token", authData.access_token);
  localStorage.setItem("auth_user", JSON.stringify(authData.user));
}

export function getAuthUser() {
  const user = localStorage.getItem("auth_user");

  if (!user) {
    return null;
  }

  return JSON.parse(user);
}

export function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("auth_user");
}
