import express from "express";
import { createSponsor, getSponsorSummary } from "../Controllers/SponsorshipController.js";
import checkToken from "../Middlewares/authMiddleware.js"; 

const router = express.Router();

router.get("/summary", getSponsorSummary);
router.post("/sponsor", checkToken, createSponsor);

export default router;