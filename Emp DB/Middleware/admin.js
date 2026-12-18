function checkadmin(req,res,next){
    if(req.role =="admin"){
        next()
    }
    else
    {
        res.status(401).json({msg:"Access denied. Admin only"})
    }
}
export default checkadmin