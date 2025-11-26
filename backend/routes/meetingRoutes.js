import express from 'express';
import { uploadAndProcess, getHistory, getMeetingDetail } from '../controllers/meetingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

// Note: No 'signature' route needed anymore
router.post('/upload', uploadAndProcess);
router.get('/', getHistory);
router.get('/:id', getMeetingDetail);

export default router; 