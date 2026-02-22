const express = require("express");
const router = express.Router();
const Gallery = require("../models/Gallery");
const auth = require("../middleware/authMiddleware");
const multer = require("multer");

// Multer config
const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Add Image (Protected)
router.post("/", auth, upload.single("image"), async (req, res) => {
  const newImage = new Gallery({
    image: req.file.filename,
    description: req.body.description,
  });

  await newImage.save();
  res.json({ message: "Image uploaded successfully" });
});

// Get All Images (Public)
router.get("/", async (req, res) => {
  const images = await Gallery.find().sort({ createdAt: -1 });
  res.json(images);
});

// Delete Image (Protected)
router.delete("/:id", auth, async (req, res) => {
  await Gallery.findByIdAndDelete(req.params.id);
  res.json({ message: "Image deleted" });
});

module.exports = router;