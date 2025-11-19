// Cloudinary integration for file uploads
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadFileToCloudinary(localFilePath: string, folder = 'uploads'): Promise<string> {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      localFilePath,
      { folder },
      (error, result) => {
        if (error) return reject(error);
        if (result && result.secure_url) {
          resolve(result.secure_url);
        } else {
          reject(new Error('Upload failed: No secure_url returned'));
        }
      }
    );
  });
}

// Example usage:
// const url = await uploadFileToCloudinary('/path/to/file.txt');
