require("dotenv").config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = require("./src/config/connectDB")
const app = require('./src/app')
const port = process.env.PORT || 3000;



app.listen(port, async() => {
    await connectDB();
    console.log(`Server is listening on port ${port}`);
})