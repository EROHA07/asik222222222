const model=require("../models/movies.model");
module.exports=function validate(partial=false) { return (req,res,next)=>{ const errors=model.validateMovie(req.body,partial); if(errors.length)return res.status(400).json({error:{status:400,message:"Validation failed",details:errors}}); next(); }; };
