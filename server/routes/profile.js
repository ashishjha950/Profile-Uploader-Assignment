import express from 'express';
import { createProfile, fetchProfiles } from '../controllers/profile.js';
import upload from '../config/multer.js';

const router = express.Router();

router.post('/', createProfile);
router.get('/', fetchProfiles);


export default router;
