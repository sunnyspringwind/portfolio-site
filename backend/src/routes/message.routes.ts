import { Router } from "express";
import {
  createMessage,
  deleteMessage,
  getAllMessage,
} from "../controllers/message.controller";
import { requireAdmin } from "../middleware/requireAdmin";
import { rateLimit } from "../middleware/rateLimit";

const router: Router = Router();

router.get("/", requireAdmin, getAllMessage);
router.post("/", rateLimit, createMessage);
router.delete("/:id", requireAdmin, deleteMessage);

export default router;
