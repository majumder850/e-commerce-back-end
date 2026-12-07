const fs = require('fs');
const path = require('path');
require('dotenv').config();

const mongoose = require('mongoose');
const { initializeDatabase } = require('../db/db');
const Category = require('../models/Category');
const Product = require('../models/Product');

const catalogPath = process.argv[2];

const importCatalog = async () => {
  if (!catalogPath) {
    throw new Error('Usage: npm run import:catalog -- <path-to-Product.json>');
  }

  const absolutePath = path.resolve(process.cwd(), catalogPath);
  const catalog = JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
  if (!Array.isArray(catalog.Product)) {
    throw new Error('Catalog JSON must contain a Product array');
  }

  await initializeDatabase();
  let imported = 0;

  for (const categoryData of catalog.Product) {
    const category = await Category.findOneAndUpdate(
      { name: categoryData.p_name },
      { $set: { name: categoryData.p_name, description: categoryData.p_desc || '' } },
      { upsert: true, new: true, runValidators: true }
    );

    for (const item of categoryData.p_subcat || []) {
      const name = `${categoryData.p_name} - ${item.s_name}`;
      await Product.findOneAndUpdate(
        { name },
        {
          $set: {
            name,
            price: Number(item.price),
            description: item.desc || categoryData.p_desc || name,
            image: item.s_img,
            category: category._id
          }
        },
        { upsert: true, new: true, runValidators: true }
      );
      imported += 1;
    }
  }

  console.log(`Catalog import complete: ${imported} products processed.`);
};

importCatalog()
  .catch(error => {
    console.error('Catalog import failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
