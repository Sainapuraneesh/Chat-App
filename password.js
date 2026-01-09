require("dotenv").config();

const mongo_password = process.env.MONGO_PASSWORD;
const mongo_username = process.env.MONGO_USERNAME;

const connectionString = `mongodb+srv://${mongo_username}:${mongo_password}@vidly-cluster.6i2legh.mongodb.net/Chat_Application?appName=vidly-cluster`;
//`mongodb+srv://${mongo_username}:${mongo_password}@cluster1.8nvln.mongodb.net/college?retryWrites=true&w=majority&appName=Cluster1`;
//`mongodb+srv://${mongo_username}:${mongo_password}@cluster1.8nvln.mongodb.net/college?retryWrites=true&w=majority`;
module.exports.str = connectionString;