const model=require("../models/movies.model");
async function getInfo(req,res){res.status(200).json({fullName:"Nassypkeliyev Yerassyl",group:"SE2538",variant:2,resource:"Movies",endpoints:["GET /","GET /api/movies","GET /api/movies/:id","POST /api/movies","PUT /api/movies/:id","PATCH /api/movies/:id","DELETE /api/movies/:id"]});}
async function list(req,res){const data=await model.findAll(req.query.genre);res.status(200).json({count:data.length,data});}
async function getOne(req,res){const movie=await model.findById(req.params.id);if(!movie)return res.status(404).json({error:{status:404,message:"Movie not found"}});res.status(200).json({data:movie});}
async function create(req,res){const movie=await model.create(req.body);res.set("Location",`/api/movies/${movie.id}`);res.status(201).json({data:movie});}
async function put(req,res){const movie=await model.update(req.params.id,req.body);if(!movie)return res.status(404).json({error:{status:404,message:"Movie not found"}});res.status(200).json({data:movie});}
async function patch(req,res){const movie=await model.update(req.params.id,req.body);if(!movie)return res.status(404).json({error:{status:404,message:"Movie not found"}});res.status(200).json({data:movie});}
async function del(req,res){if(!await model.remove(req.params.id))return res.status(404).json({error:{status:404,message:"Movie not found"}});res.status(204).send();}
module.exports={getInfo,list,getOne,create,put,patch,del};
