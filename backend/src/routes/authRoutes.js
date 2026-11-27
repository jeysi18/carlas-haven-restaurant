
import express from "express";
import { timingSafeEqual } from "node:crypto";
import { config } from "../config/env.js";

const router = express.Router();

function safeCompare(value, expected) {
  if (typeof value !== "string" || typeof expected !== "string") {
    return false;
  }

  const valueBuffer = Buffer.from(value);
  const expectedBuffer = Buffer.from(expected);

  if (valueBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(valueBuffer, expectedBuffer);
}

// ADMIN LOGIN
router.post("/login", (req, res, next) => {
  const { username, password } = req.body || {};

  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    username.length > 100 ||
    password.length > 200
  ) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid username and password.",
    });
  }

  const validUsername = safeCompare(username, config.adminUsername);
  const validPassword = safeCompare(password, config.adminPassword);

  if (!validUsername || !validPassword) {
    return res.status(401).json({
      success: false,
      message: "Invalid username or password.",
    });
  }

  req.session.regenerate((err) => {
    if (err) {
      return next(err);
    }

    req.session.admin = {
      username: config.adminUsername,
      authenticatedAt: new Date().toISOString(),
    };

    req.session.save((saveError) => {
      if (saveError) {
        return next(saveError);
      }

      res.json({
        success: true,
        message: "Login successful.",
        admin: {
          username: config.adminUsername,
        },
      });
    });
  });
});

// CHECK CURRENT ADMIN
router.get("/me", (req, res) => {
  if (!req.session?.admin) {
    return res.status(401).json({
      success: false,
      message: "Not authenticated.",
    });
  }

  res.json({
    success: true,
    admin: {
      username: req.session.admin.username,
    },
  });
});

// ADMIN LOGOUT
router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }

    res.clearCookie("jehan", {
      httpOnly: true,
      secure: config.nodeEnv === "production",
      sameSite: "lax",
    });

    res.json({
      success: true,
      message: "Logout successful.",
    });
  });
});

export default router;
