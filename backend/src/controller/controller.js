import model from '../model/model.js'
import dotenv from 'dotenv'
dotenv.config()

export const createUser = (req, res) => {
    try {
        const data = req.body
    const { name, email, password, gender } = data
    // console.log(data) 
    
    }
    catch (err) {
        res.status(500).send({ status: false, msg: err.message })
    }
}