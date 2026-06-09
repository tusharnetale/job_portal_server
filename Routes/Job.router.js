import express from 'express';
import { createJob, getAllJobs, getMyJobs } from '../Controllers/Job.js';
import { auth } from '../Middleware/auth.js';
const router = express.Router();

router.post('/create',auth ,createJob);
router.get('/', auth,getAllJobs);
router.get('/my-jobs',auth,getMyJobs)

export default router;