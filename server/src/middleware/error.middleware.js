import { ZodError } from "zod";

const errorMiddleware = (err, req, res, next) => {
  console.log(err);

  // Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: err.issues[0].message,
      errors: err.issues,
    });
  }

  // Custom API errors
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};

export default errorMiddleware;
