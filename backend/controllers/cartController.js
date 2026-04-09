import userModel from "../models/userModel.js";
const addToCart = async (req, res) => {
  try {
    const userId = req.userId; // ✅ from JWT
    const { itemId } = req.body; // ✅ product/item id

    if (!itemId) {
      return res.json({
        success: false,
        message: "Item ID required",
      });
    }

    // ✅ Get user document
    let userData = await userModel.findById(userId);

    if (!userData) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // ✅ Get cartData from user document
    let cartData = userData.cartData || {};

    // ✅ Add / Update item
    if (!cartData[itemId]) {
      cartData[itemId] = 1;
    } else {
      cartData[itemId] += 1;
    }

    // ✅ Save updated cart
    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({
      success: true,
      message: "Added To Cart",
      cartData,
    });
  } catch (error) {
    console.log("ADD TO CART ERROR =>", error);
    res.json({ success: false, message: "Error" });
  }
};
const removeFromCart = async (req, res) => {
  try {
    const userId = req.userId; // ✅ from JWT
    const { itemId } = req.body; // ✅ item id

    if (!itemId) {
      return res.json({
        success: false,
        message: "Item ID required",
      });
    }

    const userData = await userModel.findById(userId);

    if (!userData) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    let cartData = userData.cartData || {};

    if (cartData[itemId]) {
      cartData[itemId] -= 1;

      // ✅ remove item if quantity 0
      if (cartData[itemId] <= 0) {
        delete cartData[itemId];
      }
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({
      success: true,
      message: "Removed from cart",
      cartData,
    });
  } catch (error) {
    console.log("REMOVE CART ERROR =>", error);
    res.json({ success: false, message: "Error" });
  }
};

const getCart = async (req, res) => {
  try {
    const userId = req.userId; // ✅ JWT se lo

    if (!userId) {
      return res.json({
        success: false,
        message: "Unauthorized",
      });
    }

    const userData = await userModel.findById(userId);

    if (!userData) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      cartData: userData.cartData || {},
    });
  } catch (error) {
    console.log("GET CART ERROR =>", error);
    res.json({ success: false, message: "Error" });
  }
};

export { addToCart, removeFromCart, getCart };
