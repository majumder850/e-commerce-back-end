const express = require('express');
const router = express.Router();
const { addAddress, getUserAddresses, updateAddress, deleteAddress } = require('../controllers/addressCtrl');
const { requireAuth, requireSelf } = require('../middleware/auth');

router.use(requireAuth);
router.post('/', requireSelf, addAddress);
router.get('/:userId', requireSelf, getUserAddresses);
router.put('/:addressId', updateAddress);
router.delete('/:addressId', deleteAddress);

module.exports = router;
