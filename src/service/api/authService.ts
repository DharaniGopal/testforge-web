import Https from "../Https";

export const loginApi = async (
  userId: string,
  password: string
) => {
  const response = await Https.post("/auth/login", {
    userId,
    password,
  });

  return response.data;
};