const express = require('express');
const router = express.Router();
const listingController = require('../controllers/listingController');
const auth = require('../middleware/auth');

router.post('/', auth, listingController.createListing);
router.get('/', auth, listingController.getListings);
router.put('/:id/status', auth, listingController.updateListingStatus);

module.exports = router;
