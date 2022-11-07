const mongoose = require('mongoose');
const config = require('config');

const db = config.get('mongoURI');

const connectDB = async () => {
    try {
        await mongoose.connect(db, {
            useNewUrlParser: true
        });

        console.log('[OK] MongoDB is UP and RUNNING');
    }
    catch(err) {
        console.error(`[Failed] MongoDB is NOT UP and NOT RUNNING\n[Failed] --- ${err.message} ---`);
        
        // Exit process with failure
        process.exit(1);
    }
}

module.exports = connectDB;
