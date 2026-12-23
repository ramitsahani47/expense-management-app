import request from "supertest";
import app from "../app";
import { pool } from "../config/db";
import { generateEmail } from "./helpers/generateEmail";
import { loginUser } from "./helpers/loginUser";
import { createTestUser } from "./helpers/createTestUser";
import { createExpense } from "./helpers/createExpense";
 


describe("Authentication API", () => {
  test("should create a new user", async () => {
    const email = generateEmail("test");


    const response = await request(app).post("/api/users").send({
      name: "Test User",
      email,
      password: "123456",
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("User created successfully");
    expect(response.body.data).toHaveProperty("id");
    expect(response.body.data.email).toBe(email);
  });

  // second test

  test("should not register duplicate email", async () => {
    const email = generateEmail("duplicate");

    // First registration
    await request(app).post("/api/users").send({
      name: "Test",
      email,
      password: "123456",
    });

    // second registration with same email

    const response = await request(app).post("/api/users").send({
      name: "Test",
      email,
      password: "123456",
    });
      
      console.log(response.body);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Email already exists");
  });
    
    
    
    test("should login successfully", async () => {
        const email = generateEmail("login");
        const password = "123456";


        // Register user First

        await request(app)
            .post("/api/users")
            .send({
                name: "Login User",
                email,
                password
            });
        
        
        // Login

        const response = await request(app)
            .post("/api/users/login")
            .send({
                email,
                password
            });
        
        
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Login successfull");
        expect(response.body.data).toHaveProperty("accessToken");
        expect(response.body.data).toHaveProperty("refreshToken");
        expect(response.body.data.user.email).toBe(email);

    });    
    

    test("should not login with wrong password", async () => {
        const email = generateEmail("wrongpass");
        const password = "123456";


        // Register 
        await request(app)
            .post("/api/users")
            .send({
                name: "Wrong Password user",
                email,
                password
            });
        
        // Login with wrong password

        const response = await request(app)
            .post("/api/users/login")
            .send({
                name: "Wrong Password User",
                email,
                password: "wrongpassword"
            });
        
        
        console.log(response.status);
        console.log(response.body);
        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Invalid email or password");
    });



  test("should not login with unregistered email", async () => {
    const response = await request(app).post("/api/users/login").send({
      name: "login with unregistered email",
      email: generateEmail("nouser"),
      password: "123456"
    });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid email or password")
  });




  test("should refresh access token", async () => {
    const email = generateEmail("refresh");
    const password = "123456";

    // Register

    await request(app)
      .post("/api/users")
      .send({
        name: "Refresh User",
        email,
        password
      });
    
    
    
    // Login

    const loginResponse = await request(app)
      .post("/api/users/login")
      .send({
        email,
        password
      });
    
    
    const refreshToken = loginResponse.body.data.refreshToken;

    // Refresh Access token
    const response = await request(app)
      .post("/api/users/refresh_token")
      .send({
        refresh_token: refreshToken
      });
    
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Access token refreshed");
    expect(response.body.data).toHaveProperty("accessToken");
  });




  test("should not create expense without token", async () => {
    const response = await request(app)
      .post("/api/expenses")
      .send({
        title: "Pizza",
        amount: 500,
        category: "Food"
      });
    
    
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Authorization header missing");
  });


  test("should create expense with valid token", async () => {
    const email = generateEmail("expense");
    const password = "123456";

    // Register
    await request(app)
      .post("/api/users")
      .send({
        name: "Expense User",
        email,
        password
      });
    
    
    // login
    const accessToken = await loginUser(email, password);

    // Create Expense
    const response = await request(app)
      .post("/api/expenses")
      .set("Authorization",`Bearer ${accessToken}`)
      .send({
        title: "Pizza",
        amount: 500,
        category:"Food"
      });
    
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Expense created successfully");

    expect(response.body.data.title).toBe("Pizza");
    expect(Number(response.body.data.amount)).toBe(500);
    expect(response.body.data.category).toBe("Food");
  });


  test("should get all expenses", async () => {
    const email = generateEmail("expenses");
    const password = "123456";


    // Register
    await request(app)
      .post("/api/users")
      .send({
        name: "Expense User",
        email,
        password
      });
    
    
    // Login 
    const accessToken = await loginUser(email, password);


    // Create expense - 1
    await request(app)
      .post("/api/expenses")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "egg",
        amount: 100,
        category: "Food"
      });
    
    
    // Create expense - 2
    await request(app)
      .post("/api/expenses")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "milk",
        amount: 100,
        category: "Food",
      });
    
    
    
    const resposne = await request(app)
      .get("/api/expenses")
      .set("Authorization", `Bearer ${accessToken}`);
    
        
    
    expect(resposne.status).toBe(200);
    expect(resposne.body.success).toBe(true);
    expect(Array.isArray(resposne.body.data.expenses)).toBe(true);
    expect(resposne.body.data.expenses.length).toBeGreaterThanOrEqual(2);
  });


  test("should get expense by id", async () => {
    const email = generateEmail("expenseid");
    const password = "123456";



    // Register
    await request(app)
      .post("/api/users")
      .send({
        name: "Expense User",
        email,
        password
      });
    
    
    // Login
    const accessToken = await loginUser(email, password);

    // Create expense

    const createResponse = await request(app)
      .post("/api/expenses")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "Laptop",
        amount: 70000,
        category: "Electronics",
      });
    
    
    // Expense Id
    const expenseId = createResponse.body.data.id;


    // Get Expense By Id
    
    const response = await request(app)
      .get(`/api/expenses/${expenseId}`)
      .set("Authorization", `Bearer ${accessToken}`);
    
    
    console.log(createResponse.body);
    console.log(expenseId);

    console.log(response.status);
    console.log(response.body);
    
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true)
   expect(response.body.data.id).toBe(expenseId)
   expect(response.body.data.title).toBe("Laptop");

   expect(Number(response.body.data.amount)).toBe(70000);

   expect(response.body.data.category).toBe("Electronics");

  });



  test("should update expense", async () => {
    const email = generateEmail("update");
    const password = "123456";


    // Register 
    await request(app)
      .post("/api/users")
      .send({
        name: "Update User",
        email,
        password
      });
    
    
    // Login
    const accessToken = await loginUser(email, password);
    
    const createResponse = await request(app)
      .post("/api/expenses")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "chicken",
        amount: 70000,
        category: "Food",
      });
    
    
    const expenseId = createResponse.body.data.id;

    // Update Expense

    const response = await request(app)
      .put(`/api/expenses/${expenseId}`)
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "MacBook",
        amount: 90000,
        category: "Office",
      });
    
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Expense updated successfully");


    expect(response.body.data.title).toBe("MacBook");
    expect(Number(response.body.data.amount)).toBe(90000);
    expect(response.body.data.category).toBe("Office");

  });



  test("should delete expense", async () => {
    const email = generateEmail("delete");
    const password = "123456";


    // Register
    await request(app)
      .post("/api/users")
      .send({
        name: "Delete User",
        email,
        password
      });
    
    
    // Login
    const accessToken = await loginUser(email, password);


    // Create expense3

    const createExpenseResponse = await request(app)
      .post("/api/expenses")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "Tv",
        amount: 20000,
        category: "Electronics"
      });
    
    
    
    const expenseId = createExpenseResponse.body.data.id;


    // Delete expense
    const response = await request(app)
      .delete(`/api/expenses/${expenseId}`)
      .set("Authorization", `Bearer ${accessToken}`)
      
    
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.message).toBe("Expense deleted successfully");

  });


  // Negative Testing

  test("should return 404 for invalid expense id", async () => {
    const email = generateEmail("invalidget");
    const password = "123456";


    // Register
    await request(app)
      .post("/api/users")
      .send({
        name: "Test User",
        email,
        password
      });
    
    
    // Login
    const accessToken = await loginUser(email, password);


    // Get invalid expense
    const response = await request(app)
      .get("/api/expenses/999999")
      .set("Authorization", `Bearer ${accessToken}`)
    
    
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Expense not found")
  });



  test("should return 404 while updating invalid expense", async () => {
    const email = generateEmail("invalidupdate");
    const password = "123456";


    await request(app)
      .post("/api/users")
      .send({
        name: "Test user",
        email,
        password
      });
    
    
    
    // Login
    const accessToken = await loginUser(email, password);


    const response = await request(app)
      .put("/api/expenses/999999")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "Updated",
        amount: 1000,
        category: "Food",
      });
    
    console.log(response.status);
    console.log(response.body);
    
    
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Expense not found");
  });


  test("should return 404 while deleting invalid expense", async () => {
    const email = generateEmail("invaliddelete");
    const password = "123456";


    await request(app)
      .post("/api/users")
      .send({
        name: "Test user",
        email,
        password
      });
    
    
    
    // Login
    const accessToken = await loginUser(email, password);

    const response = await request(app)
      .delete("/api/expenses/999999")
      .set("Authorization", `Bearer ${accessToken}`);
    
    
    
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Expense not found");
  });




  test("should not allow User B to access User A expense", async () => {
      // ==========================
     // User A
    // ==========================


    const emailA = generateEmail("userA");
    const passwordA = "123456";


    // Register User a
    await request(app)
      .post("/api/users")
      .send({
        name: "User A",
        email:emailA,
        password:passwordA
      });
    
    
    
    // Login User A 
    const tokenA = await loginUser(emailA, passwordA);


    // Create Expense 
    const expenseResponse = await request(app)
      .post("/api/expenses")
      .set("Authorization", `Bearer ${tokenA}`)
      .send({
        title: "Laptop",
        amount: 70000,
        category: "Electronics",
      });
    
    
    const expenseId = expenseResponse.body.data.id;



      // ==========================
     // User B
    // ==========================


    const emailB = generateEmail("userB");
    const passwordB = "123456";


    // Register User B 
    await request(app)
      .post("/api/users")
      .send({
        name: "USer B",
        email: emailB,
        password: passwordB
      });
    
    
    
    // Login User B 
    const tokenB = await loginUser(emailB, passwordB);

      // ==========================
     // User B tries to access User A expense
    // ==========================


    const response = await request(app)
      .get(`/api/expenses/${expenseId}`)
      .set("Authorization", `Bearer ${tokenB}`);
    
    
    expect(response.status).toBe(404);

    expect(response.body.success).toBe(false);

    expect(response.body.message).toBe("Expense not found");


  });




  test("should not allow User B to update User A expense", async () => {
    // ==========================
    // User A
    // ========================== 

    const emailA = generateEmail("userA");
    const passwordA = "123456";



    // Register User A 
    await request(app)
      .post("/api/users")
      .send({
        name: "User A",
        email: emailA,
        password: passwordA
      });
    
    
    
    // Login User A
    const tokenA = await loginUser(emailA, passwordA);


    // Create expense

    const createResponse = await request(app)
      .post("/api/expenses")
      .set("Authorization", `Bearer ${tokenA}`)
      .send({
        title: "Laptop",
        amount: 70000,
        category: "Electronics",
      });
    
    const expenseId = createResponse.body.data.id;

      // ==========================
     // User B
    // ========================== 

    const emailB = generateEmail("userB");
    const passwordB = "123456";

    // Register User B

    await request(app)
      .post("/api/users")
      .send({
        name: "User B",
        email: emailB,
        password: passwordB
      });
    
    
    
    
    // Login User B
    const tokenB = await loginUser(emailB, passwordB);


    // ==========================
    // User B tries to update User A expense
    // ========================== 

    const response = await request(app)
      .put(`/api/expenses/${expenseId}`)
      .set("Authorization", `Bearer ${tokenB}`)
      .send({
        title: "MacBook",
        amount: 90000,
        category: "Electronics"
      });
    
    
    
    
    expect(response.status).toBe(404);

    expect(response.body.success).toBe(false);

    expect(response.body.message).toBe("Expense not found");



  });



  test("should not allow User B to delet User A expense", async () => {
    // ==========================
    // User C
    // ==========================

    const emailC = generateEmail("userC");
    const passwordC = "123456";

    // Register user C
    await request(app).post("/api/users").send({
      name: "user C",
      email: emailC,
      password: passwordC,
    });

    // login user C
    const tokenC = await loginUser(emailC, passwordC);

    // create expenses

    const createResponse = await request(app)
      .post("/api/expenses")
      .set("Authorization", `Bearer ${tokenC}`)
      .send({
        title: "Mobile",
        amount: 7000,
        category: "Electronics",
      });

    const expenseId = createResponse.body.data.id;

    // ==========================
    // User D
    // ==========================


    const emailD = generateEmail("userD");
    const passwordD = "123456";



    // Register User D

  const registerD =  await request(app)
      .post("/api/users")
      .send({
        name: "user D",
        email: emailD,
        password: passwordD
      });
    
    
    // login User D
    const tokenD = await loginUser(emailD, passwordD);



    const response = await request(app)
      .delete(`/api/expenses/${expenseId}`)
      .set("Authorization", `Bearer ${tokenD}`);
    
    
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Expense not found");
  });




  test("should return correct dashboard statistics", async () => {
   const user = await createTestUser()
   
    // Expense 1
    await createExpense(user.accessToken, "Food", 100, "Food");

    // Expense 2
    await createExpense(user.accessToken, "Travel", 200, "Travel");
    
     // Expense 3
   await createExpense(user.accessToken, "Shopping", 300, "Shopping");
  
    // Dashboard

    const response = await request(app)
      .get("/api/expenses/dashboard")
      .set("Authorization", `Bearer ${user.accessToken}`);
    
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.message).toBe("Dashboard fetched successfully");

    expect(Number(response.body.data.total_transactions)).toBe(3);

    expect(Number(response.body.data.total_expenses)).toBe(600);
    expect(Number(response.body.data.highest_expense)).toBe(300);
    expect(Number(response.body.data.lowest_expense)).toBe(100);
     expect(Number(response.body.data.average_expense)).toBe(200);
  });


  test("should return monthly summary", async () => {
    const user = await createTestUser();

    // Expense 1
   await createExpense(user.accessToken,"Food",100,"Food")

    // Expense 2
   await createExpense(user.accessToken, "Travel", 200, "Travel");

    // Expense 3
    await createExpense(user.accessToken, "Shopping", 300, "Shopping");

    // Monthly Summary
    const response = await request(app)
      .get("/api/expenses/monthly-summary")
      .set("Authorization", `Bearer ${user.accessToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Monthly summary fetched successfully");

    expect(Array.isArray(response.body.data)).toBe(true);

    expect(response.body.data.length).toBe(1);

    expect(Number(response.body.data[0].total_expenses)).toBe(600);
  });
 
    afterAll(async () => {
        await pool.end();
    })
}); 