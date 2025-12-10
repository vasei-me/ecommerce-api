import { Router } from "express";
import authRoutes from "./authRoutes";
import cartRoutes from "./cartRoutes";
import orderRoutes from "./orderRoutes";
import productRoutes from "./productRoutes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/products", productRoutes);
router.use("/cart", cartRoutes);
router.use("/orders", orderRoutes);

export default router;
