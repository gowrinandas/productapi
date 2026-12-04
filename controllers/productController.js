
const Product = require('../models/product')

// Add Product
exports.addProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      data: product
    })
  } catch (error) {
    next(error)
  }
}

// Get All Products
exports.getProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, category, sort } = req.query

    let filter = {}

    // Search
    if (search) {
      filter.name = { $regex: search, $options: 'i' }
    }

    // Category Filter
    if (category) {
      filter.category = category
    }

    // Price Filter
    if (req.query.price) {
      filter.price = {}

      if (req.query.price.lte) {
        filter.price.$lte = Number(req.query.price.lte)
      }

      if (req.query.price.gte) {
        filter.price.$gte = Number(req.query.price.gte)
      }
    }

    // Sorting
    const sortBy = sort ? sort.split(',').join(' ') : '-createdAt'

    // Pagination
    const currentPage = Number(page)
    const perPage = Number(limit)

    const products = await Product.find(filter)
      .sort(sortBy)
      .skip((currentPage - 1) * perPage)
      .limit(perPage)

    const total = await Product.countDocuments(filter)

    res.status(200).json({
      success: true,
      message: 'Products fetched successfully',
      data: products,
      totalProducts: total,
      currentPage: currentPage,
      totalPages: Math.ceil(total / perPage)
    })
  } catch (error) {
    next(error)
  }
}

// Get Single Product
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Product fetched successfully',
      data: product
    })
  } catch (error) {
    next(error)
  }
}

// Update Product
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product
    })
  } catch (error) {
    next(error)
  }
}

// Delete Product
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}
