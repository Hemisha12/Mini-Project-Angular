import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const placeOrder = async (req, res) => {
  const frontend_url = "http://localhost:4200";

  try {
    if (req.body.amount < 50) {
      return res.json({
        success: false,
        message: "Minimum order amount ₹50 required",
      });
    }
    const newOrder = new orderModel({
      userId: req.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });
    await newOrder.save();
    await userModel.findByIdAndUpdate(req.userId, { cartData: {} });

    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
        },
        // unit_amount: item.price * 100 * 80,
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency: "inr",
        product_data: {
          name: "Delivery Charges",
        },
        // unit_amount: 2 * 100 * 80,
        unit_amount: 20 * 100,
      },
      quantity: 1,
    });
    const session = await stripe.checkout.sessions.create({
      line_items: line_items,
      mode: "payment",
      success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
    });
    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

const verifyOrder = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (success === "true") {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      res.json({ success: true, message: "Paid" });
    } else {
      await orderModel.findByIdAndDelete(orderId);
      res.json({ success: false, message: "Not paid" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// const userOrders = async (req, res) => {
//   console.log("Token se mili UserId:", req.userId);
//   const allOrders = await orderModel.find({});
//   console.log("DB mein total orders kitne hain:", allOrders.length);
//   try {
//     // Change req.body.userId to req.userId
//     const orders = await orderModel.find({});
//     res.json({ success: true, data: orders });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: "Error" });
//   }
// };
// const userOrders = async (req, res) => {
//   // 1. Pehle check karein ki req.userId mil raha hai ya nahi (Middleware se)
//   console.log("Token se mili UserId:", req.userId);

//   try {
//     // 2. Yahan 'find' ke andar filter lagayein
//     // Sirf wahi orders nikalein jinka 'userId' hamare token wali ID se match kare
//     const orders = await orderModel.find({ userId: req.userId });

//     console.log(
//       `User ID ${req.userId} ke liye total orders mile:`,
//       orders.length,
//     );

//     res.json({ success: true, data: orders });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: "Error fetching user orders" });
//   }
// };

const userOrders = async (req, res) => {
  try {
    // Ye check karein ki req.userId middleware se aa raha hai ya nahi
    if (!req.userId) {
      return res.json({
        success: false,
        message: "User ID not found in request",
      });
    }

    // Yahan filter lagana compulsory hai
    const orders = await orderModel.find({ userId: req.userId });

    res.json({ success: true, data: orders });
  } catch (error) {
    console.log("Error in userOrders:", error);
    res.json({ success: false, message: "Error fetching user orders" });
  }
};

const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ _id: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};
const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });
    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};
export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };
