export class ResponseHelper {
    static sendSuccess(res, data, statusCode = 200) {
        res.status(statusCode).json({
            success: true,
            data: data
        });
    }

    static sendUserError(res, message, statusCode = 400) {
        res.status(statusCode).json({
            success: false,
            error: message
        });
    }   

    static sendInternalError(res, message = "Internal server error") {
        res.status(500).json({
            success: false,
            error: message
        });
    }

    static sendNotFound(res, message = "Resource not found") {
        res.status(404).json({
            success: false,
            error: message
        });
    }


    static sendBadRequest(res, message = "Bad request") {
        res.status(400).json({
            success: false,
            error: message
        });
    }
}
