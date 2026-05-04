import multer from "multer";

const storage = multer.memoryStorage();

// for single generic file upload (if you still need it somewhere)
export const singleUpload = multer({ storage }).single("file");

// for profile updates: resume + profile photo
export const profileUpload = multer({ storage }).fields([
  { name: "resume", maxCount: 1 },
  { name: "profilePhoto", maxCount: 1 }
]);
