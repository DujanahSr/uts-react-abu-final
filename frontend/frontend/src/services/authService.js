const BASE_URL = "http://localhost:3000/api/auth";

// REGISTER
export const registerUser = async (data) => {

  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data),
    credentials: "include"
  });

  return res.json();
};


// LOGIN
export const loginUser = async (data) => {

  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data),
    credentials: "include"
  });

  return res.json();
};


// LOGOUT
export const logoutUser = async () => {

  const res = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
    credentials: "include"
  });

  return res.json();
};