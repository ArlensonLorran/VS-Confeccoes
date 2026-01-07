var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.render('index', { title: 'VSConfecções' });
  console.log("route / acceessed");
});

module.exports = router;