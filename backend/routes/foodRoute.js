// import express from "express";
// import { addFood } from "../controllers/foodController.js";
// import multer from "multer";

// const foodRouter = express.Router();

// const storage = multer.diskStorage({
//   destination: "uploads",
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + file.originalname);
//   },
// });

// const upload = multer({ storage });

// foodRouter.post("/add", upload.single("image"), addFood);

// export default foodRouter;
import express from "express";
import multer from "multer";
import path from "path";
import {
  addFood,
  listFood,
  removeFood,
  updateFood,
} from "../controllers/foodController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/add", upload.single("image"), addFood);
// foodRoute.js

router.post("/update", updateFood);
router.get("/list", listFood);
router.post("/remove", removeFood);
export default router;
