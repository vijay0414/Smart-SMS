const express = require('express');
const router = express.Router();
const multer = require('multer');
const smsController = require('../controllers/smsController');
const os = require('os');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(os.tmpdir(), 'sms-uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const upload = multer({ dest: uploadDir });

// API routes for SMS app
router.post('/upload', upload.single('file'), smsController.uploadExcel);
router.post('/send', smsController.sendSms);
router.get('/status', smsController.getStatus);

module.exports = router;
