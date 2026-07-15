const express = require("express");
const db = require("../database/db");

const router = express.Router();

router.get("/", (req, res) => {
  try {
    const products = db
      .prepare(`
        SELECT id, name, description, price, image, stock
        FROM products
        ORDER BY id DESC
      `)
      .all();

    res.json({
      success: true,
      products
    });
  } catch (error) {
    console.error("خطأ في قراءة المنتجات:", error);

    res.status(500).json({
      success: false,
      message: "حدث خطأ أثناء قراءة المنتجات"
    });
  }
});

module.exports = router;
