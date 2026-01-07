var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.render('product', { title: 'VSConfecções' });
  console.log("route /product accessed");
});

module.exports = router;