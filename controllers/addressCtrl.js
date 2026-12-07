const Address = require('../models/Address');

const addAddress = async (req, res) => {
  try {
    const { street, city, state, zipCode, country, isDefault } = req.body;
    if (!street || !city || !state || !zipCode) {
      return res.status(400).json({ message: 'Street, city, state and postal code are required' });
    }
    if (isDefault) await Address.updateMany({ user: req.user.id }, { isDefault: false });

    const address = await Address.create({
      user: req.user.id, street, city, state, zipCode, country, isDefault: Boolean(isDefault)
    });
    return res.status(201).json({ data: { address }, message: 'Address added successfully' });
  } catch (error) {
    console.error('Add address error:', error.message);
    return res.status(400).json({ message: 'Unable to add address' });
  }
};

const getUserAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.status(200).json({ data: { addresses } });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to fetch addresses' });
  }
};

const updateAddress = async (req, res) => {
  try {
    const allowedFields = ['street', 'city', 'state', 'zipCode', 'country', 'isDefault'];
    const updateData = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updateData[field] = req.body[field];
    }
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: 'No valid address fields supplied' });
    }

    if (updateData.isDefault) {
      await Address.updateMany({ user: req.user.id }, { isDefault: false });
    }
    const address = await Address.findOneAndUpdate(
      { _id: req.params.addressId, user: req.user.id },
      updateData,
      { new: true, runValidators: true }
    );
    if (!address) return res.status(404).json({ message: 'Address not found' });
    return res.status(200).json({ data: { address }, message: 'Address updated successfully' });
  } catch (error) {
    console.error('Update address error:', error.message);
    return res.status(400).json({ message: 'Unable to update address' });
  }
};

const deleteAddress = async (req, res) => {
  try {
    const address = await Address.findOneAndDelete({
      _id: req.params.addressId,
      user: req.user.id
    });
    if (!address) return res.status(404).json({ message: 'Address not found' });
    return res.status(200).json({ message: 'Address deleted successfully' });
  } catch (error) {
    return res.status(400).json({ message: 'Unable to delete address' });
  }
};

module.exports = { addAddress, getUserAddresses, updateAddress, deleteAddress };
