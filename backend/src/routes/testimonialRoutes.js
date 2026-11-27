
import express from "express";
import { randomUUID } from "node:crypto";
import { testimonials } from "../data/testimonials.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET ALL TESTIMONIALS
router.get("/", (req, res) => {
  res.json({
    success: true,
    testimonials,
  });
});

// ADD TESTIMONIAL
router.post("/", requireAdmin, (req, res) => {
  console.log("Received testimonial:", req.body);

  const name =
    typeof req.body?.name === "string" ? req.body.name.trim() : "";

  const message =
    typeof req.body?.message === "string"
      ? req.body.message.trim()
      : "";

  if (!name || !message || name.length > 100 || message.length > 500) {
    return res.status(400).json({
      success: false,
      message:
        "Name and message are required. Name must be at most 100 characters and message at most 500 characters.",
    });
  }

  const newTestimonial = {
    id: randomUUID(),
    name,
    message,
  };

  testimonials.push(newTestimonial);

  return res.status(201).json({
    success: true,
    message: "Testimonial added successfully.",
    testimonial: newTestimonial,
  });
});

// UPDATE TESTIMONIAL
router.put("/:id", requireAdmin, (req, res) => {
  const { id } = req.params;

  const name =
    typeof req.body?.name === "string" ? req.body.name.trim() : "";

  const message =
    typeof req.body?.message === "string"
      ? req.body.message.trim()
      : "";

  if (!name || !message || name.length > 100 || message.length > 500) {
    return res.status(400).json({
      success: false,
      message:
        "Name and message are required. Name must be at most 100 characters and message at most 500 characters.",
    });
  }

  const index = testimonials.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Testimonial not found.",
    });
  }

  testimonials[index] = {
    ...testimonials[index],
    name,
    message,
  };

  return res.json({
    success: true,
    message: "Testimonial updated successfully.",
    testimonial: testimonials[index],
  });
});

// DELETE TESTIMONIAL
router.delete("/:id", requireAdmin, (req, res) => {
  const index = testimonials.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Testimonial not found.",
    });
  }

  testimonials.splice(index, 1);

  return res.json({
    success: true,
    message: "Testimonial deleted successfully.",
  });
});

export default router;
