var express = require('express');
var router = express.Router();

router.get('/', async function(req, res, next) {
  try {
    const db = req.app.locals.db; 
    const produtos = await db.collection('produtos').find({}).toArray();
    
    res.render('index', { title: 'VS Confecções', produtos: produtos });
  } catch (err) {
    next(err);
  }
  console.log("route / acceessed");
});

module.exports = router;