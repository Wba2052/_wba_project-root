const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

// Hiển thị danh sách sản phẩm
exports.index = async (req, res) => {
  try {
    const searchName = req.query.name || "";
    const supplierId = req.query.supplierId || "";

    const suppliers = await Supplier.find();

    let filter = {};
    if (searchName) filter.name = { $regex: searchName, $options: "i" };
    if (supplierId) filter.supplier = supplierId;

    const products = await Product.find(filter).populate("supplier");

    res.render("products/index", {
      products,
      suppliers,
      searchName,
      supplierId,
    });
  } catch (err) {
    console.error(err);
    res.render("products/index", {
      products: [],
      suppliers: [],
      searchName: "",
      supplierId: "",
      error: "Something went wrong",
    });
  }
};

// Form tạo sản phẩm mới
exports.new = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render("products/form", {
    product: {},
    suppliers,
    formAction: "/products",
    formMethod: "POST",
    error: null,
  });
};

// Tạo sản phẩm
exports.create = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    const suppliers = await Supplier.find();
    res.render("products/form", {
      product: req.body,
      suppliers,
      formAction: "/products",
      formMethod: "POST",
      error: "Invalid data",
    });
  }
};

// Form edit sản phẩm
exports.edit = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  res.render("products/form", {
    product,
    suppliers,
    formAction: "/products/" + product._id + "?_method=PUT",
    formMethod: "POST",
    error: null,
  });
};

// Update sản phẩm
exports.update = async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    const suppliers = await Supplier.find();
    res.render("products/form", {
      product: req.body,
      suppliers,
      formAction: "/products/" + req.params.id + "?_method=PUT",
      formMethod: "POST",
      error: "Invalid data",
    });
  }
};

// Delete sản phẩm
exports.delete = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    res.redirect("/products");
  }
};
