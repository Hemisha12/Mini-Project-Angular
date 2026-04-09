import foodModel from "../models/foodModel.js";
import fs from "fs";

// const addFood = async (req, res) => {
//   console.log(req.body);
//   console.log(req.file);

//   try {
//     // ✅ check FIRST
//     if (!req.file) {
//       return res.status(400).json({
//         success: false,
//         message: "Image file is required",
//       });
//     }

//     // ✅ safe to access now
//     const image_filename = req.file.filename;

//     const food = new foodModel({
//       name: req.body.name,
//       description: req.body.description,
//       price: req.body.price,
//       category: req.body.category,
//       image: image_filename,
//     });

//     await food.save();

//     res.json({ success: true, message: "Food Added" });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ success: false, message: "Error" });
//   }
// };
const addFood = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Image is required" });
    }

    // 🛑 DUPLICATE CHECK: Pehle check karein ki ye naam ka food exist toh nahi karta?
    const exists = await foodModel.findOne({ name: req.body.name });
    if (exists) {
      // Agar pehle se hai, toh upload hui image ko delete kar dein (warna junk badhega)
      fs.unlink(`uploads/${req.file.filename}`, () => {});
      return res
        .status(400)
        .json({ success: false, message: "Food already exists!" });
    }

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: req.file.filename,
    });

    await food.save();
    res.json({ success: true, message: "Food Added Successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error adding food" });
  }
};
// foodController.js

// foodController.js mein isse replace karein

const updateFood = async (req, res) => {
  try {
    // Angular se hum 'selectedFood' bhej rahe hain jisme '_id' hota hai
    const { _id, name, category, price, description } = req.body;

    // findByIdAndUpdate use karenge
    const updatedItem = await foodModel.findByIdAndUpdate(
      _id,
      {
        name: name,
        category: category,
        price: price,
        description: description, // Agar description bhi update karni ho
      },
      { new: true }, // Taaki response mein updated data mile
    );

    if (!updatedItem) {
      return res.json({ success: false, message: "Food item not found" });
    }

    res.json({ success: true, message: "Food Updated Successfully" });
  } catch (error) {
    console.log("Update Error:", error);
    res.status(500).json({ success: false, message: "Error updating food" });
  }
};
// export mein add karein
const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id);
    fs.unlink(`uploads/${food.image}`, () => {});
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Food Remove" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};
export { addFood, listFood, removeFood, updateFood };
