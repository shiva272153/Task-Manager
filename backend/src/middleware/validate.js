const { validationResult } = require('express-validator');

/**
 * Middleware to check express-validator results
 * Must be placed after validation chains in route definitions
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const extractedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));

    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: extractedErrors,
      data: null,
    });
  }

  next();
};

module.exports = { validate };
