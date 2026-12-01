var express = require('express');
var mongoose = require("mongoose");
const path = require('path');

var router = express.Router();

const MONGO_URL = 'mongodb://localhost:27017';
/* const MONGO_URL = 'mongodb+srv://jhnangDB:jhnangDBPasswd@cluster0.vqqwdmt.mongodb.net/?appName=Cluster0' ; */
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


/* GET users listing. */
router.get('/', function(req, res, next) {
  console.log('dbtest2');
  res.sendFile(path.join(__dirname, "mongodbtest2.html"));
});

router.get('/dbinsert', function(req, res, next) {
  mongoose
    .connect(MONGO_URL, {dbName: MONGO_DB_NAME})
    .then(() => console.log('Successfully connected to mongodb'))
    .catch(e => console.error(e));

  var stds = mongoose.models.student || mongoose.model("student", student_schema);

  m = {
    "name": req.query.name,
    "id": req.query.id,
    "password": req.query.password,
    "email": req.query.email,
    "address": req.query.address,
    "phone": req.query.phone,
    "schoolname": req.query.schoolname,
    "major": req.query.major,
    "interests": req.query.interest
  };
  stds.create(m);
  console.log(m);
  res.send(m);
});

router.get('/dbsearch', function(req, res, next) {
  mongoose
    .connect(MONGO_URL, {dbName: MONGO_DB_NAME})
    .then(() => console.log('Successfully connected to mongodb'))
    .catch(e => console.error(e));

  var stds = mongoose.models.student || mongoose.model("student", student_schema);

  stds.find({"name": req.query.name}).then(m => { console.log(m); res.send(m); });
});

module.exports = router;