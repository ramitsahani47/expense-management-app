import request from "supertest";
import app from "../../app";

export const createExpense = async (
  accessToken: string,
  title = "Pizza",
  amount = 500,
  category = "Food",
) => {
  const response = await request(app)
    .post("/api/expenses")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      title,
      amount,
      category,
    });

  return response.body.data;
};
