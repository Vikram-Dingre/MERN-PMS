import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import fs from "fs";

function config() {
  return cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

async function uploadImageHelper(filePath) {
  config();
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
    });
    fs.unlinkSync(filePath);
    return result;
  } catch (error) {
    fs.unlinkSync(filePath);
    throw new Error(error.message);
  }
}

async function deleteImageHelper(publicId) {
  config();
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    throw new Error(error.message)
  }
}

const upload = multer({ dest: "public/temp/" });

export { uploadImageHelper, upload, deleteImageHelper };
