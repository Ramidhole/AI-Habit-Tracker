export const notFoundt = (req , res , next) => {

    res.status(404).json({message:`Route not found:${req.originalUrl}`})

};

export const errrHandler = (err ,req,res , next ) => {

    console.error(err);
    
    const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
    res.status(status).json({
    
        message:err.message || "server error",
    })
};
