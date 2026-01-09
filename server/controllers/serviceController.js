const Service = require('../models/Service');

// @desc    Fetch all active services
// @route   GET /api/services
// @access  Public
const getServices = async (req, res) => {
  const services = await Service.find({ isActive: true });
  res.json(services);
};

// @desc    Fetch all services (Admin)
// @route   GET /api/services/admin
// @access  Private/Admin
const getAllServices = async (req, res) => {
  const services = await Service.find({});
  res.json(services);
};

// @desc    Fetch single service
// @route   GET /api/services/:id
// @access  Public
const getServiceById = async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (service) {
    res.json(service);
  } else {
    res.status(404).json({ message: 'Service not found' });
  }
};

// @desc    Create a service
// @route   POST /api/services
// @access  Private/Admin
const createService = async (req, res) => {
  const { name, description, price, category, locations, inclusions, exclusions, warranty } = req.body;

  const service = new Service({
    name,
    description,
    price,
    category,
    locations,
    inclusions,
    exclusions,
    warranty,
    user: req.user._id,
  });

  const createdService = await service.save();
  res.status(201).json(createdService);
};

// @desc    Update a service
// @route   PUT /api/services/:id
// @access  Private/Admin
const updateService = async (req, res) => {
  const { name, description, price, category, locations, isActive, inclusions, exclusions, warranty } = req.body;

  const service = await Service.findById(req.params.id);

  if (service) {
    service.name = name || service.name;
    service.description = description || service.description;
    service.price = price || service.price;
    service.category = category || service.category;
    service.locations = locations || service.locations;
    service.isActive = isActive !== undefined ? isActive : service.isActive;
    service.inclusions = inclusions || service.inclusions;
    service.exclusions = exclusions || service.exclusions;
    service.warranty = warranty || service.warranty;

    const updatedService = await service.save();
    res.json(updatedService);
  } else {
    res.status(404).json({ message: 'Service not found' });
  }
};

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private/Admin
const deleteService = async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (service) {
    await service.deleteOne();
    res.json({ message: 'Service removed' });
  } else {
    res.status(404).json({ message: 'Service not found' });
  }
};

module.exports = {
  getServices,
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
