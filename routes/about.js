var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.render('about', { title: 'VSConfecções' });
  console.log("route /about accessed");
});

module.exports = router;