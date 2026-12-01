var express = require('express');
var router = express.Router();
const path = require('path');

/* GET /pizza -> 학생 등록 화면 */
router.get('/', function(req, res, next) {
  const filePath = path.join(__dirname, '..', 'views', 'Registration.html');
  res.sendFile(filePath, function(err) {
    if (err) return next(err);
  });
});

module.exports = router;
