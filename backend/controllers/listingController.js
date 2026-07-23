const Listing = require('../models/Listing');

exports.createListing = async (req, res) => {
  try {
    const newListing = new Listing({
      ...req.body,
      postedBy: req.user.id
    });
    const listing = await newListing.save();
    res.json(listing);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getListings = async (req, res) => {
  try {
    const { type, category, date } = req.query;
    let query = {};
    if (type) query.type = type;
    if (category) query.category = category;
    
    // Simplistic date filtering (can be improved)
    if (date) {
        const queryDate = new Date(date);
        const nextDate = new Date(queryDate);
        nextDate.setDate(nextDate.getDate() + 1);
        query.date = { $gte: queryDate, $lt: nextDate };
    }

    const listings = await Listing.find(query).populate('postedBy', 'fullName usn').sort({ date: -1 });
    res.json(listings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.updateListingStatus = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);
        if(!listing) return res.status(404).json({msg: 'Listing not found'});
        
        listing.status = req.body.status;
        if(req.body.claimerId) {
            listing.claimer = req.body.claimerId;
        }
        await listing.save();
        res.json(listing);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}
