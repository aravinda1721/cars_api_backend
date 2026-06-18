const UserModel = require('../models/Auth')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.registerUser = async (request, response) => {
try {

    const existingUser = await UserModel.findOne({
        email: request.body.email
    })
    if(existingUser){
       return response.status(400).json({
        message:'user already registered'
       })
    }
const hashedPassword = await  bcrypt.hash(request.body.password,10)

    const newUser = await UserModel.create({
        name: request.body.name,
        email:request.body.email,
        password:hashedPassword
    })

    response.status(201).json({
    message: 'register done......',
    user: newUser
 })

}catch(error){

}
}

exports.loginUser = async (request,response)=>{
try{

    const user = await UserModel.findOne({
        email:request.body.email
    })

    if(!user){
return response.status(400).json({
        message:'user not found '
       })
    }

    const passwordMatches = await bcrypt.compare(
        request.body.password,
        user.password
    )

    if(!passwordMatches){
  return response.status(400).json({
    message:'invalid pswrd'
  })
    }

    const authToken = jwt.sign(
        {
            id:user._id
        },
        'mykeypswrd',
        {
            expiresIn: '7d'
        }
    )

    response.json({
         message: 'login done...',
        token: authToken
    })




}catch(error){

}
}