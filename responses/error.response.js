module.exports = {
    successResponseData(res, data, message = "Success", extras = {}, code = 200) {
        const response = {
            success: true,
            message,
            data,
            ...extras,
        };
        return res.status(code).json(response);
    },

    successResponseWithoutData(res, message = "Success", code = 202) {
        return res.status(code).json({
            success: true,
            message,
        });
    },
    errorResponseWithoutData(res, message = "Something went wrong", code = 400) {
        return res.status(code).json({
            success: false,
            message,
        });
    },
    errorResponseData(res, message = "Internal server error", data = {}, code = 500) {
        return res.status(code).json({
            success: false,
            message,
            data,
        });
    },
};
