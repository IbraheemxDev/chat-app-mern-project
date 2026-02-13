import jwt from 'jsonwebtoken'

//function to genrate a token from use

export const generateToken=(userId)=>{
    const token=jwt.sign({userId},
        process.env.JWT_SECRET
    )
    return token
}