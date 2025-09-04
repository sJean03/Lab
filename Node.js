const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

// Create uploads folder if not exist
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Configure multer to store files in uploads/
const upload = multer({ dest: uploadDir });

// Your POST route for uploading a single file named "file"
app.post('/upload', upload.single('file'), (req, res) => {
    console.log('POST /upload hit');
    console.log('req.file:', req.file);

    if (!req.file) {
        return res.status(400).send('File not found');
    }
    res.send('File uploaded successfully!');
});

// Start the server
app.listen(3000, () => {
    console.log('Server listening on port 3000');
});
