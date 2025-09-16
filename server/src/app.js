import express from "express";
import { configDotenv } from "dotenv";
import Stripe from "stripe";
import cors from "cors";
//Env Variable
configDotenv();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); // API - SECRET KEY

//App setup
const app = express();

//middleware
app.use(express.json());
app.use(cors());
// POST - //v1/checkout/sessions
const images = [
  "https://img.freepik.com/premium-photo/colorful-happy-holi-advertisement-promotional-backgroundd-festival-colors-celebration_1046390-36541.jpg",
];
app.post("/v1/checkout/sessions", async (req, res) => {
  try {
    //Payment Check out Session Id
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Powdr",
              images: images,
            },
            unit_amount: 5000, // Amount in cents ($50.00)
          },
          quantity: 2,
        },
      ],
      mode: "payment",
      success_url: "https://entri.app/",
      cancel_url: "https://www.google.com/",
    });
    // Success to client
    res.json({ sessionId: session.id });
  } catch (error) {
    console.log("Failed to create session:", error.message);
    res.status(500).json({ error: "Failed to create session" });
  }
});

//server listen
const PORT = process.env.SERVER_PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});