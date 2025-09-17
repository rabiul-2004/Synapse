const mongoose = require("mongoose");
const MONGOURI = "mongodb://localhost:27017/inotebook";

const connectToMongo = () => {
  mongoose
    .connect(MONGOURI)
    .then(() => {
      console.log("Connected to Mongo Successfully");
    })
    .catch((err) => {
      console.log(err);
    });
};

module.exports = { connectToMongo };
