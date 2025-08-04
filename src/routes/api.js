import express from 'express';
import { 
  getCryptos, 
  getCryptoHistory, 
  updateCryptoData 
} from '../controllers/cryptoController.js';

const router = express.Router();

router.get('/cryptos', getCryptos); 
router.get('/history/:symbol', getCryptoHistory); 
router.post('/update', updateCryptoData); 

export default router;