var express = require('express');
var mongoose = require("mongoose");

var router = express.Router();

const MONGO_URL = 'mongodb://localhost:27017';
const MONGO_DB_NAME = "Users";

var student_schema = new mongoose.Schema({
  "name" : String,
  "id" : String,
  "password" : String,
  "email" : String,
  "address" : String,
  "phone" : String,
  "schoolname" : String,
  "major" : String,
  "interests" : String
}, {collection: 'student'});

router.get('/', function(req, res, next) {
  console.log('dbtest');

  mongoose
    .connect(MONGO_URL, {dbName: MONGO_DB_NAME})
    .then(() => console.log('Successfully connected to mongodb'))
    .catch(e => console.error(e));

  var stds = mongoose.model("student", student_schema);
    stds.find({ "address": "home" }).then(m => { console.log(m); res.json(m)});
    // stds.find({"address":"home"}).then(m => {
    //     console.log(m);
    //     res.send(m);
    // });

//   res.send('respond with db');
});

module.exports = router;