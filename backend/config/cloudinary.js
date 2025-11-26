import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

// Ensure env vars are loaded if this file is imported first
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;