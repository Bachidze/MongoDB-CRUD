const { default: mongoose, model } = require("mongoose")

async function connectToDB() {
    try {
        await mongoose.connect("აქ თქვენი URL .env-დან-პრობლემა იქნება და უნდა მოძებნოთ რომელი cli tool დაგეხმარებათ ამის გადაჭრაში(ვინც გითაბს ნახავთ npm i dotenv ეს არის პრობლემის გადაჭრა ამ dotenv შემოიტნათ და დანარჩენითქვენ იცით. ვინც არ ნახავს ჩანაწერს იწვალოს)")
        console.log({message:"mongo connected successfully"})
    } catch (error) {
        console.log(error,"this error from mongoDB")
    }
}


module.exports = connectToDB