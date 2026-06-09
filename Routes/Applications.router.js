import express from 'express';
import { applyForJob, getApplicationsForJob ,getMyApplications, updateApplicationStatus} from '../Controllers/Applications.js';
import { auth } from '../Middleware/auth.js';
const router = express.Router();

router.post('/:jobId/apply', auth,applyForJob);
router.get('/:jobId/applications', auth, getApplicationsForJob);
router.get('/my', auth, getMyApplications);
router.put("/:applicationId/status",auth,updateApplicationStatus);

export default router;
