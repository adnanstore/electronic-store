const express = require("express");
const path = require("path");

const productsRouter = require("./routes/products");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/products", productsRouter);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "الصفحة المطلوبة غير موجودة"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("=================================");
  console.log("تم تشغيل المتجر بنجاح");
  console.log("افتح المتصفح على:");
  console.log(`http://127.0.0.1:${PORT}`);
  console.log("=================================");
});
