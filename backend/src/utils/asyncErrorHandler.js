
const asyncErrorHandler = (routeHandler) => async (req,res,next)=>{
    try {
        await routeHandler(req,res,next);
    } catch (error) {
        next(error);
    }
}

export default  asyncErrorHandler;