const { body, validationResult } = require("express-validator");

const validateCartItem = [

    body("productId")
        .notEmpty()
        .withMessage("Product ID is required"),

    body("productName")
        .notEmpty()
        .withMessage("Product Name is required"),

    body("price")
        .isFloat({ gt: 0 })
        .withMessage("Price must be greater than 0"),

    body("quantity")
        .isInt({ gt: 0 })
        .withMessage("Quantity must be greater than 0"),

    body("category")
        .notEmpty()
        .withMessage("Category is required"),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({

                success: false,

                errors: errors.array()

            });

        }

        next();

    }

];

module.exports = validateCartItem;