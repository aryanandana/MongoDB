import jwt from "jsonwebtoken"
function authenticate(req,res,next){
    const cookie=req.headers.cookie
    console.log("cookie: ",cookie);
    if(cookie)
    {
        const[name,token]=cookie.trim().split('=')
        console.log("Name: ",name);
        console.log("Token: ",token);
        if(name=="authtoken")
        {
            const decode=jwt.verify(token,process.env.SECRET_KEY)
            console.log("Decoded Cookie: ",decode);
            req.id = decode.EmployeeId
            req.role = decode.UserRole
             next();  
        }
        else{
            res.status(401).json({msg:'Unauthorized acess'})
        }
    }
    else
        res.status(400).json({msg:"Cookie not found"})
    
}
export {authenticate}