import express from "express";
import authRouter from "./routes/auth";
import authMiddleware  from "./middleware/auth";

const app = express();
app.use(express.json());

app.use("/api/v1/auth", authRouter);

const balances = {};

const  orderBook = {};

// app.post("/signup", (req,res)=>{})

// app.post("/signin", (req,res)=>{})

app.post("/order", authMiddleware, (req,res)=>{}) // creating a order to a particular user

app.get("/order/:orderId", (req,res)=>{}) //see an order
app.get("/orders", (req,res)=>{}) //see all orders of an user
app.delete("/order/:orderId", (req,res)=>{}) //delete an particular order 
app.get("/depth/:symbol",()=>{}); //to see the depth of order book
app.get("fills"); //to see fills of an order

app.get("balance/usd"); //to see an balance of user

app.get("balance") //return the balance of all tocks

app.listen(3000);



