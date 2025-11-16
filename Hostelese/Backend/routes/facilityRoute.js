import express from 'express';
import {
  getFacility,
  postFacility,
  deleteFacility,
  updateFacility,
  getFacilityById
  

} from '../controllers/facilityController.js';
//import { authenticateToken } from '../middleware/authMiddleware.js';


const router = express.Router();

router.get('/', getFacility);
router.post('/register', postFacility);
router.delete('/delete', deleteFacility);
router.post('/refresh', updateFacility);
router.get('/:id', getFacilityById);

/*router.get('/facility',authenticateToken, getFacility);
router.post('/facility',authenticateToken, postFacility);
router.delete('/facility', authenticateToken, deleteFacility);
router.post('/facility', authenticateToken, updateFacility);
router.get('/facility/:id', authenticateToken, getFacilityById);*/


export default router;