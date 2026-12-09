const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists.
// On Vercel the deployment filesystem is read-only, so only the temp dir is writable
// (files there are not persistent and are not served publicly).
const uploadsDir = process.env.VERCEL
    ? path.join(require('os').tmpdir(), 'uploads')
    : path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Set storage engine
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function(req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  }
});

// Check File Type
function checkFileType(file, cb) {
  const filetypes = /jpeg|jpg|png|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb('Error: Images Only!');
  }
}

// Init Upload
const upload = multer({
  storage: storage,
  limits: { fileSize: 5000000 }, // 5MB limit
  fileFilter: function(_req, file, cb) {
    checkFileType(file, cb);
  }
});

module.exports = upload;
