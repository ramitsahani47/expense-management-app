import request from "supertest";
import app from "../../app";
import { generateEmail } from "./generateEmail";
import { loginUser } from "./loginUser";

export const createTestUser = async () => {
  const email = generateEmail("user");
  const password = "123456";

  await request(app).post("/api/users").send({
    name: "Test User",
    email,
    password,
  });

  const accessToken = await loginUser(email, password);

  return {
    email,
    password,
    accessToken,
  };
};
