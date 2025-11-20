import { body } from "express-validator";

export const signupValidator = [
  body("name").isString().isLength({ min: 2 }).withMessage("Name must be at least 2 chars"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isString()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  
];

export const signinValidator = [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
    .isString()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
]
