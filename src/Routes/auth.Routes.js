const authRouter = require("express").Router();

const authController = require("../Controllers/auth.Controller");
/**
 * POST /api/auth/register - Register a new user
 */
authRouter.post("/register", authController.register);

/**
 * POST /api/auth/login - Login a user
 */
authRouter.post("/login", authController.login);

module.exports = authRouter;