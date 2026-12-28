const path = require("path");
const shopController = require("../controllers/shop");

const express = require("express");

const rootDir = require("../util/path");
const adminData = require("./admin");

const router = express.Router();

router.get("/", shopController.getIndex);

router.get("/product-list", shopController.getProducts);
router.get("/products", shopController.getProducts);

router.get("/products/:productId", shopController.getProduct);

router.get("/cart", shopController.getCart);

router.post("/cart", shopController.postCart);

router.post("/cart-delete-item", shopController.postCartDeleteProduct);

router.post("/cart-update-qty", shopController.postCartUpdateQty);

router.post("/create-order", shopController.postOrder);

router.get("/orders", shopController.getOrders);
router.get("/order-success", shopController.getOrders);
router.get("/orders-success", shopController.getOrders);

router.get("/order-track", shopController.getOrderTrack);

router.get("/contact", shopController.getContactPage);
router.get("/page/:slug", shopController.getPage);

router.get("/campaign/:slug", shopController.getCampaign);

module.exports = router;
