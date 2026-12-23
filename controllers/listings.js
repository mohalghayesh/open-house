const Listing = require('../models/listing')

const index = async (req, res) => {
    const allListings = await Listing.find()
    res.render('listings/index.ejs', { listings: allListings })
}

const showNewForm = (req, res) => {
    res.render('listings/new.ejs')
}

const create = async (req, res) => {
    if (req.body.image === '') {
        delete req.body.image
    }

    await Listing.create(req.body)
    res.redirect('/listings')
}

const show = async (req, res) => {
    console.log(req.params.listingId)
    const foundListing = await Listing.findById(req.params.listingId)

    if (!foundListing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    res.render('listings/show.ejs', { listing: foundListing })
}

module.exports = {
    index,
    showNewForm,
    create,
    show
}
