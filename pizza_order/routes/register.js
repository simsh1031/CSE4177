var express = require('express');
var router = express.Router();
const path = require('path');

/* GET /Register -> Registration.html 전송 */
router.get('/', function (req, res, next) {
  const filePath = path.join(__dirname, '..', 'views', 'Registration.html');
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error('파일 전송 중 오류 발생:', err);
      res.status(500).send('Registration.html 파일을 찾을 수 없습니다.');
    }
  });
});

/* GET /Register/order -> 전송된 name-value pair를 HTML 또는 JSON으로 반환 */
router.get('/order', function (req, res, next) {
  const data = req.query; // name-value pair 객체

  // 1) JSON 형식 요청일 때: JSON 반환 -> 클라이언트에서 DOM 수정
  if (data.format === 'json') {
    return res.json(data);
  }

  // 2) 기본(HTML) 형식 요청일 때: Express Rendering Engine으로 HTML 생성 후 반환
  const entries = Object.entries(data)
    .filter(([key]) => key !== 'format')
    .map(([key, value]) => ({
      key,
      value: Array.isArray(value) ? value.join(', ') : value
    }));

  res.render('result', {
    title: 'Registration Result (HTML)',
    entries
  });
});

module.exports = router;