import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";
import multer from "multer";

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "cabins",
    allowed_formats: ["jpg", "png", "jpeg", "webp", "avif"],
    transformation: [
      { quality: "auto", fetch_format: "auto", width: 1600, crop: "limit" },
    ],
  },
});
const upload = multer({ storage });

export default upload;
