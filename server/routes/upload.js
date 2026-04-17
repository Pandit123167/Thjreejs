const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect } = require('../middleware/auth');
const SceneState = require('../models/SceneState');

// Multer Config
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const filetypes = /glb|gltf/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        if (extname) {
            return cb(null, true);
        } else {
            cb('Error: GLB Files Only!');
        }
    }
});

// @desc    Upload 3D Object
// @route   POST /api/upload
router.post('/', protect, upload.single('model'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    try {
        const sceneState = await SceneState.create({
            user: req.user._id,
            modelUrl: `/uploads/${req.file.filename}`
        });

        res.status(200).json({ success: true, data: sceneState });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// @desc    Get Latest Scene State
// @route   GET /api/upload/state
router.get('/state', protect, async (req, res) => {
    try {
        const state = await SceneState.findOne({ user: req.user._id }).sort({ updatedAt: -1 });
        res.status(200).json({ success: true, data: state });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// @desc    Update Scene State (Camera angles etc)
// @route   PUT /api/upload/state/:id
router.put('/state/:id', protect, async (req, res) => {
    try {
        const state = await SceneState.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: state });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

module.exports = router;
