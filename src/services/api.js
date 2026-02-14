const BASE_URL = "http://localhost:8080";

export const registerUser = async (username, role) => {
  return fetch(`${BASE_URL}/users/register?username=${username}&role=${role}`, {
    method: "POST",
  }).then(res => res.json());
};

export const getPatients = async () => {
  return fetch(`${BASE_URL}/api/patients`).then(res => res.json());
};

export const addPatient = async (name) => {
  return fetch(`${BASE_URL}/api/patients?name=${name}`, {
    method: "POST",
  }).then(res => res.json());
};
