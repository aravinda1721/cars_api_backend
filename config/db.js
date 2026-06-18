const mongoose = require('mongoose')

const connectDatabase = async () => {
    try {
       await mongoose.connect('mongodb+srv://tejeshnadupuru_db_user:1bBhMkuED3EMpK9Q@cluster0.7wijhur.mongodb.net/?appName=Cluster0')
         console.log('db connected')

    } catch (error) {
        console.log(error)
    }
}

module.exports = connectDatabase;
