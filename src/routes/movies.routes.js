const express=require("express");
const c=require("../controllers/movies.controller");
const validate=require("../middleware/validate");
const router=express.Router();
function notAllowed(methods){return (req,res)=>{res.set("Allow",methods.join(", "));res.status(405).json({error:{status:405,message:"Method not allowed"}});};}
router.route("/").get(c.list).post(validate(false),c.create).all(notAllowed(["GET","POST"]));
router.route("/:id").get(c.getOne).put(validate(false),c.put).patch(validate(true),c.patch).delete(c.del).all(notAllowed(["GET","PUT","PATCH","DELETE"]));
module.exports=router;
