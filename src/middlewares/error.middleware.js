module.exports = (err, req, res, next) => {
    console.error(err);

    const statusCode =
        err.name === "SequelizeValidationError" ||
        err.name === "SequelizeUniqueConstraintError" ? 400 : 400;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error"
    });
};