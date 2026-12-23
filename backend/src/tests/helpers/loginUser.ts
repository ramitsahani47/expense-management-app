import request from "supertest";
import app from "../../app";

export const loginUser = async (email: string, password: string) => {
  const response = await request(app).post("/api/users/login").send({
    email,
    password,
  });

  return response.body.data.accessToken;
};
