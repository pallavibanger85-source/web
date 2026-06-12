export const errorhandling = (err, res) => {

    if (err.name === 'ValidationError') {

        let errors = []

        Object.keys(err.errors).forEach((key, index) => { errors.push(err.errors[key].message) })

        return res.status(400).send({ status: false, type: 'Validation Error', totalErrors: errors.length, errors })
    }

    if(err.code === 11000){
        return res.status(400).send({status : false, type : 'validation error', msg : `${Object.keys(err.keyPattern)[0]} already exists`})
    }
    return res.status(500).send({ status: false, type: 'Server Error', msg: err.message || 'Internal Server Error...' })
}