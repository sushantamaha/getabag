const Booking = require('../models/Booking');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  const {
    serviceId,
    date,
    time,
    address,
    city,
    totalPrice,
    notes,
  } = req.body;

  if (!serviceId) {
    res.status(400).json({ message: 'No service ID provided' });
    return;
  }

  const booking = new Booking({
    user: req.user._id,
    service: serviceId,
    date,
    time,
    address,
    city,
    totalPrice,
    notes,
  });

  const createdBooking = await booking.save();
  res.status(201).json(createdBooking);
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('user', 'name email')
    .populate('service');

  if (booking) {
    // Check if user is owner or admin/staff
    if (
      booking.user._id.toString() === req.user._id.toString() ||
      req.user.role === 'admin' ||
      req.user.role === 'staff'
    ) {
      res.json(booking);
    } else {
      res.status(401).json({ message: 'Not authorized to view this booking' });
    }
  } else {
    res.status(404).json({ message: 'Booking not found' });
  }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('service');
  res.json(bookings);
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getAllBookings = async (req, res) => {
  const bookings = await Booking.find({})
    .populate('user', 'id name')
    .populate('service', 'id name');
  res.json(bookings);
};

// @desc    Update booking status (Admin/Staff)
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin/Staff
const updateBookingStatus = async (req, res) => {
  const { status, staffId } = req.body; // Staff assignment also happens here
  const booking = await Booking.findById(req.params.id);

  if (booking) {
    booking.status = status || booking.status;
    if (staffId && req.user.role === 'admin') {
        booking.staff = staffId;
    }
    
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } else {
    res.status(404).json({ message: 'Booking not found' });
  }
};

module.exports = {
  createBooking,
  getBookingById,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
};
