const errorHandler = (err,req,res,next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Server Error';
    
    // Log error for debugging (but not sensitive data)
    console.error('❌ Error:', {
        message: err.message,
        statusCode,
        path: req.path,
        method: req.method,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
    
    //Mongoose bad ObjectId
    if(err.name === 'CastError'){
        message = 'Resource not found';
        statusCode = 404;
    }
    //mongoose duplicate key
    if(err.code === 11000){
        const field = Object.keys(err.keyValue)[0];
        message = `${field} already exists`;
        statusCode = 400;
    }
    //mongoose validation error
    if(err.name === 'ValidationError'){
        message =Object.values(err.errors).map(val => val.message).join(', ');
        statusCode = 400;
    }
    //Multer file size error
    if(err.code === 'LIMIT_FILE_SIZE'){
        message = 'File size exceeds the maximum limit of 10MB';
        statusCode = 400;
    }
    //JWT errors
    if(err.name === 'JsonWebTokenError'){
        message = 'Invalid token';
        statusCode = 401;
    }
    if(err.name === 'TokenExpiredError'){
        message = 'Token expired. Please login again.';
        statusCode = 401;
    }
    
    // Gemini API errors
    if(message.includes('quota') || message.includes('RESOURCE_EXHAUSTED')){
        statusCode = 429;
    }

    return res.status(statusCode).json({
        success: false,
        error: message,
        statusCode,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
}
export default errorHandler;