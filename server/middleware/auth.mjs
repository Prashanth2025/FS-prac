import User from "../db/model.mjs"


export const isAuth=async(req,res,next)=>{
    try {
        let token=req.cookies.auth_token
        
        if(!token){
            return res.status(404).json({msg:"Unauthorized :not Token"})
        }
        const user = await User.findOne({auth_token:token})

        if(!user){
            return res.status(404).json({msg:"Unauthorized :Inavlid Token"})

        }
req.user=user
next()
    } catch (error) {
        return res.status(500).json({
      msg: `Auth error => ${error}`,
    });
    }
}