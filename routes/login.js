var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.render('login', { title: 'VSConfecções' });
  console.log("route /login accessed");
});

module.exports = router;