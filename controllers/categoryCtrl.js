const Category = require('../models/Category');

const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({}).sort({ name: 1 });
    return res.status(200).json({ data: { categories } });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to fetch categories' });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.categoryId);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    return res.status(200).json({ data: { category } });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid category ID' });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ message: 'A category name of at least 2 characters is required' });
    }
    const category = await Category.create({ name: name.trim(), description });
    return res.status(201).json({ data: { category } });
  } catch (error) {
    return res.status(400).json({ message: 'Unable to create category' });
  }
};

module.exports = { getAllCategories, getCategoryById, createCategory };
